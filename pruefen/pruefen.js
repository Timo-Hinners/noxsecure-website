/* Nox · free single checks (/pruefen/<tool>/). Sends the domain to the edge function nox-tools and shows the result.
   No libraries, no inline script. ?d=<domain> in the address runs the check right away, so results can be shared. */
(() => {
  const f = document.querySelector("form.pf[data-tool]");
  if (!f) return;
  const out = document.getElementById("pr"), btn = f.querySelector("button[type=submit]");
  const tool = f.dataset.tool, endpoint = f.dataset.endpoint;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LAB = { ok: "In Ordnung", warn: "Verbessern", fail: "Handeln", info: "Hinweis" };
  const tone = (g) => (!g ? "info" : g <= "B" ? "ok" : g <= "D" ? "warn" : "fail");
  const clean = (v) => String(v || "").trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/^[^@/]*@/, "").replace(/[/?#].*$/, "").replace(/:\d+$/, "").replace(/\.$/, "").replace(/^www\./, "");
  const WAIT = { dmarc: "DMARC-Eintrag wird gelesen …", spf: "SPF-Eintrag und alle Verweise werden aufgelöst …", dkim: "Gängige Selektoren werden abgefragt …", ssl: "Verbindung und Zertifikat werden geprüft …", header: "Startseite wird abgerufen …" };

  function code(label, text, note, cls = "") {
    return `<div class="pr-code ${cls}"><div class="pr-code-h"><span>${esc(label)}</span><button type="button" class="pr-copy" data-copy="${esc(text)}">Kopieren</button></div><pre>${esc(text)}</pre>${note ? `<small>${esc(note)}</small>` : ""}</div>`;
  }
  function render(r) {
    const t = tone(r.grade);
    const items = (r.items || []).map((i) => `<li class="pr-i st-${esc(i.status)}"><span class="pr-st">${LAB[i.status] || ""}</span><div class="pr-i-tx"><div class="pr-i-h"><b>${esc(i.label)}</b><span class="pr-v">${esc(i.value)}</span></div>${i.note ? `<small>${esc(i.note)}</small>` : ""}</div></li>`).join("");
    out.innerHTML = `<div class="pr-card">
<div class="pr-head"><div class="pr-grade g-${t}" aria-label="Note ${esc(r.grade || "keine")}">${esc(r.grade || "–")}</div><div class="pr-sum"><span class="pr-d">${esc(r.domain)}${r.score != null ? ` · ${r.score} von 100 Punkten` : ""}</span><p>${esc(r.summary)}</p></div></div>
<ul class="pr-items">${items}</ul>
${r.record ? code("Gefundener Eintrag", r.record, "") : ""}
${r.suggestion ? code("Vorschlag", r.suggestion, r.suggestionNote || "", "pr-sug") : ""}
<div class="pr-cta"><div><b>Vollständigen Bericht per E-Mail</b><p>Der Schnell-Check prüft ${esc(r.domain)} auf rund 30 Punkte in Website, Verschlüsselung, E-Mail und DNS und schickt Ihnen den vollständigen Bericht per E-Mail.</p></div><a class="btn btn--p" href="/#check?d=${encodeURIComponent(r.domain)}">Bericht anfordern</a></div>
</div>`;
    out.hidden = false;
  }
  function error(msg) {
    out.innerHTML = `<div class="pr-card pr-err"><b>Prüfung nicht möglich</b><p>${esc(msg)}</p></div>`;
    out.hidden = false;
  }

  async function run(domain, selector) {
    btn.disabled = true; btn.dataset.label = btn.dataset.label || btn.textContent; btn.textContent = "Prüfe …";
    out.innerHTML = `<div class="pr-card pr-wait"><span class="pr-spin" aria-hidden="true"></span><span>${esc(WAIT[tool] || "Wird geprüft …")}</span></div>`;
    out.hidden = false;
    try {
      const q = new URLSearchParams({ d: domain }); if (selector) q.set("s", selector);
      history.replaceState(null, "", `${location.pathname}?${q}`);
    } catch { /* ignore */ }
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: tool, domain, selector: selector || undefined }) });
      const j = await res.json().catch(() => ({}));
      if (!j.ok) error(j.message || "Die Prüfung ist fehlgeschlagen. Bitte gleich nochmals versuchen.");
      else render(j);
    } catch { error("Keine Verbindung zum Prüfdienst. Bitte die Internetverbindung prüfen und erneut versuchen."); }
    btn.disabled = false; btn.textContent = btn.dataset.label;
    out.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  }

  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = clean(f.domain.value), s = f.selector ? f.selector.value.trim() : "";
    if (!/^([a-z0-9-]+\.)+[a-z][a-z0-9-]+$/.test(d) && !/xn--/.test(d)) { error("Bitte eine gültige Domain eingeben, zum Beispiel ihre-firma.ch."); f.domain.focus(); return; }
    f.domain.value = d;
    run(d, s);
  });
  out.addEventListener("click", async (e) => {
    const b = e.target.closest(".pr-copy"); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Kopiert"; } catch { b.textContent = "Bitte markieren"; }
    setTimeout(() => { b.textContent = "Kopieren"; }, 1800);
  });
  const p = new URLSearchParams(location.search), d0 = clean(p.get("d"));
  if (d0) { f.domain.value = d0; if (f.selector && p.get("s")) f.selector.value = p.get("s"); run(d0, f.selector ? f.selector.value.trim() : ""); }
})();
