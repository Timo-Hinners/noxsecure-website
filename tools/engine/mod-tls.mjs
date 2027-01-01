// Nox · engine · module "tls": protocol versions, certificate and post-quantum key exchange of the main web hosts.
import { resolve, counts, sortFindings, dateCH, plural } from "./net.mjs";
import { probeHost } from "./tls.mjs";

export async function run(domain, ctx) {
  const names = [domain, `www.${domain}`], hosts = [];
  for (const h of names) { const r = await resolve(h); if (r.pub.length && r.pub.length === r.ips.length) hosts.push({ h, ip: r.pub[0] }); }
  const probed = (await Promise.all(hosts.map(({ h, ip }) => probeHost(ctx.connect, ip, h, { timeout: 6000 })))).filter((p) => p.reached);
  const f = [], add = (x) => f.push(x.host ? { ...x, id: `${x.id}:${x.host}` } : x);   // one finding per host keeps its own id
  if (!probed.length) {
    add({ id: "tls-none", name: "HTTPS erreichbar", status: "info", found: `Auf ${domain} antwortet kein Webserver über HTTPS (Port 443).`, why: "Ohne HTTPS-Dienst gibt es keine Verschlüsselung zu prüfen.", fix: "Keine Massnahme nötig, wenn die Domain keine Website hat." });
    return { summary: "Kein HTTPS-Dienst gefunden.", counts: counts(f), findings: f, data: { hosts: [], pqReady: false, pqText: "Kein HTTPS-Dienst gefunden." } };
  }
  const both = probed.length > 1, same = (fn) => both && JSON.stringify(fn(probed[0])) === JSON.stringify(fn(probed[1]));
  const each = (fn, key) => { const list = same(key) ? [probed[0]] : probed; for (const p of list) fn(p, same(key) ? undefined : p.host); };

  // post-quantum key exchange
  each((p, host) => add(p.pq.supported
    ? { id: "pq-kex", name: "Post-Quanten-Schlüsselaustausch", status: "ok", host, found: `Der Server bietet ${p.pq.groups.join(" und ")} an. Aktuelle Browser nutzen dieses Verfahren automatisch.`,
      why: "Ein hybrider Schlüsselaustausch schützt heute aufgezeichnete Verbindungen davor, später mit einem Quantencomputer entschlüsselt zu werden.", fix: "Keine Massnahme nötig." }
    : { id: "pq-kex", name: "Post-Quanten-Schlüsselaustausch", status: p.tls13 === false ? "warn" : "info", host, found: p.tls13 === false ? "Der Server unterstützt kein TLS 1.3 und damit auch keinen Post-Quanten-Schlüsselaustausch." : "Der Server bietet noch keinen Post-Quanten-Schlüsselaustausch an (X25519MLKEM768 wird abgelehnt).",
      why: "Verbindungen, die heute aufgezeichnet werden, lassen sich später mit einem Quantencomputer entschlüsseln («jetzt speichern, später entschlüsseln»). Das betrifft vor allem Daten, die lange vertraulich bleiben müssen.",
      fix: "Webserver oder vorgelagerten Dienst aktualisieren: OpenSSL ab 3.5, nginx und Apache mit dieser Version, oder ein CDN wie Cloudflare aktivieren X25519MLKEM768 ohne weitere Einstellung. Fragen Sie Ihren Hoster nach dem Zeitplan." }), (p) => p.pq);
  // protocol versions
  each((p, host) => add({ id: "tls13", name: "TLS 1.3", status: p.tls13 ? "ok" : p.tls13 === false ? "warn" : "info", host, found: p.tls13 ? "TLS 1.3 wird unterstützt." : p.tls13 === false ? "TLS 1.3 wird nicht unterstützt." : "TLS 1.3 liess sich nicht eindeutig prüfen.",
    why: "TLS 1.3 ist die aktuelle Version: schneller, mit weniger Angriffsfläche und Voraussetzung für Post-Quanten-Verfahren.", fix: "TLS 1.3 am Webserver einschalten (nginx: ssl_protocols TLSv1.2 TLSv1.3; Apache: SSLProtocol -all +TLSv1.2 +TLSv1.3)." }), (p) => p.tls13);
  each((p, host) => { const old = [p.tls10 && "TLS 1.0", p.tls11 && "TLS 1.1"].filter(Boolean); add({ id: "tls-old", name: "Veraltete TLS-Versionen abgeschaltet", status: old.length ? "warn" : p.tls10 === false && p.tls11 === false ? "ok" : "info", host,
    found: old.length ? `${old.join(" und ")} ${old.length > 1 ? "sind" : "ist"} noch eingeschaltet.` : p.tls10 === false && p.tls11 === false ? "TLS 1.0 und 1.1 sind abgeschaltet." : "TLS 1.0 und 1.1 liessen sich nicht eindeutig prüfen.",
    why: "TLS 1.0 und 1.1 gelten seit 2021 offiziell als veraltet (RFC 8996). Sie erlauben bekannte Angriffe und fallen bei Prüfungen nach PCI DSS durch.", fix: "Nur TLS 1.2 und 1.3 zulassen (nginx: ssl_protocols TLSv1.2 TLSv1.3;)." }); }, (p) => [p.tls10, p.tls11]);
  // certificate
  each((p, host) => {
    const c = p.cert;
    if (!c) { add({ id: "cert", name: "Zertifikat", status: "info", host, found: "Das Zertifikat liess sich von aussen nicht auslesen (der Server spricht nur TLS 1.3, dort wird es verschlüsselt übertragen).", why: "Ablauf und Schlüssel des Zertifikats prüfen wir am ausgelieferten Zertifikat.", fix: "Keine Massnahme nötig." }); return; }
    add({ id: "cert-exp", name: "Zertifikat gültig", status: c.days < 0 ? "fail" : c.days < 21 ? "warn" : "ok", host, found: c.days < 0 ? `Das Zertifikat ist seit ${plural(-c.days, "Tag", "Tagen")} abgelaufen (${dateCH(c.notAfter)}).` : `Das Zertifikat läuft in ${plural(c.days, "Tag", "Tagen")} ab (${dateCH(c.notAfter)}), ausgestellt von ${c.issuer || "unbekannt"}.`,
      why: "Ein abgelaufenes Zertifikat sperrt Besucher mit einer Browser-Warnung aus.", fix: "Automatische Erneuerung einrichten und den Ablauf überwachen." });
    if (!c.match) add({ id: "cert-name", name: "Zertifikat passt zum Namen", status: "fail", host: p.host, found: `Das Zertifikat gilt für ${(c.san.length ? c.san : [c.subject]).slice(0, 4).join(", ")}, nicht für ${p.host}.`, why: "Passt der Name nicht, zeigt der Browser eine Warnung und die Verbindung gilt als unsicher.", fix: `Ein Zertifikat ausstellen, das ${p.host} enthält.` });
    const weakKey = c.keyAlg === "RSA" && c.keyBits < 2048, sha1 = /SHA-1|MD5/.test(c.sigAlg);
    add({ id: "cert-key", name: "Schlüssel und Signatur des Zertifikats", status: weakKey || sha1 ? "fail" : "ok", host, found: `${c.keyAlg === "EC" ? "Elliptische Kurve" : c.keyAlg}${c.keyBits ? ` mit ${c.keyBits} Bit` : ""}, signiert mit ${c.sigAlg}.`,
      why: "RSA-Schlüssel unter 2048 Bit und Signaturen mit SHA-1 gelten als gebrochen.", fix: weakKey || sha1 ? "Ein neues Zertifikat mit RSA 2048 Bit (oder mehr) bzw. ECDSA P-256 und SHA-256 ausstellen." : "Keine Massnahme nötig." });
  }, (p) => p.cert && [p.cert.notAfter, p.cert.keyAlg, p.cert.keyBits, p.cert.sigAlg, p.cert.match, p.cert.issuer]);
  if (probed.some((p) => p.cert && !/ML-DSA/.test(p.cert.sigAlg))) add({ id: "pq-cert", name: "Zertifikat und Quantencomputer", status: "info", found: "Das Zertifikat nutzt ein klassisches Signaturverfahren. Das ist heute bei allen öffentlichen Zertifikaten so.",
    why: "Öffentliche Zertifizierungsstellen stellen noch keine Post-Quanten-Zertifikate aus. Dringlicher ist der Schlüsselaustausch: Er schützt schon heute aufgezeichnete Daten.", fix: "Vorerst keine Massnahme. Zertifikate mit kurzer Laufzeit und automatischer Erneuerung erleichtern die spätere Umstellung." });

  const pqReady = probed.every((p) => p.pq.supported), some = probed.some((p) => p.pq.supported);
  const pqText = pqReady ? "Bereit: Der Schlüsselaustausch ist gegen «jetzt speichern, später entschlüsseln» geschützt." : some ? "Teilweise bereit: Nicht alle Hosts bieten den Post-Quanten-Schlüsselaustausch an." : "Noch nicht bereit: Der Server bietet keinen Post-Quanten-Schlüsselaustausch an.";
  const findings = sortFindings(f);
  return { summary: pqText, counts: counts(findings), findings, data: { hosts: probed.map(({ reached: _r, ...p }) => p), pqReady, pqText } };
}
