// Nox · turns the results of the check modules into the additional sections of the PDF report (see Extra in /nox-contract)
// and into neutral lines for the live animation on the website. One place, so PDF, mail and website say the same.
const dateCH = (d) => { const x = new Date(d); return isNaN(x) ? "" : x.toLocaleDateString("de-CH", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Zurich" }); };
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const top = (list, key, n = 4) => (list || []).slice(0, n).map((x) => `${x[key]} (${x.n})`).join(", ") || "–";
const yes = (v) => (v === true ? "ja" : v === false ? "nein" : "–");
export const LABEL = { base: "Grundprüfung", mail: "E-Mail-Schutz", surface: "Angriffsfläche", web: "Website", tls: "Verschlüsselung & Post-Quanten", leaks: "Datenlecks", brand: "Doppelgänger-Domains" };
export const ORDER = ["mail", "surface", "web", "tls", "leaks", "brand"];

const BUILD = {
  mail: (r) => { const d = r.data; return { title: LABEL.mail, lead: d.verdictText,
    facts: [["Urteil", { offen: "Fälschbar", teilweise: "Teilweise geschützt", geschuetzt: "Geschützt" }[d.verdict] || "–"], ["Mail-Anbieter", d.provider || "nicht erkannt"], ["Mailserver", d.mx.map((m) => m.host).slice(0, 4).join(", ") || "keiner"],
      ["SPF", d.spf?.raw || "fehlt"], ...(d.spf ? [["DNS-Abfragen für SPF", `${d.spf.lookups} von höchstens 10`]] : []), ["DMARC", d.dmarc?.raw || "fehlt"],
      ["DKIM", d.dkim.filter((k) => k.type !== "widerrufen").map((k) => `${k.selector} (${k.type}${k.bits ? ` ${k.bits} Bit` : ""})`).join(", ") || "kein Schlüssel gefunden"], ["MTA-STS", d.mtasts ? d.mtasts.mode || "Richtlinie nicht abrufbar" : "nicht eingerichtet"]],
    findings: r.findings, note: d.records.length ? "Die Einträge in den Kästen lassen sich direkt in die DNS-Verwaltung kopieren. Bei «@» steht der Eintrag auf der Domain selbst." : undefined }; },
  surface: (r, level) => { const d = r.data, bad = d.hosts.filter((h) => h.status === "fail" || h.status === "warn").length; return { title: LABEL.surface,
    lead: `${r.summary}${d.shown < d.total ? ` Dieser Bericht zeigt ${plural(d.shown, "Host", "Hosts")} als Vorschau. Alle Hosts mit Anbieter, Zertifikat und Befund stehen im Report.` : ""}`,
    facts: [["Hosts gefunden", String(d.total)], ...(level === "full" ? [["Mit Handlungsbedarf", String(bad)]] : []), ["Anbieter", top(d.providers, "org")], ["Länder", top(d.countries, "cc")], ...(d.historic ? [["Frühere Namen in Zertifikaten", String(d.historic)]] : [])],
    table: { head: ["Host", "Anbieter", "Web", "Zertifikat", "Stufe"], widths: [0.34, 0.2, 0.14, 0.18, 0.14], chip: 4,
      rows: d.hosts.map((h) => [h.name, h.flags.includes("verwaist") ? `→ ${h.cname}` : [h.org, h.cc].filter(Boolean).join(", ") || (h.flags.includes("intern") ? "intern" : "–"), h.web.https ? `HTTPS ${h.web.https}` : h.cert ? "HTTPS" : h.web.http ? "nur HTTP" : "–",
        h.cert ? (h.cert.days < 0 ? "abgelaufen" : `${plural(h.cert.days, "Tag", "Tage")}`) : "–", h.status]) },
    findings: r.findings, note: "Quellen: öffentliche Zertifikatsregister und DNS. Geprüft wurde je Host ein normaler Web-Aufruf und das ausgelieferte Zertifikat. Offene Ports wurden nicht geprüft." }; },
  web: (r) => { const d = r.data, st = (t) => (t.eolState === "abgelaufen" || t.vulns.some((v) => v.sev === "kritisch" || v.sev === "hoch") ? "fail" : t.eolState === "bald" || t.vulns.length ? "warn" : t.version ? "ok" : "info"); return { title: LABEL.web, lead: r.summary,
    facts: [["Gelesene Seiten", String(d.pages.length)], ["System", d.cms || "nicht erkannt"], ["Dritt-Anbieter eingebunden", String(d.third.length)], ["davon Tracking oder Werbung", String(d.third.filter((t) => t.kind === "tracking" || t.kind === "werbung").length)]],
    table: d.tech.length ? { head: ["Software", "Version", "Support-Ende", "Schwachstellen", "Stufe"], widths: [0.28, 0.16, 0.22, 0.2, 0.14], chip: 4,
      rows: d.tech.map((t) => [t.name, t.version || "nicht sichtbar", t.eolState === "abgelaufen" ? (t.eol ? dateCH(t.eol) : "abgelaufen") : t.eol ? dateCH(t.eol) : "–", t.vulns.length ? `${t.vulns.length} bekannt` : t.version ? "keine bekannt" : "–", st(t)]) } : undefined,
    findings: r.findings, note: "Quellen: die öffentlichen Seiten der Website, endoflife.date (Support-Ende) und OSV.dev (Schwachstellen). Versionen stammen aus dem, was der Server und die Seite selbst angeben." }; },
  tls: (r) => { const d = r.data, c = d.hosts.find((h) => h.cert)?.cert, lvl = (h) => (h.cert && (h.cert.days < 0 || !h.cert.match) ? "fail" : h.tls10 || h.tls11 || h.tls13 === false ? "warn" : "ok"); return { title: LABEL.tls, lead: d.pqText,
    facts: c ? [["Zertifikat", `${c.keyAlg === "EC" ? "Elliptische Kurve" : c.keyAlg}${c.keyBits ? ` ${c.keyBits} Bit` : ""}, ${c.sigAlg}`], ["Gültig bis", `${dateCH(c.notAfter)} (${plural(c.days, "Tag", "Tage")})`], ["Ausgestellt von", c.issuer || "–"]] : undefined,
    table: d.hosts.length ? { head: ["Host", "TLS 1.3", "TLS 1.2", "TLS 1.1", "TLS 1.0", "Post-Quanten", "Stufe"], widths: [0.3, 0.1, 0.1, 0.1, 0.1, 0.16, 0.14], chip: 6, rows: d.hosts.map((h) => [h.host, yes(h.tls13), yes(h.tls12), yes(h.tls11), yes(h.tls10), h.pq.supported ? "ja" : "nein", lvl(h)]) } : undefined,
    findings: r.findings, note: "Geprüft mit je einer Verbindungsanfrage pro Protokollversion auf Port 443, wie sie auch ein Browser stellt. Es wird nichts entschlüsselt." }; },
  leaks: (r) => { const d = r.data, s = d.stealer, hit = d.mailboxes.filter((m) => m.breaches.length); return { title: LABEL.leaks, lead: r.summary,
    facts: [...(s ? [["Ausgelesene Geräte von Mitarbeitenden", String(s.employees)], ["Ausgelesene Geräte von Nutzern", String(s.users)], ["Anmeldungen bei Drittdiensten", String(s.thirdParties)], ...(s.lastEmployee || s.lastUser ? [["Letzter Fund", dateCH(s.lastEmployee || s.lastUser)]] : [])] : [["Infostealer-Quelle", "nicht erreichbar"]]),
      ["Bekannte Datenlecks des eigenen Dienstes", String(d.breaches.length)], ...(d.level === "details" ? [["Geprüfte Postfächer", String(d.mailboxes.length)], ["davon in Datenlecks", String(hit.length)]] : [])],
    table: d.level === "details" && d.mailboxes.length ? { head: ["Postfach", "Datenlecks", "Stufe"], widths: [0.4, 0.46, 0.14], chip: 2, rows: d.mailboxes.map((m) => [m.email, m.breaches.length ? m.breaches.slice(0, 4).map((b) => `${b.name}${b.date ? ` ${String(b.date).slice(0, 4)}` : ""}`).join(", ") + (m.breaches.length > 4 ? ` +${m.breaches.length - 4}` : "") : "keine", m.breaches.length ? "warn" : "ok"]) } : undefined,
    findings: r.findings, note: `${d.attribution.join(". ")}. Wir speichern nur Anzahlen und Daten, keine Passwörter.${d.level === "anzahl" ? " Welche Konten betroffen sind, zeigen wir nur dem Inhaber der Domain nach einem Nachweis per DNS-Eintrag." : ""}` }; },
  brand: (r) => { const d = r.data; return { title: LABEL.brand, lead: r.summary,
    table: d.registered.length ? { head: ["Domain", "Art", "Mailserver", "Anbieter", "Stufe"], widths: [0.34, 0.16, 0.14, 0.22, 0.14], chip: 4, rows: d.registered.map((x) => [x.domain, { tippfehler: "Tippfehler", endung: "andere Endung", bindestrich: "Bindestrich", zeichen: "ähnliches Zeichen", zusatz: "Zusatz" }[x.kind] || x.kind, x.mx ? "ja" : "nein", x.org || "–", x.status]) } : undefined,
    findings: r.findings, note: "Geprüft wurden Tippfehler, andere Endungen und ähnlich aussehende Zeichen im öffentlichen DNS. Wem eine Domain gehört, zeigt die Whois-Abfrage beim Registrar." }; },
};
/** parts: { module: result } → Extra[] in the fixed order */
export function sections(parts, level = "full") {
  const out = [];
  for (const m of ORDER) { const r = parts?.[m]; if (!r || !r.data) continue; try { out.push(BUILD[m](r, level)); } catch (e) { out.push({ title: LABEL[m], lead: "Dieser Abschnitt liess sich nicht darstellen." }); } }
  return out;
}
/** neutral lines for the animation: what was looked at, never a finding or a grade */
export function teaser(module, r) {
  const d = r?.data; if (!d) return [];
  try {
    if (module === "mail") return ["SPF bis zum letzten Verweis aufgelöst", "DKIM-Selektoren abgefragt", d.provider ? `Mail-Anbieter: ${d.provider}` : "DMARC-Richtlinie gelesen"];
    if (module === "surface") return ["Zertifikatsregister gelesen", `${plural(d.total, "Host", "Hosts")} gefunden`, d.providers?.length ? `${plural(d.providers.length, "Anbieter", "Anbieter")} zugeordnet` : "Anbieter zugeordnet"];
    if (module === "web") return [`${plural(d.pages.length, "Seite", "Seiten")} gelesen`, `${plural(d.tech.length, "Software-Baustein", "Software-Bausteine")} erkannt`, "Support-Ende und Schwachstellen abgeglichen"];
    if (module === "tls") return ["TLS 1.3, 1.2, 1.1 und 1.0 angefragt", "Post-Quanten-Schlüsselaustausch angefragt", d.hosts?.find((h) => h.cert)?.cert?.issuer ? `Zertifikat von ${d.hosts.find((h) => h.cert).cert.issuer}` : "Zertifikat gelesen"];
    if (module === "leaks") return ["Infostealer-Protokolle abgeglichen", "Bekannte Datenlecks abgeglichen"];
    if (module === "brand") return [`${d.checked} ähnliche Domains geprüft`];
  } catch { /* nothing */ }
  return [];
}
/** which module each public tool adds to the standard report */
export const TOOL_MODULE = { "mail-check": "mail", dmarc: "mail", spf: "mail", dkim: "mail", ssl: "tls", "pqc-check": "tls", "flaechen-scan": "surface", webscan: "web", "darkweb-scan": "leaks" };
