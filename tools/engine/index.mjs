// Nox · engine · the modules behind the checks. Every module takes a domain and returns { summary, counts, findings, data } (see /nox-contract).
import { withTimeout, dns } from "./net.mjs";
import * as mail from "./mod-mail.mjs";
import * as surface from "./mod-surface.mjs";
import * as web from "./mod-web.mjs";
import * as tls from "./mod-tls.mjs";
import * as leaks from "./mod-leaks.mjs";
import * as brand from "./mod-brand.mjs";
export const MODULES = ["base", "mail", "surface", "web", "tls", "leaks", "brand"];
export const LABEL = { base: "Grundprüfung", mail: "E-Mail-Schutz", surface: "Angriffsfläche", web: "Website", tls: "Verschlüsselung & Post-Quanten", leaks: "Datenlecks", brand: "Doppelgänger-Domains" };
const MOD = { mail, surface, web, tls, leaks, brand };
const BUDGET = { full: { mail: 40000, surface: 85000, web: 60000, tls: 30000, leaks: 60000, brand: 50000 }, preview: { mail: 15000, surface: 17000, web: 15000, tls: 12000, leaks: 14000, brand: 12000 } };
/** ctx: { connect, level: "full" | "preview", cache?, domainRow? } */
export async function runModule(module, domain, ctx) {
  const m = MOD[module]; if (!m) throw new Error(`unknown module ${module}`);
  if ((await dns(domain, "SOA")).status === -1) throw new Error("DNS gerade nicht erreichbar");   // better no result than a wrong one
  const budget = BUDGET[ctx.level === "preview" ? "preview" : "full"][module];
  return await withTimeout(m.run(domain, { ...ctx, budget }), budget + 10000);
}
/** small shared store (table nox_cache) for answers that rarely change: support dates, names once seen in certificate registers */
export function restCache(url, key) {
  const h = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  return {
    get: async (k) => { try { const r = await fetch(`${url}/rest/v1/nox_cache?select=value&key=eq.${encodeURIComponent(k)}&expires_at=gt.${new Date().toISOString()}`, { headers: h }); return r.ok ? (await r.json())[0]?.value ?? null : null; } catch { return null; } },
    set: async (k, v, ttl) => { try { await (await fetch(`${url}/rest/v1/nox_cache`, { method: "POST", headers: { ...h, Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ key: k, value: v, expires_at: new Date(Date.now() + ttl * 1000).toISOString() }) })).body?.cancel(); } catch { /* best effort */ } },
  };
}
export { cleanDomain } from "./net.mjs";
