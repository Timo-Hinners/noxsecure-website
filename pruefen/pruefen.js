/* Nox · the check as the visitor sees it: domain → live check → e-mail → sent. Shared by the app (bundled) and /pruefen/ (joined by render.mjs).
   Every line stands for a lookup the server really makes (nox-check); lines only turn to "Antwort" once the server has answered.
   No grade and no finding is shown: they are in the PDF. */
const scanFlow = (() => {
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CSS = `
.sx{border:1px solid rgba(11,13,14,.14);background:#fff;text-align:left;color:#0b0d0e;width:100%;overflow:hidden}
.sx-h{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:14px 18px;border-bottom:1px solid rgba(11,13,14,.1);font-size:14px}
.sx-h b{font-weight:600;overflow-wrap:anywhere}.sx-h span{color:#636a72;font-variant-numeric:tabular-nums;white-space:nowrap}
.sx-g{position:relative;height:250px;background:#fafaf9;border-bottom:1px solid rgba(11,13,14,.1);transition:height .7s cubic-bezier(.22,.8,.24,1)}
.sx-g canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sx-l{height:186px;overflow:hidden;position:relative;padding:0 18px;-webkit-mask-image:linear-gradient(transparent,#000 34%);mask-image:linear-gradient(transparent,#000 34%);transition:height .7s cubic-bezier(.22,.8,.24,1)}
.sx-l ol{list-style:none;margin:0;padding:0 0 12px;position:absolute;left:18px;right:18px;bottom:0}
.sx-l li{display:grid;grid-template-columns:74px minmax(0,1fr) auto;gap:12px;font-size:13px;line-height:1.35;padding:4px 0;animation:sxin .28s both}
.sx-l li i{font-style:normal;color:#636a72}.sx-l li b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sx-l li em{font-style:normal;color:#9aa0a8;max-width:210px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right}
.sx-l li.ok em{color:#0b0d0e}
@keyframes sxin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.sx.end .sx-g{height:96px}.sx.end .sx-l{height:0}
.sx-m{display:grid;gap:14px;padding:22px 18px 20px;border-top:1px solid rgba(11,13,14,.1);animation:sxin .6s .25s both}
.sx-m h3{font-size:24px;line-height:1.15;letter-spacing:-.03em;font-weight:500;margin:0}.sx-m p{margin:0;font-size:15px;line-height:1.55;color:#3a4046;overflow-wrap:anywhere}
.sx-m .sx-e{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}
.sx-m input[type=email]{width:100%;min-width:0;height:50px;padding:0 14px;font:inherit;font-size:16px;color:#0b0d0e;background:#fff;border:1px solid rgba(11,13,14,.2);border-radius:0;-webkit-appearance:none;appearance:none}
.sx-m input[type=email]:focus{outline:none;border-color:#0b0d0e;box-shadow:0 0 0 3px rgba(11,13,14,.08)}
.sx-m .btn{height:50px;justify-content:center}.sx-m .btn[disabled]{opacity:.55;pointer-events:none}
.sx-c{display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;font-size:14px;line-height:1.5;color:#3a4046;cursor:pointer}
.sx-c input{-webkit-appearance:none;appearance:none;width:20px;height:20px;margin:1px 0 0;border:1px solid rgba(11,13,14,.25);border-radius:0;background:#fff;display:grid;place-items:center;cursor:pointer}
.sx-c input:focus-visible{outline:2px solid #0b0d0e;outline-offset:2px}.sx-c input:checked{background:#0b0d0e;border-color:#0b0d0e}
.sx-c input:checked::after{content:"";width:10px;height:5px;border:solid #fff;border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg)}
.sx-c small{display:block;color:#636a72;font-size:12.5px;margin-top:3px}
.sx-m .sx-err{color:#b42323;font-size:14px}.sx-m .sx-s{font-size:13px;color:#636a72}.sx-m .sx-s a{color:#0b0d0e;text-decoration:underline;text-underline-offset:2px}
.sx-ok{position:relative;width:36px;height:36px;background:#17703f}.sx-ok::after{content:"";position:absolute;left:13px;top:8px;width:8px;height:15px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.sx-m .btn--g{justify-self:start}
@media(max-width:600px){.sx-g{height:220px}.sx-m .sx-e{grid-template-columns:minmax(0,1fr)}.sx-l li{grid-template-columns:62px minmax(0,1fr) auto;gap:8px}.sx-l li em{max-width:110px}}
@media(prefers-reduced-motion:reduce){.sx-l li,.sx-m{animation:none}.sx-g,.sx-l{transition:none}}`;
  const DKIM = ["default", "selector1", "selector2", "google", "k1", "k2", "s1", "s2", "mail", "dkim", "mxvault", "hostpoint", "sig1", "smtp", "zoho", "protonmail"];
  const NODES = ["DNS", "E-Mail-Einträge", "Webserver", "Zertifikatsregister"];
  const rnd = (a, b) => a + Math.random() * (b - a), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  /* [node, kind, query, pause afterwards in ms, key of a neutral answer] */
  const plan = (d) => [
    [0, "NS", d, 420, "ns"], [0, "A", d, 90], [0, "AAAA", d, 70], [0, "DNSKEY", d, 260], [0, "CAA", d, 80], [0, "CNAME", `www.${d}`, 60], [0, "A", `www.${d}`, 520],
    [1, "MX", d, 380, "mx"], [1, "TXT", d, 110], [1, "TXT", `_dmarc.${d}`, 460], [1, "TXT", `_mta-sts.${d}`, 70], [1, "TXT", `_smtp._tls.${d}`, 300],
    [2, "HTTPS", d, 640], [2, "HTTP", d, 130],
    ...DKIM.map((s, i) => [1, "DKIM", `${s}._domainkey.${d}`, i === 6 ? 340 : i === 15 ? 480 : rnd(24, 70)]),
    [2, "HTTPS", `www.${d}`, 180], [2, "HTTPS", `${d}/.well-known/security.txt`, 420], [3, "CT-Log", `Zertifikate für ${d}`, 900, "issuer"],
  ];

  function scene(cv, still) {
    const c = cv.getContext("2d"), S = { on: [0, 0, 0, 0], packets: [], cells: [], n: 0, end: 0, stop: false, W: 0, H: 0 };
    const size = () => { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); S.W = r.width; S.H = r.height; cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k); c.setTransform(k, 0, 0, k, 0, 0); };
    const font = "500 12px Inter,system-ui,sans-serif";
    const geo = () => { const m = S.W < 520, top = 30, gap = (S.H - 60) / 3; return { m, x0: m ? 26 : 44, x1: S.W * (m ? .34 : .36), y: (i) => top + i * gap, x2: S.W * (m ? .72 : .7), cy: S.H / 2 }; };
    // right-angled route from the domain to a source and on to the comparison grid
    const along = (pts, t) => { let L = 0; const seg = pts.slice(1).map((p, i) => { const l = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]); L += l; return l; }); let d = t * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const k = seg[i] ? Math.min(1, d / seg[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; } d -= seg[i]; } };
    const line = (pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };
    let last = 0;
    function draw(now) {
      if (S.stop || !cv.isConnected) return;
      const dt = Math.min(50, now - last || 16); last = now;
      const r = cv.getBoundingClientRect(); if (Math.abs(r.width - S.W) > .5 || Math.abs(r.height - S.H) > .5) size();
      const { W, H } = S; c.clearRect(0, 0, W, H);
      const g = geo(), fade = Math.max(0, 1 - S.end * 2); if (S.end) S.end = Math.min(1, S.end + dt / 700);
      const mid = g.x0 + (g.x1 - g.x0) * .5, out = (i) => [[g.x0, g.cy], [mid, g.cy], [mid, g.y(i)], [g.x1, g.y(i)]];
      c.globalAlpha = fade;
      c.font = font; c.textBaseline = "middle";
      const back = (i) => { const w = c.measureText(NODES[i]).width, xe = g.x1 + 14 + w + 10, xm = Math.max(xe + 8, g.x2 - 26); if (g.m) { const q = g.x2 - 7; return [[Math.min(xe, q), g.y(i)], [q, g.y(i)], [q, g.cy]]; } return [[xe, g.y(i)], [xm, g.y(i)], [xm, g.cy], [g.x2 - 8, g.cy]]; };
      NODES.forEach((t, i) => {
        S.on[i] = Math.max(0, S.on[i] - dt / 900);
        c.lineWidth = 1; c.strokeStyle = `rgba(11,13,14,${.12 + S.on[i] * .35})`; line(out(i)); if (!g.m) line(back(i));
        const q = 4 + S.on[i] * 2.5; c.fillStyle = S.on[i] > .05 ? "#0b0d0e" : "#b9bdc2"; c.fillRect(g.x1 - q, g.y(i) - q, q * 2, q * 2);
        c.fillStyle = S.on[i] > .05 ? "#0b0d0e" : "#737a82"; c.fillText(t, g.x1 + 14, g.y(i) + .5);
      });
      const pu = 9 + Math.sin(now / 420) * 1.2; c.fillStyle = "#0b0d0e"; c.fillRect(g.x0 - pu, g.cy - pu, pu * 2, pu * 2);
      S.packets = S.packets.filter((p) => { p.t += dt / p.d; if (p.t >= 1) { if (!p.b) { S.on[p.i] = 1; S.packets2.push({ i: p.i, t: 0, d: rnd(480, 1050), b: 1 }); } return false; } const [x, y] = along(p.b ? back(p.i) : out(p.i), p.t); c.fillStyle = p.b ? "#e5383b" : "#0b0d0e"; c.fillRect(x - 2.5, y - 2.5, 5, 5); return true; });
      S.packets.push(...S.packets2.splice(0));
      // comparison grid: one cell per rule; while a rule is worked on, its cell flickers through values
      c.globalAlpha = 1;
      const n = S.cells.length || 32, e = S.end ? 1 - Math.pow(1 - S.end, 3) : 0;
      const colsA = g.m ? 4 : 6, rowsA = Math.ceil(n / colsA), room = W - g.x2 - (g.m ? 16 : 30), pa = Math.min(room / colsA, (H - 40) / rowsA, 27), pb = Math.min((W - 36) / n, 22);
      for (let i = 0; i < n; i++) {
        const k = S.cells[i], ax = g.x2 + (i % colsA) * pa, ay = S.H / 2 - (rowsA * pa) / 2 + Math.floor(i / colsA) * pa, bx = (W - n * pb) / 2 + i * pb, by = H / 2 - pb / 2;
        const x = ax + (bx - ax) * e, y = ay + (by - ay) * e, p = pa + (pb - pa) * e, s = p - Math.max(2, p * .16);
        if (!k || !k.st) { c.strokeStyle = "rgba(11,13,14,.16)"; c.lineWidth = 1; c.strokeRect(x + .5, y + .5, s - 1, s - 1); if (k && Math.random() < .01) k.v = Math.random(); continue; }
        if (k.st === 1) { if (now > (k.nx || 0)) { k.v = Math.random(); k.nx = now + rnd(40, 150); } c.fillStyle = `rgba(229,56,59,${.15 + k.v * .75})`; c.fillRect(x, y, s, s * k.v); c.strokeStyle = "#0b0d0e"; c.strokeRect(x + .5, y + .5, s - 1, s - 1); }
        else { c.fillStyle = "#0b0d0e"; c.fillRect(x, y, s, s); }
      }
      requestAnimationFrame(draw);
    }
    S.packets2 = []; size(); requestAnimationFrame(draw);
    S.ask = (i) => { if (still) S.on[i] = 1; else S.packets.push({ i, t: 0, d: rnd(260, 620) }); };
    return S;
  }

  /** o: {host, domain, source, endpoint, onFail(message), onAgain(), onSent(email)} */
  return async function scanFlow(o) {
    if (!document.getElementById("sx-css")) { const s = document.createElement("style"); s.id = "sx-css"; s.textContent = CSS; document.head.appendChild(s); }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches, d = o.domain, sp = still ? .35 : 1;
    const post = async (body) => {
      let r; try { r = await fetch(o.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); } catch { throw new Error("Keine Verbindung zum Prüfdienst. Bitte die Internetverbindung prüfen und erneut versuchen."); }
      const j = await r.json().catch(() => ({})); if (!r.ok || !j.ok) throw new Error(j.message || "Die Prüfung ist gerade nicht erreichbar. Bitte später erneut versuchen."); return j;
    };
    o.host.innerHTML = `<div class="sx"><div class="sx-h"><b>${esc(d)}</b><span data-c>Start</span></div><div class="sx-g" aria-hidden="true"><canvas></canvas></div><div class="sx-l" aria-hidden="true"><ol></ol></div></div>`;
    const el = o.host.firstElementChild, ol = el.querySelector("ol"), cnt = el.querySelector("[data-c]"), S = scene(el.querySelector("canvas"), still);
    const say = document.createElement("p"); say.setAttribute("role", "status"); say.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"; say.textContent = `${d} wird geprüft.`; el.append(say);
    el.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
    let res = null, bad = null;
    const req = post({ step: "scan", domain: d }).then((j) => (res = j), (e) => (bad = e));
    const row = (a, b, t) => { const li = document.createElement("li"); li.innerHTML = `<i>${esc(a)}</i><b>${esc(b)}</b><em>${esc(t)}</em>`; ol.append(li); while (ol.children.length > 14) ol.firstElementChild.remove(); return li; };
    const ok = (li, t) => { li.classList.add("ok"); li.lastElementChild.textContent = t; };
    const list = plan(d), open = [];
    const settle = async (gap) => { while (open.length) { const [li, k] = open.shift(); ok(li, (k && res.facts?.[k]) || "Antwort"); if (gap) await sleep(rnd(8, gap)); } };
    for (let i = 0; i < list.length; i++) {
      const [node, kind, q, wait, key] = list[i];
      cnt.textContent = `Abfrage ${i + 1} von ${list.length}`;
      S.ask(node); open.push([row(kind, q, "läuft"), key]);
      await sleep(wait * rnd(.75, 1.35) * sp);
      if (bad) break;
      if (res && open.length > 1) { const keep = open.pop(); await settle(0); open.push(keep); }
    }
    if (!res && !bad) { cnt.textContent = "Warte auf Antworten"; while (!res && !bad) { S.ask(Math.floor(rnd(0, 4))); await sleep(rnd(160, 520)); } }
    await req;
    if (bad) { S.stop = true; o.host.innerHTML = ""; o.onFail(bad.message); return; }
    await settle(28);
    // comparison with the rules, in bursts: some take longer, several run at once
    const rules = res.facts?.rules || [], n = rules.length; S.cells = rules.map(() => ({ st: 0, v: 0 }));
    const order = rules.map((_, i) => i).sort(() => Math.random() - .5); let fin = 0, next = 0;
    cnt.textContent = `Abgleich 0 von ${n}`; await sleep(260 * sp);
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (next < n) {
        const i = order[next++], k = S.cells[i]; k.st = 1; const li = row("Abgleich", rules[i], "rechnet");
        await sleep((Math.random() < .2 ? rnd(700, 1300) : rnd(110, 420)) * sp);
        k.st = 2; ok(li, "fertig"); cnt.textContent = `Abgleich ${++fin} von ${n}`;
      }
    }));
    await sleep(420 * sp);
    cnt.textContent = "Fertig"; S.end = .001; el.classList.add("end");
    const f = document.createElement("form"); f.className = "sx-m"; f.noValidate = true; f.dataset.own = "";
    f.innerHTML = `<h3>Ihr Bericht ist fertig.</h3><p>Wohin dürfen wir den Sicherheitsbericht für <b>${esc(res.domain)}</b> senden?</p><div class="sx-e"><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" maxlength="254" aria-label="E-Mail-Adresse"><button class="btn btn--p" type="submit">Bericht als PDF senden</button></div><p class="sx-err" role="alert" hidden></p><label class="sx-c"><input type="checkbox" name="optin"><span>Ja, senden Sie mir zu meinem Ergebnis für ${esc(res.domain)} in den nächsten zwei Wochen zwei kurze E-Mails mit den nächsten Schritten. Ich kann mich jederzeit mit einem Klick abmelden.<small>Freiwillig. Den Bericht erhalten Sie auch ohne Häkchen.</small></span></label><p class="sx-s">Kostenlos, ohne Konto. Mehr in der <a href="/#datenschutz">Datenschutzerklärung</a>.</p>`;
    say.textContent = "Prüfung fertig. Bitte E-Mail-Adresse angeben."; el.append(f);
    setTimeout(() => { S.stop = true; }, 2500);
    setTimeout(() => { f.email.focus({ preventScroll: true }); el.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" }); }, still ? 0 : 750);
    f.addEventListener("submit", async (e) => {
      e.preventDefault(); e.stopPropagation();
      const err = f.querySelector(".sx-err"), btn = f.querySelector("button"), mail = f.email.value.trim(), no = (t) => { err.textContent = t; err.hidden = false; btn.disabled = false; btn.textContent = "Bericht als PDF senden"; f.email.focus(); };
      err.hidden = true;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return no("Bitte eine gültige E-Mail-Adresse eingeben.");
      btn.disabled = true; btn.textContent = "Wird gesendet";
      try { await post({ step: "send", id: res.id, email: mail, source: o.source, tips: f.optin.checked }); } catch (x) { return no(x.message); }
      const done = document.createElement("div"); done.className = "sx-m"; done.setAttribute("role", "status");
      done.innerHTML = `<span class="sx-ok" aria-hidden="true"></span><h3>Ihr Bericht ist unterwegs.</h3><p>Der Sicherheitsbericht für <b>${esc(res.domain)}</b> kommt als PDF an <b>${esc(mail)}</b>.</p><p class="sx-s">Nichts angekommen? Schauen Sie nach ein paar Minuten im Spam-Ordner nach.${f.optin.checked ? " Für die Tipps erhalten Sie eine zweite E-Mail mit einem Link zum Bestätigen." : ""}</p><button class="btn btn--g" type="button">Andere Domain prüfen</button>`;
      f.replaceWith(done); done.querySelector("button").addEventListener("click", o.onAgain); o.onSent?.(mail);
    });
  };
})();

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
