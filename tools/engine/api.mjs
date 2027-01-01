// Nox · engine · API of the edge function nox-scan: full checks for the team dashboard, the monitor and the public tools.
// Callers: the team (session from the magic-link login, as in nox-admin) and the platform itself (internal token, kept in the database).
import { MODULES, runModule } from "./index.mjs";
import { diff } from "./diff.mjs";
import { dns, txt, counts, sortFindings, cleanDomain, host } from "./net.mjs";
import { sections, LABEL, ORDER } from "../report/sections.mjs";
import { reportPdf } from "../report/report-pdf.mjs";
import { webLogo, LOGO, alertMail, fullReportMail } from "../report/mail-kit.mjs";

const ORIGINS = ["https://noxsecure.com", "https://www.noxsecure.com"], SITE = "https://noxsecure.com";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i;
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha = async (s) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const b64 = (bytes) => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
class Fail extends Error { constructor(code, status = 400) { super(code); this.code = code; this.status = status; } }

export function handler({ env, connect, pdfLib, fontkit }) {
  const SB = env.SUPABASE_URL, KEY = env.SUPABASE_SERVICE_ROLE_KEY, RESEND = env.RESEND_API_KEY || "", ADMIN = (env.NOX_ADMIN_EMAIL || "timo@hinners.ch").toLowerCase();
  const cors = (o) => ({ "Access-Control-Allow-Origin": o && ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "content-type", Vary: "Origin" });
  const json = (o, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(o), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
  const db = (path, init = {}) => fetch(`${SB}/rest/v1/${path}`, { ...init, body: init.body === undefined ? undefined : JSON.stringify(init.body), headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) } });
  const rows = async (path, init) => { const r = await db(path, init); if (!r.ok) throw new Error(`db ${r.status} ${(await r.text()).slice(0, 200)}`); return r.status === 204 ? [] : await r.json(); };
  const cache = {
    get: async (k) => { try { return (await rows(`nox_cache?select=value&key=eq.${encodeURIComponent(k)}&expires_at=gt.${new Date().toISOString()}`))[0]?.value ?? null; } catch { return null; } },
    set: async (k, v, ttl) => { try { await db("nox_cache", { method: "POST", body: { key: k, value: v, expires_at: new Date(Date.now() + ttl * 1000).toISOString() }, headers: { Prefer: "resolution=merge-duplicates,return=minimal" } }); } catch { /* best effort */ } },
  };
  let token = null; const internalToken = async () => (token ||= (await rows("nox_internal?select=value&key=eq.scan_cron_token"))[0]?.value || "");
  let FONTS = null; const fonts = () => (FONTS ||= Promise.all([400, 500, 600].map(async (w) => { const r = await fetch(`${SITE}/fonts/inter-${w}.ttf`); if (!r.ok) throw new Error(`font ${r.status}`); return new Uint8Array(await r.arrayBuffer()); })).catch((e) => { FONTS = null; throw e; }));

  const domainView = (d, names, open) => ({ id: d.id, domain: d.domain, customer_id: d.customer_id, customer_name: d.customer_id ? names.get(d.customer_id) || null : null, verified: !!d.verified_at,
    verify_host: `_nox-verify.${d.domain}`, verify_value: `nox-verify=${d.verify_token}`, monitor: d.monitor, modules: d.modules, alert_emails: d.alert_emails, mailboxes: d.mailboxes, note: d.note,
    last_scan_at: d.last_scan_at, last_grade: d.last_grade, last_score: d.last_score, open_alerts: open.get(d.id) || 0 });
  const oneDomain = async (id) => { const d = (await rows(`nox_domains?id=eq.${id}`))[0]; if (!d) throw new Fail("invalid", 404); const c = d.customer_id ? await rows(`nox_customers?select=id,name&id=eq.${d.customer_id}`) : [], a = await rows(`nox_alerts?select=id&domain_id=eq.${id}&seen_at=is.null`);
    return domainView(d, new Map(c.map((x) => [x.id, x.name])), new Map([[id, a.length]])); };
  const partView = (p) => ({ module: p.module, status: p.status, ...(p.ms != null ? { ms: p.ms } : {}), ...(p.error ? { error: p.error } : {}), ...(p.result ? { result: p.result } : {}) });
  const scanView = (s, parts) => ({ id: s.id, domain: s.domain, kind: s.kind, status: s.status, started_at: s.started_at, finished_at: s.finished_at, grade: s.grade, score: s.score, modules: s.modules, summary: s.summary,
    ...(parts ? { parts: Object.fromEntries(parts.map((p) => [p.module, partView(p)])) } : {}) });
  const alertView = (a, dom) => ({ id: a.id, domain_id: a.domain_id, domain: dom.get(a.domain_id) || "", scan_id: a.scan_id, kind: a.kind, status: a.status, title: a.title, detail: a.detail, created_at: a.created_at, mailed_at: a.mailed_at, seen_at: a.seen_at });
  const loadScan = async (id) => { if (!UUID.test(String(id || ""))) throw new Fail("invalid"); const s = (await rows(`nox_scans?id=eq.${id}`))[0]; if (!s) throw new Fail("invalid", 404); return s; };
  const loadParts = (id) => rows(`nox_scan_parts?scan_id=eq.${id}`);
  const partsMap = (parts) => Object.fromEntries(parts.filter((p) => p.result).map((p) => [p.module, p.result]));

  async function runBase(domain) {
    const r = await fetch(`${SB}/functions/v1/nox-check`, { method: "POST", headers: { "Content-Type": "application/json", Origin: SITE }, body: JSON.stringify({ action: "scan", domain }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.id) throw new Error(j.message || "Die Grundprüfung ist gerade nicht möglich.");
    const row = (await rows(`check_scans?id=eq.${j.id}&select=id,result`, { method: "PATCH", body: { ip_hash: "team" } }))[0];   // not counted against the visitors' hourly limit
    const g = row.result.grade, checks = row.result.checks, findings = sortFindings(checks.map((c) => ({ id: c.id, name: c.name, status: c.status, found: c.found, why: c.why, fix: c.fix })));
    return { summary: `Note ${g.letter}, ${g.score} von 1000 Punkten.`, counts: counts(findings), findings, data: { grade: g, checks, check_id: row.id } };
  }
  async function runPart(scan, module) {
    const t0 = Date.now(), claimed = await rows(`nox_scan_parts?scan_id=eq.${scan.id}&module=eq.${module}&status=in.(queued,error)`, { method: "PATCH", body: { status: "running", started_at: new Date().toISOString(), error: null } });
    if (!claimed.length) { const p = (await rows(`nox_scan_parts?scan_id=eq.${scan.id}&module=eq.${module}`))[0]; if (!p) throw new Fail("invalid"); return p; }
    let patch;
    try {
      const domainRow = scan.domain_id ? (await rows(`nox_domains?select=verified_at,mailboxes&id=eq.${scan.domain_id}`))[0] : null;
      const result = module === "base" ? await runBase(scan.domain) : await runModule(module, scan.domain, { connect, level: "full", cache, domainRow });
      patch = { status: "done", ms: Date.now() - t0, result };
    } catch (e) { console.error("part", module, scan.domain, String(e)); patch = { status: "error", ms: Date.now() - t0, error: String(e?.message || e).slice(0, 200) }; }
    return (await rows(`nox_scan_parts?scan_id=eq.${scan.id}&module=eq.${module}`, { method: "PATCH", body: patch }))[0];
  }
  async function sendMail(to, m, { from, replyTo, pdf, filename } = {}) {
    if (!RESEND) return false;
    try {
      const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${RESEND}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: from || '"Nox Security" <team@noxsecure.com>', to: [to], reply_to: replyTo || "info@noxsecure.com",
        subject: m.subject, text: m.text, html: pdf ? webLogo(m.html) : m.html, attachments: pdf ? [{ filename, content: b64(pdf), content_type: "application/pdf" }] : LOGO }) });
      if (!r.ok) console.error("resend", r.status, (await r.text()).slice(0, 300));
      return r.ok;
    } catch (e) { console.error("resend", String(e)); return false; }
  }
  async function finish(scan) {
    const parts = await loadParts(scan.id), now = new Date().toISOString();
    for (const p of parts) if (p.status === "queued" || p.status === "running") { p.status = "error"; p.error = "Nicht abgeschlossen."; await db(`nox_scan_parts?scan_id=eq.${scan.id}&module=eq.${p.module}`, { method: "PATCH", body: { status: "error", error: p.error } }); }
    const summary = Object.fromEntries(parts.filter((p) => p.result).map((p) => [p.module, p.result.counts])), g = parts.find((p) => p.module === "base")?.result?.data?.grade || null;
    const done = parts.some((p) => p.status === "done"), already = scan.status !== "running";
    const s = (await rows(`nox_scans?id=eq.${scan.id}`, { method: "PATCH", body: { status: done ? "done" : "error", finished_at: scan.finished_at || now, grade: g?.letter || null, score: g?.score ?? null, summary } }))[0];
    let alerts = [];
    if (scan.domain_id && done && !already) {
      const prev = (await rows(`nox_scans?select=*&domain_id=eq.${scan.domain_id}&status=eq.done&id=neq.${scan.id}&started_at=lt.${encodeURIComponent(scan.started_at)}&order=started_at.desc&limit=1`))[0];
      if (prev) { const pp = await loadParts(prev.id), mk = (x, ps) => ({ grade: x.grade, score: x.score, parts: Object.fromEntries(ps.map((p) => [p.module, { result: p.result }])) });
        const found = diff(mk(prev, pp), mk(s, parts));
        if (found.length) alerts = await rows("nox_alerts", { method: "POST", body: found.slice(0, 40).map((a) => ({ ...a, domain_id: scan.domain_id, scan_id: scan.id })) }); }
      const d = (await rows(`nox_domains?id=eq.${scan.domain_id}`, { method: "PATCH", body: { last_scan_id: scan.id, last_scan_at: scan.started_at, last_grade: g?.letter || null, last_score: g?.score ?? null } }))[0];
      const tell = alerts.filter((a) => a.status !== "ok" || a.kind === "grade");
      if (scan.kind === "monitor" && tell.length && d?.alert_emails?.length) { const m = alertMail(scan.domain, tell, now); let sent = false; for (const to of d.alert_emails.slice(0, 5)) sent = (await sendMail(to, m)) || sent;
        if (sent) { await db(`nox_alerts?id=in.(${tell.map((a) => a.id).join(",")})`, { method: "PATCH", body: { mailed_at: now } }); for (const a of alerts) if (tell.includes(a)) a.mailed_at = now; } }
    }
    return { scan: scanView(s, parts), alerts: alerts.map((a) => alertView(a, new Map([[scan.domain_id, scan.domain]]))) };
  }
  const areasOf = (map) => ORDER.filter((m) => map[m]).map((m) => [LABEL[m], map[m].summary]);
  async function pdfOf(scan) {
    const parts = await loadParts(scan.id), map = partsMap(parts), base = map.base;
    if (!base) throw new Fail("invalid");
    const g = base.data.grade, pdf = await reportPdf(pdfLib, fontkit, await fonts(), { domain: scan.domain, at: scan.started_at, ...g, checks: base.data.checks, extras: sections(map, "full"), title: "Vollbericht" });
    return { pdf, g, map, filename: `Nox-Vollbericht-${scan.domain}.pdf` };
  }

  return async (req) => {
    const o = req.headers.get("origin");
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(o) });
    if (req.method !== "POST") return json(o, { ok: false, error: "invalid" }, 405);
    let b = {}; try { b = await req.json(); } catch { return json(o, { ok: false, error: "invalid" }, 400); }
    const a = String(b.action || "");
    try {
      // ── the platform itself: scheduler and public tools ──
      const hdr = req.headers.get("x-nox-cron") || "";
      if (hdr) {
        if (!same(hdr, await internalToken())) throw new Fail("auth", 401);
        if (a === "module") { const domain = cleanDomain(b.domain); if (!domain || !MODULES.includes(b.module) || b.module === "base") throw new Fail("invalid"); return json(o, { ok: true, result: await runModule(b.module, domain, { connect, level: "preview", cache }) }); }
        if (a === "cron_run") { const scan = await loadScan(b.scan_id); if (!scan.modules.includes(b.module)) throw new Fail("invalid"); return json(o, { ok: true, part: partView(await runPart(scan, b.module)) }); }
        if (a === "cron_finish") return json(o, { ok: true, ...(await finish(await loadScan(b.scan_id))) });
        if (a === "cron_report") {   // once a month: the full report to the alert addresses of a monitored domain
          const scan = await loadScan(b.scan_id), d = scan.domain_id ? (await rows(`nox_domains?select=alert_emails&id=eq.${scan.domain_id}`))[0] : null;
          if (!d?.alert_emails?.length) return json(o, { ok: true, sent: 0 });
          const { pdf, g, map, filename } = await pdfOf(scan), m = fullReportMail(scan.domain, g, scan.started_at, areasOf(map), true); let sent = 0;
          for (const to of d.alert_emails.slice(0, 5)) if (await sendMail(to, m, { pdf, filename })) sent++;
          return json(o, { ok: true, sent });
        }
        throw new Fail("invalid");
      }
      // ── the team ──
      const s = String(b.session ?? ""), sess = s.length >= 20 && s.length <= 200 ? (await rows(`sessions?select=email,expires_at&session_hash=eq.${await sha("s:" + s)}`))[0] : null;
      const email = sess && Date.parse(sess.expires_at) > Date.now() ? String(sess.email).toLowerCase() : "";
      if (!email) throw new Fail("auth", 401);
      const me = (await rows(`nox_team?select=email,name,sig_name&email=eq.${encodeURIComponent(email)}`))[0];
      if (!me && email !== ADMIN) throw new Fail("auth", 401);

      if (a === "scan_domains") { const [ds, cs, al] = await Promise.all([rows("nox_domains?order=domain.asc"), rows("nox_customers?select=id,name"), rows("nox_alerts?select=domain_id&seen_at=is.null")]);
        const open = new Map(); for (const x of al) open.set(x.domain_id, (open.get(x.domain_id) || 0) + 1);
        return json(o, { ok: true, domains: ds.map((d) => domainView(d, new Map(cs.map((c) => [c.id, c.name])), open)) }); }
      if (a === "scan_domain_save") {
        const domain = cleanDomain(b.domain); if (!domain) throw new Fail("invalid");
        const v = {};
        if ("customer_id" in b) { if (b.customer_id !== null && !UUID.test(String(b.customer_id))) throw new Fail("invalid"); v.customer_id = b.customer_id; }
        if ("monitor" in b) { if (!["off", "daily", "weekly"].includes(b.monitor)) throw new Fail("invalid"); v.monitor = b.monitor; v.next_run_at = b.monitor === "off" ? null : new Date().toISOString(); }
        if ("modules" in b) { const m = [...new Set((b.modules || []).filter((x) => MODULES.includes(x)))]; if (!m.includes("base")) m.unshift("base"); v.modules = m; }
        const mails = (list, n) => [...new Set((Array.isArray(list) ? list : []).map((x) => String(x).trim().toLowerCase()).filter((x) => EMAIL.test(x) && x.length <= 254))].slice(0, n);
        if ("alert_emails" in b) v.alert_emails = mails(b.alert_emails, 5);
        if ("mailboxes" in b) v.mailboxes = mails(b.mailboxes, 20).filter((m) => { const d = host(m.split("@")[1]); return d === domain || d.endsWith(`.${domain}`); });
        if ("note" in b) v.note = String(b.note ?? "").slice(0, 1000);
        const cur = UUID.test(String(b.id || "")) ? (await rows(`nox_domains?id=eq.${b.id}`))[0] : (await rows(`nox_domains?domain=eq.${encodeURIComponent(domain)}`))[0];
        if (cur && "monitor" in v && cur.monitor === v.monitor) delete v.next_run_at;
        const row = cur ? (Object.keys(v).length ? (await rows(`nox_domains?id=eq.${cur.id}`, { method: "PATCH", body: v }))[0] : cur) : (await rows("nox_domains", { method: "POST", body: { domain, created_by: email, ...v } }))[0];
        return json(o, { ok: true, domain: await oneDomain(row.id) });
      }
      if (a === "scan_domain_delete") { if (!UUID.test(String(b.id || ""))) throw new Fail("invalid"); await db(`nox_domains?id=eq.${b.id}`, { method: "DELETE" }); return json(o, { ok: true }); }
      if (a === "scan_verify") {
        if (!UUID.test(String(b.id || ""))) throw new Fail("invalid"); const d = (await rows(`nox_domains?id=eq.${b.id}`))[0]; if (!d) throw new Fail("invalid", 404);
        const want = `nox-verify=${d.verify_token}`, [x, y] = await Promise.all([dns(`_nox-verify.${d.domain}`, "TXT"), dns(d.domain, "TXT")]), ok = [...txt(x), ...txt(y)].some((t) => t.trim() === want);
        await db(`nox_domains?id=eq.${d.id}`, { method: "PATCH", body: { verified_at: ok ? d.verified_at || new Date().toISOString() : null } });
        return json(o, { ok: true, verified: ok, domain: await oneDomain(d.id) });
      }
      if (a === "scan_start") {
        const domain = cleanDomain(b.domain); if (!domain) throw new Fail("invalid");
        let mods = Array.isArray(b.modules) && b.modules.length ? [...new Set(b.modules.filter((x) => MODULES.includes(x)))] : [...MODULES]; if (!mods.includes("base")) mods.unshift("base");
        const ns = await dns(domain, "NS"), aRec = await dns(domain, "A"); if (ns.status === 3 || (!ns.data.length && !aRec.data.length)) throw new Fail("domain", 404);
        await db(`nox_scans?kind=eq.team&status=eq.running&started_at=lt.${new Date(Date.now() - 3 * 60e3).toISOString()}`, { method: "PATCH", body: { status: "error", finished_at: new Date().toISOString() } });
        if ((await rows(`nox_scans?select=id&domain=eq.${encodeURIComponent(domain)}&status=eq.running`)).length) throw new Fail("busy", 409);
        const d = (await rows(`nox_domains?domain=eq.${encodeURIComponent(domain)}`))[0] || (await rows("nox_domains", { method: "POST", body: { domain, created_by: email } }))[0];
        const scan = (await rows("nox_scans", { method: "POST", body: { domain, domain_id: d.id, kind: "team", modules: mods, created_by: email } }))[0];
        const parts = await rows("nox_scan_parts", { method: "POST", body: mods.map((m) => ({ scan_id: scan.id, module: m })) });
        return json(o, { ok: true, scan: scanView(scan, parts) });
      }
      if (a === "scan_run") { const scan = await loadScan(b.scan_id); if (!scan.modules.includes(b.module)) throw new Fail("invalid"); return json(o, { ok: true, part: partView(await runPart(scan, b.module)) }); }
      if (a === "scan_finish") return json(o, { ok: true, ...(await finish(await loadScan(b.scan_id))) });
      if (a === "scan_list") { const d = b.domain ? cleanDomain(b.domain) : "", lim = Math.min(200, Math.max(1, +b.limit || 60));
        return json(o, { ok: true, scans: (await rows(`nox_scans?order=started_at.desc&limit=${lim}${d ? `&domain=eq.${encodeURIComponent(d)}` : ""}`)).map((x) => scanView(x)) }); }
      if (a === "scan_get") { const scan = await loadScan(b.id); return json(o, { ok: true, scan: scanView(scan, await loadParts(scan.id)) }); }
      if (a === "scan_delete") { const scan = await loadScan(b.id); await db(`nox_scans?id=eq.${scan.id}`, { method: "DELETE" }); return json(o, { ok: true }); }
      if (a === "scan_pdf") { const { pdf, filename } = await pdfOf(await loadScan(b.id)); return json(o, { ok: true, filename, pdf: b64(pdf) }); }
      if (a === "scan_send") {
        const to = String(b.email || "").trim().toLowerCase(); if (!EMAIL.test(to)) throw new Fail("invalid");
        const scan = await loadScan(b.id), { pdf, g, map, filename } = await pdfOf(scan), name = me?.sig_name || me?.name || "Nox Security";
        if (!(await sendMail(to, fullReportMail(scan.domain, g, scan.started_at, areasOf(map)), { from: `"${name.replace(/[<>"\\\r\n]/g, "")} · Nox Security" <team@noxsecure.com>`, replyTo: "info@noxsecure.com", pdf, filename }))) throw new Fail("mail", 502);
        return json(o, { ok: true });
      }
      if (a === "scan_alerts") { const q = `${UUID.test(String(b.domain_id || "")) ? `&domain_id=eq.${b.domain_id}` : ""}${b.open ? "&seen_at=is.null" : ""}`, [al, ds] = await Promise.all([rows(`nox_alerts?order=created_at.desc&limit=200${q}`), rows("nox_domains?select=id,domain")]);
        return json(o, { ok: true, alerts: al.map((x) => alertView(x, new Map(ds.map((d) => [d.id, d.domain])))) }); }
      if (a === "scan_alert_seen") { if (!UUID.test(String(b.id || ""))) throw new Fail("invalid"); await db(`nox_alerts?id=eq.${b.id}`, { method: "PATCH", body: { seen_at: new Date().toISOString() } }); return json(o, { ok: true }); }
      throw new Fail("invalid");
    } catch (e) {
      if (e instanceof Fail) return json(o, { ok: false, error: e.code }, e.status);
      console.error("scan-api", a, String(e)); return json(o, { ok: false, error: "server" }, 500);
    }
  };
}
