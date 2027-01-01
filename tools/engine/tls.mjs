// Nox · engine · TLS look from outside. Each probe opens one connection to port 443, sends a ClientHello like a browser does and reads
// the server's first answer (ServerHello, HelloRetryRequest or alert). Nothing is decrypted, no handshake is completed, no keys are made.
// connect = Deno.connect (injected, so the parsers can be tested without a network).
import { withTimeout } from "./net.mjs";
const u16 = (n) => [(n >> 8) & 255, n & 255];
const ext = (t, d) => [...u16(t), ...u16(d.length), ...d];
const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
const cat = (a, b) => { const o = new Uint8Array(a.length + b.length); o.set(a); o.set(b, a.length); return o; };
const HRR = "cf21ad74e59a6111be1d8c021e65b891c2a211167abb8c5e079e09e2c8a8339c";   // fixed "random" that marks a HelloRetryRequest
export const PQ_GROUPS = { 0x11ec: "X25519MLKEM768", 0x11eb: "SecP256r1MLKEM768", 0x11ed: "SecP384r1MLKEM1024" };
const CLASSIC = [0x001d, 0x0017, 0x0018];
const SIGALGS = [0x0403, 0x0804, 0x0401, 0x0503, 0x0805, 0x0501, 0x0806, 0x0601, 0x0201];
const sni = (h) => { const n = [...new TextEncoder().encode(h)]; return ext(0, [...u16(n.length + 3), 0, ...u16(n.length), ...n]); };
const rand = (n) => [...crypto.getRandomValues(new Uint8Array(n))];
function record(body) { const hs = [1, 0, ...u16(body.length), ...body]; return new Uint8Array([22, 3, 1, ...u16(hs.length), ...hs]); }

/** TLS 1.3 ClientHello that offers only the given groups and sends no key share: a server that supports one of them must name it in a HelloRetryRequest */
export function hello13(hostname, groups) {
  const exts = [...sni(hostname), ...ext(43, [2, 3, 4]), ...ext(10, [...u16(groups.length * 2), ...groups.flatMap(u16)]),
    ...ext(13, [...u16(SIGALGS.length * 2), ...SIGALGS.flatMap(u16)]), ...ext(51, [0, 0]), ...ext(45, [1, 1])];
  return record([3, 3, ...rand(32), 32, ...rand(32), ...u16(6), 0x13, 1, 0x13, 2, 0x13, 3, 1, 0, ...u16(exts.length), ...exts]);
}
/** ClientHello of an older protocol version (0x0303 = TLS 1.2, 0x0302 = 1.1, 0x0301 = 1.0) */
export function helloOld(hostname, version) {
  const suites = version === 0x0303 ? [0xc02b, 0xc02f, 0xc02c, 0xc030, 0xcca9, 0xcca8, 0xc009, 0xc013, 0xc00a, 0xc014, 0x009c, 0x009d, 0x002f, 0x0035, 0x000a]
    : [0xc009, 0xc013, 0xc00a, 0xc014, 0x002f, 0x0035, 0x000a];
  const exts = [...sni(hostname), ...ext(10, [...u16(CLASSIC.length * 2), ...CLASSIC.flatMap(u16)]), ...ext(11, [1, 0]),
    ...(version === 0x0303 ? ext(13, [...u16(SIGALGS.length * 2), ...SIGALGS.flatMap(u16)]) : []), ...ext(23, []), ...ext(0xff01, [0])];
  return record([...u16(version), ...rand(32), 0, ...u16(suites.length * 2), ...suites.flatMap(u16), 1, 0, ...u16(exts.length), ...exts]);
}
export function parseHello(m) {
  let version = (m[0] << 8) | m[1], p = 35 + m[34], group = null;
  const cipher = (m[p] << 8) | m[p + 1]; p += 3;
  if (p + 2 <= m.length) {
    const end = p + 2 + ((m[p] << 8) | m[p + 1]); p += 2;
    while (p + 4 <= end && p + 4 <= m.length) {
      const t = (m[p] << 8) | m[p + 1], l = (m[p + 2] << 8) | m[p + 3];
      if (t === 43 && l >= 2) version = (m[p + 4] << 8) | m[p + 5];
      if (t === 51 && l >= 2) group = (m[p + 4] << 8) | m[p + 5];
      p += 4 + l;
    }
  }
  return { version, cipher, group, hrr: hex(m.subarray(2, 34)) === HRR };
}
/** send one ClientHello, read until the answer we need is complete. want "cert" keeps reading for the certificate (sent in clear up to TLS 1.2) */
export async function exchange(connect, ip, bytes, { timeout = 6000, want = "hello", port = 443 } = {}) {
  const t0 = Date.now(), left = () => Math.max(1, timeout - (Date.now() - t0));
  let c; try { c = await withTimeout(connect({ hostname: ip, port }), left()); } catch (e) { return { kind: "none", error: String(e?.message || e).slice(0, 80) }; }
  const out = { kind: "none" };
  try {
    for (let o = 0; o < bytes.length;) o += await withTimeout(c.write(bytes.subarray(o)), left());
    let buf = new Uint8Array(0), hs = new Uint8Array(0), total = 0;
    while (total < 90000) {
      const chunk = new Uint8Array(16384); let n;
      try { n = await withTimeout(c.read(chunk), left()); } catch { break; }
      if (!n) break;
      total += n; buf = cat(buf, chunk.subarray(0, n));
      while (buf.length >= 5) {
        const type = buf[0], len = (buf[3] << 8) | buf[4];
        if (type < 20 || type > 23 || len > 18000) return { ...out, kind: out.hello ? out.kind : "other" };   // not TLS
        if (buf.length < 5 + len) break;
        const rec = buf.subarray(5, 5 + len); buf = buf.subarray(5 + len);
        if (type === 21) return out.hello ? out : { kind: "alert", alert: rec[1] };
        if (type === 22) hs = cat(hs, rec); else if (out.hello) return out;                                   // encrypted from here on (TLS 1.3)
      }
      while (hs.length >= 4) {
        const mt = hs[0], ml = (hs[1] << 16) | (hs[2] << 8) | hs[3];
        if (hs.length < 4 + ml) break;
        const msg = hs.subarray(4, 4 + ml); hs = hs.subarray(4 + ml);
        if (mt === 2) { out.hello = parseHello(msg); out.kind = out.hello.hrr ? "hrr" : "hello"; if (want === "hello" || out.hello.hrr || out.hello.version >= 0x0304) return out; }
        else if (mt === 11) { out.certs = certList(msg); return out; }
        else if (mt === 14) return out;
      }
    }
    return out;
  } catch (e) { return { ...out, error: String(e?.message || e).slice(0, 80) }; } finally { try { c.close(); } catch { /* closed */ } }
}
function certList(m) { const out = []; let p = 3; const end = 3 + ((m[0] << 16) | (m[1] << 8) | m[2]); while (p + 3 <= end && p + 3 <= m.length) { const l = (m[p] << 16) | (m[p + 1] << 8) | m[p + 2]; out.push(m.slice(p + 3, p + 3 + l)); p += 3 + l; } return out; }

// ── X.509, just enough: names, validity, key, signature algorithm, host names ──
const tlv = (b, o) => { const tag = b[o]; let len = b[o + 1], h = 2; if (len & 0x80) { const n = len & 0x7f; len = 0; for (let i = 0; i < n; i++) len = len * 256 + b[o + 2 + i]; h = 2 + n; } return { tag, s: o + h, e: o + h + len }; };
const kids = (b, t) => { const out = []; for (let o = t.s; o < t.e;) { const k = tlv(b, o); out.push(k); o = k.e; } return out; };
const oid = (b, t) => { const v = b.subarray(t.s, t.e), parts = [Math.floor(v[0] / 40), v[0] % 40]; let n = 0; for (let i = 1; i < v.length; i++) { n = n * 128 + (v[i] & 0x7f); if (!(v[i] & 0x80)) { parts.push(n); n = 0; } } return parts.join("."); };
const str = (b, t) => new TextDecoder().decode(b.subarray(t.s, t.e));
const when = (b, t) => { const s = str(b, t), u = t.tag === 0x17, y = u ? (+s.slice(0, 2) < 50 ? 2000 : 1900) + +s.slice(0, 2) : +s.slice(0, 4), r = s.slice(u ? 2 : 4); return new Date(Date.UTC(y, +r.slice(0, 2) - 1, +r.slice(2, 4), +r.slice(4, 6), +r.slice(6, 8), +r.slice(8, 10) || 0)); };
const nameOf = (b, t) => { const o = {}; for (const set of kids(b, t)) for (const av of kids(b, set)) { const [k, v] = kids(b, av); const id = oid(b, k); if (id === "2.5.4.3") o.cn = str(b, v); if (id === "2.5.4.10") o.o = str(b, v); } return o; };
const SIG = { "1.2.840.113549.1.1.11": "SHA-256 mit RSA", "1.2.840.113549.1.1.12": "SHA-384 mit RSA", "1.2.840.113549.1.1.13": "SHA-512 mit RSA", "1.2.840.113549.1.1.5": "SHA-1 mit RSA", "1.2.840.113549.1.1.4": "MD5 mit RSA",
  "1.2.840.113549.1.1.10": "RSA-PSS", "1.2.840.10045.4.3.2": "ECDSA mit SHA-256", "1.2.840.10045.4.3.3": "ECDSA mit SHA-384", "1.2.840.10045.4.3.4": "ECDSA mit SHA-512", "1.3.101.112": "Ed25519",
  "2.16.840.1.101.3.4.3.17": "ML-DSA-44", "2.16.840.1.101.3.4.3.18": "ML-DSA-65", "2.16.840.1.101.3.4.3.19": "ML-DSA-87" };
const CURVE = { "1.2.840.10045.3.1.7": 256, "1.3.132.0.34": 384, "1.3.132.0.35": 521 };
export function parseCert(der) {
  const [tbs, sigAlg] = kids(der, tlv(der, 0)), f = kids(der, tbs), i = f[0].tag === 0xa0 ? 1 : 0;
  const issuer = nameOf(der, f[i + 2]), [nb, na] = kids(der, f[i + 3]), subject = nameOf(der, f[i + 4]), spki = kids(der, f[i + 5]), alg = kids(der, spki[0]), algId = oid(der, alg[0]);
  let keyAlg = algId, keyBits = null;
  if (algId === "1.2.840.113549.1.1.1") { keyAlg = "RSA"; const mod = kids(der, tlv(der, spki[1].s + 1))[0]; keyBits = (mod.e - mod.s - (der[mod.s] === 0 ? 1 : 0)) * 8; }
  else if (algId === "1.2.840.10045.2.1") { keyAlg = "EC"; keyBits = CURVE[oid(der, alg[1])] || null; }
  else if (algId === "1.3.101.112") { keyAlg = "Ed25519"; keyBits = 256; }
  else if (algId.startsWith("2.16.840.1.101.3.4.3.")) keyAlg = SIG[algId] || "ML-DSA";
  const san = [], x = f.find((t) => t.tag === 0xa3);
  if (x) for (const e of kids(der, kids(der, x)[0])) { const p = kids(der, e); if (oid(der, p[0]) === "2.5.29.17") for (const n of kids(der, tlv(der, p[p.length - 1].s))) if (n.tag === 0x82) san.push(str(der, n).toLowerCase()); }
  const sigId = oid(der, kids(der, sigAlg)[0]), notAfter = when(der, na);
  return { subject: subject.cn || san[0] || "", issuer: issuer.o || issuer.cn || "", notBefore: when(der, nb).toISOString(), notAfter: notAfter.toISOString(),
    days: Math.floor((notAfter.getTime() - Date.now()) / 86400000), keyAlg, keyBits, sigAlg: SIG[sigId] || sigId, san };
}
export const certMatches = (san, h) => san.some((p) => p === h || (p.startsWith("*.") && h.includes(".") && h.slice(h.indexOf(".") + 1) === p.slice(2)));

/** only the certificate of a host (one connection) */
export async function certOf(connect, ip, hostname, timeout = 6000) {
  const r = await exchange(connect, ip, helloOld(hostname, 0x0303), { want: "cert", timeout });
  if (!r.certs?.length) return null;
  try { const c = parseCert(r.certs[0]); return { ...c, match: certMatches(c.san.length ? c.san : [c.subject.toLowerCase()], hostname) }; } catch { return null; }
}
/** the whole picture for one host: which protocol versions answer, post-quantum key exchange, certificate */
export async function probeHost(connect, ip, hostname, { timeout = 6000, port = 443 } = {}) {
  const ask = (bytes, o) => exchange(connect, ip, bytes, { timeout, port, ...o });
  const [pq1, t12, t11, t10] = await Promise.all([ask(hello13(hostname, [0x11ec, 0x11eb, 0x11ed])), ask(helloOld(hostname, 0x0303), { want: "cert" }), ask(helloOld(hostname, 0x0302)), ask(helloOld(hostname, 0x0301))]);
  const groups = []; let tls13 = null;
  if (pq1.kind === "hrr" && PQ_GROUPS[pq1.hello.group]) {
    tls13 = true; groups.push(pq1.hello.group);
    const rest = [0x11ec, 0x11eb, 0x11ed].filter((g) => g !== pq1.hello.group), pq2 = await ask(hello13(hostname, rest));
    if (pq2.kind === "hrr" && PQ_GROUPS[pq2.hello.group]) groups.push(pq2.hello.group);
  } else {
    const c = await ask(hello13(hostname, CLASSIC));
    tls13 = c.kind === "hrr" || (c.kind === "hello" && c.hello.version === 0x0304) ? true : c.kind === "alert" ? false : null;
  }
  const old = (r, v) => (r.kind === "hello" ? r.hello.version === v : r.kind === "alert" ? false : null);
  let cert = null;
  if (t12.certs?.length) { try { const c = parseCert(t12.certs[0]); cert = { ...c, match: certMatches(c.san.length ? c.san : [c.subject.toLowerCase()], hostname) }; } catch { /* unreadable */ } }
  return { host: hostname, tls13, tls12: old(t12, 0x0303), tls11: old(t11, 0x0302), tls10: old(t10, 0x0301), pq: { supported: groups.length > 0, groups: groups.map((g) => PQ_GROUPS[g]) }, cert,
    reached: [pq1, t12, t11, t10].some((r) => r.kind !== "none") };
}
/** key type and length of a public key in SubjectPublicKeyInfo form (DKIM records carry one) */
export function spkiInfo(der) {
  try {
    const spki = kids(der, tlv(der, 0)), id = oid(der, kids(der, spki[0])[0]);
    if (id === "1.2.840.113549.1.1.1") { const mod = kids(der, tlv(der, spki[1].s + 1))[0]; return { type: "RSA", bits: (mod.e - mod.s - (der[mod.s] === 0 ? 1 : 0)) * 8 }; }
    if (id === "1.3.101.112") return { type: "Ed25519", bits: 256 };
    return { type: id, bits: null };
  } catch { return null; }
}
