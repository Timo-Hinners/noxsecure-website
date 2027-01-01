/* Nox · free checks (/pruefen/<tool>/). Domain in, live check, then the e-mail address for the PDF (scanFlow from scan-ui.js, joined in front by render.mjs).
   ?d=<domain> in the address only fills in the domain. */
(() => {
  const f = document.querySelector("form.pf[data-tool]");
  if (!f) return;
  const out = document.getElementById("pr"), err = f.querySelector(".pf-err");
  const clean = (v) => String(v || "").trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/^[^@/]*@/, "").replace(/[/?#].*$/, "").replace(/:\d+$/, "").replace(/\.$/, "").replace(/^www\./, "");
  const fail = (msg) => { err.textContent = msg; err.hidden = false; f.domain.focus(); };
  const reset = () => { out.hidden = true; out.innerHTML = ""; f.hidden = false; };
  f.addEventListener("submit", (e) => {
    e.preventDefault(); err.hidden = true;
    const d = clean(f.domain.value);
    if (!/^([^\s.@]+\.)+[^\s.@\d][^\s.@]+$/.test(d)) return fail("Bitte eine gültige Domain eingeben, zum Beispiel ihre-firma.ch.");
    f.domain.value = d; f.hidden = true; out.hidden = false;
    scanFlow({ host: out, domain: d, source: f.dataset.tool, endpoint: f.dataset.endpoint, onFail: (m) => { reset(); fail(m); }, onAgain: () => { f.domain.value = ""; reset(); f.domain.focus(); } });
  });
  const d0 = clean(new URLSearchParams(location.search).get("d"));
  if (d0) { f.domain.value = d0; f.domain.focus({ preventScroll: true }); }
})();
