/* Nox · download page for a mailed report. Address: /bericht/#<scan id>.<signature> (after #, so it never reaches a server log) */
(async () => {
  const $ = (id) => document.getElementById(id), [r, t] = location.hash.slice(1).split(".");
  const no = (m) => { $("t").textContent = "Bericht nicht verfügbar"; $("p").textContent = m; const b = $("b"); b.href = "/#check"; b.textContent = "Domain neu prüfen"; b.hidden = false; };
  if (!r || !t) return no("Der Link ist unvollständig. Öffnen Sie ihn bitte direkt aus der E-Mail.");
  try {
    const q = await fetch(`https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-send?r=${encodeURIComponent(r)}&t=${encodeURIComponent(t)}`);
    if (!q.ok) return no((await q.json().catch(() => ({}))).message || "Der Bericht ist gerade nicht erreichbar. Bitte später erneut versuchen.");
    const d = q.headers.get("x-domain") || "", b = $("b");
    b.href = URL.createObjectURL(await q.blob()); b.download = `Nox-Sicherheitsbericht-${d}.pdf`; b.hidden = false;
    $("t").textContent = `Sicherheitsbericht für ${d}`; $("p").textContent = "Ihr Bericht ist bereit."; b.click();
  } catch { no("Keine Verbindung. Bitte die Internetverbindung prüfen und die Seite neu laden."); }
})();
