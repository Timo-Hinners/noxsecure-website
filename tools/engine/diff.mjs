// Nox · engine · what changed between two checks of the same domain. Each change becomes an alarm for the monitor.
import { plural } from "./net.mjs";
const R = (s, m) => s?.parts?.[m]?.result || null;
export function diff(prev, cur) {
  const out = [], add = (kind, status, title, detail = "") => out.push({ kind, status, title: title.slice(0, 160), detail: detail.slice(0, 600) });
  if (!prev) return out;
  if (prev.grade && cur.grade && prev.grade !== cur.grade) add("grade", cur.grade > prev.grade ? "warn" : "ok", `Note ${cur.grade > prev.grade ? "gesunken" : "gestiegen"}: von ${prev.grade} auf ${cur.grade}`, `Punkte: ${prev.score} → ${cur.score}.`);
  const pb = R(prev, "base")?.data?.checks, cb = R(cur, "base")?.data?.checks;
  if (pb && cb) { const was = new Map(pb.map((c) => [c.id, c.status])); for (const c of cb) if (c.status === "fail" && was.has(c.id) && was.get(c.id) !== "fail") add("check", "warn", `Neu mit Handlungsbedarf: ${c.name}`, c.found); }
  const ps = R(prev, "surface")?.data, cs = R(cur, "surface")?.data;
  if (ps && cs) {
    const old = new Map(ps.hosts.map((h) => [h.name, h])), now = new Set(cs.hosts.map((h) => h.name)), fresh = cs.hosts.filter((h) => !old.has(h.name)), left = ps.hosts.filter((h) => !now.has(h.name));
    if (fresh.length && ps.hosts.length) add("host-new", "warn", `${plural(fresh.length, "neuer Host", "neue Hosts")} gefunden`, fresh.slice(0, 10).map((h) => h.name).join(", "));
    if (left.length > 0 && left.length <= 20) add("host-gone", "info", `${plural(left.length, "Host", "Hosts")} nicht mehr erreichbar`, left.slice(0, 10).map((h) => h.name).join(", "));
    for (const h of cs.hosts) { const o = old.get(h.name);
      if (h.flags.includes("verwaist") && !(o && o.flags.includes("verwaist"))) add("orphan", h.status === "fail" ? "fail" : "warn", `Verwaister DNS-Eintrag: ${h.name}`, `Zeigt auf ${h.cname}, das Ziel existiert nicht mehr.`);
      const d = h.cert?.days, od = o?.cert?.days;
      if (d != null) for (const lim of [1, 7, 21]) { if (d < lim && (od == null || od >= lim)) { add("cert", d < 7 ? "fail" : "warn", d < 0 ? `Zertifikat abgelaufen: ${h.name}` : `Zertifikat läuft in ${plural(d, "Tag", "Tagen")} ab: ${h.name}`, "Bitte die Erneuerung prüfen."); break; } } }
  }
  const pm = R(prev, "mail")?.data, cm = R(cur, "mail")?.data;
  if (pm && cm) {
    if ((pm.spf?.raw || "") !== (cm.spf?.raw || "")) add("spf", "warn", cm.spf ? "SPF-Eintrag geändert" : "SPF-Eintrag entfernt", `Vorher: ${pm.spf?.raw || "keiner"}\nJetzt: ${cm.spf?.raw || "keiner"}`);
    if ((pm.dmarc?.raw || "") !== (cm.dmarc?.raw || "")) add("dmarc", "warn", cm.dmarc ? "DMARC-Eintrag geändert" : "DMARC-Eintrag entfernt", `Vorher: ${pm.dmarc?.raw || "keiner"}\nJetzt: ${cm.dmarc?.raw || "keiner"}`);
    if (pm.verdict !== cm.verdict) add("mail", cm.verdict === "geschuetzt" ? "ok" : "warn", `E-Mail-Schutz jetzt: ${{ offen: "offen", teilweise: "teilweise geschützt", geschuetzt: "geschützt" }[cm.verdict]}`, cm.verdictText || "");
    const pmx = pm.mx.map((m) => m.host).sort().join(","), cmx = cm.mx.map((m) => m.host).sort().join(","); if (pmx !== cmx) add("mx", "warn", "Mailserver (MX) geändert", `Vorher: ${pmx || "keiner"}\nJetzt: ${cmx || "keiner"}`);
  }
  const pl = R(prev, "leaks")?.data, cl = R(cur, "leaks")?.data;
  if (pl?.stealer && cl?.stealer) { const d = cl.stealer.employees - pl.stealer.employees; if (d > 0) add("leak", "fail", `${plural(d, "neuer Infostealer-Fund", "neue Infostealer-Funde")} bei Mitarbeitenden`, `Gesamt jetzt ${cl.stealer.employees}.`);
    const u = cl.stealer.users - pl.stealer.users; if (u > 0) add("leak-users", "warn", `${plural(u, "neuer Infostealer-Fund", "neue Infostealer-Funde")} bei Kunden-Konten`, `Gesamt jetzt ${cl.stealer.users}.`); }
  if (pl && cl) { const had = new Set(pl.breaches.map((b) => b.name)); for (const b of cl.breaches) if (!had.has(b.name)) add("breach", "fail", `Neues Datenleck verzeichnet: ${b.name}`, b.date || "");
    const hadM = new Map((pl.mailboxes || []).map((m) => [m.email, m.breaches.length])); for (const m of cl.mailboxes || []) if (hadM.has(m.email) && m.breaches.length > hadM.get(m.email)) add("mailbox", "warn", `Postfach in neuem Datenleck: ${m.email}`, m.breaches.slice(0, 3).map((b) => b.name).join(", ")); }
  const pbr = R(prev, "brand")?.data, cbr = R(cur, "brand")?.data;
  if (pbr && cbr) { const had = new Map(pbr.registered.map((r) => [r.domain, r])); for (const r of cbr.registered) { const o = had.get(r.domain); if (!o) add("lookalike", r.mx ? "warn" : "info", `Neue ähnliche Domain registriert: ${r.domain}`, r.mx ? "Mit Mailserver." : "Ohne Mailserver."); else if (r.mx && !o.mx) add("lookalike-mx", "warn", `Ähnliche Domain hat jetzt einen Mailserver: ${r.domain}`, ""); } }
  const pt = R(prev, "tls")?.data, ct = R(cur, "tls")?.data;
  if (pt && ct) { if (pt.pqReady !== ct.pqReady) add("pq", ct.pqReady ? "ok" : "info", ct.pqReady ? "Post-Quanten-Schlüsselaustausch jetzt aktiv" : "Post-Quanten-Schlüsselaustausch nicht mehr aktiv", ct.pqText || "");
    const oldOn = (d) => d.hosts.some((h) => h.tls10 || h.tls11); if (!oldOn(pt) && oldOn(ct)) add("tls-old", "warn", "Veraltete TLS-Version wieder eingeschaltet", "TLS 1.0 oder 1.1 antwortet wieder."); }
  const pw = R(prev, "web")?.data, cw = R(cur, "web")?.data;
  if (pw && cw) { const had = new Map(pw.tech.map((t) => [t.name, t])); for (const t of cw.tech) { const o = had.get(t.name); if (t.eolState === "abgelaufen" && o && o.eolState !== "abgelaufen") add("eol", "fail", `${t.name} ${t.version || ""} erhält keine Sicherheitsupdates mehr`, ""); if (t.vulns.length && o && t.vulns.length > o.vulns.length) add("vuln", "warn", `Neue bekannte Schwachstelle in ${t.name} ${t.version || ""}`, t.vulns.slice(0, 3).map((v) => v.id).join(", ")); } }
  return out;
}
