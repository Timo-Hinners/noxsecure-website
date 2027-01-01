// HTML templates for the static Nox blog.
import { esc } from "./md.mjs";

export const SITE = "https://noxsecure.com";
export const BRAND = "Nox Security";
const LOGO_PATH = "M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z";
const LOGO = `<svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${LOGO_PATH}"/></svg>`;
const FAVICON = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 97.7 100"><path fill="#0b0d0e" fill-rule="evenodd" d="${LOGO_PATH}"/></svg>`)}`;
const PUBLISHER = { "@type": "Organization", name: BRAND, url: `${SITE}/`, logo: { "@type": "ImageObject", url: `${SITE}/img/mail/nox-mark-96.png`, width: 96, height: 96 } };
const DEFAULT_IMG = `${SITE}/img/laptop.jpg`;

const MONTHS = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."];
export function fmtDate(iso) {
  const d = new Date(iso);
  const p = Object.fromEntries(new Intl.DateTimeFormat("de-CH", { timeZone: "Europe/Zurich", day: "numeric", month: "numeric", year: "numeric" }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${+p.day}. ${MONTHS[+p.month - 1]} ${p.year}`;
}
const isoDate = (iso) => new Date(iso).toISOString();
const absUrl = (u) => (!u ? "" : /^https?:\/\//i.test(u) ? u : `${SITE}${u.startsWith("/") ? "" : "/"}${u}`);
const ldJson = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

function head({ title, description, canonical, image, imageAlt, type = "website", extra = "", ld = [] }) {
  const img = absUrl(image) || DEFAULT_IMG;
  return `<!DOCTYPE html>
<html lang="de-CH">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:locale" content="de_CH">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:alt" content="${esc(imageAlt || title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(img)}">
${extra}<link rel="alternate" type="application/rss+xml" title="Nox Blog" href="${SITE}/blog/rss.xml">
<link rel="icon" href="${FAVICON}">
<link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css${CHROME.cssV ? "?v=" + CHROME.cssV : ""}">
<link rel="stylesheet" href="/blog/blog.css${CHROME.blogV ? "?v=" + CHROME.blogV : ""}">
${ld.map(ldJson).join("\n")}
</head>
<body data-menu="ressourcen">`;
}

/** Header, mega menus, mobile menu and footer are the website's own (index.html), set by build.mjs via setChrome().
 *  app.js runs in shell mode on these pages: it fills the menus and footer exactly like on the site. */
let CHROME = { header: "", footer: "", appV: "", cssV: "", blogV: "" };
export function setChrome(c) { CHROME = { ...CHROME, ...c }; }
const header = () => `
${CHROME.header}`;

const footer = () => `
${CHROME.footer}
<script>(()=>{try{var n=navigator;if(!/^(www\.)?noxsecure\.com$/.test(location.hostname)||n.doNotTrack==="1"||n.globalPrivacyControl===true)return;var b=JSON.stringify({path:location.pathname,ref:document.referrer||""});if(!(n.sendBeacon&&n.sendBeacon("https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-track",new Blob([b],{type:"text/plain;charset=UTF-8"}))))fetch("https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-track",{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"text/plain;charset=UTF-8"}}).catch(()=>{})}catch(e){}})()</script>
<script>window.NOX_SHELL=true</script><script src="/app.js${CHROME.appV ? "?v=" + CHROME.appV : ""}"></script>
</body>
</html>
`;

const cardMeta = (p) => `<div class="meta">${p.category ? `<span class="cat">${esc(p.category)}</span><i>·</i>` : ""}<time datetime="${isoDate(p.publish_at)}">${fmtDate(p.publish_at)}</time></div>`;
const metaLine = (p, author = false) => `<div class="meta">${p.category ? `<span class="cat">${esc(p.category)}</span><i>·</i>` : ""}<time datetime="${isoDate(p.publish_at)}">${fmtDate(p.publish_at)}</time><i>·</i><span>${p.reading_min} Min. Lesezeit</span>${author ? `<i>·</i><span>Von ${BRAND}</span>` : ""}</div>`;

const pic = (p, sizes, eager = false) => p.image_url
  ? `<div class="bimg"><img src="${esc(p.image_url)}" alt="${esc(p.image_alt || "")}" width="1600" height="900" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" sizes="${sizes}"></div>`
  : `<div class="bimg"></div>`;

const catKey = (c) => String(c || "").toLowerCase().replace(/[^a-z0-9äöü]+/g, "-");
const card = (p) => `<a class="card" href="/blog/${esc(p.slug)}/" data-cat="${esc(catKey(p.category))}">${pic(p, "(max-width:620px) 100vw, 33vw")}<div class="tx">${cardMeta(p)}<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p></div></a>`;

/** category filter: square buttons over the whole list (featured article included); without script everything stays visible */
function chips(list) {
  const cats = [...new Map(list.filter((p) => p.category).map((p) => [catKey(p.category), p.category])).entries()];
  if (cats.length < 2) return "";
  return `<div class="bchips" role="group" aria-label="Nach Kategorie filtern"><button type="button" class="bchip" data-f="" aria-pressed="true">Alle</button>${cats.map(([k, c]) => `<button type="button" class="bchip" data-f="${esc(k)}" aria-pressed="false">${esc(c)}</button>`).join("")}</div>`;
}
const FILTER_JS = `<script>(()=>{const g=document.querySelector("[data-grid]"),ft=document.querySelector(".blog .feat"),n=document.querySelector(".blog .list .none"),bs=[...document.querySelectorAll(".blog .bchip")];if(!g||!bs.length)return;const fc=ft&&ft.cloneNode(true);if(fc){fc.className="card";fc.removeAttribute("aria-labelledby");const t=fc.querySelector("h2");if(t){const h=document.createElement("h3");h.textContent=t.textContent;t.replaceWith(h)}const m=fc.querySelector(".bmore");if(m)m.remove();const w=fc.querySelector(".bimg").nextElementSibling;if(w)w.className="tx";fc.dataset.cat=ft.dataset.cat||"";fc.hidden=true;fc.dataset.dup="1";g.prepend(fc)}bs.forEach(b=>b.addEventListener("click",()=>{const f=b.dataset.f;bs.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));if(ft)ft.hidden=!!f;let v=0;g.querySelectorAll(".card").forEach(c=>{const s=c.dataset.dup?!!f&&c.dataset.cat===f:!f||c.dataset.cat===f;c.hidden=!s;v+=s});if(n)n.hidden=!!v}))})()</script>`;

export function indexPage(posts) {
  const title = "Blog – Cybersicherheit für KMU | Nox Security";
  const description = "Praxisnahe Artikel zu Cybersicherheit, E-Mail-Schutz, Lieferanten-Risiko und Datenschutz für KMU in der Schweiz, Deutschland und Österreich.";
  const canonical = `${SITE}/blog/`;
  const ld = [
    { "@context": "https://schema.org", "@type": "Blog", name: "Nox Blog", url: canonical, description, inLanguage: "de-CH", publisher: PUBLISHER,
      blogPost: posts.slice(0, 20).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE}/blog/${p.slug}/`, datePublished: isoDate(p.publish_at), image: absUrl(p.image_url) || undefined })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: canonical }] },
  ];
  const [first, ...rest] = posts;
  const body = posts.length
    ? `<a class="feat" href="/blog/${esc(first.slug)}/" data-cat="${esc(catKey(first.category))}">${pic(first, "(max-width:980px) 100vw, 56vw", true)}<div>${metaLine(first)}<h2>${esc(first.title)}</h2><p>${esc(first.description)}</p><span class="bmore">Artikel lesen →</span></div></a>
${rest.length ? `<section class="list" aria-labelledby="alle"><div class="lhead"><h2 class="sh" id="alle">Alle Artikel</h2>${chips(posts)}</div><div class="grid" data-grid>${rest.map(card).join("")}</div><p class="none" hidden>In dieser Kategorie gibt es noch keine weiteren Artikel.</p></section>${FILTER_JS}` : `<div class="list"></div>`}`
    : `<section class="empty"><div><h2>Bald erscheinen hier Artikel.</h2><p>Jeden Morgen ein kurzer, praxisnaher Beitrag zu Cybersicherheit für KMU. Bis dahin: Wie steht Ihre Domain von aussen da?</p></div><a class="btn" href="/#check">Domain kostenlos prüfen</a></section><div class="list"></div>`;
  return head({ title, description, canonical, image: posts[0]?.image_url, ld }) + header() + `
<main class="wrap blog">
<div class="crumb"><a href="/">Startseite</a><span aria-hidden="true">›</span><span>Blog</span></div>
<section class="bhero"><div class="beyebrow">Blog</div><h1>Sicherheit, verständlich erklärt.</h1><p>Kurze, praxisnahe Artikel zu Cybersicherheit, E-Mail-Schutz und Lieferanten-Risiko. Geschrieben für KMU in der Schweiz, Deutschland und Österreich.</p></section>
${body}
</main>` + footer();
}

export function postPage(p, rendered, related) {
  const canonical = `${SITE}/blog/${p.slug}/`;
  const title = `${p.title} | Nox Security`;
  const img = absUrl(p.image_url);
  const ld = [
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, image: img ? [img] : undefined,
      datePublished: isoDate(p.publish_at), dateModified: isoDate(p.updated_at && new Date(p.updated_at) > new Date(p.publish_at) ? p.updated_at : p.publish_at),
      author: { "@type": "Organization", name: BRAND, url: `${SITE}/` }, publisher: PUBLISHER, mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
      inLanguage: "de-CH", keywords: (p.keywords || []).join(", ") || undefined, articleSection: p.category || undefined, wordCount: rendered.words },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog/` },
      { "@type": "ListItem", position: 3, name: p.title, item: canonical }] },
  ];
  const extra = `<meta property="article:published_time" content="${isoDate(p.publish_at)}">
${p.updated_at ? `<meta property="article:modified_time" content="${isoDate(p.updated_at)}">\n` : ""}${p.category ? `<meta property="article:section" content="${esc(p.category)}">\n` : ""}${(p.keywords || []).map((k) => `<meta property="article:tag" content="${esc(k)}">`).join("\n")}${(p.keywords || []).length ? "\n" : ""}`;
  const showToc = rendered.toc.length >= 3;
  const toc = showToc ? `<aside class="toc" aria-label="Inhalt"><b>Inhalt</b><ol>${rendered.toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join("")}</ol></aside>` : "";
  return head({ title, description: p.description, canonical, image: p.image_url, imageAlt: p.image_alt, type: "article", extra, ld }) + header() + `
<main class="blog">
<article>
<div class="wrap">
<div class="crumb"><a href="/">Startseite</a><span aria-hidden="true">›</span><a href="/blog/">Blog</a>${p.category ? `<span aria-hidden="true">›</span><span>${esc(p.category)}</span>` : ""}</div>
<header class="ahead"><div class="in"><div class="beyebrow">${esc(p.category || "Blog")}</div><h1>${esc(p.title)}</h1><p class="blead">${esc(p.description)}</p>${metaLine(p, true)}</div></header>
${p.image_url ? `<figure class="bfig"><img src="${esc(p.image_url)}" alt="${esc(p.image_alt || "")}" width="1600" height="900" fetchpriority="high" decoding="async"></figure>` : ""}
<div class="abody${showToc ? "" : " notoc"}">
<div class="bprose">
${rendered.html}
${(p.keywords || []).length ? `<ul class="tags" aria-label="Stichworte">${p.keywords.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
</div>
${toc}
</div>
<section class="bcta" aria-labelledby="cta-h"><div><h2 id="cta-h">Wie steht Ihre Domain von aussen da?</h2><p>Der Schnell-Check prüft Website, Verschlüsselung, E-Mail-Schutz und DNS. Kostenlos und ohne Installation. Der Bericht kommt als PDF per E-Mail.</p></div><a class="btn" href="/#check">Domain kostenlos prüfen</a></section>
</div>
</article>
${related.length ? `<section class="rel" aria-labelledby="rel-h"><div class="wrap"><h2 id="rel-h">Weitere Artikel</h2><div class="grid">${related.map(card).join("")}</div></div></section>` : ""}
</main>` + footer();
}

export function rss(posts) {
  const items = posts.slice(0, 30).map((p) => `<item>
<title>${esc(p.title)}</title>
<link>${SITE}/blog/${esc(p.slug)}/</link>
<guid isPermaLink="true">${SITE}/blog/${esc(p.slug)}/</guid>
<pubDate>${new Date(p.publish_at).toUTCString()}</pubDate>
<description>${esc(p.description)}</description>${p.category ? `\n<category>${esc(p.category)}</category>` : ""}${p.image_url ? `\n<enclosure url="${esc(absUrl(p.image_url))}" type="image/${/\.png(\?|$)/i.test(p.image_url) ? "png" : /\.webp(\?|$)/i.test(p.image_url) ? "webp" : "jpeg"}" length="0"/>` : ""}
</item>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Nox Blog</title>
<link>${SITE}/blog/</link>
<atom:link href="${SITE}/blog/rss.xml" rel="self" type="application/rss+xml"/>
<description>Cybersicherheit für KMU in der Schweiz, Deutschland und Österreich.</description>
<language>de-CH</language>${posts[0] ? `\n<lastBuildDate>${new Date(posts[0].publish_at).toUTCString()}</lastBuildDate>` : ""}
${items}
</channel>
</rss>
`;
}

export function sitemap(posts, extra = []) {
  const day = (iso) => new Date(iso).toISOString().slice(0, 10);
  const latest = posts[0] ? day(posts[0].updated_at && new Date(posts[0].updated_at) > new Date(posts[0].publish_at) ? posts[0].updated_at : posts[0].publish_at) : null;
  const urls = [
    { loc: `${SITE}/`, freq: "weekly", prio: "1.0" },
    { loc: `${SITE}/blog/`, freq: "daily", prio: "0.8", mod: latest },
    ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}/`, freq: "monthly", prio: "0.7", mod: day(p.updated_at && new Date(p.updated_at) > new Date(p.publish_at) ? p.updated_at : p.publish_at), img: absUrl(p.image_url), imgTitle: p.title })),
    ...extra,   // other static pages built alongside the blog (the free checks under /pruefen/): {loc, freq, prio, mod?}
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `<url><loc>${esc(u.loc)}</loc>${u.mod ? `<lastmod>${u.mod}</lastmod>` : ""}<changefreq>${u.freq}</changefreq><priority>${u.prio}</priority>${u.img ? `<image:image><image:loc>${esc(u.img)}</image:loc><image:title>${esc(u.imgTitle)}</image:title></image:image>` : ""}</url>`).join("\n")}
</urlset>
`;
}

export const robots = () => `User-agent: *
Allow: /
Disallow: /team/

Sitemap: ${SITE}/sitemap.xml
`;

/** shared page parts for other static pages built alongside the blog (the free checks under /pruefen/) */
export { head as pageHead, header as pageHeader, footer as pageFooter, ldJson, absUrl, PUBLISHER };
