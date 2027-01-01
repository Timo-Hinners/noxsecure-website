/* Nox · free checks (/pruefen/<tool>/). Sends domain and e-mail to the edge function nox-send; the report goes out as a PDF by e-mail.
   The page never shows a result. No libraries, no inline script. ?d=<domain> in the address only fills in the domain. */
(() => {
  const f = document.querySelector("form.pf[data-tool]");
  if (!f) return;
  const out = document.getElementById("pr"), err = f.querySelector(".pf-err"), dom = f.querySelector("[data-dom]");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clean = (v) => String(v || "").trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/^[^@/]*@/, "").replace(/[/?#].*$/, "").replace(/:\d+$/, "").replace(/\.$/, "").replace(/^www\./, "");
  const sync = () => { dom.textContent = clean(f.domain.value) || "diese Domain"; };
  const show = (el) => el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  const fail = (msg, field) => { err.textContent = msg; err.hidden = false; field?.focus(); };
  const reset = () => { out.hidden = true; out.innerHTML = ""; f.hidden = false; };

  async function send(domain, email) {
    f.hidden = true;
    out.innerHTML = `<div class="pr-card pr-wait"><span class="pr-spin" aria-hidden="true"></span><span>${esc(domain)} wird geprüft, der Bericht wird erstellt. Das dauert meist weniger als eine halbe Minute.</span></div>`;
    out.hidden = false; show(out);
    let msg = "";
    try {
      const r = await fetch(f.dataset.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ domain, email, source: f.dataset.tool, tips: f.optin.checked }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) msg = j.message || "Die Prüfung ist gerade nicht erreichbar. Bitte später erneut versuchen.";
    } catch { msg = "Keine Verbindung zum Prüfdienst. Bitte die Internetverbindung prüfen und erneut versuchen."; }
    if (msg) { reset(); fail(msg); return; }
    out.innerHTML = `<div class="pr-card pr-done" role="status"><span class="pr-ok" aria-hidden="true"></span><h2>Ihr Bericht ist unterwegs</h2><p>Der Sicherheitsbericht für <b>${esc(domain)}</b> kommt als PDF an <b>${esc(email)}</b>.</p><small>Nichts angekommen? Schauen Sie nach ein paar Minuten im Spam-Ordner nach.${f.optin.checked ? " Für die Tipps erhalten Sie eine zweite E-Mail mit einem Link zum Bestätigen." : ""}</small><button type="button" class="btn btn--g" data-again>Andere Domain prüfen</button></div>`;
    show(out);
  }

  f.addEventListener("submit", (e) => {
    e.preventDefault(); err.hidden = true;
    const d = clean(f.domain.value), m = f.email.value.trim();
    if (!/^([^\s.@]+\.)+[^\s.@\d][^\s.@]+$/.test(d)) return fail("Bitte eine gültige Domain eingeben, zum Beispiel ihre-firma.ch.", f.domain);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) return fail("Bitte eine gültige E-Mail-Adresse eingeben.", f.email);
    f.domain.value = d; sync(); send(d, m);
  });
  f.domain.addEventListener("input", sync);
  out.addEventListener("click", (e) => { if (!e.target.closest("[data-again]")) return; f.domain.value = ""; f.optin.checked = false; sync(); reset(); f.domain.focus(); });
  const d0 = clean(new URLSearchParams(location.search).get("d"));
  if (d0) { f.domain.value = d0; sync(); f.email.focus({ preventScroll: true }); }
})();
