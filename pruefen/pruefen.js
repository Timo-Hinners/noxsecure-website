/* Nox · the check as the visitor sees it: domain → live check → e-mail → sent. Shared by the app (bundled) and /pruefen/ (joined by render.mjs).
   Every line stands for a lookup the server really makes (nox-check, plus the module of the tool); lines only turn to "Antwort" once the server has answered.
   o.source is the tool (check, mail-check, dmarc, spf, dkim, ssl, header, pqc-check, flaechen-scan, webscan, darkweb-scan): it goes along as `tool` with the scan
   and as `source` with the send step. facts.extra (neutral lines from the server, no findings) is shown as «Fund» rows.
   No grade and no finding is shown: they are in the PDF. */
const scanFlow = (() => {
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CSS = `
.sx{position:relative;text-align:left;color:#0b0d0e;width:100%}
.sx-h{text-align:center;font-size:14px;line-height:1.4;padding:14px 0 0}
.sx-h span{color:#636a72;font-variant-numeric:tabular-nums}
.sx-g{position:relative;height:264px;touch-action:pan-y;transition:height .7s cubic-bezier(.22,.8,.24,1)}
.sx-g canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sx-l{height:150px;width:min(100%,480px);margin:10px auto 0;overflow:hidden;position:relative;-webkit-mask-image:linear-gradient(transparent,#000 70%);mask-image:linear-gradient(transparent,#000 70%);transition:height .7s cubic-bezier(.22,.8,.24,1),margin .7s cubic-bezier(.22,.8,.24,1)}
.sx-l ol{list-style:none;margin:0;padding:0;position:absolute;left:0;right:0;bottom:0}
.sx-l li{display:grid;grid-template-columns:74px minmax(0,1fr) auto;gap:12px;font-size:13px;line-height:1.35;padding:4px 0;animation:sxin .28s both}
.sx-l li i{font-style:normal;color:#636a72}.sx-l li b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sx-l li em{font-style:normal;color:#9aa0a8;max-width:210px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right}
.sx-l li.ok em{color:#0b0d0e}
@keyframes sxin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.sx.end .sx-g{height:210px}.sx.end .sx-l{height:0;margin-top:0}.sx.end .sx-h{display:none}
.sx-m{display:grid;gap:14px;width:min(100%,560px);margin:14px auto 0;justify-items:center;text-align:center;animation:sxin .6s .25s both}
.sx-m h3{font-size:30px;line-height:1.15;letter-spacing:-.03em;font-weight:500;margin:0}.sx-m p{margin:0;font-size:15px;line-height:1.55;color:#3a4046;overflow-wrap:anywhere}
.sx-m .capture{margin:4px 0 2px;width:100%;padding:6px 6px 6px 22px;text-align:left}.sx-m .capture input{height:50px;font-size:16px}
.sx-m .capture .btn{padding:0 22px;width:auto;flex:none}
.sx-m .btn{height:50px;justify-content:center}.sx-m .btn[disabled]{opacity:.55;pointer-events:none}
.sx-c{text-align:left;display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;font-size:14px;line-height:1.5;color:#3a4046;cursor:pointer}
.sx-c input{-webkit-appearance:none;appearance:none;width:20px;height:20px;margin:1px 0 0;border:1px solid rgba(11,13,14,.25);border-radius:0;background:#fff;display:grid;place-items:center;cursor:pointer}
.sx-c input:focus-visible{outline:2px solid #0b0d0e;outline-offset:2px}.sx-c input:checked{background:#0b0d0e;border-color:#0b0d0e}
.sx-c input:checked::after{content:"";width:10px;height:5px;border:solid #fff;border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg)}
.sx-c small{display:block;color:#636a72;font-size:12.5px;margin-top:3px}
.sx-m .sx-err{color:#b42323;font-size:14px}.sx-m .sx-own b{color:#0b0d0e;font-weight:500}.sx-m .sx-s{font-size:13px;color:#636a72}.sx-m .sx-s a{color:#0b0d0e;text-decoration:underline;text-underline-offset:2px}
.sx-ok{position:relative;width:36px;height:36px;background:#17703f}.sx-ok::after{content:"";position:absolute;left:13px;top:8px;width:8px;height:15px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.sx-m .btn--g{margin-top:6px}
@media(max-width:600px){.sx-g{height:236px}.sx-m .capture{flex-direction:column;align-items:stretch;padding:6px}.sx-m .capture input{flex:none;padding:0 14px}.sx-m .capture .btn{width:100%}.sx-l li{grid-template-columns:62px minmax(0,1fr) auto;gap:8px}.sx-l li em{max-width:110px}}
@media(prefers-reduced-motion:reduce){.sx-l li,.sx-m{animation:none}.sx-g,.sx-l{transition:none}}`;
  const DKIM = ["default", "selector1", "selector2", "google", "k1", "k2", "s1", "s2", "mail", "dkim", "mxvault", "hostpoint", "sig1", "smtp", "zoho", "protonmail"];
  const MAIL_TOOLS = ["mail-check", "dmarc", "spf", "dkim"], TLS_TOOLS = ["ssl", "pqc-check"], REG_TOOLS = ["flaechen-scan", "webscan", "darkweb-scan"];
  const nodesOf = (tool) => ["DNS", "E-Mail", "Webserver", REG_TOOLS.includes(tool) ? "Register" : "Zertifikate"];
  /* what the module of a tool looks up in addition to the basic check */
  const more = (d, tool) => MAIL_TOOLS.includes(tool) ? [[1, "SPF", `include-Ketten von ${d}`, 320], [1, "HTTPS", `mta-sts.${d}/.well-known/mta-sts.txt`, 180], [1, "TXT", `default._bimi.${d}`, 90]]
    : TLS_TOOLS.includes(tool) ? [[2, "TLS 1.3", `${d}:443, X25519MLKEM768`, 520], [2, "TLS 1.2", `${d}:443, Zertifikat`, 280], [2, "TLS 1.1", `${d}:443`, 110], [2, "TLS 1.0", `${d}:443`, 140]]
    : tool === "flaechen-scan" ? [[3, "CT-Log", `Hosts unter ${d}`, 820], [0, "DNS", `gängige Namen unter ${d}`, 460], [3, "Netz", "Anbieter und Land je Host", 360], [2, "HTTPS", "gefundene Hosts", 640]]
    : tool === "webscan" ? [[2, "HTTPS", `verlinkte Unterseiten von ${d}`, 620], [3, "OSV", "bekannte Schwachstellen je Software", 480], [3, "EOL", "Support-Ende je Software", 300]]
    : [];   // darkweb-scan: the leak sources are only asked once the address of the recipient belongs to the domain (step send)
  const rnd = (a, b) => a + Math.random() * (b - a), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  /* [node, kind, query, pause afterwards in ms, key of a neutral answer] */
  const plan = (d, tool) => [
    [0, "NS", d, 420, "ns"], [0, "A", d, 90], [0, "AAAA", d, 70], [0, "DNSKEY", d, 260], [0, "CAA", d, 80], [0, "CNAME", `www.${d}`, 60], [0, "A", `www.${d}`, 520],
    [1, "MX", d, 380, "mx"], [1, "TXT", d, 110], [1, "TXT", `_dmarc.${d}`, 460], [1, "TXT", `_mta-sts.${d}`, 70], [1, "TXT", `_smtp._tls.${d}`, 300],
    [2, "HTTPS", d, 640], [2, "HTTP", d, 130],
    ...DKIM.map((s, i) => [1, "DKIM", `${s}._domainkey.${d}`, i === 6 ? 340 : i === 15 ? 480 : rnd(24, 70)]),
    [2, "HTTPS", `www.${d}`, 180], [2, "HTTPS", `${d}/.well-known/security.txt`, 420], [3, "CT-Log", `Zertifikate für ${d}`, 900, "issuer"],
    ...more(d, tool),
  ];

  /* The domain is drawn in small squares. With every lookup a handful of them drops into the tray of its source and piles up;
     when the rules are compared they fly out again and set the lines of the report. Each square knows where it is and where it goes,
     positions are relative to the current size, so the scene survives a resize. The pointer pushes the squares aside. */
  function scene(cv, still, domain, total, NODES) {
    const c = cv.getContext("2d"), S = { W: 0, H: 0, stop: false, lines: [], page: 0, shake: [0, 0, 0, 0] }, P = [], mouse = { x: -999, y: -999 };
    const INK = "#0b0d0e", RED = "#e5383b", font = (px, w = 500) => `${w} ${px}px Inter,system-ui,sans-serif`;
    const size = () => { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); S.W = r.width; S.H = r.height; cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k); c.setTransform(k, 0, 0, k, 0, 0); };
    size();
    // squares of the domain
    const off = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    let px = S.W < 520 ? 52 : 76; off.font = font(px, 600); px = Math.max(15, Math.min(px, px * (S.W - 56) / off.measureText(domain).width));
    const step = px > 60 ? 4 : px > 30 ? 3 : 2, tw = Math.ceil((off.font = font(px, 600), off.measureText(domain).width)) + 4, th = Math.ceil(px * 1.35);
    off.canvas.width = tw; off.canvas.height = th; off.font = font(px, 600); off.textBaseline = "middle"; off.fillText(domain, 2, th / 2);
    const im = off.getImageData(0, 0, tw, th).data;
    for (let y = 0; y < th; y += step) for (let x = 0; x < tw; x += step) { const q = (Math.min(th - 1, y + (step >> 1)) * tw + Math.min(tw - 1, x + (step >> 1))) * 4 + 3; if (im[q] > 110) P.push({ u: x - tw / 2, v: y - th / 2, at: ["t"], go: null, t: 1, d: 1, w: 0, dx: 0, dy: 0, red: Math.random() < .09 }); }
    const sq = Math.max(1.6, step - .8), G = Math.max(3, step);
    // which squares leave first: loosely from the right, so the word crumbles instead of blinking out
    const queue = P.map((_, i) => i).sort((a, b) => (P[b].u + rnd(-60, 60)) - (P[a].u + rnd(-60, 60)));
    let left = total; const pile = [0, 0, 0, 0];
    const trayW = () => Math.min(118, (S.W - 40) / 4 - 12), trayX = (i) => S.W / 2 + (i - 1.5) * ((S.W - 40) / 4 > 170 ? 160 : (S.W - 40) / 4), base = () => S.H - 30;
    const pageH = () => Math.min(S.H - 22, 232), pageW = () => pageH() * .707;
    const pos = (p, a) => {
      if (a[0] === "t") return [S.W / 2 + p.u, S.H * .27 + p.v];
      if (a[0] === "b") { const n = Math.max(4, Math.floor(trayW() / G)), k = a[2]; return [trayX(a[1]) - (n * G) / 2 + (k % n) * G, base() - G * (1 + Math.floor(k / n))]; }
      const h = pageH(), w = pageW(), x0 = S.W / 2 - w / 2, y0 = (S.H - h) / 2; return [x0 + a[1] * w, y0 + a[2] * h];
    };
    const send = (p, to, d, w = 0, lift = 0) => { p.from = p.go ? p.go : p.at; p.go = to; p.t = 0; p.d = d; p.w = w; p.lift = lift; };
    S.ask = (i) => {
      const n = Math.ceil(queue.length / Math.max(1, left--));
      for (const k of queue.splice(0, n)) { const s = pile[i]++; send(P[k], ["b", i, s], still ? 1 : rnd(520, 980), still ? 0 : rnd(0, 260), 0); }
    };
    S.idle = () => { const i = Math.floor(rnd(0, 4)), own = P.filter((p) => !p.go && p.at[0] === "b" && p.at[1] === i); for (const p of own.slice(-14)) if (Math.random() < .6) send(p, p.at, rnd(420, 760), rnd(0, 160), rnd(18, 46)); };
    // the report: 32 or so lines in sections; every finished rule sets one of them
    S.plan = (n) => {
      const free = P.map((p) => p).sort(() => Math.random() - .5), per = free.length / n, top = .3, gap = (.93 - top) / n;
      S.lines = Array.from({ length: n }, (_, i) => ({ st: 0, y: top + i * gap, x: .36, w: i % 5 === 4 ? rnd(.2, .34) : rnd(.42, .54), head: i % 5 === 0, mine: free.slice(Math.floor(i * per), Math.floor((i + 1) * per)) }));
      S.page = .001;
    };
    S.set = (i) => { const l = S.lines[i], m = l.mine, hn = l.head ? Math.ceil(m.length * .3) : 0; l.st = 2; m.forEach((p, k) => { const inHead = k < hn; const u = inHead ? .1 + (k / Math.max(1, hn)) * .17 : l.x + ((k - hn) / Math.max(1, m.length - hn)) * l.w; send(p, ["p", u, l.y, inHead ? .17 / hn : l.w / Math.max(1, m.length - hn)], still ? 1 : rnd(420, 820), still ? 0 : rnd(0, 180), rnd(6, 34)); }); };
    cv.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    const drop = (t) => (t < .78 ? Math.pow(t / .78, 2.1) : 1 - Math.sin(((t - .78) / .22) * Math.PI) * .07), glide = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    let last = 0;
    function draw(now) {
      if (S.stop || !cv.isConnected) return;
      const dt = Math.min(48, now - last || 16); last = now;
      const r = cv.getBoundingClientRect(); if (Math.abs(r.width - S.W) > .5 || Math.abs(r.height - S.H) > .5) size();
      const { W, H } = S; c.clearRect(0, 0, W, H);
      if (S.page) S.page = Math.min(1, S.page + dt / 620);
      const pg = glide(S.page), tray = 1 - pg;
      // trays with their names
      if (tray > .01) { c.globalAlpha = tray; c.font = font(W < 520 ? 11.5 : 13); c.textAlign = "center"; c.textBaseline = "top"; NODES.forEach((t, i) => { const w = trayW(), x = trayX(i); S.shake[i] = Math.max(0, S.shake[i] - dt / 500); c.fillStyle = S.shake[i] > .02 ? INK : "rgba(11,13,14,.22)"; c.fillRect(x - w / 2, base(), w, 1.5); c.fillStyle = S.shake[i] > .02 ? INK : "#737a82"; c.fillText(t, x, base() + 9); }); c.globalAlpha = 1; }
      const rest = (p) => !p.go && p.at[0] === "b", behind = (p) => rest(p) || (p.go && p.w > 0 && p.from[0] === "b");
      P.forEach((p) => { if (behind(p)) paint(p, dt, pg); });
      // the sheet
      if (pg > .01) {
        const h = pageH(), w = pageW(), x = W / 2 - w / 2, y = (H - h) / 2 + (1 - pg) * 36; c.globalAlpha = pg;
        c.fillStyle = "rgba(11,13,14,.07)"; c.fillRect(x + 5, y + 6, w, h); c.fillStyle = "#fff"; c.fillRect(x, y, w, h); c.strokeStyle = "rgba(11,13,14,.22)"; c.lineWidth = 1; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
        c.fillStyle = INK; c.textAlign = "left"; c.textBaseline = "middle"; c.font = font(h * .034, 600); c.fillText("Nox Security", x + w * .1, y + h * .075);
        c.textAlign = "right"; c.font = font(h * .1); c.fillText("Bericht", x + w * .9, y + h * .185); c.fillStyle = "rgba(11,13,14,.18)"; c.fillRect(x + w * .1, y + h * .25, w * .8, 1);
        for (const l of S.lines) if (l.st === 1) { c.fillStyle = `rgba(229,56,59,${.25 + .5 * Math.abs(Math.sin(now / 130 + l.y * 40))})`; c.fillRect(x + w * l.x, y + h * l.y, w * l.w * (.3 + .7 * Math.abs(Math.sin(now / 310 + l.y * 90))), Math.max(1.5, h * .009)); }
        c.globalAlpha = 1;
      }
      P.forEach((p) => { if (!p.seen) paint(p, dt, pg); p.seen = false; });
      requestAnimationFrame(draw);
    }
    function paint(p, dt, pg) {
      p.seen = true;
      {
        let x, y, fly = false;
        if (p.go) {
          if (p.w > 0) { p.w -= dt; [x, y] = pos(p, p.from); }
          else {
            p.t = Math.min(1, p.t + dt / p.d); const a = pos(p, p.from), b = pos(p, p.go), down = p.go[0] === "b" && p.from[0] === "t", ex = glide(Math.min(1, p.t * 1.25)), ey = down ? drop(p.t) : glide(p.t);
            x = a[0] + (b[0] - a[0]) * ex; y = a[1] + (b[1] - a[1]) * ey - Math.sin(p.t * Math.PI) * (p.lift || 0); fly = p.t < 1;
            if (p.t >= 1) { if (p.go[0] === "b") S.shake[p.go[1]] = 1; p.at = p.go; p.go = null; }
          }
        } else [x, y] = pos(p, p.at);
        const mx = x + p.dx - mouse.x, my = y + p.dy - mouse.y, d2 = mx * mx + my * my;
        if (d2 < 1700) { const d = Math.sqrt(d2) || 1, f = (41 - d) * .22; p.dx += (mx / d) * f; p.dy += (my / d) * f; }
        p.dx *= .9; p.dy *= .9;
        // on the sheet a square stretches until its neighbours touch: dots become lines of text
        const to = (p.go || p.at), set = to[0] === "p" ? (p.go ? (p.w > 0 ? 0 : glide(Math.max(0, p.t * 2 - 1))) : 1) : 0, lh = Math.max(1.4, pageH() * .0105);
        c.fillStyle = fly && p.red ? RED : INK;
        c.fillRect(x + p.dx, y + p.dy, sq + (pageW() * (to[3] || 0) + .6 - sq) * set, sq + (lh - sq) * set);
      }
    }
    requestAnimationFrame(draw);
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
    o.host.innerHTML = `<div class="sx"><div class="sx-g" aria-hidden="true"><canvas></canvas></div><div class="sx-h"><span data-c>Start</span></div><div class="sx-l" aria-hidden="true"><ol></ol></div></div>`;
    const el = o.host.firstElementChild, ol = el.querySelector("ol"), cnt = el.querySelector("[data-c]"), tool = o.tool || o.source || "check", list = plan(d, tool);
    const say = document.createElement("p"); say.setAttribute("role", "status"); say.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"; say.textContent = `${d} wird geprüft.`; el.append(say);
    el.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
    let res = null, bad = null;
    const req = post({ step: "scan", domain: d, tool }).then((j) => (res = j), (e) => (bad = e));
    const row = (a, b, t) => { const li = document.createElement("li"); li.innerHTML = `<i>${esc(a)}</i><b>${esc(b)}</b><em>${esc(t)}</em>`; ol.append(li); while (ol.children.length > 14) ol.firstElementChild.remove(); return li; };
    const ok = (li, t) => { li.classList.add("ok"); li.lastElementChild.textContent = t; };
    await Promise.race([document.fonts?.load("600 40px Inter") ?? 0, sleep(400)]).catch(() => 0);
    const S = scene(el.querySelector("canvas"), still, d, list.length, nodesOf(tool)), open = [];
    await sleep(850 * sp);
    const settle = async (gap) => { while (open.length) { const [li, k] = open.shift(); ok(li, (k && res.facts?.[k]) || "Antwort"); if (gap) await sleep(rnd(8, gap)); } };
    for (let i = 0; i < list.length; i++) {
      const [node, kind, q, wait, key] = list[i];
      cnt.textContent = `Abfrage ${i + 1} von ${list.length}`;
      S.ask(node); open.push([row(kind, q, "läuft"), key]);
      await sleep(wait * rnd(.75, 1.35) * sp);
      if (bad) break;
      if (res && open.length > 1) { const keep = open.pop(); await settle(0); open.push(keep); }
    }
    if (!res && !bad) { cnt.textContent = "Warte auf Antworten"; while (!res && !bad) { S.idle(); await sleep(rnd(160, 420)); } }
    await req;
    if (bad) { S.stop = true; o.host.innerHTML = ""; o.onFail(bad.message); return; }
    await settle(28);
    // neutral lines from the server about what the module found (counts, names of sources), never a grade or a finding
    for (const line of (Array.isArray(res.facts?.extra) ? res.facts.extra : []).slice(0, 6)) { ok(row("Fund", String(line).slice(0, 120), ""), "notiert"); await sleep(rnd(160, 340) * sp); }
    // comparison with the rules, in bursts: some take longer, several run at once
    const rules = res.facts?.rules || [], n = rules.length; S.plan(n);
    const order = rules.map((_, i) => i).sort(() => Math.random() - .5); let fin = 0, next = 0;
    cnt.textContent = `Abgleich 0 von ${n}`; await sleep(620 * sp);
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (next < n) {
        const i = order[next++], k = S.lines[i]; k.st = 1; const li = row("Abgleich", rules[i], "rechnet");
        await sleep((Math.random() < .2 ? rnd(700, 1300) : rnd(110, 420)) * sp);
        S.set(i); ok(li, "fertig"); cnt.textContent = `Abgleich ${++fin} von ${n}`;
      }
    }));
    await sleep(420 * sp);
    await sleep(500 * sp); cnt.textContent = "Fertig"; el.classList.add("end");
    const own = tool === "darkweb-scan";
    const f = document.createElement("form"); f.className = "sx-m"; f.noValidate = true; f.dataset.own = "";
    f.innerHTML = `<h3>Ihr Bericht ist fertig.</h3><p>Wohin dürfen wir den Sicherheitsbericht für <b>${esc(res.domain)}</b> senden?</p><div class="sx-e capture"><input type="email" name="email" placeholder="${own ? `name@${esc(res.domain)}` : "name@firma.ch"}" autocomplete="email" maxlength="254" aria-label="E-Mail-Adresse"><button class="btn btn--p" type="submit">Bericht als PDF senden</button></div>${own ? `<p class="sx-s sx-own">Bitte eine Adresse Ihrer Domain angeben. Der Abgleich mit Datenlecks und Infostealer-Protokollen läuft erst dann, und das Ergebnis geht nur an <b>${esc(res.domain)}</b> selbst.</p>` : ""}<p class="sx-err" role="alert" hidden></p><label class="sx-c"><input type="checkbox" name="optin"><span>Ja, senden Sie mir zu meinem Ergebnis für ${esc(res.domain)} in den nächsten zwei Wochen zwei kurze E-Mails mit den nächsten Schritten. Ich kann mich jederzeit mit einem Klick abmelden.<small>Freiwillig. Den Bericht erhalten Sie auch ohne Häkchen.</small></span></label><p class="sx-s">Kostenlos, ohne Konto. Mehr in der <a href="/#datenschutz">Datenschutzerklärung</a>.</p>`;
    say.textContent = "Prüfung fertig. Bitte E-Mail-Adresse angeben."; el.append(f);
        setTimeout(() => { f.email.focus({ preventScroll: true }); el.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" }); }, still ? 0 : 750);
    f.addEventListener("submit", async (e) => {
      e.preventDefault(); e.stopPropagation();
      const err = f.querySelector(".sx-err"), btn = f.querySelector("button"), mail = f.email.value.trim(), no = (t) => { err.textContent = t; err.hidden = false; btn.disabled = false; btn.textContent = "Bericht als PDF senden"; f.email.focus(); };
      err.hidden = true;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return no("Bitte eine gültige E-Mail-Adresse eingeben.");
      if (own) { const md = mail.split("@").pop().toLowerCase(), dd = String(res.domain).toLowerCase(); if (md !== dd && !md.endsWith("." + dd) && !dd.endsWith("." + md)) return no(`Bitte eine Adresse Ihrer Domain angeben, zum Beispiel name@${dd}.`); }
      btn.disabled = true; btn.textContent = "Wird gesendet";
      try { await post({ step: "send", id: res.id, email: mail, source: tool, tips: f.optin.checked }); } catch (x) { return no(x.message); }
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
