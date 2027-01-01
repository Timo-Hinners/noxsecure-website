// Nox · engine · module "brand": which look-alike domains are registered? Built from typing errors, swapped endings and similar-looking
// characters, then checked in public DNS only. A registered look-alike with a mail server can send convincing phishing in the company's name.
import { dns, host, pool, resolve, network, counts, sortFindings, plural, uniq, apexOf } from "./net.mjs";
const TLDS = ["ch", "com", "net", "org", "de", "at", "li", "eu", "swiss", "io", "co", "info", "biz", "app", "shop", "online", "fr", "it"];
const NEAR = { a: "sq", b: "vn", c: "xv", d: "sf", e: "wr", f: "dg", g: "fh", h: "gj", i: "uo", j: "hk", k: "jl", l: "k", m: "n", n: "bm", o: "ip", p: "o", q: "wa", r: "et", s: "ad", t: "rz", u: "zi", v: "cb", w: "qe", x: "yc", y: "x", z: "tu" };
const LOOK = [["o", "0"], ["l", "1"], ["i", "1"], ["i", "l"], ["l", "i"], ["m", "rn"], ["w", "vv"], ["e", "3"], ["a", "4"], ["s", "5"], ["g", "q"], ["u", "v"]];
export function candidates(domain) {
  const { label, suffix } = apexOf(domain), out = new Map(), put = (l, s, kind) => { const d = `${l}.${s}`; if (l && l !== label || s !== suffix) if (/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(l) && !out.has(d) && d !== `${label}.${suffix}`) out.set(d, kind); };
  for (const t of TLDS) put(label, t, "endung");
  const long = label.length > 4;   // with very short names a typing error is simply another company
  for (let i = 0; long && i < label.length; i++) {
    put(label.slice(0, i) + label.slice(i + 1), suffix, "tippfehler");                                                 // one letter missing
    if (i < label.length - 1) put(label.slice(0, i) + label[i + 1] + label[i] + label.slice(i + 2), suffix, "tippfehler");   // two letters swapped
    put(label.slice(0, i) + label[i] + label.slice(i), suffix, "tippfehler");                                            // one letter doubled
    for (const c of NEAR[label[i]] || "") put(label.slice(0, i) + c + label.slice(i + 1), suffix, "tippfehler");        // neighbouring key
    if (i > 0 && label[i] !== "-" && label[i - 1] !== "-") put(`${label.slice(0, i)}-${label.slice(i)}`, suffix, "bindestrich");
  }
  if (long) for (const [a, b] of LOOK) { let i = -1; while ((i = label.indexOf(a, i + 1)) !== -1) put(label.slice(0, i) + b + label.slice(i + a.length), suffix, "zeichen"); }
  if (label.includes("-")) put(label.replace(/-/g, ""), suffix, "bindestrich");
  for (const x of ["-ag", "-gmbh", "-group", "-online", "-shop", "-login", "-portal", "-support", "-service", "-secure", "ag", "gmbh", "group", "online"]) put(label + x, suffix, "zusatz");
  for (const x of ["my", "mein", "login-", "portal-", "secure-"]) put(x + label, suffix, "zusatz");
  return [...out].map(([d, kind]) => ({ domain: d, kind }));
}
export async function run(domain, ctx) {
  const apex = apexOf(domain).apex, short = apexOf(domain).label.length <= 4, preview = ctx.level === "preview", cand = candidates(apex).slice(0, preview ? 90 : 260);
  const ownNs = new Set((await dns(apex, "NS")).data.map(host).map((n) => apexOf(n).apex));
  const looked = await pool(cand, 30, async (c) => { const ns = await dns(c.domain, "NS"); return ns.status === 0 && ns.data.length ? { ...c, ns: ns.data.map(host) } : null; });
  const reg = looked.filter(Boolean);
  const registered = (await pool(reg.slice(0, 60), 12, async (c) => {
    const [a, mx] = await Promise.all([resolve(c.domain), dns(c.domain, "MX")]), hasMx = mx.data.some((m) => !/^0\s+\.$/.test(m)), net = a.pub[0] ? await network(a.pub[0]) : null;
    const sameNs = c.ns.some((n) => ownNs.has(apexOf(n).apex)) && ![...ownNs].some((n) => /cloudflare\.com|domaincontrol\.com|registrar-servers\.com|hostpoint\.ch|infomaniak\.(ch|com)|ui-dns\.|awsdns|googledomains\.com|azure-dns|sedoparking\.com|parkingcrew|bodis\.com/.test(n));
    return { domain: c.domain, kind: c.kind, ips: a.ips.slice(0, 2), mx: hasMx, web: a.ips.length > 0, org: net?.org || null, own: sameNs, status: sameNs ? "ok" : hasMx && !(short && c.kind === "endung") ? "warn" : "info" };
  })).filter(Boolean).sort((x, y) => ({ warn: 0, info: 1, ok: 2 }[x.status] - { warn: 0, info: 1, ok: 2 }[y.status]) || x.domain.localeCompare(y.domain));
  const f = [], risky = registered.filter((r) => r.status === "warn"), other = registered.filter((r) => r.status === "info"), own = registered.filter((r) => r.own);
  if (risky.length) f.push({ id: "b-mail", name: "Doppelgänger-Domains mit Mailserver", status: "warn", found: `${plural(risky.length, "ähnliche Domain ist", "ähnliche Domains sind")} registriert und ${risky.length === 1 ? "hat" : "haben"} einen Mailserver: ${risky.slice(0, 8).map((r) => r.domain).join(", ")}${risky.length > 8 ? ` und ${risky.length - 8} weitere` : ""}.`,
    why: "Von solchen Adressen kommen täuschend echte Rechnungen und Zahlungsaufforderungen an Ihre Kunden und Mitarbeitenden. Ihr eigener E-Mail-Schutz greift dort nicht.", fix: "Prüfen, wem die Domains gehören (Whois). Gehören sie nicht Ihnen: Mitarbeitende und Buchhaltung warnen, die Domains im Mailfilter sperren und bei offensichtlichem Missbrauch beim Registrar melden. Wichtige Varianten selbst registrieren." });
  if (other.length) f.push({ id: "b-reg", name: "Weitere ähnliche Domains", status: "info", found: `${plural(other.length, "ähnliche Domain ist", "ähnliche Domains sind")} registriert${short ? "" : ", ohne Mailserver"}: ${other.slice(0, 8).map((r) => r.domain).join(", ")}${other.length > 8 ? ` und ${other.length - 8} weitere` : ""}.`, why: short ? "Bei einem so kurzen Namen gehören andere Endungen fast immer anderen Firmen. Wichtig sind sie nur, wenn jemand damit gezielt Ihre Firma nachahmt." : "Viele davon sind harmlos oder gehören anderen Firmen mit ähnlichem Namen. Ein Mailserver lässt sich jederzeit nachrüsten.", fix: short ? "Keine Massnahme nötig. Die für Sie wichtigen Endungen (.ch, .com, .swiss) selbst registrieren, soweit sie frei sind." : "Beobachten. Eine Überwachung meldet, sobald eine davon einen Mailserver bekommt." });
  if (own.length) f.push({ id: "b-own", name: "Vermutlich eigene Varianten", status: "ok", found: `${plural(own.length, "Variante nutzt", "Varianten nutzen")} dieselben Nameserver wie Ihre Domain und ${own.length === 1 ? "gehört" : "gehören"} vermutlich Ihnen: ${own.slice(0, 6).map((r) => r.domain).join(", ")}.`, why: "Eigene Varianten schützen vor Missbrauch.", fix: "Auch für diese Domains SPF und DMARC setzen (v=spf1 -all und p=reject), wenn sie keine E-Mails versenden." });
  if (!f.length) f.push({ id: "b-ok", name: "Keine Doppelgänger-Domains gefunden", status: "ok", found: `${cand.length} Varianten geprüft, keine ist registriert.`, why: "Das ist eine Momentaufnahme. Neue Registrierungen kommen laufend dazu.", fix: "Keine Massnahme nötig." });
  const findings = sortFindings(f);
  return { summary: `${cand.length} Varianten geprüft, ${registered.length} registriert${risky.length ? `, ${risky.length} mit Mailserver` : ""}.`, counts: counts(findings), findings,
    data: { checked: cand.length, registered: registered.map(({ own: _o, ...r }) => r) } };
}
