#!/usr/bin/env node
// Builds the static Nox blog from Supabase (or a local fixture) into the website repo.
//   node tools/blog/build.mjs                 → reads Supabase, writes into the repo root
//   OUT_DIR=/tmp/x BLOG_FIXTURE=posts.json node tools/blog/build.mjs   → local test
// Env: SUPABASE_URL, SUPABASE_KEY (publishable, public), OUT_DIR (default: repo root), BLOG_FIXTURE (optional).
// Writes: blog/index.html, blog/<slug>/index.html, blog/blog.css, blog/rss.xml, pruefen/** (free checks), sitemap.xml, robots.txt.
// The blog/ folder is rebuilt completely, so paused or deleted posts disappear.
import { readFile, writeFile, mkdir, rm, copyFile, access } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderMarkdown, slugify } from "./md.mjs";
import { createHash } from "node:crypto";
import { indexPage, postPage, rss, sitemap, robots, setChrome } from "./template.mjs";
import { buildTools } from "../pruefen/render.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(process.env.OUT_DIR || join(here, "..", ".."));
const SB_URL = (process.env.SUPABASE_URL || "https://lkbsfctauvbzpyspkcdw.supabase.co").replace(/\/$/, "");
const SB_KEY = process.env.SUPABASE_KEY || "";

async function loadPosts() {
  if (process.env.BLOG_FIXTURE) return JSON.parse(await readFile(process.env.BLOG_FIXTURE, "utf8"));
  if (!SB_KEY) throw new Error("SUPABASE_KEY fehlt");
  const now = new Date().toISOString();
  const cols = "slug,title,description,keywords,topic,category,body_md,image_url,image_alt,reading_min,publish_at,updated_at,status";
  const url = `${SB_URL}/rest/v1/blog_posts?select=${cols}&status=eq.scheduled&publish_at=lte.${encodeURIComponent(now)}&order=publish_at.desc&limit=1000`;
  const r = await fetch(url, { headers: { apikey: SB_KEY, Accept: "application/json" } });
  if (!r.ok) throw new Error(`Supabase ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return await r.json();
}

function clean(raw) {
  const now = Date.now();
  const seen = new Set();
  return raw
    .filter((p) => p && p.title && p.body_md && p.publish_at && new Date(p.publish_at).getTime() <= now && (p.status ?? "scheduled") === "scheduled")
    .map((p) => {
      let slug = slugify(p.slug || p.title);
      while (seen.has(slug)) slug += "-2";
      seen.add(slug);
      const rendered = renderMarkdown(p.body_md);
      const description = String(p.description || "").trim() || rendered.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 157) + "…";
      return { ...p, slug, description, keywords: Array.isArray(p.keywords) ? p.keywords.filter(Boolean) : [], rendered,
        reading_min: p.reading_min || Math.max(1, Math.round(rendered.words / 200)) };
    })
    .sort((a, b) => new Date(b.publish_at) - new Date(a.publish_at));
}

function related(post, all) {
  const kw = new Set((post.keywords || []).map((k) => k.toLowerCase()));
  return all.filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: (p.category && p.category === post.category ? 2 : 0) + (p.keywords || []).filter((k) => kw.has(k.toLowerCase())).length }))
    .sort((a, b) => b.score - a.score || new Date(b.p.publish_at) - new Date(a.p.publish_at))
    .slice(0, 3).map((x) => x.p);
}


// Pictures live on noxsecure.com: an image from elsewhere (e.g. the generator's CDN) is downloaded once into /img/blog/
async function localImage(p) {
  const u = String(p.image_url || "");
  if (!/^https?:\/\//i.test(u) || /^https:\/\/(www\.)?noxsecure\.com\//i.test(u) || process.env.BLOG_FIXTURE) return p;
  const ext = (u.match(/\.(png|webp|jpe?g)(\?|$)/i)?.[1] || "jpg").toLowerCase().replace("jpeg", "jpg");
  const rel = `/img/blog/${p.slug}.${ext}`, file = join(OUT, rel);
  try { await access(file); return { ...p, image_url: rel }; } catch { /* not downloaded yet */ }
  try {
    const r = await fetch(u);
    if (!r.ok) throw new Error(String(r.status));
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, Buffer.from(await r.arrayBuffer()));
    return { ...p, image_url: rel };
  } catch (e) { console.warn(`Bild für ${p.slug} nicht geladen (${e.message}), externe Adresse bleibt`); return p; }
}

// The blog wears the website's own header, mega menus, mobile menu and footer: taken from index.html in this repo on every build,
// so a change to the site navigation reaches the blog the next morning without touching these files.
const REPO = resolve(join(here, "..", ".."));
const hash10 = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 10);
async function loadChrome() {
  const html = await readFile(join(REPO, "index.html"), "utf8");
  const cut = (from, to) => { const a = html.indexOf(from), b = html.indexOf(to, a); if (a < 0 || b < 0) throw new Error(`index.html: ${from} nicht gefunden`); return html.slice(a, b + to.length); };
  const site = (s) => s.replace(/href="#start"/g, 'href="/"').replace(/href="#([^"]*)"/g, 'href="/#$1"');   // works without script too
  const header = site(cut('<header class="nav" id="nav">', '<div class="scrim" id="scrim"></div>'))
    .replace('data-menu="ressourcen" aria-expanded="false"', 'data-menu="ressourcen" aria-expanded="false" class="cur"');
  const footer = site(cut("<footer>", "</footer>")).replace(/(<div class="f-bot">[\s\S]*?<nav[^>]*>[\s\S]*?)(<\/nav>)/, '$1<a href="/blog/rss.xml">RSS</a>$2');
  const appV = (html.match(/app\.js\?v=([0-9a-f]+)/) || [])[1] || "";
  let cssV = ""; try { cssV = hash10(await readFile(join(REPO, "site.css"))); } catch { throw new Error("site.css fehlt im Repo (wird von der Website-Build erzeugt)"); }
  const blogV = hash10(await readFile(join(here, "blog.css")));
  setChrome({ header, footer, appV, cssV, blogV });
}

async function main() {
  await loadChrome();
  const posts = await Promise.all(clean(await loadPosts()).map(localImage));   // throws before anything is written, so a failed fetch never wipes the blog
  const blogDir = join(OUT, "blog");
  await rm(blogDir, { recursive: true, force: true });
  await mkdir(blogDir, { recursive: true });
  await copyFile(join(here, "blog.css"), join(blogDir, "blog.css"));
  await writeFile(join(blogDir, "index.html"), indexPage(posts));
  for (const p of posts) {
    await mkdir(join(blogDir, p.slug), { recursive: true });
    await writeFile(join(blogDir, p.slug, "index.html"), postPage(p, p.rendered, related(p, posts)));
  }
  await writeFile(join(blogDir, "rss.xml"), rss(posts));
  const toolUrls = await buildTools(OUT, posts);   // /pruefen/: the free single checks, rebuilt with the blog so they link the newest articles
  await writeFile(join(OUT, "sitemap.xml"), sitemap(posts, toolUrls));
  await writeFile(join(OUT, "robots.txt"), robots());
  console.log(`Blog gebaut: ${posts.length} Artikel → ${blogDir}; Prüfseiten: ${toolUrls.length}`);
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
