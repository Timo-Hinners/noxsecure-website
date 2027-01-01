// Static pages of the free checks: /pruefen/ (overview) and /pruefen/<tool>/.
// Built by tools/blog/build.mjs together with the blog, so header, menus and footer are the website's own (shell mode).
// The check itself runs in the browser: /pruefen/pruefen.js sends domain and e-mail to the edge function nox-send. No result is shown on the page, the report goes out as a PDF.
import { readFile, writeFile, mkdir, rm, copyFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { esc } from "../blog/md.mjs";
import { SITE, BRAND, pageHead, pageHeader, pageFooter, PUBLISHER } from "../blog/template.mjs";
import { TOOLS } from "./content.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const hash10 = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 10);
const ENDPOINT = "https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-send";

const crumbs = (items) => `<div class="crumb">${items.map(([href, t], i) => (i ? `<span aria-hidden="true">›</span>` : "") + (href ? `<a href="${href}">${esc(t)}</a>` : `<span>${esc(t)}</span>`)).join("")}</div>`;
const breadcrumbLd = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([href, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${href}` })) });
const faqLd = (faq) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const appLd = (t, url) => ({ "@context": "https://schema.org", "@type": "WebApplication", name: `${t.name} von ${BRAND}`, url, description: t.description, applicationCategory: "SecurityApplication", operatingSystem: "Browser", inLanguage: "de-CH", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" }, provider: PUBLISHER });

/** related blog posts: by the tool's topic words in title, keywords, category or topic; newest first */
const relatedPosts = (t, posts) => posts.filter((p) => t.match.test([p.title, p.category, p.topic, ...(p.keywords || [])].join(" "))).slice(0, 3);
const postCard = (p) => `<a class="card" href="/blog/${esc(p.slug)}/">${p.image_url ? `<div class="bimg"><img src="${esc(p.image_url)}" alt="${esc(p.image_alt || "")}" width="1600" height="900" loading="lazy" decoding="async"></div>` : `<div class="bimg"></div>`}<div class="tx"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p></div></a>`;

function form(t) {
  return `<form class="pf" data-tool="${t.slug}" data-endpoint="${ENDPOINT}" novalidate>
<div class="pf-row"><label>Domain<input name="domain" type="text" inputmode="url" autocapitalize="off" spellcheck="false" placeholder="ihre-firma.ch" required maxlength="253"></label><label>E-Mail<input name="email" type="email" autocomplete="email" placeholder="name@ihre-firma.ch" required maxlength="254"></label></div>
<label class="pf-opt"><input type="checkbox" name="optin" value="1"><span>Ja, senden Sie mir zu meinem Ergebnis für <span data-dom>diese Domain</span> in den nächsten zwei Wochen zwei kurze E-Mails mit den nächsten Schritten. Ich kann mich jederzeit mit einem Klick abmelden.<small>Freiwillig. Sie bestätigen zuerst über einen Link in Ihrer E-Mail. Den Bericht erhalten Sie auch ohne Häkchen.</small></span></label>
<p class="pf-err" role="alert" hidden></p>
<button class="btn btn--p" type="submit">Bericht anfordern</button>
<p class="pf-n">Der Bericht umfasst ${esc(t.covers)} und die übrigen Bereiche: Website, Verschlüsselung, E-Mail, DNS, Offenlegung und Software. Er kommt als PDF per E-Mail, kostenlos und ohne Konto. Geprüft wird nur, was öffentlich sichtbar ist. Mehr in der <a href="/#datenschutz">Datenschutzerklärung</a>.</p>
</form>
<div class="pr" id="pr" aria-live="polite" hidden></div>`;
}

const others = (t) => `<nav class="po" aria-label="Weitere Prüfungen"><b>Weitere Gratis-Prüfungen</b><div>${TOOLS.filter((x) => x.slug !== t?.slug).map((x) => `<a href="/pruefen/${x.slug}/">${esc(x.name)}<span>${esc(x.short)}</span></a>`).join("")}</div></nav>`;
const bigCta = `<section class="bcta" aria-labelledby="cta-h"><div><h2 id="cta-h">So sieht ein Bericht aus</h2><p>Gesamtnote von A bis F, Teilnoten für sechs Bereiche und zu jedem offenen Punkt die passende Massnahme. Die Vorschau zeigt ihn am Beispiel einer erfundenen Firma.</p></div><a class="btn" href="/#beispielbericht">Bericht-Vorschau ansehen</a></section>`;

function toolPage(t, posts, v) {
  const url = `${SITE}/pruefen/${t.slug}/`;
  const trail = [["/", "Startseite"], ["/pruefen/", "Gratis prüfen"], [`/pruefen/${t.slug}/`, t.name]];
  const rel = relatedPosts(t, posts);
  const extra = `<link rel="stylesheet" href="/pruefen/pruefen.css?v=${v.css}">\n<script src="/pruefen/pruefen.js?v=${v.js}" defer></script>\n`;
  return pageHead({ title: t.title, description: t.description, canonical: url, extra, ld: [appLd(t, url), faqLd(t.faq), breadcrumbLd(trail)] }) + pageHeader() + `
<main class="blog pz">
<div class="wrap">
${crumbs([["/", "Startseite"], ["/pruefen/", "Gratis prüfen"], ["", t.name]])}
<section class="pzh"><div class="beyebrow">Gratis prüfen</div><h1>${esc(t.h1)}</h1><p>${esc(t.lead)}</p>
${form(t)}
</section>
<div class="pbody">
<article class="bprose">
${t.body.trim()}
<h2>Häufige Fragen</h2>
<div class="pzfaq">${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
</article>
<aside class="pside">${others(t)}<div class="pmore"><b>Begriffe nachschlagen</b><p>Was heisst DMARC, HSTS oder CSP? Kurz erklärt im <a href="/#glossar">Glossar</a>.</p></div></aside>
</div>
${bigCta}
</div>
${rel.length ? `<section class="rel" aria-labelledby="rel-h"><div class="wrap"><h2 id="rel-h">Passende Artikel</h2><div class="grid">${rel.map(postCard).join("")}</div></div></section>` : ""}
</main>` + pageFooter();
}

function hubPage(v) {
  const url = `${SITE}/pruefen/`;
  const title = "Gratis Sicherheits-Checks für Domain und Website | Nox Security";
  const description = "Kostenlose Einzelprüfungen für Ihre Domain: DMARC, SPF, DKIM, SSL-Zertifikat und Sicherheits-Header. Ohne Konto, der Bericht kommt als PDF per E-Mail.";
  const ld = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: "Gratis prüfen", url, description, inLanguage: "de-CH", publisher: PUBLISHER,
      hasPart: TOOLS.map((t) => ({ "@type": "WebApplication", name: t.name, url: `${SITE}/pruefen/${t.slug}/` })) },
    breadcrumbLd([["/", "Startseite"], ["/pruefen/", "Gratis prüfen"]]),
  ];
  const extra = `<link rel="stylesheet" href="/pruefen/pruefen.css?v=${v.css}">\n`;
  return pageHead({ title, description, canonical: url, extra, ld }) + pageHeader() + `
<main class="blog pz">
<div class="wrap">
${crumbs([["/", "Startseite"], ["", "Gratis prüfen"]])}
<section class="pzh"><div class="beyebrow">Gratis prüfen</div><h1>Die eigene Domain prüfen.<br><span>Kostenlos, Bericht per E-Mail.</span></h1><p>Fünf Einstiege zu den häufigsten Schwachstellen einer Firmen-Domain. Egal, wo Sie starten: Sie erhalten immer denselben vollständigen Bericht als PDF, mit einer Gesamtnote und den nächsten Schritten. Ohne Konto, ohne Installation.</p></section>
<div class="ptools">${TOOLS.map((t) => `<a class="ptool" href="/pruefen/${t.slug}/"><span class="ptool-n">${esc(t.short)}</span><h2>${esc(t.h1)}</h2><p>${esc(t.lead)}</p><span class="bmore">Prüfen →</span></a>`).join("")}<a class="ptool ptool--all" href="/#check"><span class="ptool-n">Schnell-Check</span><h2>Alles auf einmal</h2><p>Website, Verschlüsselung, E-Mail und DNS in einem Durchgang, mit Gesamtnote A bis F. Der Bericht kommt als PDF per E-Mail.</p><span class="bmore">Domain prüfen →</span></a></div>
<section class="pinfo"><h2>So prüfen wir</h2><p>Alle Werkzeuge lesen nur, was jeder im Internet sehen kann: öffentliche DNS-Einträge, die Antwort Ihrer Startseite und das öffentliche Register aller ausgestellten Zertifikate. Es gibt keine Port-Scans und keine Angriffe. Domain und E-Mail-Adresse brauchen wir, um den Bericht zu erstellen und zu senden. Was wir wie lange speichern, steht in der <a href="/#datenschutz">Datenschutzerklärung</a>.</p></section>
</div>
</main>` + pageFooter();
}

/** writes /pruefen/** into OUT and returns the sitemap entries */
export async function buildTools(OUT, posts) {
  const dir = join(OUT, "pruefen");
  const css = await readFile(join(here, "pruefen.css")), js = await readFile(join(here, "pruefen.js"));
  const v = { css: hash10(css), js: hash10(js) };
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  await copyFile(join(here, "pruefen.css"), join(dir, "pruefen.css"));
  await copyFile(join(here, "pruefen.js"), join(dir, "pruefen.js"));
  await writeFile(join(dir, "index.html"), hubPage(v));
  for (const t of TOOLS) {
    await mkdir(join(dir, t.slug), { recursive: true });
    await writeFile(join(dir, t.slug, "index.html"), toolPage(t, posts, v));
  }
  return [{ loc: `${SITE}/pruefen/`, freq: "monthly", prio: "0.8" }, ...TOOLS.map((t) => ({ loc: `${SITE}/pruefen/${t.slug}/`, freq: "monthly", prio: "0.8" }))];
}
