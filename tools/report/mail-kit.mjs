// Nox · the one mail template. Every mail Nox sends is built here, so they all look the same and like the Nox documents:
// logo, name and "Der Blick von aussen" on the left, details on the right, space, title, line, content in rows, footer. Square, no signature.
// The logo is "cid:nox-mark" (inline picture). A mail with a PDF attachment uses webLogo() instead: inline pictures can hide the attachment.
const SITE = "https://noxsecure.com", LOGO_URL = `${SITE}/img/mail/nox-mark-64.png`;
const INK = "#0b0d0e", GREY = "#666c73", LINE = "#d9dadb", PAGE = "#f4f4f2";
const FONT = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", F = `font-family:${FONT};`;
const ADDRESS = "Nox Security · Timo Hinners · Hölibachstrasse 122b · 8912 Obfelden · Schweiz";
const NOREPLY = "Automatische Nachricht. Antworten auf diese Adresse kommen nicht an. Fragen? noxsecure.com/#kontakt";
const INTERNAL = "Interne Benachrichtigung. Ändern unter Einstellungen, Benachrichtigungen.";
export const LOGO = [{ path: LOGO_URL, filename: "nox.png", content_id: "nox-mark" }];
export const webLogo = (html) => html.replaceAll("cid:nox-mark", LOGO_URL);

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const date = (d) => new Date(d ?? Date.now()).toLocaleDateString("de-CH", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Zurich" });
const link = (href, t) => `<a href="${esc(href)}" style="color:${INK};text-decoration:underline">${t}</a>`;
const p = (html) => `<p style="${F}margin:0 0 14px;font-size:15px;line-height:1.6;color:${INK}">${html}</p>`;
const small = (html) => `<p style="${F}margin:0 0 14px;font-size:12px;line-height:1.6;color:${GREY};word-break:break-word">${html}</p>`;
const h2 = (t) => `<div style="${F}margin:28px 0 10px;font-size:15px;line-height:1.5;font-weight:600;color:${INK}">${t}</div>`;
/** label left, value right, like in the documents */
const rows = (list) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:8px 0 22px">${list.map(([k, v]) => `<tr><td valign="top" style="${F}width:128px;padding:10px 16px 10px 0;border-top:1px solid ${LINE};font-size:14px;line-height:1.55;color:${GREY}">${k}</td><td valign="top" style="${F}padding:10px 0;border-top:1px solid ${LINE};font-size:14px;line-height:1.55;color:${INK}">${v}</td></tr>`).join("")}<tr><td colspan="2" style="border-top:1px solid ${LINE};font-size:0;line-height:0;height:1px">&nbsp;</td></tr></table>`;
const button = (href, t) => `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 22px"><tr><td style="background:${INK}"><a href="${esc(href)}" style="${F}display:inline-block;padding:13px 22px;font-size:14px;line-height:1.4;font-weight:500;color:#ffffff;text-decoration:none">${t}</a></td></tr></table>`;
const quote = (t) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 22px"><tr><td style="${F}border-left:2px solid ${LINE};padding:2px 0 2px 16px;font-size:14px;line-height:1.6;color:${GREY};white-space:pre-wrap">${esc(t)}</td></tr></table>`;
const CHIP = { fail: ["Handeln", "#c4291c", "#f8e5e4"], warn: ["Verbessern", "#a86400", "#f5ece0"], info: ["Hinweis", "#4a5057", "#ececea"], ok: ["In Ordnung", "#17703f", "#e3f0e8"] };
const chip = (s) => `<span style="display:inline-block;padding:1px 7px;font-size:12px;line-height:1.5;font-weight:600;color:${CHIP[s][1]};background:${CHIP[s][2]}">${CHIP[s][0]}</span>`;

/** o: {subject, title, meta: [[label, value]], pre, body, foot, text} → {subject, html, text} */
function mail(o) {
  const meta = [...(o.meta || []), ["Datum", date(o.at)]].map(([k, v]) => `<tr><td style="${F}padding:0 14px 2px 0;font-size:12px;line-height:1.5;color:${GREY};white-space:nowrap">${k}</td><td style="${F}padding:0 0 2px;font-size:12px;line-height:1.5;color:${INK};white-space:nowrap">${v}</td></tr>`).join("");
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${esc(o.subject)}</title>
<style>:root{color-scheme:light only}@media (max-width:600px){.nx-pad{padding:28px 22px 30px!important}.nx-h1{font-size:30px!important;margin-top:56px!important}.nx-meta{display:none!important}.nx-foot{padding:16px 22px 20px!important}}</style></head>
<body style="margin:0;padding:0;background:${PAGE};-webkit-text-size-adjust:100%">${o.pre ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(o.pre)}</div>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAGE}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff">
<tr><td class="nx-pad" style="padding:38px 44px 34px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td valign="top"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td valign="middle" style="padding-right:8px"><img src="cid:nox-mark" width="20" height="20" alt="" style="display:block;width:20px;height:20px;border:0"></td><td valign="middle" style="${F}font-size:17px;line-height:1.2;font-weight:600;letter-spacing:-.03em;color:${INK};white-space:nowrap">Nox Security</td></tr></table><div style="${F}margin-top:5px;font-size:12px;line-height:1.5;color:${GREY}">Der Blick von aussen</div></td>
<td class="nx-meta" valign="top" align="right"><table role="presentation" cellpadding="0" cellspacing="0">${meta}</table></td></tr></table>
<h1 class="nx-h1" style="${F}margin:76px 0 20px;font-size:36px;line-height:1.1;font-weight:500;letter-spacing:-.035em;color:${INK}">${o.title}</h1>
<div style="height:1px;background:${LINE};line-height:1px;font-size:0;margin-bottom:26px">&nbsp;</div>
${o.body}
</td></tr>
<tr><td class="nx-foot" style="${F}padding:18px 44px 22px;border-top:1px solid ${LINE};font-size:12px;line-height:1.6;color:${GREY}">${o.foot ? o.foot + "<br>" : ""}${ADDRESS}</td></tr>
</table></td></tr></table></body></html>`;
  return { subject: o.subject, html, text: `${o.text}\n\n${o.footText ? o.footText + "\n" : ""}${ADDRESS}` };
}

// ── website and team login (nox-forms) ──
export const loginMail = (href, code, device) => mail({
  subject: `Ihr Login-Link für Nox (Code ${code})`, title: "Anmelden", pre: `Code ${code}. Gilt 15 Minuten und nur einmal.`, meta: [["Code", esc(code)]],
  body: p("Guten Tag") + p("Mit diesem Button melden Sie sich bei Nox an. Ein Passwort braucht es nicht.") + button(href, "Bei Nox anmelden")
    + rows([["Code", `<b style="font-weight:600">${esc(code)}</b>`], ["Gültig", "15 Minuten, nur einmal"], ["Angefordert auf", esc(device)], ["Anderes Gerät", "Öffnen Sie den Link zum Beispiel auf dem Handy und bestätigen Sie dort. Oder geben Sie den Code auf dem Gerät ein, auf dem Sie die Anmeldung gestartet haben."], ["Nicht angefordert", "Dann ignorieren Sie diese E-Mail. Ohne Klick passiert nichts."]])
    + small(`Falls der Button nicht funktioniert: ${esc(href)}`),
  foot: NOREPLY, footText: NOREPLY,
  text: `Guten Tag\n\nMit diesem Link melden Sie sich bei Nox an. Er gilt 15 Minuten und nur einmal:\n${href}\n\nCode: ${code}\nAngefordert auf: ${device}\n\nSie können den Link auf einem anderen Gerät öffnen und dort bestätigen, oder den Code auf dem Gerät eingeben, auf dem Sie die Anmeldung gestartet haben.\n\nNicht angefordert? Dann ignorieren Sie diese E-Mail.`,
});
export const noAccessMail = () => mail({
  subject: "Anmeldung bei Nox", title: "Kein Zugang", pre: "Für diese E-Mail-Adresse gibt es bei Nox keine Anmeldung.",
  body: p("Guten Tag") + p("Jemand wollte sich mit dieser E-Mail-Adresse bei Nox anmelden. Die Anmeldung ist dem Nox-Team vorbehalten, und diese Adresse ist dort nicht eingetragen.")
    + rows([["Sie waren es", `Bei Fragen zu einer Prüfung schreiben Sie uns über das ${link(SITE + "/#kontakt", "Kontaktformular")}.`], ["Nicht Sie", "Dann ignorieren Sie diese E-Mail. Es wurde nichts geändert."]]),
  foot: NOREPLY, footText: NOREPLY,
  text: `Guten Tag\n\nJemand wollte sich mit dieser E-Mail-Adresse bei Nox anmelden. Die Anmeldung ist dem Nox-Team vorbehalten, und diese Adresse ist dort nicht eingetragen.\n\nBei Fragen zu einer Prüfung: ${SITE}/#kontakt\nNicht Sie? Dann ignorieren Sie diese E-Mail.`,
});
export const contactMail = (topic, message) => mail({
  subject: "Ihre Nachricht an Nox", title: "Nachricht erhalten", pre: "Danke für Ihre Nachricht an Nox. Wir melden uns per E-Mail.",
  body: p("Guten Tag") + p("Danke für Ihre Nachricht. Sie ist bei uns angekommen und wird persönlich gelesen. Die Antwort kommt an diese Adresse.")
    + rows([["Anliegen", esc(topic)], ["Ergänzen", `Schreiben Sie uns über das ${link(SITE + "/#kontakt", "Kontaktformular")}.`]]),
  foot: NOREPLY, footText: NOREPLY,
  text: `Guten Tag\n\nDanke für Ihre Nachricht. Sie ist bei uns angekommen und wird persönlich gelesen. Die Antwort kommt an diese Adresse.\n\nAnliegen: ${topic}\nMöchten Sie etwas ergänzen? ${SITE}/#kontakt`,
});
export function applyMail(job, name, files) {
  const n = String(name || "").trim(), docs = files ? `${files} ${files === 1 ? "Datei" : "Dateien"}` : "Keine Dateien", st = ["Wir lesen Ihre Bewerbung persönlich.", "Passt es, schlagen wir per E-Mail ein kurzes Gespräch vor.", "Wenn wir zusammenpassen, beginnen wir mit einer klar umrissenen Aufgabe."];
  return mail({
    subject: `Ihre Bewerbung bei Nox: ${job}`, title: "Bewerbung erhalten", pre: `Danke für Ihre Bewerbung als ${job}.`,
    body: p(`Guten Tag${n ? " " + esc(n) : ""}`) + p("Danke für Ihre Bewerbung. Sie ist vollständig bei uns angekommen.") + rows([["Stelle", esc(job)], ["Unterlagen", docs]])
      + h2("So geht es weiter") + rows(st.map((t, i) => [`Schritt ${i + 1}`, t])) + p(`Fragen oder etwas nachreichen? Schreiben Sie uns über das ${link(SITE + "/#kontakt", "Kontaktformular")}, Anliegen «Bewerbung».`),
    foot: NOREPLY, footText: NOREPLY,
    text: `Guten Tag${n ? " " + n : ""}\n\nDanke für Ihre Bewerbung. Sie ist vollständig bei uns angekommen.\n\nStelle: ${job}\nUnterlagen: ${docs}\n\nSo geht es weiter:\n${st.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nFragen oder etwas nachreichen? ${SITE}/#kontakt`,
  });
}
// ── answer from the dashboard (nox-admin) ──
export const replyMail = (subject, body, orig) => mail({
  subject, title: "Antwort auf Ihre Nachricht", pre: String(body).replace(/\s+/g, " ").slice(0, 120),
  body: String(body).split(/\n{2,}/).map((x) => p(esc(x).replace(/\n/g, "<br>"))).join("") + h2(`Ihre Nachricht vom ${date(orig.created_at)}`) + quote(orig.message),
  text: `${body}\n\nIhre Nachricht vom ${date(orig.created_at)}:\n${orig.message}`,
});
// ── report (nox-send) and tips (nox-report) ──
export const reportMail = (domain, g, at, href, extra = "") => mail({
  subject: `Ihr Sicherheitsbericht für ${domain}`, title: "Ihr Sicherheitsbericht", at, pre: `Der Bericht für ${domain} liegt als PDF bei.`, meta: [["Für", esc(domain)]],
  body: p("Guten Tag") + p(`im Anhang finden Sie den Sicherheitsbericht für ${esc(domain)}, den Sie auf noxsecure.com angefordert haben. Darin steht zu jedem Befund, was wir von aussen gesehen haben und wie Sie ihn beheben.`)
    + rows([["Domain", esc(domain)], ["Gesamtnote", `${esc(g.letter)}, ${esc(g.score)} von 1000 Punkten`], ...(extra ? [["Zusätzlich geprüft", esc(extra)]] : []), ["Bericht", `Als PDF im Anhang, oder ${link(href, "hier herunterladen")} (30 Tage gültig)`]])
    + p("Haben Sie Fragen zum Bericht? Antworten Sie einfach auf diese E-Mail, ich helfe Ihnen gerne weiter."),
  text: `Guten Tag\n\nim Anhang finden Sie den Sicherheitsbericht für ${domain}, den Sie auf noxsecure.com angefordert haben.\n\nGesamtnote: ${g.letter}, ${g.score} von 1000 Punkten${extra ? `\nZusätzlich geprüft: ${extra}` : ""}\nHerunterladen (30 Tage gültig): ${href}\n\nHaben Sie Fragen zum Bericht? Antworten Sie einfach auf diese E-Mail, ich helfe Ihnen gerne weiter.`,
});
export function confirmMail(domain, token) {
  const href = `${SITE}/#bericht/bestaetigen/${token}`, foot = "Sie haben nichts bestellt? Dann ignorieren Sie diese E-Mail. Ohne Bestätigung senden wir nichts weiter und löschen die Anfrage nach 30 Tagen.";
  return mail({
    subject: `Bitte bestätigen: Tipps zu Ihrem Nox-Check für ${domain}`, title: "Bitte bestätigen", pre: "Ein Klick, dann erhalten Sie die Tipps zu Ihrem Ergebnis.", meta: [["Für", esc(domain)]],
    body: p("Guten Tag") + p(`Sie haben auf noxsecure.com Tipps zu Ihrem Ergebnis für ${esc(domain)} bestellt. Bitte bestätigen Sie, dass diese Adresse Ihnen gehört.`) + button(href, "Ja, bestätigen")
      + rows([["Sie erhalten", "Höchstens zwei kurze E-Mails in den nächsten zwei Wochen, mit den nächsten Schritten"], ["Gültig", "7 Tage"]]) + small(`Falls der Button nicht funktioniert: ${esc(href)}`),
    foot, footText: foot,
    text: `Guten Tag\n\nSie haben auf noxsecure.com Tipps zu Ihrem Ergebnis für ${domain} bestellt. Bitte bestätigen Sie mit diesem Link (7 Tage gültig):\n${href}\n\nDanach erhalten Sie in den nächsten zwei Wochen höchstens zwei kurze E-Mails mit den nächsten Schritten.`,
  });
}
const unsub = (r, t) => { const u = `${SITE}/#bericht/abmelden/${r.id}/${t}`, w = `Sie erhalten diese E-Mail, weil Sie am ${date(r.consent_at)} auf noxsecure.com Tipps zu Ihrem Ergebnis für ${r.domain} bestellt und per Klick bestätigt haben. Es folgen höchstens zwei E-Mails.`; return { foot: `${esc(w)} <a href="${esc(u)}" style="color:${GREY};text-decoration:underline">Abmelden</a>`, footText: `${w}\nAbmelden: ${u}` }; };
export function stepsMail(r, scan, t) {
  const g = scan?.result?.grade, top = (scan?.result?.checks || []).filter((c) => (c.status === "fail" || c.status === "warn") && c.weight > 0).sort((x, y) => (x.status === "fail" ? 0 : 1) - (y.status === "fail" ? 0 : 1) || y.weight - x.weight).slice(0, 3), d = esc(r.domain);
  const intro = top.length ? `vor ein paar Tagen haben Sie ${r.domain} mit Nox geprüft${g ? ` (Note ${g.letter})` : ""}. Hier sind die Schritte, die bei Ihnen am meisten bringen, in dieser Reihenfolge.` : `vor ein paar Tagen haben Sie ${r.domain} mit Nox geprüft. Es gab keine dringenden Befunde. Sinnvoll ist trotzdem, die Prüfung nach jeder Änderung an Website, Hosting oder E-Mail zu wiederholen.`;
  return mail({
    subject: top.length ? `Die wichtigsten Schritte für ${r.domain}` : `Ihr Nox-Check für ${r.domain}: keine dringenden Befunde`, title: top.length ? "Die wichtigsten Schritte" : "Keine dringenden Befunde", meta: [["Für", d]], ...unsub(r, t),
    body: p("Guten Tag") + p(esc(intro)) + top.map((c, i) => h2(`${i + 1}. ${esc(c.name)} &nbsp;${chip(c.status)}`) + rows([["Befund", esc(c.found)], ["Warum", esc(c.why)], ["Massnahme", esc(c.fix)]])).join("")
      + p(top.length ? "Wenn Sie einen Schritt umgesetzt haben, prüfen Sie die Domain einfach erneut." : "Hier prüfen Sie die Domain erneut.") + button(`${SITE}/#check`, "Domain erneut prüfen") + p("Fragen dazu? Antworten Sie einfach auf diese E-Mail."),
    text: `Guten Tag\n\n${intro}\n\n${top.map((c, i) => `${i + 1}. ${c.name} (${CHIP[c.status][0]})\n   ${c.found}\n   Massnahme: ${c.fix}`).join("\n\n")}${top.length ? "\n\n" : ""}Erneut prüfen: ${SITE}/#check\n\nFragen dazu? Antworten Sie einfach auf diese E-Mail.`,
  });
}
export const offerMail = (r, t) => mail({
  subject: `Kurze Frage zu ${r.domain}`, title: "Kurze Frage", meta: [["Für", esc(r.domain)]], ...unsub(r, t),
  body: p("Guten Tag") + p(`vor zehn Tagen haben Sie ${esc(r.domain)} mit Nox geprüft. Konnten Sie die wichtigsten Punkte umsetzen?`) + p("Wenn Sie möchten, gehe ich das Ergebnis in einem kurzen Gespräch mit Ihnen oder Ihrer IT durch: was zuerst zählt, was sich lohnt und was warten kann.")
    + rows([["Dauer", "15 Minuten"], ["Kosten", "Kostenlos und unverbindlich"], ["Termin", "Antworten Sie auf diese E-Mail mit zwei, drei Zeitfenstern, die Ihnen passen."]]) + button(`${SITE}/#anfrage`, "Gespräch anfragen") + p("Das ist die letzte E-Mail dieser Reihe. Danach melden wir uns nur, wenn Sie uns schreiben."),
  text: `Guten Tag\n\nvor zehn Tagen haben Sie ${r.domain} mit Nox geprüft. Wenn Sie möchten, gehe ich das Ergebnis in einem kurzen Gespräch von 15 Minuten mit Ihnen oder Ihrer IT durch, kostenlos und unverbindlich. Antworten Sie einfach auf diese E-Mail mit zwei, drei Zeitfenstern.\n\nDas ist die letzte E-Mail dieser Reihe.`,
});
// ── to the team ──
const answer = (email, subject) => `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Re: " + subject)}`, mailto = (e) => link("mailto:" + e, esc(e));
export const teamContactMail = (topic, email, message) => mail({
  subject: `Kontakt: ${topic}`, title: "Neue Nachricht", pre: `${topic} · ${email}`, meta: [["Quelle", "Kontaktformular"]], foot: INTERNAL,
  body: rows([["Anliegen", esc(topic)], ["Von", mailto(email)]]) + h2("Nachricht") + quote(message) + button(answer(email, `Ihre Nachricht an Nox: ${topic}`), "Antworten"),
  text: `Anliegen: ${topic}\nVon: ${email}\n\n${message}`,
});
export const teamApplyMail = (job, name, email, message, links, files) => mail({
  subject: `Bewerbung: ${job} – ${name}`, title: "Neue Bewerbung", pre: `${job} · ${name}`, meta: [["Quelle", "Karriere"]], foot: INTERNAL,
  body: rows([["Stelle", esc(job)], ["Name", esc(name)], ["E-Mail", mailto(email)], ["Links", links ? esc(links) : "Keine"], ["Unterlagen", files.length ? files.map(([n, u]) => link(u, esc(n))).join("<br>") + `<br><span style="color:${GREY}">Links 7 Tage gültig</span>` : "Keine Dateien"]])
    + (message ? h2("Nachricht") + quote(message) : "") + button(answer(email, `Ihre Bewerbung bei Nox: ${job}`), "Antworten"),
  text: `Stelle: ${job}\nName: ${name}\nE-Mail: ${email}\nLinks: ${links || "keine"}\n\n${message || ""}\n\nUnterlagen (Links 7 Tage gültig):\n${files.map(([n, u]) => `${n}: ${u}`).join("\n") || "keine"}`,
});
export const teamLeadMail = (r, g) => mail({
  subject: `Neuer Lead: ${r.domain}${g ? ` (Note ${g.letter})` : ""}`, title: "Neuer Lead", meta: [["Quelle", "Tipps bestätigt"]], foot: INTERNAL,
  body: rows([["Domain", esc(r.domain)], ["E-Mail", mailto(r.email)], ["Gesamtnote", g ? `${esc(g.letter)}, ${esc(g.score)} von 1000 Punkten` : "Keine"]]) + button(`${SITE}/team/#kunden/firmen`, "Im Dashboard öffnen"),
  text: `Domain: ${r.domain}\nE-Mail: ${r.email}${g ? `\nGesamtnote: ${g.letter}, ${g.score} von 1000` : ""}\nDashboard: ${SITE}/team/#kunden/firmen`,
});
// ── full report from the dashboard and alarms of the monitor (nox-scan) ──
const MONITOR_FOOT = "Sie erhalten diese E-Mail, weil für diese Domain die Nox-Überwachung eingerichtet ist. Zum Abbestellen antworten Sie auf diese E-Mail.";
export function fullReportMail(domain, g, at, areas, monthly = false) {
  const intro = monthly ? `im Anhang finden Sie den Monatsbericht für ${domain}: die Grundprüfung mit Note und die vertieften Bereiche, jeweils mit Befund und Massnahme.` : `im Anhang finden Sie den Vollbericht für ${domain}. Er enthält die Grundprüfung mit Note und die vertieften Bereiche, jeweils mit Befund und Massnahme.`;
  const grade = g ? `${g.letter}, ${g.score} von 1000 Punkten` : "", close = "Die Massnahmen sind nach Dringlichkeit geordnet. Haben Sie Fragen zum Bericht? Antworten Sie einfach auf diese E-Mail.";
  return mail({
    subject: monthly ? `Monatsbericht für ${domain}` : `Ihr Vollbericht für ${domain}`, title: monthly ? "Ihr Monatsbericht" : "Ihr Vollbericht", at, pre: `Der ${monthly ? "Monatsbericht" : "Vollbericht"} für ${domain} liegt als PDF bei.`, meta: [["Für", esc(domain)]],
    ...(monthly ? { foot: esc(MONITOR_FOOT), footText: MONITOR_FOOT } : {}),
    body: p("Guten Tag") + p(esc(intro)) + rows([["Domain", esc(domain)], ...(g ? [["Gesamtnote", esc(grade)]] : []), ...areas.map(([k, v]) => [esc(k), esc(v)])]) + p(esc(close)),
    text: `Guten Tag\n\n${intro}\n\n${g ? `Gesamtnote: ${grade}\n` : ""}${areas.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${close}`,
  });
}
export function alertMail(domain, alerts, at) {
  const n = alerts.length, what = n === 1 ? "eine Änderung" : `${n} Änderungen`, foot = MONITOR_FOOT;
  return mail({
    subject: `Nox-Überwachung: ${n === 1 ? alerts[0].title : `${n} Änderungen bei ${domain}`}`, title: n === 1 ? "Änderung erkannt" : "Änderungen erkannt", at, pre: alerts[0].title, meta: [["Für", esc(domain)]], foot: esc(foot), footText: foot,
    body: p("Guten Tag") + p(`die Überwachung hat bei ${esc(domain)} ${what} festgestellt.`)
      + alerts.slice(0, 20).map((a) => h2(`${esc(a.title)} &nbsp;${chip(CHIP[a.status] ? a.status : "info")}`) + (a.detail ? p(esc(a.detail).replace(/\n/g, "<br>")) : "")).join("")
      + p("Möchten Sie den aktuellen Vollbericht? Antworten Sie einfach auf diese E-Mail."),
    text: `Guten Tag\n\ndie Überwachung hat bei ${domain} ${what} festgestellt.\n\n${alerts.slice(0, 20).map((a) => `- ${a.title}${a.detail ? `\n  ${a.detail.replace(/\n/g, "\n  ")}` : ""}`).join("\n")}\n\nMöchten Sie den aktuellen Vollbericht? Antworten Sie einfach auf diese E-Mail.`,
  });
}
