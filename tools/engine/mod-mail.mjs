// Nox · engine · module "mail": can somebody send mail in the name of this domain? SPF resolved to the end, DMARC, DKIM keys,
// MTA-STS, TLS reports, BIMI. Ends with DNS records that are ready to copy. Reads public DNS only.
import { dns, txt, host, pool, hit, counts, sortFindings, plural } from "./net.mjs";
import { spkiInfo } from "./tls.mjs";

const PROVIDERS = [[/(^|\.)google(mail)?\.com$/, "Google Workspace", "include:_spf.google.com"], [/(^|\.)outlook\.com$/, "Microsoft 365", "include:spf.protection.outlook.com"],
  [/(^|\.)infomaniak\.(ch|com)$/, "Infomaniak", "include:spf.infomaniak.ch"], [/(^|\.)hostpoint\.ch$/, "Hostpoint", "include:spf.mail.hostpoint.ch"], [/(^|\.)protonmail\.ch$/, "Proton Mail", "include:_spf.protonmail.ch"],
  [/(^|\.)messagingengine\.com$/, "Fastmail", "include:spf.messagingengine.com"], [/(^|\.)mailbox\.org$/, "mailbox.org", "include:mailbox.org"], [/(^|\.)rzone\.de$/, "Strato", "include:_spf.strato.com"],
  [/(^|\.)icloud\.com$/, "iCloud Mail", "include:icloud.com"], [/(^|\.)ovh\.net$/, "OVH", "include:mx.ovh.com"], [/(^|\.)cyon\.(ch|net)$/, "cyon", null], [/(^|\.)(kundenserver\.de|ionos\.(de|com|eu))$/, "IONOS", null],
  [/(^|\.)zoho\.(com|eu)$/, "Zoho Mail", null], [/(^|\.)mimecast\.com$/, "Mimecast", null], [/(^|\.)pphosted\.com$/, "Proofpoint", null], [/(^|\.)(hornetsecurity\.com|antispameurope\.com)$/, "Hornetsecurity", null],
  [/(^|\.)barracudanetworks\.com$/, "Barracuda", null], [/(^|\.)(bluewin\.ch|swisscom\.(ch|com))$/, "Swisscom", null], [/(^|\.)green\.ch$/, "green.ch", null], [/(^|\.)metanet\.ch$/, "METANET", null],
  [/(^|\.)novatrend\.ch$/, "Novatrend", null], [/(^|\.)hosttech\.(ch|eu)$/, "hosttech", null], [/(^|\.)(kasserver\.com|all-inkl\.com)$/, "All-Inkl", null], [/(^|\.)(gmx\.(net|ch|de)|web\.de)$/, "GMX", null],
  [/(^|\.)seppmail\.cloud$/, "SEPPmail", null], [/(^|\.)mailcontrol\.com$/, "Forcepoint", null], [/(^|\.)netzone\.ch$/, "Netzone", null]];
const providerOf = (mx) => PROVIDERS.find(([re]) => re.test(mx)) || null;
const SELECTORS = ["default", "selector1", "selector2", "google", "k1", "k2", "k3", "s1", "s2", "mail", "dkim", "smtp", "mxvault", "hostpoint", "sig1", "zoho", "zmail", "protonmail", "protonmail2", "protonmail3",
  "key1", "key2", "mandrill", "mailjet", "brevo1", "brevo2", "pm", "cm", "fm1", "fm2", "fm3", "mesmtp", "dkim1", "dk", "x", "m1", "s1024", "s2048", "everlytickey1", "turbo-smtp", "s1-ionos", "s2-ionos",
  "strato-dkim-0002", "strato-dkim-0003", "mail2", "selector", "dkim2048", "20230601", "krs", "hs1", "hs2", "cf2024-1", "litesrv", "amazonses"];

/** follow SPF through every include and redirect: how many DNS lookups does a receiver need, and does any of them lead nowhere */
async function spfWalk(name, st, depth = 0, redirected = false) {
  if (depth > 8 || st.fetched > 30 || st.seen.has(name)) return null;
  st.seen.add(name); st.fetched++;
  const recs = txt(await dns(name, "TXT", { soft: depth > 0 })).filter((t) => /^v=spf1(\s|$)/i.test(t));
  if (depth === 0) st.top = recs;
  if (recs.length !== 1) return recs.length ? recs[0] : null;
  for (const term of recs[0].split(/\s+/).slice(1)) {
    const m = /^([+~?-]?)(include|a|mx|ptr|exists|all|ip4|ip6)(?:[:/](.*))?$/i.exec(term), red = /^redirect=(.+)$/i.exec(term);
    if (red) { st.lookups++; if (!/%/.test(red[1]) && (await spfWalk(host(red[1]), st, depth + 1, depth === 0)) === null) st.voids++; continue; }
    if (!m) continue;
    const mech = m[2].toLowerCase();
    if (mech === "all") { if (depth === 0) st.all = m[1] || "+"; else if (depth === 1 && redirected) st.redirAll = m[1] || "+"; continue; }
    if (mech === "ptr") st.ptr = true;
    if (["include", "a", "mx", "ptr", "exists"].includes(mech)) st.lookups++;
    if (mech === "include" && m[3] && !/%/.test(m[3])) { if (depth === 0) st.includes.push(host(m[3])); if ((await spfWalk(host(m[3]), st, depth + 1)) === null) st.voids++; }
  }
  return recs[0];
}
const tags = (rec) => Object.fromEntries(rec.split(";").map((p) => p.trim().split(/\s*=\s*/)).filter((p) => p.length === 2).map(([k, v]) => [k.toLowerCase(), v.trim()]));
const b64 = (s) => { try { return Uint8Array.from(atob(s.replace(/\s+/g, "")), (c) => c.charCodeAt(0)); } catch { return null; } };

export async function run(domain, _ctx) {
  const f = [], add = (x) => f.push(x), records = [], rec = (label, h, type, value, why) => { records.push({ label, host: h, type, value, why }); return { label: `${type}-Eintrag bei ${h}`, value }; };
  const st = { lookups: 0, voids: 0, includes: [], seen: new Set(), fetched: 0, all: null, ptr: false, top: [] };
  const [mxR, spfRaw, dmR, stsR, rptR, bimiR, soaAd, dk] = await Promise.all([dns(domain, "MX", { soft: false }), spfWalk(domain, st), dns(`_dmarc.${domain}`, "TXT", { soft: false }), dns(`_mta-sts.${domain}`, "TXT"), dns(`_smtp._tls.${domain}`, "TXT"),
    dns(`default._bimi.${domain}`, "TXT"), dns(domain, "SOA"), pool(SELECTORS, 16, async (s) => ({ s, r: await dns(`${s}._domainkey.${domain}`, "TXT") }))]);
  const mx = mxR.data.map((m) => { const [p, h] = m.split(/\s+/); return { host: host(h), prio: +p }; }).filter((m) => m.host && m.host !== "").sort((a, b) => a.prio - b.prio);
  const nullMx = mxR.data.some((m) => /^0\s+\.$/.test(m)), hasMx = mx.length > 0 && !nullMx;
  for (const m of mx) m.provider = providerOf(m.host)?.[1] || null;
  const prov = mx.map((m) => providerOf(m.host)).find(Boolean) || null, provider = prov?.[1] || null;
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");

  // ── SPF
  if (st.all === null && st.redirAll) st.all = st.redirAll;   // a redirect hands the decision to the other record
  const spfN = st.top.length, spf = spfN ? { raw: st.top[0], all: st.all, lookups: st.lookups, voids: st.voids, includes: st.includes } : null;
  const strict = spfN === 1 && st.all === "-";
  if (!spfN) {
    const value = hasMx ? `v=spf1 ${prov?.[2] || "mx"} -all` : "v=spf1 -all";
    add({ id: "m-spf", name: "SPF vorhanden", status: "fail", found: "Die Domain hat keinen SPF-Eintrag.", why: "Ohne SPF kann jeder Server E-Mails mit Ihrer Domain als Absender einliefern.",
      fix: hasMx ? `Diesen TXT-Eintrag anlegen${provider ? ` (passend für ${provider})` : ""}. Versenden weitere Dienste in Ihrem Namen (Newsletter, Shop, CRM), gehören deren include-Angaben vor das -all.` : "Die Domain empfängt keine E-Mails. Mit diesem Eintrag erklären Sie, dass sie auch keine versendet.",
      code: [rec("SPF", "@", "TXT", value, "Legt fest, welche Server in Ihrem Namen senden dürfen.")] });
  } else if (spfN > 1) {
    const mech = [...new Set(st.top.flatMap((r) => r.split(/\s+/).slice(1)).filter((t) => !/^[+~?-]?all$/i.test(t)))];
    add({ id: "m-spf", name: "Genau ein SPF-Eintrag", status: "fail", found: `Es gibt ${spfN} SPF-Einträge. Empfänger werten das als Fehler und ignorieren SPF ganz.`, why: "Erlaubt ist genau ein Eintrag, der mit v=spf1 beginnt.",
      fix: "Alle SPF-Einträge löschen und durch diesen einen ersetzen.", code: [rec("SPF", "@", "TXT", `v=spf1 ${mech.join(" ")} -all`, "Fasst die vorhandenen Einträge zu einem zusammen.")] });
  } else {
    add({ id: "m-spf", name: "SPF vorhanden", status: "ok", found: `SPF-Eintrag: ${st.top[0].slice(0, 220)}`, why: "SPF legt fest, welche Server in Ihrem Namen senden dürfen.", fix: "Keine Massnahme nötig." });
    if (!strict) add({ id: "m-spf-strict", name: "SPF streng (-all)", status: st.all === "~" ? "warn" : "fail", found: st.all === "~" ? "Der Eintrag endet mit ~all: Fremde Absender werden nur markiert, nicht abgelehnt." : `Der Eintrag endet mit ${st.all === null ? "keinem all" : st.all + "all"}: Damit darf praktisch jeder Server senden.`,
      why: "Erst -all weist Empfänger an, E-Mails von nicht genannten Servern abzulehnen.", fix: "Prüfen, ob alle eigenen Absender im Eintrag stehen, dann auf -all umstellen.",
      code: st.lookups <= 10 ? [rec("SPF", "@", "TXT", /[+~?]?all\b/i.test(st.top[0]) ? st.top[0].replace(/[+~?]?all\b/i, "-all") : `${st.top[0]} -all`, "Ihr bestehender Eintrag, mit strengem Abschluss.")] : undefined });
    else add({ id: "m-spf-strict", name: "SPF streng (-all)", status: "ok", found: "Der Eintrag endet mit -all.", why: "Fremde Absender werden abgelehnt.", fix: "Keine Massnahme nötig." });
    add({ id: "m-spf-lookups", name: "SPF bleibt unter 10 DNS-Abfragen", status: st.lookups > 10 ? "fail" : st.lookups > 8 ? "warn" : "ok",
      found: `Vollständig aufgelöst braucht der Eintrag ${plural(st.lookups, "DNS-Abfrage", "DNS-Abfragen")}${st.includes.length ? ` (Verweise: ${st.includes.slice(0, 6).join(", ")})` : ""}.`,
      why: "Mehr als 10 Abfragen machen SPF ungültig: Empfänger brechen ab und behandeln Ihre E-Mails, als gäbe es kein SPF.", fix: st.lookups > 10 ? "Nicht mehr genutzte include-Angaben entfernen oder Versanddienste auf eine Subdomain auslagern (z. B. news.ihre-domain.ch)." : st.lookups > 8 ? "Es ist wenig Reserve. Vor dem nächsten Versanddienst alte Verweise aufräumen." : "Keine Massnahme nötig." });
    if (st.voids > 0) add({ id: "m-spf-void", name: "SPF-Verweise führen ins Leere", status: st.voids > 2 ? "fail" : "warn", found: `${plural(st.voids, "Verweis", "Verweise")} im SPF-Eintrag ${st.voids === 1 ? "zeigt" : "zeigen"} auf eine Domain ohne SPF-Eintrag.`, why: "Ab zwei leeren Verweisen dürfen Empfänger SPF als fehlerhaft werten. Oft sind es Reste eines früheren Anbieters.", fix: "Die include-Angaben einzeln prüfen und entfernen, was nicht mehr genutzt wird." });
    if (st.ptr) add({ id: "m-spf-ptr", name: "SPF ohne ptr", status: "warn", found: "Der Eintrag nutzt den veralteten ptr-Mechanismus.", why: "ptr ist langsam, unzuverlässig und wird von grossen Empfängern ignoriert.", fix: "ptr entfernen und die Server per ip4, a oder include nennen." });
  }

  // ── DMARC
  const dmRaw = txt(dmR).find((t) => /^v=DMARC1/i.test(t)) || "", dt = dmRaw ? tags(dmRaw) : {}, p = (dt.p || "").toLowerCase(), pct = dt.pct === undefined ? 100 : +dt.pct;
  const mailtos = (v) => (v || "").split(",").map((x) => x.trim().replace(/^mailto:/i, "").replace(/!.*$/, "")).filter(Boolean);
  const dmarc = dmRaw ? { raw: dmRaw, p: p || null, sp: dt.sp || null, pct, rua: mailtos(dt.rua), ruf: mailtos(dt.ruf), adkim: dt.adkim || "r", aspf: dt.aspf || "r" } : null;
  const enforced = dmarc && (p === "quarantine" || p === "reject");
  if (!dmarc) {
    add({ id: "m-dmarc", name: "DMARC vorhanden", status: "fail", found: "Die Domain hat keinen DMARC-Eintrag.", why: "Ohne DMARC entscheidet jeder Empfänger selbst, was mit gefälschten E-Mails geschieht. Meist werden sie zugestellt.",
      fix: hasMx ? "In zwei Schritten einführen: zuerst zwei bis vier Wochen nur beobachten und die Berichte lesen, dann durchsetzen." : "Die Domain versendet keine E-Mails. Mit diesem Eintrag werden alle E-Mails in ihrem Namen abgelehnt.",
      code: hasMx ? [rec("DMARC, Schritt 1: beobachten", "_dmarc", "TXT", `v=DMARC1; p=none; rua=mailto:dmarc@${domain}`, "Sammelt Berichte, ohne etwas zu blockieren."), rec("DMARC, Schritt 2: durchsetzen", "_dmarc", "TXT", `v=DMARC1; p=quarantine; rua=mailto:dmarc@${domain}`, "Gefälschte E-Mails landen im Spam.")]
        : [rec("DMARC", "_dmarc", "TXT", "v=DMARC1; p=reject", "Lehnt alle E-Mails im Namen dieser Domain ab.")] });
  } else {
    add({ id: "m-dmarc", name: "DMARC vorhanden", status: "ok", found: `DMARC-Eintrag: ${dmRaw.slice(0, 220)}`, why: "DMARC legt fest, was mit E-Mails geschieht, die SPF und DKIM nicht bestehen.", fix: "Keine Massnahme nötig." });
    const next = (to) => { let v = dmRaw.replace(/\bp\s*=\s*\w+/i, `p=${to}`).replace(/;?\s*pct\s*=\s*\d+/i, "").replace(/;?\s*sp\s*=\s*none/i, ""); if (!/rua=/i.test(v)) v = `${v.replace(/;\s*$/, "")}; rua=mailto:dmarc@${domain}`; return v; };
    if (!enforced) add({ id: "m-dmarc-policy", name: "DMARC durchgesetzt", status: "fail", found: `Die Richtlinie steht auf p=${p || "none"}: Es wird nur beobachtet, gefälschte E-Mails werden trotzdem zugestellt.`, why: "Erst quarantine oder reject hält Fälschungen auf.",
      fix: "Die DMARC-Berichte der letzten Wochen prüfen. Bestehen Ihre eigenen E-Mails, auf quarantine umstellen.", code: [rec("DMARC durchsetzen", "_dmarc", "TXT", next("quarantine"), "Gefälschte E-Mails landen im Spam.")] });
    else add({ id: "m-dmarc-policy", name: "DMARC durchgesetzt", status: "ok", found: p === "reject" ? "Richtlinie p=reject: Fälschungen werden abgelehnt." : "Richtlinie p=quarantine: Fälschungen landen im Spam.", why: "Die Richtlinie hält Fälschungen auf.",
      fix: p === "reject" ? "Keine Massnahme nötig." : "Wenn die Berichte sauber sind, ist p=reject der letzte Schritt.", code: p === "reject" ? undefined : [rec("DMARC, strengste Stufe", "_dmarc", "TXT", next("reject"), "Fälschungen werden abgelehnt statt in den Spam verschoben.")] });
    if (enforced && pct < 100) add({ id: "m-dmarc-pct", name: "DMARC gilt für alle E-Mails", status: "warn", found: `Die Richtlinie gilt nur für ${pct} % der E-Mails.`, why: "Der Rest der Fälschungen wird behandelt, als gäbe es keine Richtlinie.", fix: "pct entfernen.", code: [rec("DMARC für alle E-Mails", "_dmarc", "TXT", next(p), "Gilt für 100 % der E-Mails.")] });
    if (enforced && (dt.sp || "").toLowerCase() === "none") add({ id: "m-dmarc-sub", name: "DMARC schützt auch Subdomains", status: "warn", found: "sp=none nimmt alle Subdomains von der Richtlinie aus.", why: "Angreifer weichen dann auf Adressen wie rechnung@mail.ihre-domain.ch aus.", fix: "sp=none entfernen, dann gilt die Hauptrichtlinie auch für Subdomains.", code: [rec("DMARC inklusive Subdomains", "_dmarc", "TXT", next(p), "Subdomains erben die Richtlinie.")] });
    if (!dmarc.rua.length) add({ id: "m-dmarc-rua", name: "DMARC-Berichte", status: "warn", found: "Es ist keine Adresse für Berichte (rua) hinterlegt.", why: "Ohne Berichte sehen Sie nicht, wer in Ihrem Namen sendet und ob eigene E-Mails scheitern.", fix: "Eine Berichtsadresse ergänzen.", code: [rec("DMARC mit Berichten", "_dmarc", "TXT", next(p || "none"), "Empfänger senden täglich eine Auswertung.")] });
    else {
      const ext = [...new Set(dmarc.rua.map((a) => host(a.split("@")[1] || "")).filter((d) => d && d !== domain && !d.endsWith(`.${domain}`) && !domain.endsWith(`.${d}`)))];
      const open = (await pool(ext, 4, async (d) => (txt(await dns(`${domain}._report._dmarc.${d}`, "TXT")).some((t) => /^v=DMARC1/i.test(t)) ? null : d))).filter(Boolean);
      if (open.length) add({ id: "m-dmarc-ext", name: "Berichtsempfänger freigegeben", status: "warn", found: `Berichte gehen an ${open.join(", ")}, aber diese Domain hat die Annahme nicht freigegeben.`, why: "Ohne Freigabe verwerfen Empfänger die Berichte. Sie erhalten dann keine Auswertung.", fix: `Der Betreiber von ${open[0]} muss diesen Eintrag in seiner Zone anlegen, oder Sie nutzen eine Adresse Ihrer eigenen Domain.`, code: open.map((d) => ({ label: `TXT-Eintrag bei ${domain}._report._dmarc.${d}`, value: "v=DMARC1" })) });
    }
  }

  // ── DKIM
  const dkim = [];
  for (const x of dk || []) { if (!x) continue; const t = txt(x.r).find((v) => /(^|;)\s*p=/i.test(v) || /v=DKIM1/i.test(v)); if (!t) continue; const g = tags(t), der = g.p ? b64(g.p) : null, info = der ? spkiInfo(der) : null;
    dkim.push({ selector: x.s, type: g.p === "" ? "widerrufen" : info?.type || (g.k || "rsa").toUpperCase(), bits: info?.bits ?? null }); }
  const live = dkim.filter((k) => k.type !== "widerrufen"), weak = live.filter((k) => k.type === "RSA" && k.bits && k.bits < 2048);
  if (!live.length) add({ id: "m-dkim", name: "DKIM", status: hasMx ? "warn" : "info", found: `Unter ${SELECTORS.length} gängigen Selektoren wurde kein DKIM-Schlüssel gefunden. Nutzt Ihr Anbieter einen eigenen Selektornamen, ist DKIM trotzdem möglich.`,
    why: "DKIM signiert ausgehende E-Mails. Ohne DKIM besteht DMARC nur über SPF, und weitergeleitete E-Mails scheitern.", fix: provider ? `DKIM in der Verwaltung von ${provider} einschalten und den angezeigten Schlüssel im DNS eintragen.` : "DKIM beim E-Mail-Anbieter einschalten und den angezeigten Schlüssel im DNS eintragen." });
  else {
    add({ id: "m-dkim", name: "DKIM", status: "ok", found: `DKIM-Schlüssel gefunden: ${live.map((k) => `${k.selector} (${k.type}${k.bits ? ` ${k.bits} Bit` : ""})`).join(", ")}.`, why: "Ausgehende E-Mails lassen sich signieren.", fix: "Keine Massnahme nötig." });
    if (weak.length) add({ id: "m-dkim-key", name: "DKIM-Schlüssel lang genug", status: weak.some((k) => k.bits < 1024) ? "fail" : "warn", found: `${weak.map((k) => `${k.selector}: ${k.bits} Bit`).join(", ")}.`, why: "RSA-Schlüssel mit 1024 Bit gelten nicht mehr als sicher, kürzere lassen sich mit wenig Aufwand fälschen.", fix: "Beim Anbieter einen neuen Schlüssel mit 2048 Bit erzeugen, im DNS eintragen und den alten nach ein paar Tagen entfernen." });
  }

  // ── transport: MTA-STS, TLS reports; extras
  let mtasts = null;
  const stsTxt = txt(stsR).find((t) => /^v=STSv1/i.test(t));
  if (stsTxt) { const pol = await hit(`https://mta-sts.${domain}/.well-known/mta-sts.txt`, { body: 4000, timeout: 6000 }); const g = Object.fromEntries((pol.body || "").split(/\r?\n/).map((l) => l.split(/:\s*/)).filter((x) => x.length === 2 && x[0] !== "mx").map(([k, v]) => [k.trim().toLowerCase(), v.trim()]));
    mtasts = { mode: pol.status === 200 ? g.mode || null : null, maxAge: g.max_age ? +g.max_age : null, mx: (pol.body || "").split(/\r?\n/).filter((l) => /^mx:/i.test(l)).map((l) => l.replace(/^mx:\s*/i, "").trim()) }; }
  const tlsrpt = txt(rptR).find((t) => /^v=TLSRPTv1/i.test(t)) || null, bimi = txt(bimiR).find((t) => /^v=BIMI1/i.test(t)) || null;
  if (hasMx) {
    if (!mtasts) add({ id: "m-mtasts", name: "MTA-STS", status: "info", found: "MTA-STS ist nicht eingerichtet.", why: "Ohne MTA-STS kann ein Angreifer im Netz die Verschlüsselung zwischen Mailservern unbemerkt abschalten.", fix: `Drei Schritte: den TXT-Eintrag setzen, die Richtlinie unter https://mta-sts.${domain}/.well-known/mta-sts.txt ablegen, nach ein paar Wochen von testing auf enforce wechseln.`,
      code: [rec("MTA-STS", "_mta-sts", "TXT", `v=STSv1; id=${today}01`, "Kündigt die Richtlinie an."), { label: `Datei https://mta-sts.${domain}/.well-known/mta-sts.txt`, value: `version: STSv1\nmode: testing\n${mx.map((m) => `mx: ${m.host}`).join("\n")}\nmax_age: 86400` }] });
    else add({ id: "m-mtasts", name: "MTA-STS", status: mtasts.mode === "enforce" ? "ok" : mtasts.mode ? "info" : "warn", found: mtasts.mode === "enforce" ? "MTA-STS ist aktiv und wird durchgesetzt." : mtasts.mode ? `MTA-STS ist eingerichtet, Modus ${mtasts.mode}.` : "Der DNS-Eintrag für MTA-STS existiert, aber die Richtlinien-Datei ist nicht abrufbar.",
      why: "MTA-STS erzwingt verschlüsselte Zustellung an Ihre Mailserver.", fix: mtasts.mode === "enforce" ? "Keine Massnahme nötig." : mtasts.mode ? "Sind die TLS-Berichte unauffällig, den Modus auf enforce stellen." : `Die Datei unter https://mta-sts.${domain}/.well-known/mta-sts.txt bereitstellen.` });
    if (!tlsrpt) add({ id: "m-tlsrpt", name: "TLS-Berichte", status: "info", found: "TLS-Berichte (TLS-RPT) sind nicht eingerichtet.", why: "Die Berichte melden, wenn die verschlüsselte Zustellung an Ihre Domain scheitert.", fix: "Diesen Eintrag anlegen.", code: [rec("TLS-Berichte", "_smtp._tls", "TXT", `v=TLSRPTv1; rua=mailto:tlsrpt@${domain}`, "Mailserver melden Zustellprobleme.")] });
  } else if (!nullMx) add({ id: "m-nullmx", name: "Domain ohne E-Mail-Empfang gekennzeichnet", status: "info", found: "Die Domain hat keinen Mailserver, sagt das aber nicht ausdrücklich.", why: "Ein «Null-MX» zeigt Absendern sofort, dass hier keine E-Mails angenommen werden.", fix: "Diesen MX-Eintrag anlegen.", code: [rec("Null-MX", "@", "MX", "0 .", "Die Domain nimmt keine E-Mails an.")] });
  if (bimi) add({ id: "m-bimi", name: "BIMI (Logo im Posteingang)", status: "info", found: "Ein BIMI-Eintrag ist vorhanden.", why: "Mit BIMI zeigen einige Postfächer Ihr Logo neben der E-Mail an. Voraussetzung ist ein durchgesetztes DMARC.", fix: "Keine Massnahme nötig." });

  // ── verdict
  const spfFine = spfN === 1 && st.lookups <= 10 && (st.all === "-" || st.all === "~" || strict);
  const verdict = enforced && pct >= 100 && (spfFine || live.length) ? "geschuetzt" : enforced || (spfFine && st.all === "-") || (dmarc && spfFine) ? "teilweise" : "offen";
  const verdictText = { offen: "Jeder kann E-Mails mit Ihrer Absenderadresse verschicken, und die meisten Empfänger stellen sie zu.", teilweise: "Gefälschte E-Mails mit Ihrer Absenderadresse werden nur von einem Teil der Empfänger aufgehalten.", geschuetzt: "Gefälschte E-Mails mit Ihrer Absenderadresse werden abgelehnt oder landen im Spam." }[verdict];
  const findings = sortFindings(f);
  return { summary: verdictText, counts: counts(findings), findings,
    data: { verdict, verdictText, provider, mx, spf, dmarc, dkim, mtasts, tlsrpt, bimi, dnssec: !!soaAd.ad, records } };
}
