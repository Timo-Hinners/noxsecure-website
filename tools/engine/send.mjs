// Nox · engine · API of the edge function nox-send: check a domain and mail the report as a PDF. The website never gets grade or findings.
// POST {step:"scan", domain, tool}               → {ok, id, domain, facts}   (facts: neutral public data for the animation)
// POST {step:"send", id, email, source, tips}    → {ok, domain}              (report mail, lead)
// POST {domain, email, source, tips}             → both at once (pages opened before the change)
// GET  ?r=<scan id>&t=<signature>                → the PDF again, for 30 days (link in the mail)
// Every tool gives the same report with the same grade, plus one section on its own subject (preview level of its module).
import { reportPdf } from "../report/report-pdf.mjs";
import { reportMail, webLogo } from "../report/mail-kit.mjs";
import { sections, teaser, TOOL_MODULE, LABEL } from "../report/sections.mjs";
import { runModule, restCache, cleanDomain } from "./index.mjs";
const ORIGINS = ["https://noxsecure.com", "https://www.noxsecure.com", "http://localhost:8790", "http://localhost:8799"];
const SOURCES = ["check", "mail-check", "dmarc", "spf", "dkim", "ssl", "header", "pqc-check", "flaechen-scan", "webscan", "darkweb-scan"];
// mail providers for everybody: a leak report for such a domain would say nothing about the person asking
const FREEMAIL = new Set(["gmail.com", "googlemail.com", "outlook.com", "outlook.de", "hotmail.com", "hotmail.ch", "hotmail.de", "live.com", "msn.com", "yahoo.com", "yahoo.de", "icloud.com", "me.com", "mac.com", "gmx.ch", "gmx.de", "gmx.net", "gmx.at", "web.de", "bluewin.ch", "bluemail.ch", "hispeed.ch", "sunrise.ch", "proton.me", "protonmail.com", "protonmail.ch", "pm.me", "t-online.de", "freenet.de", "aol.com", "mail.com", "mail.ch", "zoho.com", "yandex.com", "tutanota.com", "tuta.io", "posteo.de", "mailbox.org", "a1.net", "aon.at", "chello.at", "swissonline.ch", "green.ch", "quickline.ch"]);
const b64 = (bytes) => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };

export function handler({ env, connect, pdfLib, fontkit }) {
  const SB_URL = env.SUPABASE_URL, SB_KEY = env.SUPABASE_SERVICE_ROLE_KEY, RESEND = env.RESEND_API_KEY || "";
  const FROM = '"Timo Hinners · Nox Security" <team@noxsecure.com>', REPLY_TO = "info@noxsecure.com", SITE = "https://noxsecure.com";
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const cors = (o) => ({ "Access-Control-Allow-Origin": o && ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "content-type", "Access-Control-Expose-Headers": "x-domain", "Vary": "Origin" });
  const json = (o, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(o), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
  const db = (path, init = {}) => fetch(`${SB_URL}/rest/v1/${path}`, { ...init, headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) } });
  const count = async (path) => Number((await db(path, { headers: { Prefer: "count=exact" } })).headers.get("content-range")?.split("/")[1] || 0);
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  const sha = async (s) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  async function sign(id) {
    const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(SB_KEY), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    return hex(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("nox-report-pdf:" + id))).slice(0, 40);
  }
  const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
  let FONTS = null;
  const fonts = () => (FONTS ||= Promise.all([400, 500, 600].map(async (w) => { const r = await fetch(`${SITE}/fonts/inter-${w}.ttf`); if (!r.ok) throw new Error("font " + r.status); return new Uint8Array(await r.arrayBuffer()); })).catch((e) => { FONTS = null; throw e; }));
  const cache = restCache(SB_URL, SB_KEY);
  /** the section a tool adds to the report, or nothing */
  const extrasOf = (s) => { const x = s.result?.extra; try { return x?.module && x.result ? sections({ [x.module]: x.result }, "preview") : []; } catch { return []; } };
  const pdfOf = async (s) => { const extras = extrasOf(s); return await reportPdf(pdfLib, fontkit, await fonts(), { domain: s.domain, at: s.created_at, ...s.result.grade, checks: s.result.checks, ...(extras.length ? { extras } : {}) }); };
  const scanRow = async (id) => (await (await db(`check_scans?id=eq.${id}&select=id,domain,created_at,result`)).json())?.[0] || null;
  const SERVER = { error: "server", message: "Der Bericht konnte gerade nicht erstellt werden. Bitte in ein paar Minuten erneut versuchen." };
  /** one module of the engine at preview level; a problem here never spoils the report */
  async function extra(module, domain) {
    try { return await runModule(module, domain, { connect, level: "preview", cache }); }
    catch (e) { console.error("extra", module, domain, String(e)); return null; }
  }
  /** public, neutral data only: no status, no grade */
  function facts(checks, more) {
    const f = (id) => String(checks.find((c) => c.id === id)?.found || "");
    return { ns: f("ns").replace(/\.$/, ""), mx: f("mx").replace(/\.$/, ""), issuer: f("certexp").match(/ausgestellt von (.+)\.$/)?.[1] || "", rules: checks.map((c) => c.name), extra: more };
  }

  return async (req) => {
    const o = req.headers.get("origin");
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(o) });
    try {
      if (req.method === "GET") {
        const u = new URL(req.url), id = u.searchParams.get("r") || "", t = u.searchParams.get("t") || "";
        if (!UUID.test(id) || !same(t, await sign(id))) return json(o, { error: "link", message: "Dieser Link ist ungültig. Öffnen Sie ihn bitte direkt aus der E-Mail." }, 403);
        const s = await scanRow(id);
        if (!s || Date.now() - Date.parse(s.created_at) > 30 * 864e5) return json(o, { error: "expired", message: "Dieser Link ist abgelaufen. Mit einer neuen Prüfung erhalten Sie den aktuellen Stand." }, 410);
        return new Response(await pdfOf(s), { headers: { ...cors(o), "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="Nox-Sicherheitsbericht-${s.domain}.pdf"`, "X-Domain": s.domain, "Cache-Control": "private, no-store" } });
      }
      if (req.method !== "POST") return json(o, { error: "method", message: "Nicht unterstützt." }, 405);
      let b = {};
      try { b = await req.json(); } catch { return json(o, { error: "json", message: "Ungültige Anfrage." }, 400); }
      const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
      const ipHash = await sha(`nox:${ip}:${new Date().toISOString().slice(0, 10)}`), since = new Date(Date.now() - 864e5).toISOString();

      const email = String(b.email || "").trim().toLowerCase();
      if (b.step !== "scan") {
        if (email.length > 254 || !/^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(email)) return json(o, { error: "email", message: "Bitte eine gültige E-Mail-Adresse eingeben." }, 400);
        const [byMail, byIp] = await Promise.all([count(`check_leads?select=id&email=eq.${encodeURIComponent(email)}&created_at=gte.${since}`), count(`check_leads?select=id&ip_hash=eq.${ipHash}&created_at=gte.${since}`)]);
        if (byMail >= 15 || byIp >= 25) return json(o, { error: "rate", message: "Heute wurden schon sehr viele Berichte angefordert. Bitte morgen erneut versuchen." }, 429);
      }

      let s = null;
      if (b.step === "send") {
        if (UUID.test(String(b.id || ""))) s = await scanRow(b.id);
        if (!s || Date.now() - Date.parse(s.created_at) > 2 * 3600e3) return json(o, { error: "expired", message: "Diese Prüfung ist abgelaufen. Bitte die Domain noch einmal prüfen." }, 410);
      } else {
        const hour = new Date(Date.now() - 3600e3).toISOString();
        if (await count(`check_scans?select=id&ip_hash=eq.${ipHash}&created_at=gte.${hour}`) >= 20) return json(o, { error: "rate", message: "Zu viele Prüfungen in kurzer Zeit. Bitte in einer Stunde erneut versuchen." }, 429);
        const tool = SOURCES.includes(b.tool) ? b.tool : SOURCES.includes(b.source) ? b.source : "check", module = TOOL_MODULE[tool] || null, wanted = cleanDomain(b.domain);
        // one engine for every form on the site, so a domain always gets the same kind of report and the same grade.
        // The section of the tool runs next to it. Data leaks are only looked up once the address of the recipient is known (step send).
        const [sr, ex] = await Promise.all([
          fetch(`${SB_URL}/functions/v1/nox-check`, { method: "POST", headers: { "Content-Type": "application/json", Origin: SITE }, body: JSON.stringify({ action: "scan", domain: String(b.domain || "").slice(0, 300) }) }),
          module && module !== "leaks" && wanted ? extra(module, wanted) : null]);
        const sj = await sr.json().catch(() => ({}));
        if (!sr.ok || !sj.id) return json(o, { error: sj.error || "scan", message: sj.message || SERVER.message }, sr.ok ? 500 : sr.status);
        // nox-check sees this server as the caller: book the scan on the visitor, otherwise everybody would share one hourly limit
        s = (await (await db(`check_scans?id=eq.${sj.id}&select=id,domain,created_at,result`, { method: "PATCH", body: JSON.stringify({ ip_hash: ipHash }) })).json())?.[0];
        if (!s) throw new Error("scan row missing");
        const result = ex && s.domain === wanted ? ex : null;
        if (module) {
          s.result = { ...s.result, extra: { tool, module, result } };
          const up = await db(`check_scans?id=eq.${s.id}`, { method: "PATCH", body: JSON.stringify({ result: s.result }), headers: { Prefer: "return=minimal" } });
          if (!up.ok) console.error("extra save", up.status, (await up.text()).slice(0, 200));
        }
        if (b.step === "scan") return json(o, { ok: true, id: s.id, domain: s.domain, facts: facts(s.result.checks, module === "leaks" ? ["Infostealer-Protokolle werden abgeglichen", "Bekannte Datenlecks werden abgeglichen"] : result ? teaser(module, result) : []) });
      }

      const x = s.result.extra, dark = x?.tool === "darkweb-scan" || b.source === "darkweb-scan";
      if (dark) {
        const at = email.split("@")[1] || "";
        if (FREEMAIL.has(s.domain) || !(at === s.domain || at.endsWith(`.${s.domain}`))) return json(o, { error: "email_domain", message: `Den Bericht zu Datenlecks senden wir nur an eine Adresse derselben Domain, zum Beispiel name@${s.domain}.` }, 400);
        if (!x?.result) {
          const r = await extra("leaks", s.domain);
          s.result = { ...s.result, extra: { tool: "darkweb-scan", module: "leaks", result: r } };
          if (r) { const up = await db(`check_scans?id=eq.${s.id}`, { method: "PATCH", body: JSON.stringify({ result: s.result }), headers: { Prefer: "return=minimal" } }); if (!up.ok) console.error("extra save", up.status, (await up.text()).slice(0, 200)); }
        }
      }
      const g = s.result.grade, pdf = await pdfOf(s), has = s.result.extra?.result ? LABEL[s.result.extra.module] || "" : "";
      const mail = reportMail(s.domain, g, s.created_at, `${SITE}/bericht/#${s.id}.${await sign(s.id)}`, has);
      // the PDF is the only attachment: no inline pictures, otherwise some mail programs hide it
      const m = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${RESEND}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: FROM, to: [email], reply_to: REPLY_TO, subject: mail.subject, html: webLogo(mail.html), text: mail.text,
          attachments: [{ filename: `Nox-Sicherheitsbericht-${s.domain}.pdf`, content: b64(pdf), content_type: "application/pdf" }] }) });
      if (!m.ok) { console.error("resend", m.status, (await m.text()).slice(0, 300)); return json(o, { error: "mail", message: "Die E-Mail konnte nicht gesendet werden. Bitte die Adresse prüfen oder später erneut versuchen." }, 502); }
      const source = SOURCES.includes(s.result.extra?.tool) ? s.result.extra.tool : SOURCES.includes(b.source) ? b.source : "check";
      const lead = await db("check_leads", { method: "POST", body: JSON.stringify({ email, domain: s.domain, scan_id: s.id, source, emailed: true, ip_hash: ipHash }) });
      if (!lead.ok) console.error("lead", lead.status, (await lead.text()).slice(0, 300));
      if (b.tips === true) {   // separate double opt-in; a problem here never spoils the report
        try { const t = await fetch(`${SB_URL}/functions/v1/nox-report`, { method: "POST", headers: { "Content-Type": "application/json", Origin: SITE }, body: JSON.stringify({ action: "request", email, domain: s.domain, scan_id: s.id, consent: true }) }); if (!t.ok) console.error("tips", t.status, (await t.text()).slice(0, 200)); } catch (e) { console.error("tips", String(e)); }
      }
      return json(o, { ok: true, domain: s.domain });
    } catch (e) { console.error("send", String(e)); return json(o, SERVER, 500); }
  };
}
