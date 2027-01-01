// Nox · engine · module "surface": which hosts belong to the domain and what do they show to the outside?
// Sources: certificate transparency logs (public by design), public DNS, one ordinary web request and one TLS hello per host. No port scans.
import { dns, host, pool, hit, resolve, network, publicV4, counts, sortFindings, worst, plural, getJson, uniq } from "./net.mjs";
import { certOf } from "./tls.mjs";

const WORDS = ("www mail webmail smtp imap pop mx mx1 mx2 ns1 ns2 autodiscover autoconfig remote vpn portal intranet extranet login sso auth admin cloud files share nextcloud owncloud owa exchange ftp sftp api app apps m mobile shop store blog news " +
  "dev test staging stage beta demo old new backup db sql mysql git gitlab jenkins ci jira wiki confluence docs support help helpdesk ticket crm erp hr status monitor grafana cdn static assets img images media video download dl secure pay booking " +
  "kunden kundenportal partner service services office citrix rdp ts terminal gateway gw firewall router proxy relay lists newsletter tracking go link email meet chat conference voip sip pbx tel cam nas time zeit lager b2b intern extern web web1 web2 " +
  "server srv host cpanel plesk whm webdisk calendar kalender survey forms events jobs karriere academy learn lms moodle www2 preview sandbox uat qa analytics stats matomo piwik lp info data").split(" ");
const TAKEOVER = /(azurewebsites\.net|cloudapp\.(net|azure\.com)|trafficmanager\.net|azureedge\.net|blob\.core\.windows\.net|github\.io|herokuapp\.com|herokudns\.com|amazonaws\.com|elasticbeanstalk\.com|netlify\.(app|com)|pantheonsite\.io|zendesk\.com|helpscoutdocs\.com|ghost\.io|myshopify\.com|surge\.sh|bitbucket\.io|fastly\.net|readme\.io|wpengine\.com|unbouncepages\.com|webflow\.io|pages\.dev|vercel\.app|statuspage\.io|uservoice\.com|freshdesk\.com|tumblr\.com|wordpress\.com|cargocollective\.com|strikingly\.com|launchrock\.com|helpjuice\.com|agilecrm\.com|teamwork\.com|kinsta\.cloud|fly\.dev|ngrok\.io)$/;
const REMOTE = /^(vpn|sslvpn|remote|rdp|rds|rdweb|rdgw|citrix|ctx|ras|gateway|gw|parallels|terminal|ts|access|anyconnect|fortigate|forti|firewall|fw|workspace|teamviewer|support)\d*$/;
const TESTISH = /^(dev|test|testing|staging|stage|beta|demo|old|alt|backup|bak|uat|qa|preprod|preview|sandbox|tmp|temp|new|neu)\d*([.-]|$)/;
const ADMINISH = /phpmyadmin|plesk|cpanel|webmin|jenkins|grafana|kibana|synology|diskstation|qnap|proxmox|portainer|pi-hole|router|fritz!?box|adminer|pgadmin|rabbitmq|traefik|kubernetes dashboard|sonarqube|zabbix|nagios|roundcube|directadmin|ispconfig/i;
const LOGINISH = /\b(login|log in|sign in|anmeld|einloggen|webmail|outlook|owa|citrix|remote|vpn|sso|portal)\b/i;
const MAILISH = /^(mail|smtp|imap|pop|pop3|mx\d*|autodiscover|autoconfig|ftp|sftp|ns\d*|webdisk|cpanel|whm|cpcalendars|cpcontacts|lists|relay)$/;
const clean = (n, domain) => { const s = host(n).replace(/^\*\./, ""); return (s === domain || s.endsWith(`.${domain}`)) && /^[a-z0-9_]([a-z0-9_-]*[a-z0-9_])?(\.[a-z0-9_]([a-z0-9_-]*[a-z0-9_])?)+$/.test(s) && s.length < 200 ? s : null; };
const title = (html) => { const m = /<title[^>]*>([^<]{1,300})/i.exec(html || ""); return m ? m[1].replace(/&amp;/g, "&").replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim().slice(0, 90) || null : null; };

export async function run(domain, ctx) {
  const preview = ctx.level === "preview", t0 = Date.now(), sources = {};
  // 1 · names from certificate logs
  const spotter = async () => { const names = []; let after = "", n = 0;
    for (let page = 0; page < (preview ? 1 : 4); page++) {
      const r = await getJson(`https://api.certspotter.com/v1/issuances?domain=${encodeURIComponent(domain)}&include_subdomains=true&expand=dns_names${after ? `&after=${after}` : ""}`, { timeout: preview ? 7000 : 12000 });
      if (!r.ok || !Array.isArray(r.json)) { if (page === 0) return { ok: false, names, note: r.status ? `Status ${r.status}` : "keine Antwort" }; break; }
      for (const c of r.json) { n++; for (const d of c.dns_names || []) names.push(d); }
      if (r.json.length < 100) break; after = r.json[r.json.length - 1].id;
    }
    return { ok: true, names, n };
  };
  const crtsh = async () => { const u = `https://crt.sh/?q=${encodeURIComponent(`%.${domain}`)}&output=json`; let r = await getJson(u, { timeout: preview ? 7000 : 15000 });
    if (!preview && !r.ok) r = await getJson(u, { timeout: 15000 });   // the register is often busy
    if (!r.ok || !Array.isArray(r.json)) return { ok: false, names: [], note: r.status ? `Status ${r.status}` : "keine Antwort" };
    return { ok: true, names: r.json.slice(0, 4000).flatMap((c) => String(c.name_value || "").split("\n")), n: r.json.length }; };
  const rnd = () => resolve(`nox-${Math.random().toString(36).slice(2, 10)}.${domain}`), known = ctx.cache?.get(`ct:${domain}`);
  const [a, b, mxR, nsR, wc1, wc2, before] = await Promise.all([spotter(), crtsh(), dns(domain, "MX"), dns(domain, "NS"), rnd(), rnd(), known]);
  sources["Zertifikatsregister Cert Spotter"] = { ok: a.ok, n: a.n || 0, note: a.note };
  sources["Zertifikatsregister crt.sh"] = { ok: b.ok, n: b.n || 0, note: b.note };
  const wcIps = new Set([...wc1.ips, ...wc2.ips]), wildcard = wcIps.size > 0, viaWild = (r) => wildcard && r.ips.every((i) => wcIps.has(i));
  // names once seen in a register stay known, so a busy register does not make hosts disappear between two checks
  const fromCt = new Set([...a.names, ...b.names, ...(Array.isArray(before) ? before : [])].map((n) => clean(n, domain)).filter(Boolean));
  if (ctx.cache && fromCt.size && (a.ok || b.ok)) ctx.cache.set(`ct:${domain}`, [...fromCt].slice(0, 3000), 90 * 86400);
  const own = [...mxR.data.map((m) => m.split(/\s+/)[1]), ...nsR.data].map((n) => clean(n, domain)).filter(Boolean);
  const cand = uniq([domain, `www.${domain}`, ...fromCt, ...own, ...WORDS.map((w) => `${w}.${domain}`)]).slice(0, preview ? 260 : 520);
  // 2 · which of them exist
  const looked = await pool(cand, 28, async (name) => ({ name, r: await resolve(name) }));
  const live = [], dangling = [], maybe = []; let historic = 0;
  for (const x of looked) { if (!x) continue; const { name, r } = x, ct = fromCt.has(name) || name === domain;
    if (r.ips.length) {
      // a wildcard entry answers for every name: such a name only counts when a certificate for it is served (checked below)
      if (viaWild(r) && name !== domain && name !== `www.${domain}`) { if (ct && !preview) maybe.push({ name, r }); continue; }
      live.push({ name, r }); }
    else if (r.status === 3 && r.chain.length && !r.chain[r.chain.length - 1].endsWith(`.${domain}`)) dangling.push({ name, r });
    else if (ct) historic++; }
  sources["DNS"] = { ok: true, n: live.length, note: wildcard ? "Wildcard-Eintrag vorhanden" : undefined };
  const rank = (n) => (n === domain ? 0 : n === `www.${domain}` ? 1 : 2);
  live.sort((x, y) => rank(x.name) - rank(y.name) || x.name.localeCompare(y.name));
  const cap = preview ? 12 : 70;
  // 3 · what each host shows
  const probe = async ({ name, r }) => {
    const ip = r.pub[0] || null, priv = r.ips.some((i) => !publicV4(i)), flags = [], label = name === domain ? "" : name.slice(0, -domain.length - 1);
    const [net, https, cert] = await Promise.all([ip ? network(ip) : null, ip && !priv ? hit(`https://${name}/`, { body: 30000, timeout: 6000 }) : null, ip && !priv && Date.now() - t0 < ctx.budget - 9000 ? certOf(ctx.connect, ip, name, 5000) : null]);
    let http = null; if (ip && !priv && (!https || !https.ok)) http = await hit(`http://${name}/`, { body: 20000, timeout: 5000 });
    const page = https?.ok ? https : http?.ok ? http : null, ttl = title(page?.body), server = page?.headers?.get("server") || null;
    const st = [];
    if (priv) { flags.push("intern"); st.push("info"); }
    if (cert) { if (cert.days < 0) { flags.push("zertifikat-abgelaufen"); st.push("fail"); } else if (cert.days < 21) { flags.push("zertifikat-läuft-ab"); st.push("warn"); }
      if (!cert.match) { flags.push("zertifikat-falscher-name"); st.push(MAILISH.test(label.split(".")[0]) ? "info" : "warn"); } }
    if (http?.ok && http.status < 400 && (!https || !https.ok) && !cert && !/^https:/i.test(http.location || "")) { flags.push("ohne-https"); st.push("warn"); }
    if (REMOTE.test(label.split(".")[0])) flags.push("fernzugang");
    if (TESTISH.test(label) && page && page.status < 400) { flags.push("test-system"); st.push("warn"); }
    if (ttl && ADMINISH.test(ttl)) { flags.push("verwaltung"); st.push("warn"); } else if (ttl && LOGINISH.test(ttl) && label) { flags.push("login"); st.push("info"); }
    return { name, ips: r.ips.slice(0, 4), cname: r.chain[r.chain.length - 1] || null, org: net?.org || null, cc: net?.cc || null,
      web: { https: https?.ok ? https.status : null, http: http?.ok ? http.status : null, title: ttl, server: server ? server.slice(0, 40) : null },
      cert: cert ? { days: cert.days, issuer: cert.issuer || null, match: cert.match } : null, flags, status: worst(st) };
  };
  const probed = (await pool(live.slice(0, cap), 10, probe)).filter(Boolean);
  // names behind the wildcard: real only if the server has a certificate for exactly this name
  const real = (await pool(maybe.slice(0, Math.max(0, cap - probed.length)), 10, probe)).filter((h) => h && h.cert?.match);
  probed.push(...real);
  const total = live.length + real.length + dangling.length;
  // hosts beyond the cap keep their DNS facts
  const rest = await pool(live.slice(cap, preview ? cap : 160), 16, async ({ name, r }) => { const net = r.pub[0] ? await network(r.pub[0]) : null; return { name, ips: r.ips.slice(0, 4), cname: r.chain[r.chain.length - 1] || null, org: net?.org || null, cc: net?.cc || null, web: { https: null, http: null, title: null, server: null }, cert: null, flags: r.ips.some((i) => !publicV4(i)) ? ["intern"] : [], status: "ok" }; });
  const gone = dangling.map(({ name, r }) => ({ name, ips: [], cname: r.chain[r.chain.length - 1], org: null, cc: null, web: { https: null, http: null, title: null, server: null }, cert: null, flags: ["verwaist"], status: TAKEOVER.test(r.chain[r.chain.length - 1]) ? "fail" : "warn" }));
  const all = [...gone, ...probed, ...rest.filter(Boolean)];

  // 4 · findings
  const f = [], add = (x) => f.push(x), list = (hs, fmt = (h) => h.name) => (preview ? `${plural(hs.length, "Host", "Hosts")} (die Namen stehen im Report)` : hs.slice(0, 6).map(fmt).join(", ") + (hs.length > 6 ? ` und ${hs.length - 6} weitere` : "")), withFlag = (fl) => all.filter((h) => h.flags.includes(fl));
  const takeover = gone.filter((h) => h.status === "fail"), orphan = gone.filter((h) => h.status === "warn");
  if (takeover.length) add({ id: "s-takeover", name: "Verwaiste Einträge mit Übernahme-Risiko", status: "fail", host: takeover[0].name, found: `${plural(takeover.length, "Subdomain zeigt", "Subdomains zeigen")} auf einen Cloud-Dienst, den es dort nicht mehr gibt: ${list(takeover, (h) => `${h.name} → ${h.cname}`)}.`,
    why: "Wer beim Cloud-Anbieter genau diese Adresse neu anlegt, bekommt Ihre Subdomain: mit gültigem Zertifikat und Ihrem Namen. Das wird für Phishing und zum Abgreifen von Cookies genutzt.", fix: "Den DNS-Eintrag löschen oder den Dienst beim Anbieter wieder einrichten. Sofort, das ist ohne Vorkenntnisse ausnutzbar." });
  if (orphan.length) add({ id: "s-orphan", name: "Verwaiste DNS-Einträge", status: "warn", host: orphan[0].name, found: `${plural(orphan.length, "Eintrag zeigt", "Einträge zeigen")} auf ein Ziel, das nicht mehr existiert: ${list(orphan, (h) => `${h.name} → ${h.cname}`)}.`, why: "Solche Reste können je nach Ziel von Dritten übernommen werden und verraten frühere Dienstleister.", fix: "Nicht mehr genutzte DNS-Einträge löschen." });
  const exp = withFlag("zertifikat-abgelaufen"), soon = withFlag("zertifikat-läuft-ab"), wrong = all.filter((h) => h.flags.includes("zertifikat-falscher-name") && h.status !== "info" && h.status !== "ok"), plain = withFlag("ohne-https"), tests = withFlag("test-system"), adm = withFlag("verwaltung"), logins = withFlag("login"), intern = withFlag("intern"), remote = withFlag("fernzugang"), banner = all.filter((h) => /\d+\.\d+/.test(h.web.server || ""));
  if (exp.length) add({ id: "s-cert-expired", name: "Abgelaufene Zertifikate", status: "fail", host: exp[0].name, found: `Das Zertifikat ist abgelaufen auf: ${list(exp)}.`, why: "Besucher sehen eine Warnung, Schnittstellen brechen ab. Abgelaufene Zertifikate zeigen oft vergessene Systeme.", fix: "Zertifikat erneuern und die automatische Erneuerung prüfen, oder den Host abschalten, wenn er nicht mehr gebraucht wird." });
  if (soon.length) add({ id: "s-cert-soon", name: "Zertifikate laufen bald ab", status: "warn", host: soon[0].name, found: `In weniger als drei Wochen läuft das Zertifikat ab auf: ${list(soon, (h) => `${h.name} (${plural(h.cert.days, "Tag", "Tage")})`)}.`, why: "Läuft die automatische Erneuerung, geschieht das meist 30 Tage vor Ablauf. Weniger als drei Wochen deuten auf ein Problem.", fix: "Die Erneuerung auf diesen Hosts prüfen." });
  if (wrong.length) add({ id: "s-cert-name", name: "Zertifikat passt nicht zum Host", status: "warn", host: wrong[0].name, found: `Das ausgelieferte Zertifikat gilt nicht für den Namen auf: ${list(wrong)}.`, why: "Der Browser warnt, und der Host zeigt meist eine Standardseite des Hosters. Oft sind es vergessene Einträge.", fix: "Ein passendes Zertifikat ausstellen oder den DNS-Eintrag entfernen." });
  if (plain.length) add({ id: "s-plain", name: "Hosts ohne HTTPS", status: "warn", host: plain[0].name, found: `Nur unverschlüsselt erreichbar: ${list(plain)}.`, why: "Alles, was hier eingegeben wird, lässt sich im Netz mitlesen.", fix: "HTTPS einrichten und HTTP darauf umleiten, oder den Host abschalten." });
  if (tests.length) add({ id: "s-test", name: "Test- und Altsysteme öffentlich erreichbar", status: "warn", host: tests[0].name, found: `Von aussen erreichbar: ${list(tests)}.`, why: "Testsysteme sind seltener aktuell, haben oft einfache Passwörter und enthalten Kopien echter Daten.", fix: "Zugriff auf Ihre IP-Adressen beschränken oder mit Anmeldung schützen. Nicht mehr genutzte Systeme abschalten." });
  if (adm.length) add({ id: "s-admin", name: "Verwaltungsoberflächen öffentlich erreichbar", status: "warn", host: adm[0].name, found: `Anmeldeseiten von Verwaltungswerkzeugen: ${list(adm, (h) => `${h.name} (${h.web.title})`)}.`, why: "Verwaltungsoberflächen sind das erste Ziel automatisierter Angriffe mit gestohlenen oder erratenen Passwörtern.", fix: "Nur über VPN oder von festen IP-Adressen erreichbar machen und Zwei-Faktor-Anmeldung einschalten." });
  if (remote.length) add({ id: "s-remote", name: "Fernzugänge im öffentlichen DNS", status: "info", host: remote[0].name, found: `Diese Namen deuten auf Fernzugänge: ${list(remote)}.`, why: "VPN-, Citrix- und Remote-Desktop-Zugänge sind der häufigste Einstieg bei Ransomware: über gestohlene Passwörter oder ein nicht aktualisiertes Gateway.", fix: "Zwei-Faktor-Anmeldung für jeden Fernzugang erzwingen, Updates des Herstellers innert Tagen einspielen und nicht mehr genutzte Zugänge samt DNS-Eintrag entfernen." });
  if (banner.length) add({ id: "s-banner", name: "Server nennen ihre Software-Version", status: "info", host: banner[0].name, found: `Die Version ist von aussen lesbar: ${list(banner, (h) => `${h.name} (${h.web.server})`)}.`, why: "Mit der genauen Version lässt sich gezielt nach bekannten Schwachstellen suchen.", fix: "Prüfen, ob diese Version noch Sicherheitsupdates erhält, und die Versionsangabe im Server abschalten." });
  if (logins.length) add({ id: "s-login", name: "Anmeldeseiten", status: "info", found: `Öffentliche Anmeldeseiten: ${list(logins)}.`, why: "Jede Anmeldeseite ist ein Ziel für gestohlene Passwörter.", fix: "Zwei-Faktor-Anmeldung für alle Konten einschalten." });
  if (intern.length) add({ id: "s-intern", name: "Interne Adressen im öffentlichen DNS", status: "info", found: `Diese Namen zeigen auf private Netz-Adressen: ${list(intern)}.`, why: "Das verrät den Aufbau Ihres internen Netzes.", fix: "Interne Namen in einer internen DNS-Zone führen." });
  if (historic > 0) add({ id: "s-historic", name: "Frühere Hosts", status: "info", found: `${plural(historic, "weiterer Name kommt", "weitere Namen kommen")} in alten Zertifikaten vor und ${historic === 1 ? "löst" : "lösen"} nicht mehr auf.`, why: "Zertifikatsregister vergessen nichts. Angreifer lesen dort, welche Systeme es gab.", fix: "Keine Massnahme nötig." });
  if (!f.some((x) => x.status === "fail" || x.status === "warn")) add({ id: "s-ok", name: "Hosts ohne Auffälligkeiten", status: "ok", found: `${plural(total, "Host", "Hosts")} gefunden, keiner mit Handlungsbedarf.`, why: "Alle gefundenen Hosts antworten verschlüsselt und mit gültigem Zertifikat, soweit von aussen prüfbar.", fix: "Keine Massnahme nötig." });
  const agg = (key) => Object.entries(all.reduce((m, h) => { if (h[key]) m[h[key]] = (m[h[key]] || 0) + 1; return m; }, {})).map(([k, n]) => ({ [key]: k, n })).sort((x, y) => y.n - x.n);
  const order = { fail: 0, warn: 1, info: 2, ok: 3 }, sorted = [...all].sort((x, y) => order[x.status] - order[y.status]), hosts = preview ? [...all].sort((x, y) => rank(x.name) - rank(y.name)).slice(0, 5) : sorted;
  if (preview) for (const x of f) delete x.host;
  const findings = sortFindings(f), bad = all.filter((h) => h.status === "fail" || h.status === "warn").length;
  return { summary: `${plural(total, "Host", "Hosts")} gefunden${bad ? `, ${bad} mit Handlungsbedarf` : ""}.`, counts: counts(findings), findings, sources,
    data: { total, shown: hosts.length, hosts, providers: agg("org"), countries: agg("cc"), historic, checked: probed.length } };
}
