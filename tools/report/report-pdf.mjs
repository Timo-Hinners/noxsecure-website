// Nox Sicherheitsbericht als PDF, auf dem Server gezeichnet. Aufbau, Masse und Farben 1:1 wie die Dokumentvorlage
// (noxbuild/src/report.js und docs.js): Titelseite mit Note, danach nummerierte Abschnitte. Alle Masse in px auf 794 × 1123, 1 px = 0.75 pt.
// reportPdf(lib, fontkit, fonts, result) → Uint8Array · fonts = [400, 500, 600] als TTF-Bytes
// result: { domain, at, letter, score, parts, findings, checks } wie bisher, dazu optional
//   title      ersetzt «Sicherheitsbericht» in den Kopfangaben (z. B. «Vollbericht»)
//   extras     Zusatzabschnitte nach den Bereichen und vor «Methode», je { title, lead?, facts?, table?, findings?, code?, note? }
//   notChecked ersetzt den Satz «Nicht geprüft» im Abschnitt Methode
// Ohne title und extras ist das PDF unverändert.
const MARK = "M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z";
const WHERE = {
  dnssec: "DNS-Einstellungen beim Domain-Anbieter (z. B. Hostpoint, Infomaniak, Cloudflare), Punkt DNSSEC.",
  caa: "DNS-Verwaltung beim DNS-Anbieter: neuer Eintrag vom Typ CAA auf der Hauptdomain.",
  ns: "Beim Registrar der Domain unter «Nameserver».",
  spf: "DNS-Verwaltung: TXT-Eintrag auf der Hauptdomain, der mit v=spf1 beginnt. Alle Absender einbeziehen: Mailanbieter, Newsletter-Tool, Webshop, Buchhaltung.",
  spfall: "Derselbe TXT-Eintrag (v=spf1 …), letztes Wort. Erst auf -all stellen, wenn alle Absender eingetragen sind.",
  spfptr: "Derselbe TXT-Eintrag: ptr streichen und lange include-Ketten des Mailanbieters prüfen.",
  dmarc: "DNS-Verwaltung: TXT-Eintrag unter _dmarc.<Domain>.",
  dmarcpol: "TXT-Eintrag _dmarc.<Domain>, Wert p=. Vorher die DMARC-Berichte ansehen, ob alle echten Absender durchkommen.",
  dmarcpct: "TXT-Eintrag _dmarc.<Domain>, Wert pct=.",
  dmarcrua: "TXT-Eintrag _dmarc.<Domain>: rua=mailto: mit einer Adresse oder einem DMARC-Dienst ergänzen.",
  dkim: "Admin-Bereich des Mailanbieters, z. B. Microsoft 365 (Defender, DKIM) oder Google Workspace (Authentifizierung). Dort wird der DNS-Eintrag angezeigt.",
  mtasts: "DNS-Eintrag _mta-sts plus eine kleine Datei unter mta-sts.<Domain>. Viele Mailanbieter haben eine Anleitung.",
  tlsrpt: "DNS-Verwaltung: TXT-Eintrag unter _smtp._tls.<Domain>.",
  https: "Hosting-Panel unter SSL/TLS oder Let's Encrypt. Bei eigenem Server: Zertifikat am Webserver oder Reverse-Proxy.",
  redirect: "Hosting-Panel («HTTPS erzwingen»), Apache .htaccess oder nginx server-Block für Port 80.",
  certexp: "Hosting-Panel oder Server: automatische Erneuerung (z. B. certbot) und deren Protokoll prüfen.",
  www: "DNS-Eintrag für www und Zertifikat für www.<Domain> im Hosting-Panel.",
  hsts: "Webserver oder CDN: Apache «Header set», nginx «add_header», im CMS über ein Sicherheits-Plugin.",
  csp: "Webserver, CDN oder CMS-Plugin. Zuerst im Modus Content-Security-Policy-Report-Only testen.",
  frames: "Webserver, CDN oder CMS-Plugin: X-Frame-Options oder frame-ancestors in der CSP.",
  nosniff: "Webserver, CDN oder CMS-Plugin: Header X-Content-Type-Options.",
  referrer: "Webserver, CDN oder CMS-Plugin: Header Referrer-Policy.",
  perm: "Webserver, CDN oder CMS-Plugin: Header Permissions-Policy.",
  cksecure: "Die Anwendung, die das Cookie setzt (Name im Befund). Bei PHP: session.cookie_secure; sonst Einstellungen von CMS oder Framework.",
  ckhttp: "Die Anwendung, die das Cookie setzt. Bei PHP: session.cookie_httponly; sonst Einstellungen von CMS oder Framework.",
  dirlist: "Webserver: Apache «Options -Indexes», nginx «autoindex off», oder eine fehlende index-Datei im Webverzeichnis.",
  sectxt: "Datei im Webverzeichnis unter /.well-known/security.txt anlegen.",
  srvver: "Webserver: nginx «server_tokens off», Apache «ServerTokens Prod» und «ServerSignature Off».",
  powered: "PHP: expose_php = Off in der php.ini. IIS und ASP.NET: Header in der web.config entfernen.",
  phpeol: "Hosting-Panel unter PHP-Version, oder beim Hoster bzw. der Agentur nachfragen. Vor dem Wechsel die Website testen.",
  generator: "Einstellungen des CMS oder des Themes, bei WordPress oft über ein Plugin. Das CMS selbst aktuell halten.",
};
const ORDER = { fail: 0, warn: 1, info: 2, ok: 3 }, CATS = ["web", "tls", "mail", "dns", "leak", "soft"];
const CAT_NAME = { web: "Website-Sicherheit", tls: "Verschlüsselung", mail: "E-Mail", dns: "DNS", leak: "Offenlegung", soft: "Software" };
const GRADE = { A: "#1d8a4e", B: "#4f8a1c", C: "#a87700", D: "#cc6116", E: "#c4461b", F: "#b8261b" };
const ST = { fail: ["Handeln", "#c4291c"], warn: ["Verbessern", "#a86400"], info: ["Hinweis", "#3a6db3"], ok: ["In Ordnung", "#1d8a4e"] };
const INK = "#0b0d0e", GREY = "#666c73", LINE = "#d9dadb";
const PW = 794, PH = 1123, PAD = 56, K = 0.75, COL = (PW - 2 * PAD + 16) / 12, colX = (n) => PAD + n * COL;
const verdict = (s) => (s >= 900 ? "Sehr gut geschützt" : s >= 800 ? "Gut geschützt, mit einzelnen Lücken" : s >= 700 ? "Solide Basis, klarer Handlungsbedarf" : s >= 600 ? "Deutlicher Handlungsbedarf" : "Dringender Handlungsbedarf");
const join = (a) => a.join(", ").replace(/, ([^,]*)$/, " und $1");

export async function reportPdf({ PDFDocument, rgb, setCharacterSpacing }, fontkit, fonts, r) {
  const pdf = await PDFDocument.create(); pdf.registerFontkit(fontkit);
  const feat = { kern: false, liga: false, calt: false }, F = {};
  for (const [i, w] of [400, 500, 600].entries()) F[w] = await pdf.embedFont(fonts[i], { features: feat });
  const known = new Set(F[400].getCharacterSet());
  // text from outside (page titles, DNS values) can hold anything: what the font lacks is replaced or dropped, never drawn
  const SUB = { "\u2192": "->", "\u2190": "<-", "\u21d2": "=>", "\u2713": "", "\u2714": "", "\u2022": "\u00b7", "\u201c": "\u00ab", "\u201d": "\u00bb", "\u201e": "\u00ab", "\u2018": "'", "\u2019": "'", "\u2026": "...", "\u2013": "-", "\u2014": "-", "\u2212": "-", "\u00d7": "x" };
  const safe = (t) => {
    let o = "", cut = false;
    for (const c of String(t ?? "").replace(/\s+/g, " ")) {
      if (known.has(c.codePointAt(0))) { o += c; continue; }
      cut = true;
      if (SUB[c] !== undefined) { o += [...SUB[c]].filter((d) => known.has(d.codePointAt(0))).join(""); continue; }
      for (const d of c.normalize("NFKD")) if (d !== c && known.has(d.codePointAt(0)) && !/\p{M}/u.test(d)) o += d;
    }
    return cut ? o.replace(/ {2,}/g, " ") : o;
  };
  const mix = (hex, a = 1) => { const n = parseInt(hex.slice(1), 16); return rgb(...[n >> 16, (n >> 8) & 255, n & 255].map((v) => (v * a + 255 * (1 - a)) / 255)); };
  const WC = { 400: new Map(), 500: new Map(), 600: new Map() };   // text → advance at size 1000; pdf-lib computes total × (size / 1000), so this is the same number
  const width = (t, s, w, ls = 0) => { let v = WC[w].get(t); if (v === undefined) WC[w].set(t, (v = F[w].widthOfTextAtSize(t, 1000))); return v * (s / 1000) + ls * s * t.length; };
  let pg;
  const text = (t, x, top, { s = 12, w = 400, c = INK, lh = 1.5, ls = 0, right = false } = {}) => {
    t = safe(t); if (right) x -= width(t, s, w, ls);
    if (ls) pg.pushOperators(setCharacterSpacing(ls * s * K));
    pg.drawText(t, { x: x * K, y: (PH - (top + (lh * s) / 2 + 0.3638 * s)) * K, size: s * K, font: F[w], color: mix(c) });
    if (ls) pg.pushOperators(setCharacterSpacing(0));
  };
  const rect = (x, y, w, h, c, a = 1) => pg.drawRectangle({ x: x * K, y: (PH - y - h) * K, width: w * K, height: h * K, color: mix(c, a) });
  const round = (x, y, w, h, q, c, a) => pg.drawSvgPath(`M${q} 0H${w - q}A${q} ${q} 0 0 1 ${w} ${q}V${h - q}A${q} ${q} 0 0 1 ${w - q} ${h}H${q}A${q} ${q} 0 0 1 0 ${h - q}V${q}A${q} ${q} 0 0 1 ${q} 0Z`, { x: x * K, y: (PH - y) * K, scale: K, color: mix(c, a), borderWidth: 0 });
  const rule = (x, y, w) => rect(x, y, w, 1, LINE);

  // runs [[text, weight, colour], …] → lines of positioned pieces
  const wrap = (runs, s, max) => {
    const lines = [[]]; let x = 0;
    const put = (t, w, c) => { const l = lines[lines.length - 1], p = l[l.length - 1], tw = width(t, s, w); if (p && p.w === w && p.c === c) p.t += t; else l.push({ t, w, c, x }); x += tw; };
    for (const [raw, w = 400, c = INK] of runs) for (let tok of safe(raw).match(/ |[^ ]+/g) || []) {
      if (tok === " ") { if (x) put(" ", w, c); continue; }
      for (const part of tok.match(/[^-\/]+[-\/]*|[-\/]+/g)) {
        let t = part;
        if (x && x + width(t, s, w) > max) { lines.push([]); x = 0; }
        while (width(t, s, w) > max) { let n = t.length - 1; while (n > 1 && width(t.slice(0, n), s, w) > max) n--; put(t.slice(0, n), w, c); lines.push([]); x = 0; t = t.slice(n); }
        put(t, w, c);
      }
    }
    return lines;
  };
  const drawLines = (lines, x, y, s, lh) => lines.forEach((l, i) => l.forEach((p) => text(p.t, x + p.x, y + i * s * lh, { s, w: p.w, c: p.c, lh })));
  const para = (runs, s, max, lh) => { const L = wrap(runs, s, max); return { h: L.length * s * lh, draw: (x, y) => drawLines(L, x, y, s, lh) }; };
  const chipW = (st) => width(ST[st][0], 12, 600) + 14;
  const chip = (st, x, y, right = false) => { const w = chipW(st); if (right) x -= w; round(x, y, w, 20, 4, ST[st][1], 0.12); text(ST[st][0], x + 7, y + 1, { w: 600, c: ST[st][1] }); return w; };

  // ── data
  const dom = r.domain, date = new Date(r.at).toLocaleDateString("de-CH", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Zurich" }), f = r.findings;
  const own = (t) => String(t || "").replace(/<domain>/gi, dom), by = (x, y) => ORDER[x.status] - ORDER[y.status] || (y.weight || 0) - (x.weight || 0);
  const todo = r.checks.filter((c) => c.status === "fail" || c.status === "warn").sort(by);
  const cats = CATS.map((id) => {
    const all = r.checks.filter((c) => c.cat === id); if (!all.length) return null;
    const passed = all.filter((c) => c.status === "ok").length, total = all.filter((c) => c.status !== "info" || (c.weight || 0) > 0).length;
    return { id, name: CAT_NAME[id], all: all.sort(by), passed, total, score: (r.parts || []).find((p) => p.id === id)?.score, st: passed >= total ? "ok" : passed * 2 >= total ? "warn" : "fail" };
  }).filter(Boolean);

  // ── list items: {h(first), draw(x, y, first)}; rows after the first carry a hairline on top
  const LX = colX(4), LW = PW - PAD - LX;
  const P = (label, t) => { const p = para([[label, 500], [" " + t]], 14, LW, 1.6); return { h: () => p.h + 10, draw: p.draw }; };
  const row = (pad, inner) => ({ h: (first) => (first ? 0 : pad + 1) + inner.h + pad, draw: (x, y, first) => { if (!first) { rule(x, y, LW); y += pad + 1; } inner.draw(x, y); } });
  const stack = (parts, gap = []) => ({ h: parts.reduce((s, p, i) => s + p.h + (gap[i] || 0), 0), draw: (x, y) => parts.forEach((p, i) => { y += gap[i] || 0; p.draw(x, y); y += p.h; }) });
  const finding = (c) => {
    if (c.status === "ok" || !c.weight) { const p = para([[c.name + ".", 500], [" " + own(c.found), 400, GREY]], 12, LW - 24, 1.5); return row(5, { h: p.h, draw: (x, y) => { round(x, y + 5, 8, 8, 2, ST[c.status][1], 1); p.draw(x + 24, y); } }); }
    const w = LW - 104, body = stack([para([[c.name, 500]], 13, w, 1.5), para([[own(c.found), 400, GREY]], 12, w, 1.5), para([["Massnahme.", 600], [" " + own(c.fix)]], 12, w, 1.5), ...(WHERE[c.id] ? [para([["Wo suchen.", 600], [" " + own(WHERE[c.id])]], 12, w, 1.5)] : [])], [0, 0, 3, 3]);
    return row(9, { h: body.h, draw: (x, y) => { body.draw(x, y); chip(c.status, x + LW, y, true); } });
  };
  // ── Zusatzabschnitte (extras): Einleitung, Kennzahlen, Tabelle über die ganze Breite, Befunde, Einträge zum Kopieren, Hinweis
  const TOP = 139, BOTTOM = PH - PAD - 18 - 28, FW = PW - 2 * PAD, CAP = BOTTOM - TOP - 26 - 20;
  const arr = (v) => (Array.isArray(v) ? v : []);
  const clip = (t, n) => { t = String(t ?? "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t; };
  const fit = (t, max, s = 12, w = 400) => { t = safe(t); if (width(t, s, w) <= max) return t; let lo = 0, hi = t.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (width(t.slice(0, m).trimEnd() + "…", s, w) <= max) lo = m; else hi = m - 1; } return t.slice(0, lo).trimEnd() + "…"; };
  const chunks = (L, n) => { const o = []; for (let i = 0; i < L.length; i += n) o.push(L.slice(i, i + n)); return o; };
  const block = (L, s, lh) => ({ h: L.length * s * lh, draw: (x, y) => drawLines(L, x, y, s, lh) });
  const gap = (g) => ({ spacer: true, h: (first) => (first ? 0 : g), draw: () => {} });
  // a value to copy (DNS record): own box, broken at spaces where there are any, otherwise after ; , : / = or anywhere
  const CS = 11.5, CLH = 1.55, CLS = 0.012, cw = (t) => width(t, CS, 400, CLS);
  const codeLines = (v, max) => {
    const out = []; let cur = "";
    for (let t of safe(v).match(/[^ ]+ ?/g) || []) {
      if (cur && cw((cur + t).trimEnd()) > max) { out.push(cur.trimEnd()); cur = ""; }
      while (cw(t.trimEnd()) > max) {
        let lo = 1, hi = t.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (cw(t.slice(0, m)) <= max) lo = m; else hi = m - 1; }
        for (let k = lo; k > lo - 12 && k > lo * 0.6; k--) if (";,:/=&?".includes(t[k - 1])) { lo = k; break; }
        out.push(t.slice(0, lo)); t = t.slice(lo);
      }
      cur += t;
    }
    if (cur.trim() || !out.length) out.push(cur.trimEnd());
    return out;
  };
  const codeBoxes = (k, w) => {   // a very long value continues in further boxes, so no box is taller than a page
    const label = clip(k?.label, 120), rows = String(k?.value ?? "").slice(0, 4000).split(/\r?\n/).slice(0, 60).filter((ln) => ln.trim()), L = (rows.length ? rows : [""]).flatMap((ln) => codeLines(clip(ln, 4000), w - 24));   // a file to copy keeps its lines
    return chunks(L, 36).map((ls, i) => {
      const lab = i === 0 && label ? wrap([[label, 500, GREY]], 11, w - 24) : [], lh = lab.length * 16.5 + (lab.length ? 3 : 0), h = 9 + lh + ls.length * CS * CLH + 9;
      return { h, draw: (x, y) => { rect(x, y, w, h, INK, 0.045); drawLines(lab, x + 12, y + 9, 11, 1.5); ls.forEach((l, j) => text(l, x + 12, y + 9 + lh + j * CS * CLH, { s: CS, lh: CLH, ls: CLS })); } };
    });
  };
  const xfinding = (c) => {
    const st = ST[c.status] ? c.status : "info", name = clip(c.name, 160) || "Befund", host = clip(c.host, 200), found = clip(c.found, 700), why = clip(c.why, 700), fix = clip(c.fix, 700);
    const refs = arr(c.refs).slice(0, 12).map((t) => clip(t, 60)).filter(Boolean), boxes = arr(c.code).slice(0, 6).flatMap((k) => codeBoxes(k, LW));
    if (st === "ok" && !boxes.length) { const p = para([[name + (found || host ? "." : ""), 500], ...(found ? [[" " + found, 400, GREY]] : []), ...(host ? [[(found ? " · " : " ") + host, 400, GREY]] : [])], 12, LW - 24, 1.5); return [row(5, { h: p.h, draw: (x, y) => { round(x, y + 5, 8, 8, 2, ST.ok[1], 1); p.draw(x + 24, y); } })]; }
    const w = LW - 104, segs = [], add = (q, g = 0) => segs.push({ h: q.h + g, draw: (x, y) => q.draw(x, y + g) });
    add(para([[name, 500]], 13, w, 1.5)); if (host) add(para([[host, 400, GREY]], 11, w, 1.5));
    if (found) add(para([[found, 400, GREY]], 12, w, 1.5), host ? 2 : 0);
    if (why) add(para([["Warum.", 600], [" " + why]], 12, w, 1.5), 3);
    if (fix) add(para([["Massnahme.", 600], [" " + fix]], 12, w, 1.5), 3);
    if (refs.length) add(para([["Verweise.", 600], [" " + refs.join(", ")]], 12, w, 1.5), 3);
    boxes.forEach((b, i) => segs.push({ h: b.h + (i ? 6 : 9), draw: (x, y) => b.draw(x, y + (i ? 6 : 9)) }));
    const head = segs[0]; segs[0] = { h: head.h, draw: (x, y) => { head.draw(x, y); chip(st, x + LW, y, true); } };
    if (segs.reduce((q, t) => q + t.h, 0) + 19 <= CAP) return [row(9, stack(segs))];   // the usual case: one block, never split
    return segs.map((t, i) => ({ h: (first) => (i || first ? 0 : 10) + t.h + (i === segs.length - 1 ? 9 : 0), draw: (x, y, first) => { if (!i && !first) { rule(x, y, LW); y += 10; } t.draw(x, y); } }));
  };
  const xfacts = (list) => {
    const f = list.map(([k, v]) => [clip(k, 80), clip(v, 400)]).filter(([k, v]) => k || v); if (!f.length) return [];
    const lw = Math.min(200, Math.max(120, ...f.map(([k]) => width(safe(k), 13, 500) + 24)));
    return f.map(([k, v]) => { const a = para([[k, 500]], 13, lw - 16, 1.5), b = para([[v]], 13, LW - lw, 1.5); return row(7, { h: Math.max(a.h, b.h), draw: (x, y) => { a.draw(x, y); b.draw(x + lw, y); } }); });
  };
  const xtable = (t) => {   // full width, one line per row, the head row repeats after a page break (rep)
    const head = arr(t.head).slice(0, 8).map((v) => clip(v, 60)), n = head.length; if (!n) return [];
    let ws = arr(t.widths).length === n && t.widths.every((v) => v > 0) ? t.widths.map(Number) : head.map(() => 1);
    const sum = ws.reduce((a, b) => a + b, 0), CG = 14; ws = ws.map((v) => (v / sum) * FW);
    const ci = Number.isInteger(t.chip) && t.chip >= 0 && t.chip < n ? t.chip : -1;
    if (ci >= 0 && n > 1) { const need = Math.max(...Object.keys(ST).map(chipW)) + (ci === n - 1 ? 0 : CG); if (ws[ci] < need) { const d = need - ws[ci], rest = FW - ws[ci]; ws = ws.map((v, i) => (i === ci ? need : v - (d * v) / rest)); } }
    const xs = []; ws.reduce((x, v, i) => ((xs[i] = x), x + v), PAD);
    const all = arr(t.rows).filter(Array.isArray), rows = all.slice(0, 400), more = all.length - rows.length;
    const end = ci === n - 1 || (n > 1 && rows.length > 0 && head[n - 1].length <= 14 && rows.every((q) => String(q[n - 1] ?? "").length <= 12));   // last column flush right, as in the templates
    const cell = (v, i, y, o = {}) => { const e = end && i === n - 1; text(fit(v, ws[i] - (i === n - 1 ? 0 : CG), 12, o.w || 400), e ? PAD + FW : xs[i], y, { ...o, right: e }); };
    const line = (draw) => ({ full: true, rep: th, h: () => 29, draw: (x, y) => { draw(y); rule(PAD, y + 28, FW); } });
    const th = { full: true, need: 29, h: (first) => (first ? 0 : 8) + 25, draw: (x, y, first) => { if (!first) y += 8; head.forEach((v, i) => cell(v, i, y, { w: 600 })); rule(PAD, y + 24, FW); } };
    const body = rows.map((q) => line((y) => q.slice(0, n).forEach((v, i) => { if (i === ci && ST[v]) chip(v, end && i === n - 1 ? PAD + FW : xs[i], y + 4, end && i === n - 1); else cell(v, i, y + 5); })));
    if (!rows.length) body.push(line((y) => text("Keine Einträge.", PAD, y + 5, { c: GREY })));
    if (more > 0) body.push(line((y) => text(`und ${more} weitere Einträge`, PAD, y + 5, { c: GREY })));
    return [th, ...body];
  };
  const xsection = (e) => {
    if (!e || typeof e !== "object") return null;
    const items = []; let after = false;   // after a table the next step starts without its hairline
    const add = (it) => { if (after) { items.push(gap(14)); const o = it; it = { ...o, h: () => o.h(true), draw: (x, y) => o.draw(x, y, true) }; after = false; } items.push(it); };
    if (e.lead) for (const L of chunks(wrap([[clip(e.lead, 1200)]], 14, LW), 30)) { const q = block(L, 14, 1.6); add({ h: () => q.h + 10, draw: q.draw }); }
    xfacts(arr(e.facts).filter(Array.isArray).slice(0, 60)).forEach(add);
    if (e.table && typeof e.table === "object") { const t = xtable(e.table); if (t.length) { items.push(...t); after = true; } }
    const fs = arr(e.findings).filter((c) => c && typeof c === "object").slice(0, 80);
    fs.flatMap(xfinding).forEach(add);
    arr(e.code).slice(0, 12).flatMap((k) => codeBoxes(k, LW)).forEach((b, i) => add({ h: (first) => (first ? 0 : i ? 6 : 12) + b.h, draw: (x, y, first) => b.draw(x, y + (first ? 0 : i ? 6 : 12)) }));
    if (e.note) for (const L of chunks(wrap([[clip(e.note, 1200), 400, GREY]], 12, LW), 40)) { const q = block(L, 12, 1.5); add({ h: (first) => (first ? 0 : 8) + q.h + 2, draw: (x, y, first) => q.draw(x, y + (first ? 0 : 8)) }); }
    if (!items.length) return null;
    const open = fs.filter((c) => c.status === "fail" || c.status === "warn").length, bad = fs.some((c) => c.status === "fail");
    const sub = fs.length ? [open ? `${open} ${open === 1 ? "offener Punkt" : "offene Punkte"}` : "Kein offener Punkt", ST[bad ? "fail" : open ? "warn" : "ok"][1], 500] : null;
    return { title: clip(e.title, 90) || "Zusatz", ...(sub ? { sub } : {}), items, open, has: fs.length > 0 };
  };
  const X = arr(r.extras).map(xsection).filter(Boolean), DOC = clip(r.title, 40) || "Sicherheitsbericht";
  const strong = cats.filter((c) => c.st === "ok").map((c) => c.name), weak = cats.filter((c) => c.st === "fail").map((c) => c.name), top = todo[0];
  const secs = [{ title: "Zusammenfassung", items: [
    P("Gesamtnote.", `${r.letter}, ${r.score} von 1000 Punkten. ${verdict(r.score)}.`),
    P("Geprüft.", `${dom}: ${r.checks.length} Prüfungen in ${cats.length} Bereichen, nur öffentlich sichtbare Daten.`),
    { h: () => 22.4 + 6 + 22 + 10, draw: (x, y) => { text("Befunde.", x, y, { s: 14, w: 500, lh: 1.6 }); y += 28.4; for (const st of ["fail", "warn", "info", "ok"]) { x += chip(st, x, y) + 6; const n = String(f[st] || 0); text(n, x, y - 1, { s: 14, w: 500, lh: 1.6 }); x += width(n, 14, 500) + 14; } } },
    P("Stärken.", strong.length ? `${join(strong)} ohne offenen Punkt.` : "Kein Bereich ganz ohne offenen Punkt."),
    P("Handlungsbedarf.", `${f.fail} ${f.fail === 1 ? "Punkt" : "Punkte"} zum Handeln, ${f.warn} zum Verbessern${weak.length ? `, vor allem bei ${join(weak)}` : ""}.`),
    ...(X.length ? [P(X.length === 1 ? "Zusatzabschnitt." : "Zusatzabschnitte.", X.map((s) => (s.has ? `${s.title}: ${s.open ? `${s.open} offen` : "kein offener Punkt"}` : s.title)).join("; ") + ".")] : []),
    top ? (() => { const cw = chipW(top.status) + 10, p = para([[own(top.fix)]], 14, LW - cw, 1.6); return { h: () => 28.4 + p.h, draw: (x, y) => { text("Wichtigster Schritt.", x, y, { s: 14, w: 500, lh: 1.6 }); chip(top.status, x, y + 30); p.draw(x + cw, y + 28.4); } }; })() : P("Wichtigster Schritt.", "Kein dringender Schritt. Den Stand regelmässig prüfen."),
  ] }, { title: "Bereiche", sub: ["Bestanden und Punkte von 100", GREY, 400], items: cats.map((c) => row(7, { h: 19.5, draw: (x, y) => { text(c.name, x, y, { s: 13, w: 500 }); text(`${c.passed} von ${c.total} bestanden`, x + LW - 88, y, { s: 13, w: 500, c: ST[c.st][1], right: true }); text(`${c.score ?? "–"} Punkte`, x + LW, y, { s: 13, c: GREY, right: true }); } })) },
  { title: "Massnahmen", sub: ["Nach Dringlichkeit", GREY, 400], items: todo.length ? todo.map((c, i) => { const b = stack([para([[own(c.fix)]], 13, LW - 140, 1.5), para([[`${c.name} · ${CAT_NAME[c.cat]}`, 400, GREY]], 12, LW - 140, 1.5)]); return row(9, { h: b.h, draw: (x, y) => { text(`${i + 1}.`, x, y, { s: 13, c: GREY }); b.draw(x + 36, y); chip(c.status, x + LW, y, true); } }); }) : [P("Keine.", "Es gibt keinen Punkt mit Handlungsbedarf.")] },
  ...cats.map((c) => ({ title: c.name, sub: [`${c.passed} von ${c.total} bestanden`, ST[c.st][1], 500], items: c.all.map(finding) })),
  ...X,
  { title: "Methode", keep: true, items: [
    P("Grundlage.", "Nur öffentlich sichtbare Daten: DNS-Einträge, die Startseite der Domain, öffentlich bekannte Dateien und das öffentliche Zertifikatsregister. Kein Zugriff auf Ihre Systeme."),
    ...[["fail", "Konkretes Risiko, innert 7 Tagen beheben."], ["warn", "Schutz fehlt oder ist schwach, innert 30 Tagen einplanen."], ["info", "Empfehlenswert, zählt nur leicht."], ["ok", "Kein Handlungsbedarf."]].map(([st, t]) => { const p = para([[t]], 14, LW - 106, 1.6); return { h: () => p.h + 6, draw: (x, y) => { chip(st, x, y + 1); p.draw(x + 106, y); } }; }),
    P("Note.", `A ab 900, B ab 800, C ab 700, D ab 600, E ab 500, darunter F. Jede Prüfung zählt nach ihrem Gewicht.${X.length ? " Die Zusatzabschnitte ändern die Note nicht." : ""}`),
    P("Nicht geprüft.", clip(r.notChecked, 600) || (X.length ? "Offene Ports und alles, was eine Anmeldung oder eine Freigabe braucht. Auch die Zusatzabschnitte beruhen nur auf öffentlich zugänglichen Quellen." : "Subdomains, Software mit bekannten Schwachstellen, Datenlecks und Doppelgänger-Domains. Diese Punkte gehören zum Vollbericht. Offene Ports und alles, was eine Anmeldung oder eine Freigabe braucht, prüfen wir von aussen nicht.")),
    P("Stand.", `${date}. Der Bericht ist eine Momentaufnahme und keine Garantie, dass keine weiteren Lücken bestehen.`),
  ] }];

  // ── fill the inner pages item by item; a section that overflows continues on the next page under the same number
  const plan = [];
  let page = [], y = TOP;
  const headH = (s) => wrap([[s.title, 500]], 16, 4 * COL - 16 - 28).length * 22.4 + (s.sub ? 24 : 0);
  const headC = (s, cont) => (cont ? wrap([[s.title, 500], [" (Fortsetzung)", 400, GREY]], 16, 4 * COL - 16 - 28).length * 22.4 : headH(s));
  secs.forEach((s, si) => {
    let e = null, top0 = 0, ly = 0;
    const open = (cont) => { e = { si, cont, y, items: [] }; top0 = y; ly = y + 26; };
    const close = () => { if (!e.items.length) return; e.end = Math.max(ly, top0 + 26 + headH(s)) + 26; page.push(e); y = e.end + 1; };
    const next = () => { plan.push(page); page = []; y = TOP; };
    if (s.keep && page.length) { const all = s.items.reduce((q, it, i) => q + it.h(!i), 0); if (y + 26 + all + 20 > BOTTOM && TOP + 26 + all + 20 < BOTTOM) next(); }   // short sections stay in one piece
    open(false);
    // full = over the whole width, so it starts below the section title; need = room the next step takes (no lone table head); rep = step to repeat after a break
    const at = (it) => (it.full ? Math.max(ly, top0 + 26 + headC(s, e.cont) + 10) : ly);
    const put = (it) => { if (it.spacer && !e.items.length) return; ly = at(it); const first = !e.items.length; e.items.push([it, ly, first]); ly += it.h(first); };
    s.items.forEach((it) => {
      if (at(it) + it.h(!e.items.length) + (it.need || 0) + 20 > BOTTOM && (e.items.length || page.length)) { const cont = e.cont || e.items.length > 0; close(); next(); open(cont); if (it.rep) put(it.rep); }
      put(it);
    });
    close();
  });
  if (page.length) plan.push(page);
  const N = plan.length + 1;

  // ── drawing
  const short = (t, max) => { t = safe(t); if (width(t, 12, 400) <= max) return t; while (width(t + "…", 12, 400) > max) t = t.slice(0, -1); return t + "…"; };
  const meta = (rows) => { let my = PAD; for (const [l, v] of rows) { l.forEach((t, i) => text(t, colX(6), my + i * 18, { c: GREY })); const b = para([[v[0]]], 12, 4 * COL - 16, 1.5); if (v.length === 1) b.draw(colX(8), my); else v.forEach((t, i) => text(short(t, 4 * COL - 22), colX(8), my + i * 18)); my += Math.max(l.length, v.length) * 18 + 22; } };
  const frame = (k) => {
    pg = pdf.addPage([PW * K, PH * K]);
    pg.drawSvgPath(MARK, { x: PAD * K, y: (PH - PAD - 5) * K, scale: (18 / 100) * K, color: mix(INK), borderWidth: 0 });
    text("Nox Security", PAD + 26, PAD, { s: 19, w: 600, ls: -0.04 }); text("Der Blick von aussen", PAD, PAD + 32.5, { s: 13.6, c: GREY });
    text("Nox Security · noxsecure.com", PAD, PH - PAD - 18, { c: GREY }); text(`Seite ${k} von ${N}`, PW - PAD, PH - PAD - 18, { c: GREY, right: true });
  };
  frame(1);
  meta([[["Erstellt von"], ["Nox Security", "noxsecure.com"]], [["Für"], [dom, "Sicht von aussen"]], [["Bericht", "Stand", "Geprüft"], [DOC, date, `${r.checks.length} Prüfungen`]]]);
  text("Bericht", PW - PAD - 104 * 0.045, PAD + 330, { s: 104, w: 500, lh: 1, ls: -0.045, right: true });
  let cy = PAD + 330 + 104 + 22; rule(PAD, cy, PW - 2 * PAD); cy += 29;
  const G = GRADE[r.letter] || GRADE.F, bw = 7 * COL - 16, bh = 170.4;
  round(PAD, cy, bw, bh, 12, G, 0.09); text("Sicherheitsnote", PAD + 26, cy + 22, { s: 13.6, w: 500, c: G });
  const gy = cy + 62.4, lw = width(r.letter, 40, 500);
  pg.drawCircle({ x: (PAD + 26 + 38) * K, y: (PH - gy - 40) * K, size: 37 * K, borderColor: mix(G), borderWidth: 2 * K });
  text(r.letter, PAD + 64 - lw / 2, gy + 20, { s: 40, w: 500, c: G, lh: 1 });
  text(String(r.score), PAD + 120, gy, { s: 80, w: 500, c: G, lh: 1, ls: -0.045 }); text("/ 1000", PAD + 120 + width(String(r.score), 80, 500, -0.045) + 16, gy + 49.5, { s: 15, c: GREY });
  const sx = colX(7), sw = 5 * COL - 16, side = stack([para([[verdict(r.score), 500]], 15, sw, 1.5), para([["Die Note reicht von 0 bis 1000 Punkten. Je höher sie ist, desto besser ist die Domain von aussen geschützt."]], 12, sw, 1.5), para([[`Stand ${date}. Geprüft wurde nur, was öffentlich sichtbar ist.`, 400, GREY]], 12, sw, 1.5)], [0, 8, 8]);
  side.draw(sx, cy + (bh - side.h) / 2); cy += bh + 28; rule(PAD, cy, PW - 2 * PAD);
  para([[`Dieser Bericht zeigt, wie ${dom} von aussen geschützt ist: ${r.checks.length} Prüfungen in ${cats.length} Bereichen, jede mit Befund und, wo nötig, mit Massnahme.${X.length ? ` Dazu ${X.length === 1 ? "kommt der Zusatzabschnitt" : "kommen die Zusatzabschnitte"} ${join(X.map((s) => s.title))}.` : ""} Er ist vertraulich und nur für den Empfänger bestimmt.`, 400, GREY]], 12, 430, 1.5).draw(PAD, cy + 29);

  plan.forEach((entries, k) => {
    frame(k + 2); meta([[["Dokument", "Für", "Seite"], [DOC, dom, `${k + 2} von ${N}`]]]); rule(PAD, TOP - 1, PW - 2 * PAD);
    entries.forEach((e, i) => {
      const s = secs[e.si], hx = PAD, hy = e.y + 26;
      text(String(e.si + 1), hx, hy, { s: 16, c: GREY, lh: 1.4 });
      const t = para([[s.title, 500], ...(e.cont ? [[" (Fortsetzung)", 400, GREY]] : [])], 16, 4 * COL - 16 - 28, 1.4); t.draw(hx + 28, hy);
      if (s.sub && !e.cont) text(s.sub[0], hx + 28, hy + t.h + 6, { w: s.sub[2], c: s.sub[1] });
      e.items.forEach(([it, iy, first]) => it.draw(LX, iy, first));
      if (i < entries.length - 1) rule(PAD, e.end, PW - 2 * PAD);
    });
  });
  pdf.setTitle(`${DOC} ${dom}`); pdf.setAuthor("Nox Security"); pdf.setSubject(`Note ${r.letter}, ${r.score} von 1000`); pdf.setLanguage("de-CH"); pdf.setCreator("Nox Security"); pdf.setProducer("Nox Security");
  return await pdf.save();
}
