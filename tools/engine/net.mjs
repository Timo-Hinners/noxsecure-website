// Nox · engine · network helpers. Passive only: public DNS over HTTPS, ordinary web requests like any visitor, public registers.
// No port scans, no probing for sensitive files. Every web request first checks that the host resolves to public addresses only.
export const UA = "NoxCheck/2.0 (+https://noxsecure.com/#sicherheit)";
const TYPES = { A: 1, AAAA: 28, MX: 15, TXT: 16, NS: 2, CAA: 257, CNAME: 5, DNSKEY: 48, TLSA: 52, SOA: 6 };
const DOH = ["https://cloudflare-dns.com/dns-query", "https://dns.google/resolve"];

/** one DNS question over HTTPS. status 0 = answer, 3 = name does not exist, -1 = no resolver answered (soft only) */
export async function dns(name, type, { soft = true, timeout = 5000 } = {}) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(`${DOH[i % 2]}?name=${encodeURIComponent(name)}&type=${type}&do=1`, { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(timeout) });
      if (!r.ok) { await r.body?.cancel(); continue; }
      const j = await r.json(), ans = j.Answer || [];
      return { status: j.Status, ad: !!j.AD, data: ans.filter((a) => a.type === TYPES[type]).map((a) => String(a.data)),
        chain: ans.filter((a) => a.type === 5).map((a) => String(a.data).replace(/\.$/, "").toLowerCase()) };
    } catch { /* next resolver */ }
  }
  if (soft) return { status: -1, ad: false, data: [], chain: [] };
  throw new Error(`dns ${type} ${name}`);
}
export const txt = (a) => a.data.map((d) => d.replace(/"\s*"/g, "").replace(/^"|"$/g, ""));
export const host = (s) => String(s || "").replace(/\.$/, "").toLowerCase();

/** run fn over items, n at a time; a failing item gives null */
export async function pool(items, n, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.max(1, Math.min(n, items.length)) }, async () => {
    while (i < items.length) { const k = i++; try { out[k] = await fn(items[k], k); } catch { out[k] = null; } }
  }));
  return out;
}
export const withTimeout = (p, ms) => { let t; return Promise.race([p, new Promise((_, rej) => { t = setTimeout(() => rej(new Error("timeout")), ms); })]).finally(() => clearTimeout(t)); };
export const uniq = (a) => [...new Set(a)];
export const counts = (f) => ({ fail: f.filter((x) => x.status === "fail").length, warn: f.filter((x) => x.status === "warn").length, ok: f.filter((x) => x.status === "ok").length, info: f.filter((x) => x.status === "info").length });
const ORDER = { fail: 0, warn: 1, info: 2, ok: 3 };
export const sortFindings = (f) => [...f].sort((a, b) => ORDER[a.status] - ORDER[b.status]);
export const worst = (list) => list.reduce((w, s) => (ORDER[s] < ORDER[w] ? s : w), "ok");
export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
export const dateCH = (d) => { const x = new Date(d); return isNaN(x) ? "" : x.toLocaleDateString("de-CH", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Zurich" }); };

/** a public, routable IPv4 address (not private, loopback, link-local, carrier NAT, test nets, multicast) */
export function publicV4(ip) {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (!m || m.slice(1).some((x) => +x > 255)) return false;
  const a = +m[1], b = +m[2];
  return !(a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31)
    || (a === 192 && b === 168) || (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19)) || a >= 224);
}
const seen = new Map();
/** A records of a host: all, the public ones, the CNAME chain, and the DNS status */
export async function resolve(name) {
  const k = host(name);
  if (!seen.has(k)) seen.set(k, dns(k, "A").then((r) => ({ status: r.status, ips: r.data, pub: r.data.filter(publicV4), chain: r.chain })));
  return seen.get(k);
}
/** true if the host has addresses and all of them are public: only then do we send it a web request */
export async function allowed(name) { const r = await resolve(name); return r.ips.length > 0 && r.pub.length === r.ips.length; }

/** one web request without following redirects; body = number of characters to keep (0 = none) */
export async function hit(url, { body = 0, timeout = 8000, headers = {} } = {}) {
  const bad = (error) => ({ ok: false, status: 0, headers: null, location: "", error, body: "", cookies: [], url });
  let u; try { u = new URL(url); } catch { return bad("url"); }
  if (!/^https?:$/.test(u.protocol) || (u.port && !["80", "443"].includes(u.port))) return bad("blocked");
  if (!(await allowed(u.hostname))) return bad("blocked");
  try {
    const r = await fetch(url, { redirect: "manual", headers: { "User-Agent": UA, Accept: "text/html,*/*", ...headers }, signal: AbortSignal.timeout(timeout) });
    let text = "";
    if (body && r.status >= 200 && r.status < 300 && r.body) {
      const reader = r.body.getReader(), dec = new TextDecoder();
      while (text.length < body) { const { value, done } = await reader.read(); if (done) break; text += dec.decode(value, { stream: true }); }
      try { await reader.cancel(); } catch { /* ignore */ }
    } else { try { await r.body?.cancel(); } catch { /* ignore */ } }
    const cookies = typeof r.headers.getSetCookie === "function" ? r.headers.getSetCookie() : (r.headers.get("set-cookie") ? [r.headers.get("set-cookie")] : []);
    return { ok: true, status: r.status, headers: r.headers, location: r.headers.get("location") || "", error: "", body: text.slice(0, body), cookies, url };
  } catch (e) { return bad(String(e?.message || e).slice(0, 160)); }
}
/** follow up to max redirects by hand, so every hop is checked */
export async function follow(url, opt = {}, max = 5) {
  let u = url, h = await hit(u, opt), hops = 0; const cookies = [...h.cookies];
  for (; hops < max && h.ok && h.status >= 300 && h.status < 400 && h.location; hops++) {
    let next; try { next = new URL(h.location, u).toString(); } catch { break; }
    if (!/^https?:\/\//.test(next)) break;
    u = next; h = await hit(u, opt); cookies.push(...h.cookies);
  }
  return { ...h, url: u, hops, cookiesAll: cookies };
}
/** JSON from a public register; null when it does not answer in time */
export async function getJson(url, { timeout = 10000, headers = {}, method = "GET", body } = {}) {
  try {
    const r = await fetch(url, { method, headers: { "User-Agent": UA, accept: "application/json", ...(body ? { "Content-Type": "application/json" } : {}), ...headers }, body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(timeout) });
    if (!r.ok) { await r.body?.cancel(); return { ok: false, status: r.status, json: null }; }
    return { ok: true, status: r.status, json: await r.json() };
  } catch (e) { return { ok: false, status: 0, json: null, error: String(e?.message || e).slice(0, 120) }; }
}

// who runs the network an address belongs to (Team Cymru, answered over DNS)
const ORGS = [[/cloudflare/i, "Cloudflare"], [/amazon|aws/i, "Amazon AWS"], [/google/i, "Google"], [/microsoft/i, "Microsoft"], [/hetzner/i, "Hetzner"], [/ovh/i, "OVH"], [/hostpoint/i, "Hostpoint"],
  [/infomaniak/i, "Infomaniak"], [/cyon/i, "cyon"], [/digitalocean/i, "DigitalOcean"], [/fastly/i, "Fastly"], [/akamai|linode/i, "Akamai"], [/github/i, "GitHub"], [/swisscom/i, "Swisscom"], [/metanet/i, "METANET"],
  [/^nine\b|nine-ch/i, "Nine"], [/exoscale/i, "Exoscale"], [/ionos|1and1|oneandone/i, "IONOS"], [/strato/i, "Strato"], [/all-inkl|neue-medien/i, "All-Inkl"], [/netcup/i, "netcup"], [/contabo/i, "Contabo"],
  [/squarespace/i, "Squarespace"], [/automattic/i, "Automattic"], [/shopify/i, "Shopify"], [/wix/i, "Wix"], [/green\.ch|greench/i, "green.ch"], [/init7/i, "Init7"], [/sunrise|upc/i, "Sunrise"], [/hosttech/i, "hosttech"],
  [/novatrend/i, "Novatrend"], [/netzone/i, "Netzone"], [/leaseweb/i, "Leaseweb"], [/vultr|choopa/i, "Vultr"], [/scaleway|online s\.a\.s/i, "Scaleway"], [/telekom|dtag/i, "Deutsche Telekom"], [/host ?europe|godaddy/i, "GoDaddy"], [/united-internet/i, "United Internet"]];
const orgName = (raw) => { for (const [re, n] of ORGS) if (re.test(raw)) return n;
  // Team Cymru gives "HANDLE - Long Name, CC" or "HANDLE Long Name, CC": keep the long name
  const full = raw.replace(/,\s*[A-Z]{2}$/, "").trim(), long = full.includes(" - ") ? full.split(" - ").slice(1).join(" - ") : full.replace(/^[A-Z0-9][A-Z0-9_-]*\s+(?=\S)/, "");
  let s = (long || full).split(",")[0].replace(/[-_ ]?(AS|ASN|NET)\d*$/i, "").replace(/_/g, " ").replace(/\s+/g, " ").trim();
  if (s && s === s.toUpperCase()) s = s.toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase());
  return s ? s.slice(0, 40) : null; };
export const _orgName = orgName;
const asnSeen = new Map();
export async function network(ip) {
  if (!publicV4(ip)) return null;
  if (!asnSeen.has(ip)) asnSeen.set(ip, (async () => {
    const o = txt(await dns(`${ip.split(".").reverse().join(".")}.origin.asn.cymru.com`, "TXT"))[0];
    if (!o) return null;
    const p = o.split("|").map((s) => s.trim()), num = p[0].split(" ")[0];
    const n = txt(await dns(`AS${num}.asn.cymru.com`, "TXT"))[0];
    return { asn: num, cc: p[2] || null, org: n ? orgName(n.split("|").pop().trim()) : null };
  })());
  return asnSeen.get(ip);
}

/** registrable domain and its parts: "shop.firma.co.uk" → { label: "firma", suffix: "co.uk", apex: "firma.co.uk" } */
const SUFFIX2 = new Set(["co.uk", "org.uk", "ac.uk", "gov.uk", "co.at", "or.at", "ac.at", "gv.at", "com.au", "net.au", "org.au", "co.nz", "co.jp", "com.br", "com.tr", "com.mx", "co.za", "com.cn", "co.in", "com.sg", "co.il", "com.pl", "com.ua", "com.es"]);
export function apexOf(domain) {
  const p = host(domain).split("."); if (p.length < 2) return { label: p[0] || "", suffix: "", apex: host(domain) };
  const two = p.slice(-2).join("."), n = SUFFIX2.has(two) && p.length >= 3 ? 3 : 2;
  return { label: p[p.length - n], suffix: p.slice(-(n - 1)).join("."), apex: p.slice(-n).join(".") };
}
/** a clean registrable host name from user input, or "" */
export function cleanDomain(raw) {
  let d = String(raw || "").trim().toLowerCase();
  d = d.replace(/^[a-z]+:\/\//, "").replace(/^[^@/]*@/, "").replace(/[/?#].*$/, "").replace(/:\d+$/, "").replace(/\.$/, "");
  if (d.startsWith("www.")) d = d.slice(4);
  if (d.length > 253 || !/^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/.test(d)) return "";
  if (/(^|\.)(localhost|local|internal|lan|home|arpa|test|invalid|example)$/.test(d)) return "";
  return d;
}
