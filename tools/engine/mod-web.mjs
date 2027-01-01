// Nox · engine · module "web": reads a handful of public pages like a visitor and reports what the site gives away:
// software and versions, end of support, known vulnerabilities of script libraries, third parties, cookies, forms, keys left in the page source.
import { host, pool, hit, follow, counts, sortFindings, plural, getJson, uniq, dateCH, apexOf, dns } from "./net.mjs";
const HIJACKED = /(^|\.)(polyfill\.io|bootcss\.com|bootcdn\.net|staticfile\.(org|net))$/i;   // sold in 2024 and used to serve malicious code

const EOL = { PHP: "php", nginx: "nginx", Apache: "apache-http-server", WordPress: "wordpress", Drupal: "drupal", Joomla: "joomla", TYPO3: "typo3", jQuery: "jquery", Bootstrap: "bootstrap", AngularJS: "angularjs", "Vue.js": "vue", React: "react", OpenSSL: "openssl", "Microsoft IIS": "iis", "Node.js": "nodejs", Contao: "contao", Tomcat: "tomcat", "jQuery UI": "jquery-ui" };
const NPM = { jQuery: "jquery", "jQuery UI": "jquery-ui", Bootstrap: "bootstrap", AngularJS: "angular", "Vue.js": "vue", React: "react", Lodash: "lodash", "Moment.js": "moment", Handlebars: "handlebars", Underscore: "underscore", Select2: "select2", TinyMCE: "tinymce", DOMPurify: "dompurify", Axios: "axios", "jQuery Migrate": "jquery-migrate", Swiper: "swiper", Chart_js: "chart.js" };
const LIBS = [[/jquery[.-]ui|jqueryui/i, "jQuery UI"], [/jquery[.-]migrate/i, "jQuery Migrate"], [/(^|[/.-])jquery([.-]|@|\/|$)/i, "jQuery"], [/bootstrap/i, "Bootstrap"], [/angular(js)?([./-]|@|$)/i, "AngularJS"], [/(^|[/.-])vue([.@/-]|$)/i, "Vue.js"],
  [/react(-dom)?([.@/-]|$)/i, "React"], [/lodash/i, "Lodash"], [/moment([.@/-]|$)/i, "Moment.js"], [/handlebars/i, "Handlebars"], [/underscore/i, "Underscore"], [/select2/i, "Select2"], [/tinymce/i, "TinyMCE"], [/purify/i, "DOMPurify"], [/axios/i, "Axios"], [/swiper/i, "Swiper"]];
const BANNER = [[/jQuery (?:JavaScript Library )?v?(\d+\.\d+\.\d+)/, "jQuery"], [/jQuery UI(?: -)? v?(\d+\.\d+\.\d+)/, "jQuery UI"], [/Bootstrap v(\d+\.\d+\.\d+)/, "Bootstrap"], [/AngularJS v(\d+\.\d+\.\d+)/, "AngularJS"], [/Vue\.js v(\d+\.\d+\.\d+)/, "Vue.js"], [/jQuery Migrate(?: -)? v?(\d+\.\d+\.\d+)/, "jQuery Migrate"], [/Swiper (\d+\.\d+\.\d+)/, "Swiper"], [/Select2 (\d+\.\d+\.\d+)/, "Select2"], [/moment(?:\.js)?[^\n]{0,40}?version ?: ?(\d+\.\d+\.\d+)/i, "Moment.js"]];
const THIRD = [[/(google-analytics\.com|googletagmanager\.com|analytics\.google\.com|doubleclick\.net|facebook\.(net|com)|fbcdn\.net|hotjar\.com|clarity\.ms|snap\.licdn\.com|linkedin\.com|tiktok\.com|hs-scripts\.com|hs-analytics\.net|hubspot\.com|bing\.com|twitter\.com|t\.co|pinterest\.com|matomo\.cloud|plausible\.io|mouseflow\.com|segment\.(com|io)|mixpanel\.com|criteo\.(com|net)|taboola\.com|outbrain\.com)$/, "tracking"],
  [/(fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fast\.fonts\.net|use\.fontawesome\.com|kit\.fontawesome\.com)$/, "schriften"], [/(googlesyndication\.com|adservice\.google\.[a-z.]+|amazon-adsystem\.com|adnxs\.com)$/, "werbung"],
  [/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|ajax\.googleapis\.com|code\.jquery\.com|bootstrapcdn\.com|cloudfront\.net|cdn\.shopify\.com|wixstatic\.com|parastorage\.com|squarespace-cdn\.com|website-files\.com|gstatic\.com|jsdelivr\.net|cloudflare\.com|akamaihd\.net|fastly\.net)$/, "cdn"]];
const SECRETS = [[/AKIA[0-9A-Z]{16}/, "AWS-Zugangsschlüssel"], [/sk_live_[0-9a-zA-Z]{20,}/, "Stripe-Geheimschlüssel"], [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, "Privater Schlüssel"], [/xox[baprs]-[0-9A-Za-z-]{20,}/, "Slack-Token"], [/gh[pousr]_[A-Za-z0-9]{36,}/, "GitHub-Token"], [/SG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{30,}/, "SendGrid-Schlüssel"], [/sk-ant-[A-Za-z0-9_-]{30,}|sk-proj-[A-Za-z0-9_-]{30,}/, "KI-API-Schlüssel"]];
const TRACK_COOKIE = /^(_ga|_gid|_gcl_|_fbp|_fbc|_hj|_clck|_clsk|IDE|fr|_uet|hubspotutk|__hs)/i;
const attr = (tag, name) => { const m = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(tag); return m ? (m[1] ?? m[2] ?? m[3] ?? "") : null; };
const ver = (s) => { const m = /(\d+\.\d+(?:\.\d+)?)/.exec(s || ""); return m ? m[1] : null; };
const sevOf = (v) => { const s = String(v?.database_specific?.severity || "").toUpperCase(); return s === "CRITICAL" ? "kritisch" : s === "HIGH" ? "hoch" : s === "MODERATE" || s === "MEDIUM" ? "mittel" : s === "LOW" ? "tief" : null; };
const cmp = (a, b) => { const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); } return 0; };

async function cached(ctx, key, ttl, fn) { const hitc = await ctx.cache?.get(key); if (hitc !== undefined && hitc !== null) return hitc; const v = await fn(); if (v !== null && v !== undefined) await ctx.cache?.set(key, v, ttl); return v; }

export async function run(domain, ctx) {
  const preview = ctx.level === "preview", f = [], add = (x) => f.push(x), tech = new Map();
  const put = (name, version, kind) => { const t = tech.get(name); if (!t) tech.set(name, { name, version: version || null, kind, eol: null, eolState: null, latest: null, vulns: [] }); else if (!t.version && version) t.version = version; };
  const start = await follow(`https://${domain}/`, { body: 300000, timeout: 9000 });
  if (!start.ok || start.status >= 400 || !start.body) {
    add({ id: "w-none", name: "Website erreichbar", status: "info", found: `Unter https://${domain} antwortet keine Website, die sich lesen lässt${start.status ? ` (Status ${start.status})` : ""}.`, why: "Ohne Seite gibt es keinen Inhalt zu prüfen.", fix: "Keine Massnahme nötig, wenn die Domain keine Website hat." });
    return { summary: "Keine lesbare Website gefunden.", counts: counts(f), findings: f, data: { pages: [], cms: null, tech: [], third: [], cookies: [], forms: { total: 0, insecure: 0 }, mixed: 0, legal: { impressum: false, datenschutz: false } } };
  }
  const base = new URL(start.url), site = apexOf(base.hostname).apex, mine = (h) => h === base.hostname || h.endsWith(`.${site}`) || h === site;
  // more pages of the same site
  const links = []; for (const m of start.body.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"'#]+)["']/gi)) { try { const u = new URL(m[1], base); if (u.hostname === base.hostname && /^https?:$/.test(u.protocol) && !/\.(pdf|jpe?g|png|gif|svg|webp|zip|docx?|xlsx?|pptx?|mp4|mp3|ics|xml|css|js)$/i.test(u.pathname)) links.push(u.origin + u.pathname); } catch { /* skip */ } }
  const want = uniq(links).filter((u) => u !== base.origin + base.pathname), key = (u) => (/(kontakt|contact|login|anmeld|shop|impressum|datenschutz|privacy|about|ueber|konto|account|cart|warenkorb)/i.test(u) ? 0 : 1) + u.split("/").length / 100;
  const more = (await pool(want.sort((a, b) => key(a) - key(b)).slice(0, preview ? 3 : 11), 4, (u) => hit(u, { body: 200000, timeout: 7000 }))).filter((p) => p && p.ok && p.status < 400 && p.body);
  const pagesRaw = [{ url: start.url, status: start.status, body: start.body, headers: start.headers }, ...more];
  const ttl = (b) => { const m = /<title[^>]*>([^<]{1,200})/i.exec(b); return m ? m[1].replace(/&amp;/g, "&").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim().slice(0, 80) : null; };
  const html = pagesRaw.map((p) => p.body).join("\n");

  // server and language
  for (const p of pagesRaw) { const h = p.headers; if (!h) continue; const srv = h.get("server") || "", pb = h.get("x-powered-by") || "";
    if (/nginx/i.test(srv)) put("nginx", ver(srv), "server"); if (/apache/i.test(srv)) put("Apache", ver(srv.replace(/.*apache\/?/i, "")), "server"); if (/microsoft-iis/i.test(srv)) put("Microsoft IIS", ver(srv), "server"); if (/litespeed/i.test(srv)) put("LiteSpeed", null, "server");
    if (/cloudflare/i.test(srv)) put("Cloudflare", null, "andere"); const ossl = /openssl\/(\d+\.\d+\.\d+[a-z]?)/i.exec(srv); if (ossl) put("OpenSSL", ossl[1], "server");
    const php = /php\/(\d+\.\d+(\.\d+)?)/i.exec(`${pb} ${srv}`); if (php) put("PHP", php[1], "sprache"); if (/asp\.net/i.test(pb)) put("ASP.NET", ver(h.get("x-aspnet-version") || ""), "sprache"); if (/express/i.test(pb)) put("Express", null, "server"); }
  // content management
  const gen = (/<meta[^>]+name=["']generator["'][^>]*>/i.exec(html) || [""])[0], genC = attr(gen, "content") || "";
  let cms = null; const is = (n, v) => { cms = cms || n; put(n, v, "cms"); };
  if (/wordpress/i.test(genC) || /\/wp-(content|includes)\//i.test(html)) is("WordPress", /wordpress/i.test(genC) ? ver(genC) : null);
  if (/joomla/i.test(genC) || /\/media\/jui\//i.test(html)) is("Joomla", null); if (/typo3/i.test(genC) || /\/typo3(conf|temp)\//i.test(html)) is("TYPO3", ver(genC));
  if (/drupal/i.test(genC) || /\/sites\/default\/files\//i.test(html)) is("Drupal", ver(genC)); if (/contao/i.test(genC)) is("Contao", null); if (/cdn\.shopify\.com/i.test(html)) is("Shopify", null);
  if (/wixstatic\.com|wix\.com/i.test(html)) is("Wix", null); if (/squarespace/i.test(html) && /static1\.squarespace\.com/i.test(html)) is("Squarespace", null); if (/data-wf-(site|page)=/i.test(html)) is("Webflow", null); if (/jimdo/i.test(genC) || /jimstatic\.com/i.test(html)) is("Jimdo", null);
  if (/prestashop/i.test(genC)) is("PrestaShop", null); if (/magento|mage\/cookies/i.test(html) && /static\/version/i.test(html)) is("Magento", null); if (/woocommerce/i.test(html)) put("WooCommerce", ver((/woocommerce[^"']*?ver=(\d+\.\d+(\.\d+)?)/i.exec(html) || [])[1]), "andere");
  if (cms === "WordPress" && !tech.get("WordPress").version) { const feed = await hit(`${base.origin}/feed/`, { body: 3000, timeout: 6000 }); const g = /wordpress\.org\/\?v=(\d+\.\d+(\.\d+)?)/i.exec(feed.body || ""); if (g) tech.get("WordPress").version = g[1]; }
  const plugins = new Map(); for (const m of html.matchAll(/\/wp-content\/plugins\/([a-z0-9_-]+)\/[^"'\s>]*?(?:[?&]ver=(\d+(?:\.\d+){1,3}))?["'\s>]/gi)) if (!plugins.has(m[1]) || m[2]) plugins.set(m[1], m[2] || plugins.get(m[1]) || null);

  // scripts, styles, other embedded hosts
  const third = new Map(), scripts = [], scriptHosts = new Set(), shown = html.replace(/<!--[\s\S]*?-->/g, ""); let mixed = 0, noSri = 0;   // what sits in a comment is never loaded
  const seenHost = (u, tagHasSri, isScript) => { let x; try { x = new URL(u, base); } catch { return; } if (!/^https?:$/.test(x.protocol)) return; if (x.protocol === "http:" && base.protocol === "https:") mixed++;
    if (mine(x.hostname)) return; if (isScript) scriptHosts.add(x.hostname); const kind = (THIRD.find(([re]) => re.test(x.hostname)) || [, "andere"])[1], cur = third.get(x.hostname); if (isScript && !tagHasSri && kind === "cdn") noSri++;
    third.set(x.hostname, { host: x.hostname, kind, sri: isScript ? (cur?.sri === false ? false : !!tagHasSri) : cur?.sri ?? null }); };
  for (const m of shown.matchAll(/<script\b([^>]*)>/gi)) { const src = attr(m[1], "src"); if (!src) continue; scripts.push(src); seenHost(src, attr(m[1], "integrity"), true);
    const lib = LIBS.find(([re]) => re.test(src.split("?")[0].split("/").slice(-3).join("/"))); if (lib) put(lib[1], ver((/(?:@|[/-]v?)(\d+\.\d+\.\d+)/.exec(src.split("?")[0]) || [])[1]) || (lib[1] !== "Bootstrap" && cms !== "WordPress" ? ver((/[?&]ver=(\d+\.\d+\.\d+)/.exec(src) || [])[1]) : null), "js"); }
  for (const m of shown.matchAll(/<link\b([^>]*)>/gi)) { const href = attr(m[1], "href"); if (href && /stylesheet|preload|preconnect|dns-prefetch/i.test(attr(m[1], "rel") || "")) seenHost(href, true, false); }
  for (const m of shown.matchAll(/<(?:img|iframe|source|video|audio|embed)\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/gi)) seenHost(m[1], true, false);
  // versions that are only written inside the file
  const blind = uniq(scripts.map((s) => { try { return new URL(s, base); } catch { return null; } }).filter((u) => u && mine(u.hostname) && LIBS.some(([re, n]) => re.test(u.pathname) && !tech.get(n)?.version)).map((u) => u.toString())).slice(0, preview ? 3 : 8);
  for (const r of await pool(blind, 4, (u) => hit(u, { body: 2500, timeout: 5000 }))) { if (!r?.body) continue; for (const [re, n] of BANNER) { const m = re.exec(r.body); if (m) { put(n, m[1], "js"); break; } } }

  // end of support and known vulnerabilities
  const list = [...tech.values()];
  await pool(list.filter((t) => EOL[t.name] && t.version), 4, async (t) => {
    const cyc = await cached(ctx, `eol:${EOL[t.name]}`, 86400, async () => { const r = await getJson(`https://endoflife.date/api/${EOL[t.name]}.json`, { timeout: 8000 }); return Array.isArray(r.json) ? r.json.slice(0, 60).map((c) => ({ cycle: String(c.cycle), eol: c.eol, latest: c.latest || null })) : null; });
    if (!cyc) return; const p = t.version.split("."), c = cyc.find((x) => x.cycle === `${p[0]}.${p[1]}`) || cyc.find((x) => x.cycle === p[0]); t.latest = cyc[0]?.latest || null;
    if (!c) return; if (c.eol === true) { t.eolState = "abgelaufen"; return; } if (!c.eol) { t.eolState = "ok"; return; }
    t.eol = String(c.eol); const days = (Date.parse(c.eol) - Date.now()) / 864e5; t.eolState = days < 0 ? "abgelaufen" : days < 180 ? "bald" : "ok";
  });
  const q = list.filter((t) => NPM[t.name] && t.version && t.version.split(".").length === 3);
  if (q.length) {
    const batch = await getJson("https://api.osv.dev/v1/querybatch", { method: "POST", body: { queries: q.map((t) => ({ package: { name: NPM[t.name], ecosystem: "npm" }, version: t.version })) }, timeout: 9000 });
    const ids = (batch.json?.results || []).map((r) => (r.vulns || []).map((v) => v.id));
    await pool(q.map((t, i) => ({ t, ids: (ids[i] || []).slice(0, 6) })), 3, async ({ t, ids: vi }) => { for (const id of vi) {
      const v = await cached(ctx, `osv:${id}`, 7 * 86400, async () => { const r = await getJson(`https://api.osv.dev/v1/vulns/${id}`, { timeout: 7000 }); return r.json ? { id: (r.json.aliases || []).find((a) => /^CVE-/.test(a)) || r.json.id, sev: sevOf(r.json), summary: String(r.json.summary || "").slice(0, 140) } : null; });
      if (v) t.vulns.push(v); } });
  }

  // findings
  for (const t of list) {
    const v = `${t.name} ${t.version || ""}`.trim();
    if (t.eolState === "abgelaufen") add({ id: `w-eol-${t.name}`, name: `${t.name} ohne Sicherheitsupdates`, status: "fail", found: `${v} wird vom Hersteller nicht mehr gepflegt${t.eol ? ` (Support-Ende ${dateCH(t.eol)})` : ""}.`, why: "Neue Sicherheitslücken in dieser Version werden nicht mehr geschlossen. Solche Systeme werden automatisiert gesucht und angegriffen.", fix: `Auf eine unterstützte Version aktualisieren${t.latest ? ` (aktuell ${t.latest})` : ""} und die Anwendung danach testen. Manche Linux-Distributionen pflegen alte Versionen selbst weiter: In dem Fall den Patch-Stand beim Hoster bestätigen lassen.` });
    else if (t.eolState === "bald") add({ id: `w-eol-${t.name}`, name: `${t.name}: Support endet bald`, status: "warn", found: `Für ${v} endet der Support am ${dateCH(t.eol)}.`, why: "Danach gibt es keine Sicherheitsupdates mehr.", fix: `Die Umstellung auf eine neuere Version jetzt einplanen${t.latest ? ` (aktuell ${t.latest})` : ""}.` });
    if (t.vulns.length) { const high = t.vulns.some((x) => x.sev === "kritisch" || x.sev === "hoch");
      add({ id: `w-vuln-${t.name}`, name: `${t.name} mit bekannten Schwachstellen`, status: high ? "fail" : "warn", found: `Für ${v} sind ${plural(t.vulns.length, "Schwachstelle", "Schwachstellen")} bekannt: ${t.vulns.slice(0, 4).map((x) => `${x.id}${x.sev ? ` (${x.sev})` : ""}`).join(", ")}.`, why: "Bekannte Lücken in Skript-Bibliotheken lassen sich für Angriffe auf Besucher nutzen, etwa um fremden Code in die Seite einzuschleusen.", fix: `${t.name} auf die aktuelle Version bringen${t.latest ? ` (${t.latest})` : ""}. Bei einem CMS geschieht das meist über ein Update von Theme oder Plugin.`, refs: t.vulns.map((x) => x.id) }); }
    if (t.name === "WordPress" && t.version && t.latest && t.eolState !== "abgelaufen" && cmp(t.version.split(".").slice(0, 2).join("."), t.latest.split(".").slice(0, 2).join(".")) < 0) add({ id: "w-wp-old", name: "WordPress nicht aktuell", status: "warn", found: `WordPress ${t.version} ist im Einsatz, aktuell ist ${t.latest}.`, why: "WordPress erhält Sicherheitsupdates verlässlich nur in der neuesten Hauptversion.", fix: "WordPress, Themes und Plugins aktualisieren und automatische Updates einschalten." });
  }
  const secrets = []; for (const [re, label] of SECRETS) { const m = re.exec(html); if (m) secrets.push(`${label} (${m[0].slice(0, 6)}…)`); }
  if (secrets.length) add({ id: "w-secret", name: "Geheime Schlüssel im Quelltext", status: "fail", found: `Im öffentlichen Quelltext der Seite steht: ${secrets.join(", ")}.`, why: "Jeder Besucher kann diese Schlüssel kopieren und damit auf Ihre Dienste zugreifen oder Kosten verursachen.", fix: "Die Schlüssel sofort beim Anbieter sperren und neue erzeugen. Geheime Schlüssel gehören auf den Server, nie in die Seite." });
  const forms = { total: 0, insecure: 0 }; for (const m of html.matchAll(/<form\b([^>]*)>/gi)) { forms.total++; if (/^http:\/\//i.test(attr(m[1], "action") || "")) forms.insecure++; }
  if (forms.insecure) add({ id: "w-form", name: "Formulare senden verschlüsselt", status: "fail", found: `${plural(forms.insecure, "Formular sendet", "Formulare senden")} die Eingaben unverschlüsselt (http://).`, why: "Eingaben wie Namen, E-Mail-Adressen oder Passwörter lassen sich im Netz mitlesen.", fix: "Das Ziel des Formulars auf https:// umstellen." });
  if (mixed) add({ id: "w-mixed", name: "Keine gemischten Inhalte", status: "warn", found: `${plural(mixed, "Inhalt wird", "Inhalte werden")} über unverschlüsseltes HTTP eingebunden.`, why: "Browser blockieren solche Inhalte oder zeigen die Seite als «nicht sicher».", fix: "Alle eingebundenen Adressen auf https:// umstellen." });
  const th = [...third.values()], trackers = th.filter((t) => t.kind === "tracking" || t.kind === "werbung"), fonts = th.filter((t) => /fonts\.(googleapis|gstatic)\.com/.test(t.host));
  // scripts from addresses that were taken over or no longer exist: whoever owns the address decides what runs on the page
  const badCdn = [...scriptHosts].filter((h) => HIJACKED.test(h)), goneCdn = (await pool([...scriptHosts].filter((h) => !HIJACKED.test(h)).slice(0, 25), 8, async (h) => ((await dns(h, "A")).status === 3 && (await dns(h, "AAAA")).status === 3 ? h : null))).filter(Boolean);
  if (badCdn.length) add({ id: "w-cdn-bad", name: "Skript von übernommener Adresse", status: "fail", found: `Die Seite lädt Skripte von ${badCdn.join(", ")}. Diese Adresse wurde 2024 von Dritten übernommen und hat Schadcode ausgeliefert.`, why: "Ein fremdes Skript kann alles, was Ihre Seite kann: Eingaben mitlesen, Besucher umleiten, Inhalte ändern.", fix: "Die Einbindung sofort entfernen. Moderne Browser brauchen diese Datei nicht mehr; sonst die Datei selbst ausliefern." });
  if (goneCdn.length) add({ id: "w-cdn-gone", name: "Skript von nicht mehr vorhandener Adresse", status: "fail", found: `Die Seite lädt Skripte von ${goneCdn.join(", ")}. Diese Adresse gibt es im DNS nicht mehr.`, why: "Wer die Adresse neu registriert, liefert eigenen Code an alle Ihre Besucher aus.", fix: "Die Einbindung entfernen oder die Datei selbst ausliefern." });
  if (noSri) add({ id: "w-sri", name: "Fremde Skripte mit Prüfsumme", status: "info", found: `${plural(noSri, "Skript von einem fremden CDN wird", "Skripte von fremden CDNs werden")} ohne Prüfsumme (SRI) geladen.`, why: "Wird das CDN manipuliert, läuft fremder Code auf Ihrer Seite. Mit einer Prüfsumme lädt der Browser nur die erwartete Datei.", fix: "Das integrity-Attribut ergänzen oder die Dateien selbst ausliefern." });
  if (trackers.length) add({ id: "w-track", name: "Tracking- und Werbedienste", status: "info", found: `Im Quelltext eingebunden: ${trackers.slice(0, 8).map((t) => t.host).join(", ")}.`, why: "Nach revDSG und DSGVO brauchen solche Dienste in der Regel eine Information in der Datenschutzerklärung, in der EU zusätzlich eine Einwilligung vor dem Laden.", fix: "Prüfen, ob die Dienste erst nach der Einwilligung laden und in der Datenschutzerklärung stehen." });
  if (fonts.length) add({ id: "w-fonts", name: "Schriften von Google-Servern", status: "info", found: "Die Seite lädt Schriften direkt von Google. Dabei geht die IP-Adresse jedes Besuchers an Google.", why: "In Deutschland wurde das ohne Einwilligung bereits abgemahnt.", fix: "Die Schriftdateien selbst ausliefern. Das ist in wenigen Minuten erledigt und macht die Seite schneller." });
  const cookies = (start.cookiesAll || []).map((c) => ({ name: c.split("=")[0].trim().slice(0, 40), secure: /;\s*secure/i.test(c), httpOnly: /;\s*httponly/i.test(c), sameSite: (/;\s*samesite=(\w+)/i.exec(c) || [, null])[1] })), tc = cookies.filter((c) => TRACK_COOKIE.test(c.name));
  if (tc.length) add({ id: "w-cookie", name: "Tracking-Cookies ohne Einwilligung", status: "warn", found: `Schon beim ersten Aufruf gesetzt: ${tc.map((c) => c.name).join(", ")}.`, why: "Tracking-Cookies vor einer Einwilligung sind in der EU unzulässig und führen zu Beschwerden.", fix: "Die Cookies erst nach der Einwilligung setzen." });
  const legal = { impressum: /href=["'][^"']*(impressum|imprint|legal-notice)/i.test(html), datenschutz: /href=["'][^"']*(datenschutz|privacy|datenschutzerkl)/i.test(html) };
  if (!legal.impressum || !legal.datenschutz) add({ id: "w-legal", name: "Impressum und Datenschutzerklärung verlinkt", status: "info", found: `Auf den gelesenen Seiten fehlt ein Link zu: ${[!legal.impressum && "Impressum", !legal.datenschutz && "Datenschutzerklärung"].filter(Boolean).join(" und ")}.`, why: "Beides ist in der Schweiz, in Deutschland und Österreich für geschäftliche Websites vorgeschrieben.", fix: "Die Seiten im Fuss jeder Seite verlinken." });
  if (plugins.size) add({ id: "w-plugins", name: "Erkannte WordPress-Plugins", status: "info", found: `${plural(plugins.size, "Plugin", "Plugins")} von aussen erkennbar: ${[...plugins].slice(0, 12).map(([n, v]) => (v ? `${n} ${v}` : n)).join(", ")}.`, why: "Plugins sind der häufigste Einstieg bei WordPress. Jedes erkennbare Plugin lässt sich gezielt auf bekannte Lücken prüfen.", fix: "Plugins aktuell halten und nicht genutzte löschen, nicht nur deaktivieren." });
  if (!f.some((x) => x.status === "fail" || x.status === "warn")) add({ id: "w-ok", name: "Website ohne Auffälligkeiten", status: "ok", found: `${plural(pagesRaw.length, "Seite", "Seiten")} gelesen, ${plural(list.length, "Software-Baustein", "Software-Bausteine")} erkannt, nichts mit Handlungsbedarf.`, why: "Es wurde keine Software ohne Support und keine Bibliothek mit bekannten Schwachstellen gefunden.", fix: "Keine Massnahme nötig." });
  const findings = sortFindings(f), bad = list.filter((t) => t.eolState === "abgelaufen" || t.vulns.length).length;
  return { summary: `${plural(pagesRaw.length, "Seite", "Seiten")} gelesen, ${plural(list.length, "Software-Baustein", "Software-Bausteine")} erkannt${bad ? `, ${bad} mit Handlungsbedarf` : ""}.`, counts: counts(findings), findings,
    data: { pages: pagesRaw.map((p) => ({ url: p.url, status: p.status, title: ttl(p.body) })), cms, tech: list, plugins: [...plugins].map(([name, version]) => ({ name, version })), third: th.sort((a, b) => a.kind.localeCompare(b.kind)).slice(0, 40), cookies, forms, mixed, legal } };
}
