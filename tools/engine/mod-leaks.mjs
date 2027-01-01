// Nox · engine · module "leaks": does the domain show up in known data leaks and in logs of password-stealing malware?
// We ask public leak registers and keep numbers and dates only. Never passwords, never the leaked records themselves.
// Single mailboxes are checked only for a domain whose owner has proven control (DNS record) and named the addresses.
import { getJson, counts, sortFindings, plural, dateCH, host } from "./net.mjs";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function run(domain, ctx) {
  const f = [], add = (x) => f.push(x), sources = {}, details = ctx.level === "full" && !!ctx.domainRow?.verified_at && (ctx.domainRow?.mailboxes || []).length > 0;
  const [hr, hibp] = await Promise.all([getJson(`https://cavalier.hudsonrock.com/api/json/v2/osint-tools/search-by-domain?domain=${encodeURIComponent(domain)}`, { timeout: 14000 }), getJson(`https://haveibeenpwned.com/api/v3/breaches?domain=${encodeURIComponent(domain)}`, { timeout: 10000 })]);
  sources["Hudson Rock"] = { ok: hr.ok, note: hr.ok ? undefined : hr.status ? `Status ${hr.status}` : "keine Antwort" }; sources["Have I Been Pwned"] = { ok: hibp.ok, note: hibp.ok ? undefined : hibp.status ? `Status ${hibp.status}` : "keine Antwort" };
  const j = hr.json, num = (v) => (Number.isFinite(+v) ? +v : 0), day = (v) => (v && !isNaN(Date.parse(v)) ? new Date(v).toISOString().slice(0, 10) : null);
  const stealer = hr.ok && j && typeof j === "object" ? { employees: num(j.employees), users: num(j.users), thirdParties: num(j.third_parties), lastEmployee: day(j.last_employee_compromised), lastUser: day(j.last_user_compromised) } : null;
  const breaches = Array.isArray(hibp.json) ? hibp.json.slice(0, 20).map((b) => ({ name: String(b.Title || b.Name || "").slice(0, 60), date: day(b.BreachDate), records: Number.isFinite(+b.PwnCount) ? +b.PwnCount : null, data: (b.DataClasses || []).slice(0, 8).map(String) })) : [];
  const mailboxes = [];
  if (details) {
    const own = ctx.domainRow.mailboxes.map((m) => String(m).trim().toLowerCase()).filter((m) => { const d = host(m.split("@")[1] || ""); return /^[^\s@]+@[^\s@]+$/.test(m) && (d === domain || d.endsWith(`.${domain}`)); }).slice(0, 20);
    let okN = 0;
    for (const email of own) {
      const r = await getJson(`https://api.xposedornot.com/v1/breach-analytics?email=${encodeURIComponent(email)}`, { timeout: 9000 });
      if (r.ok || r.status === 404) okN++;
      const det = r.json?.ExposedBreaches?.breaches_details;
      mailboxes.push({ email, breaches: Array.isArray(det) ? det.slice(0, 30).map((b) => ({ name: String(b.breach || "").slice(0, 60), date: b.xposed_date ? String(b.xposed_date).slice(0, 10) : null })) : [] });
      await sleep(1200);
    }
    sources["XposedOrNot"] = { ok: okN > 0 || !own.length, n: own.length };
  }
  if (stealer?.employees > 0) add({ id: "l-staff", name: "Zugangsdaten von Mitarbeitenden gestohlen", status: "fail", found: `${plural(stealer.employees, "Gerät mit gespeicherten Zugangsdaten", "Geräte mit gespeicherten Zugangsdaten")} von Mitarbeitenden Ihrer Domain ${stealer.employees === 1 ? "wurde" : "wurden"} von Schadsoftware ausgelesen${stealer.lastEmployee ? `, zuletzt am ${dateCH(stealer.lastEmployee)}` : ""}.`,
    why: "Solche Schadsoftware (Infostealer) kopiert alle im Browser gespeicherten Passwörter und Sitzungen. Die Daten werden gehandelt und sind der häufigste Einstieg bei Ransomware-Angriffen.",
    fix: "Alle Passwörter der betroffenen Personen ändern, aktive Sitzungen abmelden, Zwei-Faktor-Anmeldung überall einschalten und die Geräte neu aufsetzen. Welche Konten betroffen sind, zeigt Hudson Rock dem Inhaber der Domain." });
  if (stealer?.users > 0) add({ id: "l-users", name: "Zugangsdaten von Kunden gestohlen", status: "warn", found: `${plural(stealer.users, "Gerät von Nutzern", "Geräte von Nutzern")} mit gespeicherten Anmeldungen für Ihre Dienste ${stealer.users === 1 ? "wurde" : "wurden"} ausgelesen${stealer.lastUser ? `, zuletzt am ${dateCH(stealer.lastUser)}` : ""}.`,
    why: "Mit diesen Anmeldedaten können sich Dritte als Ihre Kunden anmelden.", fix: "Zwei-Faktor-Anmeldung für Kundenkonten anbieten, Anmeldungen von neuen Geräten bestätigen lassen und auffällige Anmeldungen sperren." });
  if (stealer?.thirdParties > 0) add({ id: "l-third", name: "Anmeldungen bei Drittdiensten", status: "info", found: `${plural(stealer.thirdParties, "ausgelesenes Gerät enthielt", "ausgelesene Geräte enthielten")} Anmeldungen mit Adressen Ihrer Domain bei fremden Diensten.`, why: "Wird dasselbe Passwort mehrfach verwendet, sind auch Ihre Systeme betroffen.", fix: "Einen Passwort-Manager einführen und Passwörter nie mehrfach verwenden." });
  for (const b of breaches) add({ id: `l-breach-${b.name}`, name: `Bekanntes Datenleck: ${b.name}`, status: "fail", found: `Ihr Dienst ist als Quelle eines Datenlecks verzeichnet${b.date ? ` (${dateCH(b.date)})` : ""}${b.records ? `, ${b.records.toLocaleString("de-CH")} Datensätze` : ""}${b.data.length ? `. Betroffen: ${b.data.join(", ")}` : ""}.`, why: "Die Daten sind öffentlich im Umlauf.", fix: "Prüfen, ob die Betroffenen informiert und die Passwörter zurückgesetzt wurden. Die Ursache des Lecks muss behoben sein." });
  const hitM = mailboxes.filter((m) => m.breaches.length);
  if (hitM.length) add({ id: "l-mailbox", name: "Postfächer in Datenlecks", status: "warn", found: `${hitM.length} von ${plural(mailboxes.length, "geprüften Postfach kommt", "geprüften Postfächern kommen")} in bekannten Datenlecks vor.`, why: "Zu diesen Adressen sind Passwörter oder andere Angaben aus fremden Diensten im Umlauf. Angreifer probieren sie bei Ihren Systemen aus.", fix: "Die Passwörter dieser Personen ändern, Zwei-Faktor-Anmeldung einschalten und vor gezielten Phishing-Mails warnen." });
  if (!f.length) add(stealer || hibp.ok ? { id: "l-ok", name: "Keine Funde in den Datenleck-Quellen", status: "ok", found: "Zu dieser Domain gibt es in den abgefragten Quellen keinen Fund.", why: "Das ist eine Momentaufnahme: Neue Lecks kommen laufend dazu.", fix: "Keine Massnahme nötig. Eine laufende Überwachung meldet neue Funde." }
    : { id: "l-na", name: "Datenleck-Quellen nicht erreichbar", status: "info", found: "Die Quellen haben gerade nicht geantwortet.", why: "Ohne Antwort gibt es kein Ergebnis.", fix: "Die Prüfung später wiederholen." });
  const findings = sortFindings(f), n = (stealer?.employees || 0) + (stealer?.users || 0);
  return { summary: n || breaches.length ? `${plural(n, "ausgelesenes Gerät", "ausgelesene Geräte")} mit Zugangsdaten zur Domain${breaches.length ? `, ${plural(breaches.length, "bekanntes Datenleck", "bekannte Datenlecks")}` : ""}.` : stealer || hibp.ok ? "Kein Fund in den abgefragten Quellen." : "Die Quellen haben gerade nicht geantwortet.", counts: counts(findings), findings, sources,
    data: { level: details ? "details" : "anzahl", stealer, breaches, mailboxes, attribution: ["Infostealer-Daten: Hudson Rock (hudsonrock.com)", "Datenlecks: Have I Been Pwned (haveibeenpwned.com)", ...(details ? ["Postfach-Abgleich: XposedOrNot (xposedornot.com)"] : [])] } };
}
