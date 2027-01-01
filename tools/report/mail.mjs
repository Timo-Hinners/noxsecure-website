// Nox · Begleitmail zum PDF-Bericht: ein normaler, persönlicher Brief mit der Nox-Signatur. Der Inhalt steht im PDF.
// Keine eingebetteten Bilder (cid): sonst verpackt der Versand alles als "related" und manche Mailprogramme zeigen das PDF nicht an.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const INK = "#0b0d0e", GREY = "#666c73", LINE = "#d9dadb";
const F = "font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;";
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
/** {subject, html, text}; link = download page of this report */
export function reportMail(domain, g, at, link) {
  const day = new Date(at).toLocaleDateString("de-CH", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Zurich" });
  const p = (t) => `<p style="${F}margin:0 0 16px;font-size:15px;line-height:1.6;color:${INK}">${t}</p>`;
  const a = `im Anhang finden Sie den Sicherheitsbericht für `, b = `, den Sie am ${day} auf noxsecure.com angefordert haben. Die Gesamtnote ist ${g.letter}, mit ${g.score} von 1000 Punkten.`;
  const c = "Im PDF steht zu jedem Befund, was wir von aussen gesehen haben und wie Sie ihn beheben.";
  const q = "Haben Sie Fragen zum Bericht? Antworten Sie einfach auf diese E-Mail, ich helfe Ihnen gerne weiter.";
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"></head>
<body style="margin:0;padding:0;background:#ffffff"><div style="max-width:600px;padding:20px 16px">${p("Guten Tag")}${p(a + esc(domain) + esc(b))}${p(c)}${p(`Falls Sie den Anhang nicht sehen: <a href="${esc(link)}" style="color:${INK};text-decoration:underline">Bericht als PDF herunterladen</a>. Der Link gilt 30 Tage.`)}${p(q)}${SIGNATURE}</div></body></html>`;
  const text = `Guten Tag\n\n${a}${domain}${b}\n\n${c}\n\nFalls Sie den Anhang nicht sehen, können Sie den Bericht hier herunterladen (30 Tage gültig):\n${link}\n\n${q}\n\nFreundliche Grüsse\n\nTimo Hinners\nGründer\n\nNox Security · Der Blick von aussen\nnoxsecure.com\nHölibachstrasse 122b · 8912 Obfelden · Schweiz`;
  return { subject: `Ihr Sicherheitsbericht für ${domain}`, html, text };
}
