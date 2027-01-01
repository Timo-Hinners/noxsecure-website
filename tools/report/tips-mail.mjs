// Nox · die Mails der Tipps-Reihe (nox-report): Bestätigung, drei Schritte, letzte Mail. Alle als Brief mit der Nox-Signatur.
const SITE = "https://noxsecure.com";
const F = "font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;";
const INK = "#0b0d0e", GREY = "#666c73", LINE = "#d9dadb", BODY = "#3d4146", PAGE = "#f4f4f2";
const FONT = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const SF = `font-family:${FONT};`;
const SIGNATURE = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:100%;max-width:520px;margin-top:26px">
<tr><td colspan="2" style="${F}font-size:15px;line-height:1.5;color:${INK};padding:0 0 14px">Freundliche Grüsse</td></tr>
<tr><td colspan="2" style="${F}font-size:15px;line-height:1.4;font-weight:600;letter-spacing:-0.2px;color:${INK}">Timo Hinners</td></tr>
<tr><td colspan="2" style="${F}font-size:13px;line-height:1.4;color:${GREY};padding:2px 0 0">Gründer</td></tr>
<tr><td colspan="2" style="font-size:0;line-height:0;height:18px">&nbsp;</td></tr>
<tr><td colspan="2" style="border-top:1px solid ${LINE};font-size:0;line-height:0;height:16px">&nbsp;</td></tr>
<tr><td style="${F}vertical-align:top;padding:0 16px 0 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr><td style="padding:0 8px 0 0;vertical-align:middle"><img src="https://noxsecure.com/img/mail/nox-mark-64.png" width="20" height="20" alt="" style="display:block;width:20px;height:20px;border:0"></td><td style="${F}vertical-align:middle;font-size:15px;line-height:1;font-weight:600;letter-spacing:-0.3px;color:${INK};white-space:nowrap">Nox Security</td></tr><tr><td colspan="2" style="${F}padding:5px 0 0;font-size:12px;line-height:1.3;color:${GREY};white-space:nowrap">Der Blick von aussen</td></tr></table></td>
<td style="${F}vertical-align:top;text-align:right;font-size:13px;line-height:1.5;white-space:nowrap;padding-top:2px"><a href="https://noxsecure.com" style="color:${INK};text-decoration:none;font-weight:500">noxsecure.com</a></td></tr>
<tr><td colspan="2" style="${F}padding:16px 0 0;font-size:11px;line-height:1.4;color:${GREY}">Nox Security · Hölibachstrasse 122b · 8912 Obfelden · Schweiz</td></tr>
</table>`;
const SIGNATURE_TEXT = "Freundliche Grüsse\n\nTimo Hinners\nGründer\n\nNox Security · Der Blick von aussen\nnoxsecure.com\nHölibachstrasse 122b · 8912 Obfelden · Schweiz";
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const p = (t) => `<p style="${SF}margin:0 0 14px;font-size:15px;line-height:1.6;color:${BODY}">${t}</p>`;
export const h1 = (t) => `<h1 style="${SF}margin:0 0 14px;font-size:24px;line-height:1.25;font-weight:600;letter-spacing:-0.4px;color:${INK}">${t}</h1>`;
export const button = (href, label) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 22px"><tr><td style="background:${INK}"><a href="${esc(href)}" style="${SF}display:inline-block;padding:13px 22px;font-size:15px;font-weight:500;color:#ffffff;text-decoration:none">${label}</a></td></tr></table>`;
const LABEL = { fail: "Handeln", warn: "Verbessern" };
const LCOL = { fail: "#b3261e", warn: "#8a5a00" };

export function shell(inner, footer) {
  const head = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 26px"><tr><td style="padding:0 8px 0 0;vertical-align:middle"><img src="https://noxsecure.com/img/mail/nox-mark-64.png" width="20" height="20" alt="Nox" style="display:block;width:20px;height:20px;border:0"></td><td style="${SF}vertical-align:middle;font-size:15px;line-height:1;font-weight:600;letter-spacing:-0.3px;color:${INK}">Nox Security</td></tr></table>`;
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"></head>
<body style="margin:0;padding:0;background:${PAGE}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAGE}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;${SF}color:${INK}"><tr><td style="padding:34px 40px 30px">${head}${inner}
<div style="border-top:1px solid ${LINE};margin-top:26px;padding-top:16px;${SF}font-size:12px;line-height:1.55;color:${GREY}">${footer}</div>
</td></tr></table></td></tr></table></body></html>`;
}
const when = (d) => new Date(d).toLocaleDateString("de-CH", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Zurich" });
const unsubUrl = (id, t) => `${SITE}/#bericht/abmelden/${id}/${t}`;
const unsubFooter = (r, t) => `Sie erhalten diese E-Mail, weil Sie am ${when(r.consent_at)} auf noxsecure.com Tipps zu Ihrem Ergebnis für ${esc(r.domain)} bestellt und per Klick bestätigt haben. Es folgen höchstens zwei E-Mails. <a href="${esc(unsubUrl(r.id, t))}" style="color:${GREY}">Abmelden</a>`;

const topFindings = (checks, n) => (checks || []).filter((c) => (c.status === "fail" || c.status === "warn") && c.weight > 0)
  .sort((x, y) => (x.status === "fail" ? 0 : 1) - (y.status === "fail" ? 0 : 1) || y.weight - x.weight).slice(0, n);
const findingRows = (list, withWhy) => list.map((c, i) => `<tr><td style="${SF}padding:14px 0;border-top:1px solid ${LINE};vertical-align:top;width:26px;font-size:14px;color:${GREY}">${i + 1}</td><td style="${SF}padding:14px 0;border-top:1px solid ${LINE}"><span style="font-size:12px;font-weight:600;color:${LCOL[c.status]}">${LABEL[c.status]}</span><div style="font-size:15px;font-weight:600;margin-top:2px">${esc(c.name)}</div><div style="font-size:14px;line-height:1.55;color:${BODY};margin-top:4px">${esc(c.found)}</div>${withWhy ? `<div style="font-size:14px;line-height:1.55;color:${BODY};margin-top:8px"><b>Warum:</b> ${esc(c.why)}</div>` : ""}<div style="font-size:14px;line-height:1.55;color:${BODY};margin-top:6px"><b>So beheben:</b> ${esc(c.fix)}</div></td></tr>`).join("");
const findingText = (list) => list.map((c, i) => `${i + 1}. ${c.name} (${LABEL[c.status]})\n   ${c.found}\n   So beheben: ${c.fix}`).join("\n\n");

export function confirmMail(domain, token) {
  const link = `${SITE}/#bericht/bestaetigen/${token}`;
  const html = shell(h1("Bitte bestätigen Sie Ihre Anmeldung") + p("Guten Tag") + p(`Sie haben auf noxsecure.com Tipps zu Ihrem Ergebnis für <b>${esc(domain)}</b> bestellt. Bitte bestätigen Sie, dass diese Adresse Ihnen gehört. Danach erhalten Sie in den nächsten zwei Wochen höchstens zwei kurze E-Mails mit den nächsten Schritten.`) + button(link, "Ja, bestätigen") + p(`<span style="font-size:13px;color:${GREY}">Der Link gilt 7 Tage. Falls der Knopf nicht funktioniert: <a href="${esc(link)}" style="color:${GREY};word-break:break-all">${esc(link)}</a></span>`) + SIGNATURE,
    "Sie haben nichts bestellt? Dann ignorieren Sie diese E-Mail. Ohne Bestätigung senden wir nichts weiter und löschen die Anfrage nach 30 Tagen.");
  const text = `Guten Tag\n\nSie haben auf noxsecure.com Tipps zu Ihrem Ergebnis für ${domain} bestellt. Bitte bestätigen Sie mit diesem Link (7 Tage gültig):\n${link}\n\nSie haben nichts bestellt? Dann ignorieren Sie diese E-Mail. Ohne Bestätigung senden wir nichts weiter.\n\n\n${SIGNATURE_TEXT}`;
  return { subject: `Bitte bestätigen: Tipps zu Ihrem Nox-Check für ${domain}`, html, text };
}
export function stepsMail(r, scan, t) {
  const top = topFindings(scan?.result?.checks || [], 3), g = scan?.result?.grade;
  const intro = top.length
    ? p(`vor ein paar Tagen haben Sie <b>${esc(r.domain)}</b> mit Nox geprüft${g ? ` (Note ${esc(g.letter)})` : ""}. Hier sind die drei Schritte, die bei Ihnen am meisten bringen, in dieser Reihenfolge. Die meisten erledigt Ihre IT oder Ihr Hoster in weniger als einer Stunde.`)
    : p(`vor ein paar Tagen haben Sie <b>${esc(r.domain)}</b> mit Nox geprüft. Es gab keine dringenden Befunde. Sinnvoll ist trotzdem, die Prüfung nach jeder Änderung an Website, Hosting oder E-Mail zu wiederholen.`);
  const html = shell(h1(top.length ? `Die 3 wichtigsten Schritte für ${esc(r.domain)}` : `Gute Nachrichten zu ${esc(r.domain)}`) + p("Guten Tag") + intro
    + (top.length ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:18px">${findingRows(top, true)}</table>` : "")
    + p("Wenn Sie einen Schritt umgesetzt haben, prüfen Sie die Domain einfach erneut. Die Note ändert sich sofort.") + button(`${SITE}/#check`, "Domain erneut prüfen")
    + p(`Fragen dazu? Antworten Sie einfach auf diese E-Mail.`) + SIGNATURE, unsubFooter(r, t));
  const text = `Guten Tag\n\n${top.length ? `hier sind die drei wichtigsten Schritte für ${r.domain}:\n\n${findingText(top)}` : `zu ${r.domain} gab es keine dringenden Befunde.`}\n\nErneut prüfen: ${SITE}/#check\n\n${SIGNATURE_TEXT}\n\nAbmelden: ${unsubUrl(r.id, t)}`;
  return { subject: top.length ? `Die 3 wichtigsten Schritte für ${r.domain}` : `Ihr Nox-Check für ${r.domain}: keine dringenden Befunde`, html, text };
}
export function offerMail(r, t) {
  const html = shell(h1(`Kurze Frage zu ${esc(r.domain)}`) + p("Guten Tag")
    + p(`vor zehn Tagen haben Sie ${esc(r.domain)} mit Nox geprüft. Konnten Sie die wichtigsten Punkte umsetzen?`)
    + p("Wenn Sie möchten, gehe ich das Ergebnis in einem kurzen Gespräch von 15 Minuten mit Ihnen oder Ihrer IT durch: was zuerst zählt, was sich lohnt und was warten kann. Kostenlos und unverbindlich.")
    + p("Antworten Sie einfach auf diese E-Mail mit zwei, drei Zeitfenstern, die Ihnen passen. Oder schicken Sie uns Ihre Frage über das Formular.") + button(`${SITE}/#anfrage`, "Gespräch anfragen")
    + p(`Das ist die letzte E-Mail dieser Reihe. Danach melden wir uns nur, wenn Sie uns schreiben.`) + SIGNATURE, unsubFooter(r, t));
  const text = `Guten Tag\n\nvor zehn Tagen haben Sie ${r.domain} mit Nox geprüft. Wenn Sie möchten, gehe ich das Ergebnis in einem kurzen Gespräch von 15 Minuten mit Ihnen oder Ihrer IT durch, kostenlos und unverbindlich. Antworten Sie einfach auf diese E-Mail mit zwei, drei Zeitfenstern.\n\nDas ist die letzte E-Mail dieser Reihe.\n\n${SIGNATURE_TEXT}\n\nAbmelden: ${unsubUrl(r.id, t)}`;
  return { subject: `Kurze Frage zu ${r.domain}`, html, text };
}

