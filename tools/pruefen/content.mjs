// Texts of the free check pages (/pruefen/…). Own wording, Swiss spelling (ss), written for KMU in CH, DE and AT.
// Each tool: slug, name (short), h1, title, description (≤ 160), lead, placeholder, match (regex for related blog posts),
// body (HTML, 500–900 words), faq ([question, answer]), covers (what the report says about this topic).

export const TOOLS = [
  {
    slug: "dmarc", short: "Schutz vor gefälschten Absendern", name: "DMARC-Check", icon: "mail",
    covers: "DMARC",
    h1: "DMARC-Check",
    title: "DMARC-Check: DMARC-Eintrag kostenlos prüfen | Nox Security",
    description: "DMARC-Eintrag Ihrer Domain kostenlos prüfen: Richtlinie, Anteil und Berichte. Der Bericht kommt als PDF per E-Mail, mit Note und Massnahmen.",
    lead: "Zeigt, ob Ihre Domain gegen gefälschte Absender geschützt ist: Richtlinie, Anteil und Berichte. Das Ergebnis erhalten Sie als PDF-Bericht per E-Mail.",
    match: /dmarc|spoofing|e-mail-sicherheit|phishing|absender/i,
    body: `
<h2>Was DMARC macht</h2>
<p>Jede E-Mail trägt eine Absenderadresse, und die lässt sich so leicht ändern wie die Absenderzeile auf einem Briefumschlag. Betrüger nutzen das: Eine Rechnung von «buchhaltung@ihre-firma.ch», die gar nicht von Ihnen stammt, wirkt für Kunden und Lieferanten echt. DMARC ist der DNS-Eintrag, mit dem Sie empfangenden Mailservern sagen, wie sie mit solchen Fälschungen umgehen sollen.</p>
<p>DMARC baut auf zwei anderen Verfahren auf. <a href="/pruefen/spf/">SPF</a> legt fest, welche Server im Namen Ihrer Domain senden dürfen. <a href="/pruefen/dkim/">DKIM</a> signiert ausgehende E-Mails mit einem Schlüssel. DMARC verbindet beides mit der sichtbaren Absenderadresse und gibt eine klare Anweisung, falls eine E-Mail die Prüfung nicht besteht.</p>

<h2>Die drei Richtlinien</h2>
<ul>
<li><b>p=none</b>: nur beobachten. Gefälschte E-Mails werden normal zugestellt, Sie erhalten aber Berichte. Gut für den Einstieg, schützt aber nicht.</li>
<li><b>p=quarantine</b>: Was die Prüfung nicht besteht, landet im Spam-Ordner. Ein grosser Schritt, den die meisten Firmen ohne Probleme gehen können.</li>
<li><b>p=reject</b>: Fälschungen werden abgelehnt und kommen gar nicht erst an. Das ist das Ziel.</li>
</ul>
<p>Grosse Anbieter wie Google und Yahoo verlangen seit 2024 von Massenversendern einen DMARC-Eintrag. Auch für kleinere Firmen verbessert er die Zustellbarkeit: E-Mails von Domains mit sauberem DMARC landen seltener im Spam.</p>

<h2>Was der Check prüft</h2>
<ul>
<li><b>Vorhanden</b>: Unter _dmarc.ihre-domain gibt es einen Eintrag.</li>
<li><b>Richtlinie</b>: none, quarantine oder reject.</li>
<li><b>Anteil (pct)</b>: Gilt die Richtlinie für alle E-Mails oder nur für einen Teil?</li>
<li><b>Berichte (rua)</b>: Ohne Sammelberichte sehen Sie nicht, wer in Ihrem Namen sendet, weder Betrüger noch vergessene eigene Dienste.</li>
</ul>
<p>Achten Sie zusätzlich auf die Subdomains (sp): Eine strenge Hauptrichtlinie nützt wenig, wenn Subdomains wie rechnung.ihre-domain frei fälschbar bleiben.</p>

<h2>So führen Sie DMARC ohne Risiko ein</h2>
<p>Der häufigste Fehler ist, sofort auf reject zu stellen. Dann landen plötzlich auch echte E-Mails im Nichts, etwa Rechnungen aus der Buchhaltungssoftware oder Newsletter eines externen Dienstes, die nicht im SPF stehen. Besser in drei Schritten:</p>
<ol>
<li><b>Beobachten (zwei bis vier Wochen)</b>: p=none mit rua-Adresse. Die Berichte zeigen alle Dienste, die in Ihrem Namen senden.</li>
<li><b>Lücken schliessen</b>: Jeden legitimen Absender in SPF aufnehmen oder DKIM dafür einschalten.</li>
<li><b>Verschärfen</b>: erst p=quarantine, nach einigen ruhigen Wochen p=reject.</li>
</ol>
<p>Die Berichte kommen als XML-Dateien. Lesbar werden sie mit einem DMARC-Auswertungsdienst. Für eine kleine Firma reicht meist ein kostenloser Tarif.</p>

<h2>Wo trage ich DMARC ein?</h2>
<p>DMARC ist ein TXT-Eintrag im DNS Ihrer Domain, Name <code>_dmarc</code>. Sie setzen ihn dort, wo Ihre DNS-Einträge verwaltet werden: beim Domainanbieter (zum Beispiel Hostpoint, Infomaniak, Cyon, Strato oder IONOS), bei Cloudflare oder bei Ihrer IT. Änderungen gelten meist innert Minuten, spätestens nach einem Tag.</p>
<p>Wählen Sie als Berichtsadresse (rua) ein Postfach, das tatsächlich gelesen wird, oder die Adresse Ihres Auswertungsdienstes.</p>`,
    faq: [
      ["Was ist DMARC einfach erklärt?", "DMARC ist ein DNS-Eintrag, der empfangenden Mailservern sagt, was mit E-Mails passieren soll, die vorgeben, von Ihrer Domain zu kommen, aber die Prüfung mit SPF und DKIM nicht bestehen: zustellen, in den Spam legen oder ablehnen."],
      ["Reicht p=none?", "Nein. p=none beobachtet nur und hält keine Fälschung auf. Es ist der richtige Start, aber nach einigen Wochen sollte die Richtlinie auf quarantine und später auf reject wechseln."],
      ["Kann DMARC meine eigenen E-Mails blockieren?", "Ja, wenn ein Dienst in Ihrem Namen sendet, der weder in SPF steht noch mit DKIM signiert. Deshalb zuerst mit p=none und Berichten starten und erst verschärfen, wenn alle eigenen Absender sauber durchkommen."],
      ["Brauche ich DMARC, wenn ich SPF habe?", "Ja. SPF allein prüft nicht die Adresse, die der Empfänger sieht, und gibt keine Anweisung für Fälschungen. Erst DMARC verbindet SPF und DKIM mit der sichtbaren Absenderadresse."],
      ["Ist der Check kostenlos?", "Ja. Sie geben die Domain ein, die Prüfung läuft sofort, danach senden wir den Bericht als PDF an Ihre E-Mail-Adresse. Es braucht kein Konto und keine Installation."],
    ],
  },
  {
    slug: "spf", short: "Welche Server senden dürfen", name: "SPF-Check", icon: "check",
    covers: "SPF",
    h1: "SPF-Check",
    title: "SPF-Check: SPF-Eintrag prüfen und Fehler finden | Nox Security",
    description: "SPF-Eintrag kostenlos prüfen: vorhanden, Abschluss mit -all oder ~all, DNS-Abfragen, veraltete Mechanismen. Bericht als PDF per E-Mail.",
    lead: "Prüft, ob Ihr SPF-Eintrag vorhanden und streng genug ist: der Abschluss mit all, die Zahl der DNS-Abfragen und veraltete Mechanismen. Das Ergebnis erhalten Sie als PDF-Bericht per E-Mail.",
    match: /spf|e-mail|dmarc|spoofing|phishing/i,
    body: `
<h2>Wozu SPF da ist</h2>
<p>Mit SPF (Sender Policy Framework) veröffentlichen Sie eine Liste der Server, die E-Mails im Namen Ihrer Domain verschicken dürfen. Ein empfangender Mailserver schaut beim Eingang nach: Kommt diese E-Mail von einem Server auf der Liste? Wenn nicht, ist sie verdächtig.</p>
<p>SPF ist ein einzelner TXT-Eintrag direkt auf Ihrer Domain. Er beginnt immer mit <code>v=spf1</code>, nennt dann die erlaubten Absender und endet mit einer Regel für alle anderen.</p>

<h2>Wie ein SPF-Eintrag aufgebaut ist</h2>
<p>Ein typischer Eintrag für eine Firma mit Microsoft 365 und einem Newsletter-Dienst sieht so aus:</p>
<pre><code>v=spf1 include:spf.protection.outlook.com include:_spf.newsletter-anbieter.example -all</code></pre>
<ul>
<li><b>include:</b> übernimmt die Liste eines Anbieters. Jeder Dienst, der in Ihrem Namen sendet, braucht einen solchen Verweis.</li>
<li><b>a</b> und <b>mx</b> erlauben die Server hinter Ihrer Website oder Ihren Mailservern.</li>
<li><b>ip4:</b> und <b>ip6:</b> erlauben einzelne Adressen, etwa einen eigenen Server.</li>
<li><b>-all</b> am Schluss heisst: Alle anderen sind nicht erlaubt.</li>
</ul>

<h2>-all, ~all, ?all oder +all?</h2>
<ul>
<li><b>-all</b> (Fail): Fremde Server werden klar abgelehnt. Das ist das Ziel.</li>
<li><b>~all</b> (Softfail): Fremde Server werden nur markiert. Zusammen mit einer strengen DMARC-Richtlinie ist das in der Praxis oft ausreichend, für sich allein aber schwach.</li>
<li><b>?all</b> (Neutral): SPF macht keine Aussage. Kaum besser als kein Eintrag.</li>
<li><b>+all</b>: Jeder Server der Welt darf in Ihrem Namen senden. Ein schwerer Fehler, der sofort behoben werden sollte.</li>
</ul>

<h2>Das Limit von 10 DNS-Abfragen</h2>
<p>Damit SPF-Prüfungen schnell bleiben, darf ein Eintrag höchstens 10 weitere DNS-Abfragen auslösen. Jedes include, a, mx, exists und redirect zählt, und zwar inklusive der Einträge, auf die ein include seinerseits verweist. Wer mehrere Dienste nutzt (Microsoft 365, ein CRM, ein Newsletter-Tool, ein Ticketsystem), überschreitet das Limit schnell. Dann ist der ganze SPF-Eintrag ungültig, und Empfänger behandeln ihn als Fehler.</p>
<p>Der Check zählt die Abfragen der ersten Ebene Ihres Eintrags. Die Verweise Ihrer Anbieter kommen noch dazu. Liegen Sie insgesamt bei 9 oder 10, wird es knapp: Ein weiterer Dienst genügt, und SPF bricht. Abhilfe schaffen das Entfernen nicht mehr genutzter Dienste oder das Versenden einzelner Dienste über eine eigene Subdomain.</p>

<h2>Häufige Fehler</h2>
<ul>
<li><b>Zwei SPF-Einträge</b>: Erlaubt ist genau einer. Bei zwei Einträgen schlägt SPF fehl. Alle Angaben gehören in einen Eintrag.</li>
<li><b>Vergessene Dienste</b>: Rechnungen aus der Buchhaltung, Formulare der Website oder der Online-Shop senden oft auch in Ihrem Namen.</li>
<li><b>ptr</b>: veraltet, langsam und von manchen Empfängern ignoriert.</li>
<li><b>Verweise ins Leere</b>: Ein include auf einen Dienst, den es nicht mehr gibt, kostet Abfragen und kann Fehler auslösen.</li>
</ul>
<p>SPF allein schützt nicht die Absenderadresse, die Ihre Kunden im Mailprogramm sehen. Dafür braucht es zusätzlich <a href="/pruefen/dmarc/">DMARC</a>.</p>`,
    faq: [
      ["Was bedeutet SPF?", "SPF steht für Sender Policy Framework. Es ist ein DNS-Eintrag, der festlegt, welche Server E-Mails im Namen Ihrer Domain verschicken dürfen."],
      ["Was ist besser: -all oder ~all?", "-all ist strenger und lehnt fremde Server klar ab. ~all markiert sie nur. Stellen Sie auf -all um, sobald alle eigenen Absender im Eintrag stehen. Zusammen mit DMARC p=reject ist auch ~all meist ausreichend."],
      ["Was passiert bei mehr als 10 DNS-Abfragen?", "Der SPF-Eintrag wird ungültig (permerror). Empfänger können Ihre E-Mails dann als nicht geprüft oder verdächtig einstufen."],
      ["Darf ich zwei SPF-Einträge haben?", "Nein. Eine Domain darf genau einen TXT-Eintrag haben, der mit v=spf1 beginnt. Mehrere Einträge machen SPF ungültig."],
      ["Wie lange dauert eine Änderung?", "Meist wenige Minuten, je nach Gültigkeitsdauer (TTL) des Eintrags bis zu einem Tag."],
    ],
  },
  {
    slug: "dkim", short: "Signatur ausgehender E-Mails", name: "DKIM-Check", icon: "lock",
    covers: "DKIM",
    h1: "DKIM-Check",
    title: "DKIM-Check: DKIM-Schlüssel der Domain prüfen | Nox Security",
    description: "DKIM kostenlos prüfen: Nox sucht unter gängigen Selektoren nach dem DKIM-Schlüssel Ihrer Domain. Der Bericht kommt als PDF per E-Mail.",
    lead: "Sucht den öffentlichen DKIM-Schlüssel Ihrer Domain unter den gängigen Selektoren grosser Anbieter. Das Ergebnis erhalten Sie als PDF-Bericht per E-Mail.",
    match: /dkim|e-mail|dmarc|signatur/i,
    body: `
<h2>Was DKIM ist</h2>
<p>DKIM (DomainKeys Identified Mail) versieht jede ausgehende E-Mail mit einer digitalen Signatur. Ihr Mailanbieter signiert die E-Mail mit einem geheimen Schlüssel, und der passende öffentliche Schlüssel steht im DNS Ihrer Domain. Der Empfänger rechnet nach: Passt die Signatur, stammt die E-Mail wirklich von Ihrem Mailsystem und wurde unterwegs nicht verändert.</p>
<p>Anders als <a href="/pruefen/spf/">SPF</a> übersteht DKIM auch Weiterleitungen. Für <a href="/pruefen/dmarc/">DMARC</a> ist DKIM deshalb oft der verlässlichere der beiden Bausteine.</p>

<h2>Was ist ein Selektor?</h2>
<p>Eine Domain kann mehrere DKIM-Schlüssel haben, etwa einen für Microsoft 365 und einen für den Newsletter-Dienst. Jeder Schlüssel hat einen Namen, den Selektor. Der Schlüssel liegt im DNS unter <code>selektor._domainkey.ihre-domain</code>.</p>
<p>Selektoren sind nicht öffentlich aufgelistet. Der Check probiert deshalb die gängigen Namen grosser Anbieter durch (zum Beispiel selector1 und selector2 bei Microsoft, google bei Google Workspace, k1 bei Mailchimp). Viele Anbieter nutzen aber eigene Namen. Wird nichts gefunden, heisst das nicht sicher, dass DKIM fehlt.</p>

<h2>So finden Sie Ihren Selektor</h2>
<ol>
<li>Senden Sie sich selbst eine E-Mail von Ihrer Firmenadresse an ein anderes Postfach.</li>
<li>Öffnen Sie dort die Originalnachricht oder die Kopfzeilen (in Gmail: «Original anzeigen», in Outlook: «Nachrichtenquelle anzeigen»).</li>
<li>Suchen Sie die Zeile <code>DKIM-Signature</code>. Der Wert nach <code>s=</code> ist der Selektor, der nach <code>d=</code> die signierende Domain.</li>
</ol>
<p>Unter <code>selektor._domainkey.ihre-domain</code> muss im DNS dann ein Eintrag mit Ihrem öffentlichen Schlüssel stehen.</p>

<h2>Worauf es ankommt</h2>
<p>Der Check prüft, ob unter den gängigen Selektoren ein Schlüssel veröffentlicht ist. Achten Sie selbst zusätzlich auf diese Punkte:</p>
<ul>
<li><b>Schlüsseltyp</b>: RSA ist Standard, Ed25519 ist moderner und kürzer.</li>
<li><b>Schlüssellänge</b>: RSA mit 2048 Bit gilt heute als Standard. 1024 Bit ist veraltet und sollte ersetzt werden. Kürzere Schlüssel lassen sich mit vertretbarem Aufwand brechen.</li>
<li><b>Widerrufen</b>: Ein leerer Schlüssel (p=) bedeutet, dass der Selektor zurückgezogen wurde. Das ist normal nach einem Schlüsselwechsel, solange ein neuer Selektor aktiv ist.</li>
</ul>

<h2>DKIM einrichten</h2>
<p>In Microsoft 365 und Google Workspace schalten Sie DKIM in der Verwaltungsoberfläche ein. Der Anbieter zeigt Ihnen ein oder zwei DNS-Einträge (meist CNAME oder TXT), die Sie beim Domainanbieter hinterlegen. Danach aktivieren Sie das Signieren. Für jeden weiteren Dienst, der in Ihrem Namen sendet, wiederholen Sie das. Fast alle Newsletter-, CRM- und Buchhaltungsdienste bieten eine solche Einrichtung an.</p>
<p>Wechseln Sie Schlüssel regelmässig, etwa einmal im Jahr. Viele Anbieter erledigen das automatisch über zwei abwechselnde Selektoren.</p>

<h2>DKIM, SPF und DMARC zusammen</h2>
<p>Keiner der drei Einträge schützt allein. SPF sagt, welche Server senden dürfen, DKIM beweist, dass eine E-Mail unverändert von Ihrem System stammt, und DMARC entscheidet, was mit E-Mails geschieht, die beides nicht bestehen. Erst zusammen machen sie es Betrügern schwer, mit Ihrer Absenderadresse zu arbeiten. Prüfen Sie deshalb auch <a href="/pruefen/spf/">SPF</a> und <a href="/pruefen/dmarc/">DMARC</a>, oder alles auf einmal mit dem <a href="/#check">Schnell-Check</a>.</p>`,
    faq: [
      ["Was bedeutet DKIM?", "DKIM steht für DomainKeys Identified Mail. Ausgehende E-Mails werden digital signiert, und Empfänger prüfen die Signatur mit dem öffentlichen Schlüssel aus Ihrem DNS."],
      ["Warum findet der Check meinen DKIM-Schlüssel nicht?", "Weil Selektoren nicht öffentlich auflistbar sind. Der Check probiert gängige Namen. Nutzt Ihr Anbieter einen eigenen Namen, finden Sie ihn in den Kopfzeilen einer gesendeten E-Mail nach s=. DKIM ist dann im Bericht nur als Hinweis vermerkt."],
      ["Reichen 1024 Bit?", "Nicht mehr. 1024-Bit-RSA gilt als veraltet. Stellen Sie bei Ihrem Anbieter auf 2048 Bit um."],
      ["Brauche ich DKIM, wenn ich SPF habe?", "Ja. SPF bricht bei Weiterleitungen, DKIM nicht. Für eine strenge DMARC-Richtlinie ist DKIM deshalb sehr wichtig."],
    ],
  },
  {
    slug: "ssl", short: "Zertifikat, Ablauf und HTTPS", name: "SSL-Check", icon: "shield",
    covers: "Zertifikat und HTTPS",
    h1: "SSL-Zertifikat prüfen",
    title: "SSL-Zertifikat prüfen: Ablaufdatum, Aussteller, HTTPS | Nox Security",
    description: "SSL-Zertifikat Ihrer Website kostenlos prüfen: gültig, Ablaufdatum, www-Adresse und Weiterleitung auf HTTPS. Bericht als PDF per E-Mail.",
    lead: "Prüft das Zertifikat Ihrer Website: ob es gültig ist, wann es abläuft, ob auch www funktioniert und ob HTTP sauber auf HTTPS umleitet. Das Ergebnis erhalten Sie als PDF-Bericht per E-Mail.",
    match: /ssl|tls|zertifikat|https|verschlüssel|website/i,
    body: `
<h2>Wozu ein Zertifikat da ist</h2>
<p>Das Zertifikat sorgt dafür, dass die Verbindung zwischen Besucher und Website verschlüsselt ist und dass der Besucher wirklich mit Ihrem Server spricht. Fehlt es, ist es abgelaufen oder passt es nicht zur Adresse, zeigen Browser eine grosse Warnung. Die meisten Besucher brechen dann ab, und Formulare, Logins oder ein Shop sind nicht mehr vertrauenswürdig.</p>
<p>Umgangssprachlich heisst es meist SSL-Zertifikat. Technisch ist SSL längst durch TLS ersetzt. Gemeint ist dasselbe.</p>

<h2>Was der Check prüft</h2>
<ul>
<li><b>Gültig und vertrauenswürdig</b>: Der Check baut eine echte HTTPS-Verbindung auf, wie ein Browser. Gelingt das, ist das Zertifikat von einer anerkannten Stelle ausgestellt, nicht abgelaufen und passt zur Adresse.</li>
<li><b>Ablaufdatum</b>: aus dem öffentlichen Register aller ausgestellten Zertifikate (Certificate Transparency).</li>
<li><b>Aussteller</b>: zum Beispiel Let's Encrypt, Sectigo oder DigiCert.</li>
<li><b>www-Adresse</b>: Viele Besucher tippen www. Auch diese Adresse braucht ein gültiges Zertifikat.</li>
<li><b>HTTP auf HTTPS</b>: Wer http:// aufruft oder einem alten Link folgt, soll automatisch auf die verschlüsselte Seite umgeleitet werden.</li>
</ul>

<h2>Warum Zertifikate ablaufen</h2>
<p>Zertifikate sind bewusst nur begrenzt gültig. Heute meist 90 Tage bis ein Jahr, und die zulässige Laufzeit wird in den nächsten Jahren schrittweise weiter verkürzt. Ohne automatische Erneuerung ist ein Ausfall nur eine Frage der Zeit. Die meisten Hoster erneuern Let's-Encrypt-Zertifikate selbständig. Bei gekauften Zertifikaten oder eigenen Servern lohnt sich eine Erinnerung im Kalender oder ein Überwachungsdienst.</p>

<h2>Häufige Probleme</h2>
<ul>
<li><b>Zertifikat nur für ihre-domain.ch, nicht für www</b>: Besucher, die www tippen, sehen eine Warnung. Lösung: Zertifikat für beide Namen ausstellen und www auf die Hauptadresse umleiten.</li>
<li><b>Keine Weiterleitung von HTTP</b>: Die Seite ist zusätzlich unverschlüsselt erreichbar. Eine permanente Weiterleitung (301) am Webserver oder beim Hoster löst das.</li>
<li><b>Abgelaufene Erneuerung</b>: Oft nach einem Wechsel des Hosters oder der DNS-Einstellungen. Die automatische Erneuerung kann dann nicht mehr bestätigen, dass Ihnen die Domain gehört.</li>
<li><b>Gemischte Inhalte</b>: Die Seite selbst ist verschlüsselt, lädt aber Bilder oder Skripte über http://. Browser blockieren das teilweise.</li>
</ul>

<h2>Was dieser Check nicht prüft</h2>
<p>Der Check verbindet sich nur mit modernen Protokollen (TLS 1.2 und 1.3). Ob ein Server zusätzlich veraltete Versionen oder schwache Verschlüsselungsverfahren anbietet, prüft er nicht: Dafür wären aktive Tests nötig, und die führen wir nur mit Zustimmung des Inhabers durch. Weitere Punkte wie <a href="/pruefen/header/">Sicherheits-Header</a> und E-Mail-Schutz deckt der Schnell-Check in einem Durchgang ab.</p>`,
    faq: [
      ["Wie prüfe ich, wann mein SSL-Zertifikat abläuft?", "Domain oben eingeben und nach der Prüfung die E-Mail-Adresse angeben. Der Check liest das Ablaufdatum aus dem öffentlichen Zertifikatsregister, die verbleibenden Tage stehen im Bericht."],
      ["Was ist der Unterschied zwischen SSL und TLS?", "TLS ist der Nachfolger von SSL. Im Alltag sagt man noch SSL-Zertifikat, technisch wird heute aber TLS verwendet, idealerweise in Version 1.2 oder 1.3."],
      ["Ist ein kostenloses Zertifikat von Let's Encrypt sicher?", "Ja. Für die Verschlüsselung macht es keinen Unterschied, ob ein Zertifikat gekauft oder kostenlos ist. Wichtig ist, dass es automatisch erneuert wird."],
      ["Warum zeigt mein Browser eine Warnung, obwohl ich ein Zertifikat habe?", "Häufige Gründe: Das Zertifikat ist abgelaufen, gilt nicht für die aufgerufene Adresse (zum Beispiel www) oder die Seite lädt Inhalte über unverschlüsseltes HTTP."],
    ],
  },
  {
    slug: "header", short: "Schutz im Browser der Besucher", name: "Header-Check", icon: "layers",
    covers: "die Sicherheits-Header",
    h1: "Sicherheits-Header prüfen",
    title: "Security-Header-Check: HSTS, CSP und mehr prüfen | Nox Security",
    description: "Sicherheits-Header Ihrer Website kostenlos prüfen: HSTS, CSP, Schutz vor Einbettung, nosniff und weitere. Bericht als PDF per E-Mail.",
    lead: "Prüft die HTTP-Sicherheits-Header Ihrer Startseite: HSTS, Content-Security-Policy, Schutz vor Einbettung und weitere. Das Ergebnis erhalten Sie als PDF-Bericht per E-Mail.",
    match: /header|website|wordpress|csp|hsts|clickjacking/i,
    body: `
<h2>Was Sicherheits-Header sind</h2>
<p>Bei jedem Aufruf schickt Ihr Webserver neben der Seite selbst eine Reihe unsichtbarer Zusatzangaben mit, die HTTP-Header. Einige davon sind Anweisungen an den Browser, wie er Ihre Seite schützen soll. Sie kosten nichts, sind schnell gesetzt und schliessen ganze Klassen von Angriffen aus. Trotzdem fehlen sie auf vielen Firmenwebsites.</p>

<h2>Die wichtigsten Header</h2>
<ul>
<li><b>Strict-Transport-Security (HSTS)</b>: Der Browser merkt sich, dass Ihre Seite nur verschlüsselt aufgerufen werden darf. Ein Angreifer im selben WLAN kann die Verbindung dann nicht mehr auf unverschlüsseltes HTTP herunterstufen. Empfohlen: <code>max-age=31536000; includeSubDomains</code>.</li>
<li><b>Content-Security-Policy (CSP)</b>: Legt fest, von wo Skripte, Bilder, Schriften und Formulare geladen werden dürfen. Gelingt es einem Angreifer, fremden Code in eine Seite einzuschleusen (Cross-Site-Scripting), verhindert eine gute CSP, dass er ausgeführt wird.</li>
<li><b>X-Frame-Options oder frame-ancestors</b>: Verhindert, dass fremde Seiten Ihre Seite unsichtbar einbetten und Besucher zu ungewollten Klicks verleiten (Clickjacking).</li>
<li><b>X-Content-Type-Options: nosniff</b>: Der Browser rät nicht, welcher Dateityp gemeint ist, und führt so keine als Bild getarnten Skripte aus.</li>
<li><b>Referrer-Policy</b>: Bestimmt, wie viel der aufgerufenen Adresse an andere Seiten weitergegeben wird, wenn ein Besucher einem Link folgt. Wichtig, wenn Adressen Suchbegriffe, Kundennummern oder Token enthalten.</li>
<li><b>Permissions-Policy</b>: Sperrt Browser-Funktionen wie Kamera, Mikrofon oder Standort für Ihre Seite und eingebettete Inhalte.</li>
</ul>
<p>Zusätzlich steht im Bericht, ob Ihr Server Versionsnummern verrät, etwa <code>Server: Apache/2.4.41</code> oder <code>X-Powered-By: PHP/7.4</code>. Solche Angaben helfen Angreifern, gezielt nach bekannten Lücken zu suchen.</p>

<h2>So setzen Sie die Header</h2>
<p>Wo Sie die Header setzen, hängt von Ihrer Website ab:</p>
<ul>
<li><b>Apache</b> (viele Shared-Hostings): in der Datei <code>.htaccess</code> mit <code>Header always set …</code>.</li>
<li><b>nginx</b>: mit <code>add_header … always;</code> in der Serverkonfiguration.</li>
<li><b>WordPress</b>: über ein Sicherheits-Plugin oder beim Hoster. Viele Hoster bieten die wichtigsten Header als Schalter an.</li>
<li><b>Cloudflare</b>: über Transform Rules (Response Header).</li>
<li><b>Baukästen</b> wie Wix, Squarespace oder Jimdo: Hier lassen sich Header oft nicht selbst setzen. Fragen Sie den Anbieter.</li>
</ul>
<p>Die meisten Header lassen sich gefahrlos sofort setzen. Die Content-Security-Policy ist die Ausnahme: Ist sie zu streng, fehlen plötzlich Schriften, Karten oder das Cookie-Banner. Testen Sie sie zuerst mit <code>Content-Security-Policy-Report-Only</code>. Dann meldet der Browser Verstösse nur, ohne etwas zu blockieren.</p>

<h2>Was die Note bedeutet</h2>
<p>Der Bericht gibt eine Gesamtnote für Ihre Domain und Teilnoten für jeden Bereich. Bei den Headern zählen HSTS und CSP am meisten, weil sie die grössten Risiken abdecken. Danach folgen der Schutz vor Einbettung, nosniff, Referrer- und Permissions-Policy. Geprüft wird die Startseite nach allen Weiterleitungen, so wie ein Besucher sie sieht.</p>`,
    faq: [
      ["Welche Sicherheits-Header braucht eine Website?", "Mindestens Strict-Transport-Security, X-Content-Type-Options: nosniff und einen Schutz vor Einbettung (X-Frame-Options oder frame-ancestors). Dazu empfohlen: eine Content-Security-Policy, eine Referrer-Policy und eine Permissions-Policy."],
      ["Kann ein Sicherheits-Header meine Website kaputt machen?", "Die meisten nicht. Eine zu strenge Content-Security-Policy kann aber Skripte, Schriften oder eingebettete Inhalte blockieren. Testen Sie sie zuerst im Report-Only-Modus."],
      ["Wie setze ich Header in WordPress?", "Über die .htaccess-Datei, ein Sicherheits-Plugin oder die Einstellungen Ihres Hosters. Viele Schweizer Hoster bieten die wichtigsten Header direkt an."],
      ["Was ist HSTS?", "HTTP Strict Transport Security. Der Header weist Browser an, Ihre Seite für eine bestimmte Zeit nur noch über HTTPS aufzurufen, auch wenn jemand http:// eintippt."],
    ],
  },
];
