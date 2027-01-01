(()=>{var of="nox-accent",lf=[["pastell","Pastell"],["signal","Signal"],["blau","Nox Blau"]],Kd=n=>lf.some(([e])=>e===n),nf=()=>document.documentElement.dataset.accent||"pastell";function sf(n){let e=2166136261;for(let t of String(n||"").toLowerCase().trim())e=Math.imul(e^t.codePointAt(0),16777619);return(e>>>0)%6+1}var Vv={neu:"new",new:"new",offen:"warn",in_pruefung:"info","in pr\xFCfung":"info",gespraech:"info",gespr\u00E4ch:"info",angenommen:"ok",zusage:"ok",bezahlt:"ok",beantwortet:"ok",erledigt:"ok",abgesagt:"bad",absage:"bad",\u00FCberf\u00E4llig:"bad",ueberfaellig:"bad",versendet:"info"};function rf(n){!n||!n.querySelectorAll||(n.querySelectorAll(".tag:not([data-c]),.av-mono:not([data-c]),[data-cat]:not([data-c])").forEach(e=>{e.dataset.c=sf(e.dataset.cat||e.textContent)}),n.querySelectorAll(".tl-bar:not(.gap):not([data-c])").forEach(e=>{e.dataset.c=sf(e.dataset.id||e.textContent)}),n.querySelectorAll(".st-chip").forEach(e=>{let t=Vv[e.textContent.trim().toLowerCase()];t?e.dataset.s=t:delete e.dataset.s}))}function Gv(n){Kd(n)||(n="pastell"),document.documentElement.dataset.accent=n;try{localStorage.setItem(of,n)}catch{}document.querySelectorAll("[data-acc-seg] [data-acc]").forEach(e=>{e.classList.toggle("on",e.dataset.acc===n),e.setAttribute("aria-pressed",e.dataset.acc===n)}),dispatchEvent(new CustomEvent("nox-accent",{detail:n}))}var af=!1;function Wv(){if(af)return;af=!0;let n=new URLSearchParams(location.search).get("accent");if(!Kd(n))try{n=localStorage.getItem(of)}catch{n=null}document.documentElement.dataset.accent=Kd(n)?n:"pastell",new MutationObserver(e=>{let t=new Set;for(let i of e)if(i.addedNodes.length){let s=i.target.parentElement||i.target;t.has(s)||(t.add(s),rf(s))}}).observe(document.documentElement,{childList:!0,subtree:!0}),document.body&&rf(document.body)}var cf=()=>`<div class="seg acc-seg" data-acc-seg role="group" aria-label="Farbvariante">${lf.map(([n,e])=>`<button type="button" data-acc="${n}" class="${nf()===n?"on":""}" aria-pressed="${nf()===n}"><i class="acc-sw acc-sw-${n}"></i>${e}</button>`).join("")}</div>`;function df(n=document){n.querySelectorAll("[data-acc-seg]").forEach(e=>{e.dataset.bound||(e.dataset.bound="1",e.addEventListener("click",t=>{let i=t.target.closest("[data-acc]");i&&Gv(i.dataset.acc)}))})}Wv();var pf=[["firmen","Firmen","factory"]],Jd={A:"#1a7543",B:"#44751a",C:"#8a6203",D:"#a65014",E:"#b5411a",F:"#b8261b"},Ea=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",Go=[["lead","Lead","st-info"],["kunde","Kunde","st-ok"],["inaktiv","Inaktiv","st-off"]];var ff=n=>{let e=Go.find(t=>t[0]===n)||Go[0];return`<span class="crm-st ${e[2]}" data-s="${e[0]}">${e[1]}</span>`},qv={rechnung:"Rechnung",offerte:"Offerte",vertrag:"Vertrag",bericht:"Bericht",mahnung:"Mahnung"},Xv={entwurf:"Entwurf",versendet:"Versendet",bezahlt:"Bezahlt",offen:"Offen",angenommen:"Angenommen",abgelehnt:"Abgelehnt"},gr=n=>(+n||0).toLocaleString("de-CH",{minimumFractionDigits:2,maximumFractionDigits:2}),Wo=n=>Math.round(+n||0).toLocaleString("de-CH"),qo=n=>String(n||"").trim().toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/.*$/,""),Ps=n=>{if(!n||n.ok===!1){let e=new Error(n?.error||"server");throw e.code=n?.error||"server",e}return n},Xo={manuell:["Manuell",""],check:["Schnell-Check","1"],bericht:["Bericht","4"],kontakt:["Kontakt","2"],tool:["Pr\xFCftool","6"]},Qd=n=>{let e=Xo[n]||Xo.manuell;return`<span class="crm-src"${e[1]?` data-c="${e[1]}"`:""}>${e[0]}</span>`},Yv=7*864e5,xr=n=>n.first_seen_at||(n.source&&n.source!=="manuell"?n.created_at:null),Vo=n=>n.status==="lead"&&!!xr(n)&&Date.now()-Date.parse(xr(n))<Yv,hf=n=>n>=60?"hot":n>=30?"warm":"cold",Kv={hot:"heiss",warm:"warm",cold:"kalt"},mf=(n,e)=>{let t=Math.max(0,Math.min(100,Math.round(+n||0)));return`<span class="crm-ls${e?" crm-ls--w":""}" data-h="${hf(t)}" title="Lead-Score ${t} von 100 \xB7 ${Kv[hf(t)]}"><i style="--v:${t}%"></i><b>${t}</b></span>`},Zv=/@(gmail|googlemail|gmx|web|bluewin|hotmail|outlook|live|msn|icloud|me|mac|yahoo|ymail|hispeed|sunrise|swissonline|proton|protonmail|aol|t-online|freenet|posteo|mail|yandex|zoho|tutanota|tuta|orange|free|a1|aon|chello)\.[a-z.]+$/i;function gf(n){let e=Array.isArray(n.signals)?n.signals:[],t=r=>e.some(a=>a.t===r),i=e.map(r=>r.grade).filter(Boolean),s=[];return i.some(r=>"DEF".includes(r))?s.push(["Schwache Note (D\u2013F)",20]):i.includes("C")&&s.push(["Mittlere Note (C)",10]),n.email&&!Zv.test(n.email)&&s.push(["Firmen-Adresse statt Gratis-Mail",15]),t("bericht")&&s.push(["Bericht angefordert und best\xE4tigt",30]),t("kontakt")&&s.push(["\xDCber das Kontaktformular gemeldet",40]),e.filter(r=>r.t==="check").length>=2&&s.push(["Mehrere Checks",10]),s}var jv={check:["Schnell-Check","rating"],bericht:["Bericht","report"],kontakt:["Kontaktformular","mail"],tool:["Pr\xFCftool","search"]},Zd=(n,e)=>n?`<span class="grade crm-g" style="color:${Jd[n]||"#666"}" title="${e?`Letzte Note ${n} \xB7 ${e} Punkte`:`Letzte Note ${n}`}">${n}</span>`:"",Xt={q:"",st:"",fresh:!1,list:null};async function vf(n,e){let t=n.split("/");return t.length<=2?Jv(e):jd(decodeURIComponent(t[2]),e)}async function Jv(n){let{view:e,api:t,esc:i,glyph:s,ic:r,n0:a,head:o}=n;e.innerHTML=o("Kunden \xB7 Firmen und Kontakte","Firmen")+'<div class="ld">Firmen werden geladen \u2026</div>';let d,l=[];try{d=Ps(await t("crm_list")).customers||[]}catch(x){e.innerHTML=o("Kunden \xB7 Firmen und Kontakte","Firmen")+xf(x);return}try{l=Ps(await t("checks")).checks||[]}catch{}Xt.list=d;let c=x=>d.filter(b=>b.status===x).length,h=d.filter(Vo).length,u=d.reduce((x,b)=>x+(+b.stats?.revenue_chf||0),0),m=new Set(d.map(x=>qo(x.domain)).filter(Boolean)),v=[];for(let x of l){let b=qo(x.domain);!b||m.has(b)||v.some(_=>_.domain===b)||v.push({domain:b,email:x.lead_email||"",score:x.score,grade:x.grade||Ea(x.score),at:x.created_at,lead:!!x.lead_email})}v.sort((x,b)=>b.lead-x.lead),e.innerHTML=o("Kunden \xB7 Firmen und Kontakte","Firmen",`<span class="chipd">${s("factory","gi")}${a(d.length)} ${d.length===1?"Firma":"Firmen"}</span><a class="btn btn--p" href="#kunden/firmen/neu">${r("plus")}Firma erfassen</a>`)+`<div class="crm-kpis">
        ${Yi("Kunden",a(c("kunde")),"mit Auftrag","ok")}
        ${Yi("Leads",a(c("lead")),h?`${a(h)} neu \xB7 7 Tage`:"keine neuen in 7 Tagen","info")}
        ${Yi("Inaktiv",a(c("inaktiv")),"ruhend","off")}
        ${Yi("Umsatz",Wo(u),"CHF, alle Firmen","")}
      </div>
      <section class="t crm-list">
        <div class="crm-bar">
          <label class="crm-search">${r("search")}<input id="crmQ" type="search" placeholder="Firma, Domain oder Kontakt suchen" value="${i(Xt.q)}" autocomplete="off" aria-label="Firmen durchsuchen"></label>
          <div class="crm-chips" role="group" aria-label="Nach Status filtern">
            ${[["","Alle",d.length],...Go.map(([x,b])=>[x,b,c(x)])].map(([x,b,_])=>`<button type="button" class="crm-chip${Xt.st===x?" on":""}" data-st="${x}" aria-pressed="${Xt.st===x}">${x?`<i class="crm-dot" data-s="${x}"></i>`:""}${b}<em>${_}</em></button>`).join("")}
            <button type="button" class="crm-chip crm-chip--fresh${Xt.fresh?" on":""}" data-fresh aria-pressed="${Xt.fresh}"><i class="crm-dot crm-dot--fresh"></i>Neue Leads \xB7 7 Tage<em>${h}</em></button>
          </div>
        </div>
        <div id="crmRows"></div>
      </section>
      ${v.length?`<section class="t crm-sugg"><header class="t-h"><span class="t-l">${s("flag","gi")}Aus Lead \xFCbernehmen</span><span class="sub">Domains aus den Schnell-Checks, die noch keine Firma sind</span></header>
        <div class="crm-sg">${v.slice(0,8).map(x=>`<div class="crm-sgi"><div class="crm-sgd">${Zd(x.grade,x.score)}<div><b>${i(x.domain)}</b><span>${x.email?i(x.email):"ohne E-Mail"} \xB7 ${n.dLong(x.at)}</span></div></div><button type="button" class="btn btn--w btn--s" data-take="${i(x.domain)}" data-mail="${i(x.email)}">${r("plus")}\xDCbernehmen</button></div>`).join("")}</div></section>`:""}`;let g=()=>{let x=Xt.q.trim().toLowerCase(),b=d.filter(E=>(!Xt.st||E.status===Xt.st)&&(!Xt.fresh||Vo(E))&&(!x||[E.name,E.domain,E.contact_name,E.email].join(" ").toLowerCase().includes(x))).sort(Xt.fresh?(E,M)=>(+M.lead_score||0)-(+E.lead_score||0)||Date.parse(xr(M))-Date.parse(xr(E)):(E,M)=>Date.parse(M.last_signal_at||M.stats?.last_activity||M.created_at||0)-Date.parse(E.last_signal_at||E.stats?.last_activity||E.created_at||0)),_=e.querySelector("#crmRows");if(!d.length){_.innerHTML=Ai("Noch keine Firmen erfasst.","Erfassen Sie die erste Firma oder \xFCbernehmen Sie einen Lead aus den Schnell-Checks.");return}if(!b.length){_.innerHTML=Xt.fresh?Ai("Keine neuen Leads in den letzten 7 Tagen.","Leads aus Schnell-Check, Bericht und Kontaktformular erscheinen hier automatisch."):Ai("Keine Firma passt zur Suche.","Suche oder Filter anpassen.");return}_.innerHTML=`<div class="scroll"><table class="tbl crm-tbl"><thead><tr><th>Firma</th><th>Domain</th><th>Kontakt</th><th>Status</th><th>Quelle</th><th>Lead-Score</th><th class="r">Checks</th><th class="r">Offene Nachr.</th><th class="r">Umsatz CHF</th><th>Letzte Aktivit\xE4t</th><th></th></tr></thead><tbody>${b.map(E=>{let M=E.stats||{};return`<tr class="cl" data-id="${i(E.id)}"><td class="w"><span class="crm-nm"><span class="crm-mono">${i(Qv(E.name))}</span>${i(E.name)}</span></td>
        <td data-l="Domain">${E.domain?`<span class="crm-dom">${Zd(M.last_grade,M.last_score)}${i(E.domain)}</span>`:'<span class="sub">\u2013</span>'}</td>
        <td data-l="Kontakt">${E.contact_name?i(E.contact_name):'<span class="sub">\u2013</span>'}</td>
        <td data-l="Status">${ff(E.status)}${Vo(E)?'<span class="crm-new">Neu</span>':""}</td>
        <td data-l="Quelle">${Qd(E.source)}</td>
        <td data-l="Lead-Score">${E.status==="lead"?mf(E.lead_score):'<span class="sub">\u2013</span>'}</td>
        <td data-l="Checks" class="r">${a(M.checks||0)}</td>
        <td data-l="Offene Nachr." class="r">${M.messages_open?`<span class="crm-open">${a(M.messages_open)}</span>`:"0"}</td>
        <td data-l="Umsatz CHF" class="r">${M.revenue_chf?Wo(M.revenue_chf):"\u2013"}</td>
        <td data-l="Aktivit\xE4t" style="white-space:nowrap">${E.last_signal_at||M.last_activity?ex([E.last_signal_at,M.last_activity].filter(Boolean).sort().pop(),n):'<span class="sub">\u2013</span>'}</td>
        <td class="r crm-go">${r("arrow")}</td></tr>`}).join("")}</tbody></table></div>`};g();let p=e.querySelector("#crmQ");p.addEventListener("input",()=>{Xt.q=p.value,g()}),e.querySelectorAll(".crm-chip[data-st]").forEach(x=>x.addEventListener("click",()=>{Xt.st=x.dataset.st,e.querySelectorAll(".crm-chip[data-st]").forEach(b=>{b.classList.toggle("on",b===x),b.setAttribute("aria-pressed",b===x)}),g()}));let f=e.querySelector("[data-fresh]");f.addEventListener("click",()=>{Xt.fresh=!Xt.fresh,f.classList.toggle("on",Xt.fresh),f.setAttribute("aria-pressed",Xt.fresh),g()}),e.querySelector("#crmRows").addEventListener("click",x=>{let b=x.target.closest("tr[data-id]");b&&n.go(`kunden/firmen/${encodeURIComponent(b.dataset.id)}`)}),e.querySelectorAll("[data-take]").forEach(x=>x.addEventListener("click",async()=>{x.disabled=!0;let b=x.dataset.take;try{let _=Ps(await t("crm_save",{customer:{name:b,domain:b,email:x.dataset.mail||"",status:"lead",source:"check",contact_name:"",phone:"",address:"",notes:""}}));n.toast(`${b} als Lead \xFCbernommen`),n.go(`kunden/firmen/${encodeURIComponent(_.customer.id)}`)}catch{x.disabled=!1,n.toast("Das hat nicht geklappt")}}))}async function jd(n,e){let{view:t,api:i,esc:s,ic:r,glyph:a,n0:o,head:d,dLong:l}=e;if(n==="neu")return uf(e,{status:"lead"},!0);t.innerHTML=d("Kunden \xB7 Firma","\u2026")+'<div class="ld">Firma wird geladen \u2026</div>';let c;try{c=Ps(await i("crm_get",{id:n}))}catch(A){t.innerHTML=d("Kunden \xB7 Firma","Nicht gefunden")+(A.code==="invalid"?Ai("Diese Firma gibt es nicht (mehr).",'<a class="ulink" href="#kunden/firmen">Zur Liste</a>'):xf(A));return}let h=c.customer,u=(c.checks||[]).slice().sort((A,I)=>Date.parse(A.created_at)-Date.parse(I.created_at)),m=c.messages||[],v=c.documents||[],g=c.finance||[],p=(Array.isArray(h.signals)?h.signals:[]).slice().sort((A,I)=>Date.parse(I.at||0)-Date.parse(A.at||0)),f=u[u.length-1],x=f?f.grade||Ea(f.score):"",b=g.filter(A=>A.kind!=="ausgabe"&&A.kind!=="expense").reduce((A,I)=>A+(+I.amount_chf||0),0),_=g.filter(A=>A.kind==="ausgabe"||A.kind==="expense").reduce((A,I)=>A+(+I.amount_chf||0),0),E=g.filter(A=>A.status==="offen"&&A.kind!=="ausgabe"&&A.kind!=="expense").reduce((A,I)=>A+(+I.amount_chf||0),0),M=m.filter(A=>(A.status||"neu")==="neu").length,R=h.email?`mailto:${encodeURIComponent(h.email)}`:"#kunden/nachrichten",P=`#dokumente/doc/neu?kind=offerte&customer=${encodeURIComponent(h.id)}`;t.innerHTML=`<div class="phead crm-head"><div><div class="ey"><i></i><a href="#kunden/firmen" class="crm-back">Firmen</a> \xB7 ${h.domain?s(h.domain):"ohne Domain"}</div><h1>${s(h.name)}</h1><div class="crm-meta">${ff(h.status)}${Qd(h.source)}${x?`<span class="crm-mchip">${Zd(x,f.score)}Letzte Note ${x} \xB7 ${o(f.score)} Punkte</span>`:""}<span class="crm-mchip">${a("cal","gi")}Seit ${h.created_at?l(h.created_at):"\u2013"}</span></div></div>
      <div class="ctrl"><button type="button" class="btn btn--w" id="crmEdit">${r("pen")}Bearbeiten</button><a class="btn btn--w" href="${P}">${r("doc")}Dokument erstellen</a><a class="btn btn--p" href="${R}">${r("mail")}Nachricht</a><button type="button" class="ib ib-d" id="crmDel" title="Firma l\xF6schen" aria-label="Firma l\xF6schen">${r("trash")}</button></div></div>
    <div class="crm-top">
      <section class="t crm-facts"><header class="t-h"><span class="t-l">${a("users","gi")}Kontakt</span></header>
        <dl class="crm-dl">
          ${vr("Kontaktperson",h.contact_name?s(h.contact_name):"")}
          ${vr("E-Mail",h.email?`<a href="mailto:${s(h.email)}">${s(h.email)}</a>`:"")}
          ${vr("Telefon",h.phone?`<a href="tel:${s(h.phone.replace(/\s+/g,""))}">${s(h.phone)}</a>`:"")}
          ${vr("Adresse",h.address?s(h.address).replace(/\n/g,"<br>"):"")}
          ${vr("Domain",h.domain?`<a href="https://${s(qo(h.domain))}" target="_blank" rel="noopener">${s(h.domain)}</a>`:"")}
          ${vr("Erfasst",h.created_at?l(h.created_at):"")}
        </dl>${tx(h,e)}</section>
      <div class="crm-nums">
        ${Yi("Checks",o(u.length),x?`letzte Note ${x}`:"noch keine","info")}
        ${Yi("Nachrichten",o(m.length),M?`${o(M)} offen`:"alles beantwortet",M?"warn":"")}
        ${Yi("Dokumente",o(v.length),v.length?`${o(v.filter(A=>A.status==="entwurf").length)} Entw\xFCrfe`:"noch keine","")}
        ${Yi("Umsatz",Wo(b),E?`CHF \xB7 ${Wo(E)} offen`:"CHF","ok")}
      </div>
    </div>
    <section class="t crm-tabs">
      <div class="crm-tabbar" role="tablist">${[...p.length?[["verlauf","Verlauf",p.length]]:[],["checks","Checks",u.length],["nachrichten","Nachrichten",m.length],["dokumente","Dokumente",v.length],["finanzen","Finanzen",g.length],["notizen","Notizen",h.notes?1:0]].map(([A,I,q],H)=>`<button type="button" role="tab" class="crm-tab${H?"":" on"}" data-tab="${A}" aria-selected="${!H}">${I}${A!=="notizen"?`<em>${q}</em>`:""}</button>`).join("")}</div>
      ${p.length?`<div class="crm-pane" data-pane="verlauf"><ol class="crm-sig">${p.map(A=>{let I=jv[A.t]||[A.t,"flag"];return`<li class="crm-sigi"><span class="crm-sigic" ${Xo[A.t]?.[1]?`data-c="${Xo[A.t][1]}"`:""}>${a(I[1],"gi")}</span><span class="crm-sigt"><b>${s(I[0])}</b><span>${s(A.text||"")}${A.grade?` \xB7 Note ${s(A.grade)}${A.score!=null?` (${o(A.score)})`:""}`:""}</span></span><time>${A.at?l(A.at):"\u2013"}</time></li>`}).join("")}</ol></div>`:""}
      <div class="crm-pane" data-pane="checks"${p.length?" hidden":""}>${u.length?`<div class="crm-chart" id="crmChart"></div><div class="scroll"><table class="tbl"><thead><tr><th>Zeitpunkt</th><th>Domain</th><th>Note</th><th class="r">Punkte</th><th></th></tr></thead><tbody>${u.slice().reverse().map(A=>{let I=A.grade||Ea(A.score);return`<tr><td style="white-space:nowrap">${l(A.created_at)}</td><td class="w">${s(A.domain)}</td><td><span class="grade" style="color:${Jd[I]||"#666"}">${I}</span></td><td class="r">${o(A.score)}</td><td class="r"><a class="t-go" style="display:inline-grid" href="../#ergebnis/${encodeURIComponent(A.id)}" target="_blank" rel="noopener" aria-label="Ergebnis \xF6ffnen">${r("arrow")}</a></td></tr>`}).join("")}</tbody></table></div>`:Ai("Noch keine Checks f\xFCr diese Domain.",h.domain?`Sobald jemand ${s(h.domain)} auf noxsecure.com pr\xFCft, erscheint es hier.`:"Hinterlegen Sie eine Domain, dann erscheinen hier die Schnell-Checks.")}</div>
      <div class="crm-pane" data-pane="nachrichten" hidden>${m.length?`<div class="crm-rows">${m.map(A=>`<a class="crm-row" href="#kunden/nachrichten"><span class="crm-ri">${r("mail")}</span><span><b>${s(A.topic||"Nachricht")}</b><span>${l(A.created_at)}</span></span><span class="crm-msg-st" data-s="${s(A.status||"neu")}">${s(nx(A.status))}</span></a>`).join("")}</div>`:Ai("Keine Nachrichten von dieser Firma.",h.email?`Nachrichten von ${s(h.email)} \xFCber das Kontaktformular erscheinen hier.`:"")}</div>
      <div class="crm-pane" data-pane="dokumente" hidden>${v.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Dokument</th><th>Nummer</th><th>Status</th><th>Datum</th><th class="r">Betrag CHF</th><th></th></tr></thead><tbody>${v.map(A=>`<tr class="cl" data-doc="${s(A.id)}"><td class="w">${s(qv[A.kind]||A.kind)}</td><td>${s(A.number||"\u2013")}</td><td><span class="crm-doc-st" data-s="${s(A.status)}">${s(Xv[A.status]||A.status)}</span></td><td style="white-space:nowrap">${l(A.created_at)}</td><td class="r">${A.total_chf!=null?gr(A.total_chf):"\u2013"}</td><td class="r crm-go">${r("arrow")}</td></tr>`).join("")}</tbody></table></div>`:Ai("Noch keine Dokumente.",`<a class="ulink" href="${P}">Offerte erstellen</a>`)}<div class="crm-pane-acts"><a class="btn btn--w btn--s" href="${P}">${r("plus")}Offerte</a><a class="btn btn--w btn--s" href="#dokumente/doc/neu?kind=rechnung&customer=${encodeURIComponent(h.id)}">${r("plus")}Rechnung</a><a class="btn btn--w btn--s" href="#dokumente/doc/neu?kind=vertrag&customer=${encodeURIComponent(h.id)}">${r("plus")}Vertrag</a></div></div>
      <div class="crm-pane" data-pane="finanzen" hidden>${g.length?`<div class="crm-finsum"><div><span>Einnahmen</span><b class="pos">${gr(b)}</b></div><div><span>Ausgaben</span><b>${gr(_)}</b></div><div><span>Offen</span><b class="${E?"warn":""}">${gr(E)}</b></div><div><span>Saldo</span><b>${gr(b-_)}</b></div></div><div class="scroll"><table class="tbl"><thead><tr><th>Datum</th><th>Beschreibung</th><th>Art</th><th>Status</th><th class="r">CHF</th></tr></thead><tbody>${g.slice().sort((A,I)=>String(I.date).localeCompare(String(A.date))).map(A=>{let I=A.kind==="ausgabe"||A.kind==="expense";return`<tr><td style="white-space:nowrap">${A.date?l(A.date):"\u2013"}</td><td class="w">${s(A.description||"\u2013")}</td><td>${I?"Ausgabe":"Einnahme"}</td><td><span class="crm-doc-st" data-s="${s(A.status||"")}">${s(A.status==="offen"?"Offen":A.status==="bezahlt"?"Bezahlt":A.status||"\u2013")}</span></td><td class="r ${I?"":"pos"}">${I?"\u2212":""}${gr(A.amount_chf)}</td></tr>`}).join("")}</tbody></table></div>`:Ai("Noch keine Buchungen mit dieser Firma.","Einnahmen und Ausgaben aus Finanzen, die dieser Firma zugeordnet sind, erscheinen hier.")}</div>
      <div class="crm-pane" data-pane="notizen" hidden><form class="form crm-notes" id="crmNotes"><label><span class="lbl"><span>Notizen</span><span class="cnt" id="crmNc"></span></span><textarea name="notes" rows="9" maxlength="5000" placeholder="Gespr\xE4chsnotizen, n\xE4chste Schritte, Besonderheiten \u2026">${s(h.notes||"")}</textarea></label><div class="acts"><button class="btn btn--p" type="submit">Notizen speichern</button><span class="form-msg" id="crmNm" hidden></span></div></form></div>
    </section>`;let y=t.querySelector("#crmChart");if(y){let A=()=>{y.isConnected&&y.clientWidth&&(y.innerHTML=ix(u,y.clientWidth))};A();let I,q=()=>{if(!y.isConnected){removeEventListener("resize",q);return}clearTimeout(I),I=setTimeout(A,120)};addEventListener("resize",q)}t.querySelectorAll(".crm-tab").forEach(A=>A.addEventListener("click",()=>{t.querySelectorAll(".crm-tab").forEach(I=>{I.classList.toggle("on",I===A),I.setAttribute("aria-selected",I===A)}),t.querySelectorAll(".crm-pane").forEach(I=>I.hidden=I.dataset.pane!==A.dataset.tab)})),t.querySelectorAll("[data-doc]").forEach(A=>A.addEventListener("click",()=>e.go(`dokumente/doc/${encodeURIComponent(A.dataset.doc)}`))),t.querySelector("#crmEdit").addEventListener("click",()=>uf(e,h,!1));let w=t.querySelector("#crmDel");w.addEventListener("click",async()=>{if(!w.classList.contains("sure")){w.classList.add("sure"),w.title="Nochmals klicken zum L\xF6schen",e.toast("Nochmals klicken, um die Firma zu l\xF6schen"),setTimeout(()=>w.classList.remove("sure"),4e3);return}try{Ps(await i("crm_delete",{id:h.id})),e.toast(`${h.name} gel\xF6scht`),e.go("kunden/firmen")}catch{e.toast("L\xF6schen hat nicht geklappt")}});let k=t.querySelector("#crmNotes"),D=t.querySelector("#crmNc"),N=k.notes,U=()=>D.textContent=`${N.value.length} / 5000`;U(),N.addEventListener("input",U),k.addEventListener("submit",async A=>{A.preventDefault(),A.stopPropagation();let I=t.querySelector("#crmNm"),q=k.querySelector("button");q.disabled=!0;try{Ps(await i("crm_save",{customer:{...h,notes:N.value}})),h.notes=N.value,I.textContent="Gespeichert.",I.classList.remove("bad"),e.toast("Notizen gespeichert")}catch{I.textContent="Speichern hat nicht geklappt.",I.classList.add("bad")}I.hidden=!1,q.disabled=!1},!0)}function uf(n,e,t){let{view:i,api:s,esc:r,ic:a,head:o}=n;i.innerHTML=o(t?"Kunden \xB7 neue Firma":`Kunden \xB7 ${r(e.name)}`,t?"Firma erfassen":"Bearbeiten")+`<section class="t crm-edit"><form class="form" id="crmF" novalidate>
      <div class="crm-fg">
        <label class="crm-span">Firma *<input name="name" required maxlength="160" value="${r(e.name||"")}" placeholder="z. B. Beispiel Treuhand AG" autocomplete="organization"></label>
        <label>Domain<input name="domain" maxlength="200" value="${r(e.domain||"")}" placeholder="beispiel.ch" inputmode="url" autocomplete="off"></label>
        <label>Status<select name="status">${Go.map(([l,c])=>`<option value="${l}" ${e.status===l?"selected":""}>${c}</option>`).join("")}</select></label>
        <label>Kontaktperson<input name="contact_name" maxlength="120" value="${r(e.contact_name||"")}" placeholder="Vorname Nachname" autocomplete="off"></label>
        <label>E-Mail<input name="email" type="email" maxlength="254" value="${r(e.email||"")}" placeholder="name@firma.ch" autocomplete="off"></label>
        <label>Telefon<input name="phone" type="tel" maxlength="40" value="${r(e.phone||"")}" placeholder="+41 \u2026" autocomplete="off"></label>
        <label class="crm-span">Adresse<textarea name="address" rows="3" maxlength="400" placeholder="Strasse Nr.&#10;PLZ Ort">${r(e.address||"")}</textarea></label>
        <label class="crm-span">Notizen<textarea name="notes" rows="5" maxlength="5000" placeholder="Gespr\xE4chsnotizen, n\xE4chste Schritte \u2026">${r(e.notes||"")}</textarea></label>
      </div>
      <div class="acts"><button class="btn btn--p" type="submit">${a("check")}${t?"Firma erfassen":"Speichern"}</button><a class="btn btn--g" href="#kunden/firmen${t?"":"/"+encodeURIComponent(e.id)}" id="crmCancel">Abbrechen</a><span class="form-msg" id="crmFm" hidden></span></div>
    </form></section>`;let d=i.querySelector("#crmF");t||i.querySelector("#crmCancel").addEventListener("click",l=>{l.preventDefault(),jd(e.id,n)}),setTimeout(()=>d.name.focus({preventScroll:!0}),30),d.addEventListener("submit",async l=>{l.preventDefault(),l.stopPropagation();let c=i.querySelector("#crmFm"),h=(g,p=!0)=>{c.textContent=g,c.classList.toggle("bad",p),c.hidden=!1},u=g=>d[g].value.trim();if(!u("name")){h("Bitte einen Firmennamen eingeben."),d.name.focus();return}if(u("email")&&!/^\S+@\S+\.\S+$/.test(u("email"))){h("Die E-Mail-Adresse sieht nicht g\xFCltig aus."),d.email.focus();return}let m=d.querySelector("button[type=submit]");m.disabled=!0;let v={...t?{}:{id:e.id},name:u("name"),domain:qo(u("domain")),status:d.status.value,contact_name:u("contact_name"),email:u("email").toLowerCase(),phone:u("phone"),address:d.address.value.trim(),notes:d.notes.value.trim()};try{let g=Ps(await s("crm_save",{customer:v}));n.toast(t?"Firma erfasst":"Gespeichert"),n.go(`kunden/firmen/${encodeURIComponent(g.customer.id)}`),t||jd(g.customer.id,n)}catch(g){h(g.code==="invalid"?"Bitte die Angaben pr\xFCfen.":"Speichern hat nicht geklappt."),m.disabled=!1}},!0)}function Qv(n){return String(n||"").replace(/\b(AG|GmbH|SA|Sàrl|KG)\b/g,"").trim().split(/[\s.-]+/).filter(Boolean).map(e=>e[0]).slice(0,2).join("").toUpperCase()||"\u2013"}function ex(n,e){let t=(Date.now()-Date.parse(n))/6e4;return isFinite(t)?t<1?"gerade eben":t<60?`vor ${Math.round(t)} Min.`:t<1440?`vor ${Math.round(t/60)} Std.`:t<2880?"gestern":e.dLong(n):"\u2013"}function tx(n,e){if(n.status!=="lead"&&!n.lead_score&&(!n.source||n.source==="manuell"))return"";let t=gf(n),i=Math.round(+n.lead_score||0);return`<div class="crm-lead"><div class="crm-lead-h"><span>Lead-Score</span>${mf(i,!0)}</div>
    ${t.length?`<ul class="crm-why">${t.map(([s,r])=>`<li><span>${s}</span><b>+${r}</b></li>`).join("")}</ul>`:'<p class="sub">Noch keine Signale. Manuell erfasste Firmen starten bei 0.</p>'}
    <div class="crm-lead-f"><span>Quelle ${Qd(n.source)}</span>${xr(n)?`<span>Erster Kontakt ${e.dLong(xr(n))}</span>`:""}</div></div>`}var nx=n=>({neu:"Neu",beantwortet:"Beantwortet",erledigt:"Erledigt"})[n||"neu"]||n,Yi=(n,e,t,i)=>`<div class="crm-kpi" data-tone="${i}"><span>${n}</span><b>${e}</b><em>${t}</em></div>`,vr=(n,e)=>`<dt>${n}</dt><dd>${e||'<span class="sub">\u2013</span>'}</dd>`,Ai=(n,e="")=>`<div class="empty"><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,xf=n=>Ai("Das hat nicht geklappt.",n&&n.code==="invalid"?"Die Anfrage war ung\xFCltig.":"Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden.");function ix(n,e=640){let t=Math.max(260,Math.round(e)),i=150,s={l:34,r:12,t:10,b:22},r=n.map(g=>Date.parse(g.created_at)),a=Math.min(...r),o=Math.max(...r),d=Math.max(o-a,864e5),l=g=>s.l+(g-a)/d*(t-s.l-s.r)+(n.length===1?(t-s.l-s.r)/2:0),c=g=>s.t+(1-Math.max(0,Math.min(1e3,g))/1e3)*(i-s.t-s.b),h=n.map(g=>[l(Date.parse(g.created_at)),c(g.score),g]),u=h.map(([g,p],f)=>`${f?"L":"M"}${g.toFixed(1)} ${p.toFixed(1)}`).join(""),m=[0,500,700,900,1e3].map(g=>`<line x1="${s.l}" x2="${t-s.r}" y1="${c(g)}" y2="${c(g)}" class="gl${g===900?" a":""}"/><text x="${s.l-6}" y="${c(g)+3.5}" text-anchor="end">${g}</text>`).join(""),v=g=>new Date(g).toLocaleDateString("de-CH",{day:"numeric",month:"short"});return`<svg viewBox="0 0 ${t} ${i}" width="${t}" height="${i}" role="img" aria-label="Verlauf der Punkte">${m}<path d="${u}" class="ln"/>${h.map(([g,p,f])=>{let x=f.grade||Ea(f.score);return`<rect x="${(g-3.5).toFixed(1)}" y="${(p-3.5).toFixed(1)}" width="7" height="7" fill="${Jd[x]||"#666"}"><title>${v(Date.parse(f.created_at))}: ${x} \xB7 ${f.score}</title></rect>`}).join("")}<text x="${s.l}" y="${i-5}">${v(a)}</text><text x="${t-s.r}" y="${i-5}" text-anchor="end">${v(o)}</text></svg>`}function bf(n){let e=(n||[]).filter(Vo).sort((t,i)=>(+i.lead_score||0)-(+t.lead_score||0));return{fresh:e.length,leads:(n||[]).filter(t=>t.status==="lead").length,total:(n||[]).length,top:e[0]||null}}var sx=864e5,rx=Date.now(),jt=(n,e=0)=>new Date(rx-n*sx-e*36e5).toISOString(),ax=n=>jt(n).slice(0,10),Mn=[{id:"c1",name:"Beispiel Treuhand AG",domain:"beispiel-treuhand.ch",contact_name:"Anna Muster",email:"anna.muster@beispiel-treuhand.ch",phone:"+41 44 000 00 01",address:`Beispielstrasse 1
8000 Z\xFCrich`,status:"kunde",notes:"Monitor-Abo seit November. W\xFCnscht quartalsweise einen kurzen Bericht f\xFCr die Gesch\xE4ftsleitung.",created_at:jt(48)},{id:"c2",name:"Muster Bau GmbH",domain:"muster-bau.ch",contact_name:"Marco Beispiel",email:"it@muster-bau.ch",phone:"+41 41 000 00 02",address:`Werkhofweg 4
6300 Zug`,status:"kunde",notes:"HSTS-Befund beanstandet, nach R\xFCckfrage korrigiert.",created_at:jt(31)},{id:"c3",name:"Demo Praxis",domain:"demo-praxis.ch",contact_name:"Dr. Lea Demo",email:"info@demo-praxis.ch",phone:"",address:"",status:"lead",notes:"Hat den Vollbericht angefragt. Offerte geschickt, wartet auf Antwort.",created_at:jt(6)},{id:"c4",name:"Alpen Beispiel Hotel",domain:"alpen-beispiel.ch",contact_name:"",email:"reception@alpen-beispiel.ch",phone:"",address:"",status:"lead",notes:"",created_at:jt(3)},{id:"c5",name:"Muster Kanzlei",domain:"muster-kanzlei.at",contact_name:"Mag. Paul Muster",email:"office@muster-kanzlei.at",phone:"+43 1 000 00 05",address:`Musterplatz 5
1010 Wien`,status:"inaktiv",notes:"Projekt abgeschlossen, Kontakt im Fr\xFChling wieder aufnehmen.",created_at:jt(120)},{id:"c6",name:"Demo Schreinerei",domain:"demo-schreinerei.ch",contact_name:"Urs Demo",email:"urs@demo-schreinerei.ch",phone:"+41 31 000 00 06",address:`Holzgasse 6
3000 Bern`,status:"kunde",notes:"",created_at:jt(70)},{id:"c7",name:"beispiel-garage.ch",domain:"beispiel-garage.ch",contact_name:"",email:"werkstatt@beispiel-garage.ch",phone:"",address:"",status:"lead",notes:"",created_at:jt(0,2)},{id:"c8",name:"muster-architekten.ch",domain:"muster-architekten.ch",contact_name:"",email:"buero@muster-architekten.ch",phone:"",address:"",status:"lead",notes:"",created_at:jt(1,5)},{id:"c9",name:"Sandra Beispiel",domain:null,contact_name:"Sandra Beispiel",email:"sandra.beispiel@gmail.com",phone:"",address:"",status:"lead",notes:"",created_at:jt(2,1)},{id:"c10",name:"demo-zahnarzt.ch",domain:"demo-zahnarzt.ch",contact_name:"",email:"praxis@demo-zahnarzt.ch",phone:"",address:"",status:"lead",notes:"",created_at:jt(4,3)},{id:"c11",name:"beispiel-verein.ch",domain:"beispiel-verein.ch",contact_name:"",email:"praesident@gmx.ch",phone:"",address:"",status:"lead",notes:"",created_at:jt(5,7)}],ox={c3:[[6,4,"check","E",590,"Schnell-Check mit E-Mail"],[6,2,"bericht","E",590,"Bericht best\xE4tigt"],[6,1,"kontakt",null,null,"Anfrage"]],c4:[[3,3,"check","B",815,"Schnell-Check mit E-Mail"]],c7:[[0,3,"check","F",455,"Schnell-Check mit E-Mail"],[0,2,"bericht","F",455,"Bericht best\xE4tigt"],[0,2,"check","F",470,"Schnell-Check mit E-Mail"]],c8:[[1,6,"tool","D",640,"DMARC-Pr\xFCfung mit E-Mail"],[1,5,"bericht","D",640,"Bericht best\xE4tigt"]],c9:[[2,1,"kontakt",null,null,"Offerte f\xFCr unsere Webseite"]],c10:[[4,4,"check","C",735,"Schnell-Check mit E-Mail"]],c11:[[5,8,"check","E",520,"Schnell-Check mit E-Mail"],[5,7,"check","E",540,"Schnell-Check mit E-Mail"]]},lx={c3:"check",c4:"check",c7:"check",c8:"tool",c9:"kontakt",c10:"check",c11:"check"};Mn=Mn.map(n=>{let e=(ox[n.id]||[]).map(([i,s,r,a,o,d])=>({t:r,at:jt(i,s),...a?{grade:a,score:o}:{},text:d})),t={...n,source:lx[n.id]||"manuell",signals:e,first_seen_at:e.length?e[0].at:null,last_signal_at:e.length?e[e.length-1].at:null};return{...t,lead_score:Math.min(100,gf(t).reduce((i,s)=>i+s[1],0))}});var cx={c1:{checks:[[44,712],[30,781],[15,836],[2,884]],messages:[[20,"Frage zum Angebot","beantwortet"],[1,"Bericht f\xFCr die GL","neu"]],documents:[["offerte","OF-2026-004","angenommen",1200,46],["rechnung","RE-2026-007","bezahlt",1200,40],["rechnung","RE-2026-011","offen",290,5]],finance:[[40,"einnahme",1200,"Vollbericht und Monitor (Jahr)","bezahlt"],[5,"einnahme",290,"Begleitete Pr\xFCfung","offen"]]},c2:{checks:[[30,640],[20,702],[7,760]],messages:[[7,"Befund beanstanden","beantwortet"]],documents:[["rechnung","RE-2026-009","bezahlt",690,18]],finance:[[18,"einnahme",690,"Vollbericht","bezahlt"],[18,"ausgabe",40,"Zusatzpr\xFCfung Fremdanbieter","bezahlt"]]},c3:{checks:[[6,590]],messages:[[6,"Anfrage","neu"]],documents:[["offerte","OF-2026-012","versendet",690,4]],finance:[]},c4:{checks:[[3,815]],messages:[],documents:[],finance:[]},c5:{checks:[[118,655],[90,744]],messages:[[100,"Lieferanten-Programm","erledigt"]],documents:[["vertrag","VE-2026-001","abgelaufen",2400,110]],finance:[[105,"einnahme",2400,"Lieferanten-Programm (Pilot)","bezahlt"]]},c6:{checks:[[68,802],[40,845],[9,912]],messages:[],documents:[["rechnung","RE-2026-010","bezahlt",890,9]],finance:[[9,"einnahme",890,"Monitor (Jahr)","bezahlt"]]},c7:{checks:[[.12,455],[.08,470]],messages:[],documents:[],finance:[]},c8:{checks:[[1.2,640]],messages:[],documents:[],finance:[]},c9:{checks:[],messages:[[2,"Offerte f\xFCr unsere Webseite","neu"]],documents:[],finance:[]},c10:{checks:[[4.1,735]],messages:[],documents:[],finance:[]},c11:{checks:[[5.3,520],[5.3,540]],messages:[],documents:[],finance:[]}};function _f(n){let e=cx[n.id]||{checks:[],messages:[],documents:[],finance:[]};return{checks:e.checks.map(([t,i],s)=>({id:`demo-${n.id}-${s}`,domain:n.domain,score:i,grade:Ea(i),created_at:jt(t,3)})),messages:e.messages.map(([t,i,s],r)=>({id:`m-${n.id}-${r}`,created_at:jt(t,2),topic:i,status:s})),documents:e.documents.map(([t,i,s,r,a],o)=>({id:`d-${n.id}-${o}`,kind:t,number:i,status:s,total_chf:r,created_at:jt(a)})),finance:e.finance.map(([t,i,s,r,a],o)=>({id:`f-${n.id}-${o}`,date:ax(t),kind:i,amount_chf:s,description:r,status:a,customer_id:n.id}))}}function dx(n){let e=_f(n),t=e.checks[e.checks.length-1],i=[n.created_at,...e.checks.map(s=>s.created_at),...e.messages.map(s=>s.created_at),...e.documents.map(s=>s.created_at)].filter(Boolean).sort();return{checks:e.checks.length,last_grade:t?t.grade:null,last_score:t?t.score:null,messages_open:e.messages.filter(s=>s.status==="neu").length,documents:e.documents.length,revenue_chf:e.finance.filter(s=>s.kind==="einnahme").reduce((s,r)=>s+r.amount_chf,0),last_activity:i[i.length-1]||null}}var yf={async crm_list(){return{ok:!0,customers:Mn.map(n=>({...n,stats:dx(n)}))}},async crm_get(n){let e=Mn.find(t=>t.id===n.id);return e?{ok:!0,customer:e,..._f(e)}:{ok:!1,error:"invalid"}},async crm_save(n){let e=n.customer||{};if(!String(e.name||"").trim())return{ok:!1,error:"invalid"};if(e.id&&Mn.some(i=>i.id===e.id)){let{source:i,lead_score:s,signals:r,first_seen_at:a,last_signal_at:o,...d}=e;return Mn=Mn.map(l=>l.id===e.id?{...l,...d}:l),{ok:!0,customer:Mn.find(l=>l.id===e.id)}}let t={contact_name:"",email:"",phone:"",address:"",notes:"",status:"lead",source:"manuell",lead_score:0,signals:[],first_seen_at:null,last_signal_at:null,...e,id:`c${Date.now().toString(36)}`,created_at:new Date().toISOString()};return Mn=[t,...Mn],{ok:!0,customer:t}},async crm_delete(n){let e=Mn.length;return Mn=Mn.filter(t=>t.id!==n.id),Mn.length<e?{ok:!0}:{ok:!1,error:"invalid"}}};var Sf={key:"finanzen",label:"Finanzen",icon:"bank",items:[["einnahmen","Einnahmen","rating"],["ausgaben","Ausgaben","box"],["rechnungen","Rechnungen","report"]]},Ef={einnahme:["Bericht","Monitor-Abo","Lieferanten-Programm","Begleitete Pr\xFCfung","Beratung","Anderes"],ausgabe:["Software und Dienste","Domain und E-Mail","Bilder und Medien","Werbung","Weiterbildung","Hardware","Geb\xFChren","Anderes"]},Yo=["Jan","Feb","M\xE4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],ux=["#dbe8fb","#fbe0dc","#fdf0c8","#d6f1e3","#f6dcf1","#e6e0f8"],px=["#3b6fd4","#d0473b","#b98a00","#1d8a4e","#b0459c","#6a55c9"],En=(n,e=document)=>e.querySelector(n),ka=(n,e=document)=>[...e.querySelectorAll(n)],$t=(n,e=2)=>(+n||0).toLocaleString("de-CH",{minimumFractionDigits:e,maximumFractionDigits:e}),th=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Ds=864e5,ui=n=>{let[e,t,i]=String(n||"").slice(0,10).split("-").map(Number);return new Date(e,(t||1)-1,i||1)},pi=()=>{let n=new Date;return n.setHours(0,0,0,0),n},Aa=n=>`var(--c${n%6+1}, ${px[n%6]})`,fx=n=>`var(--c${n%6+1}s, ${ux[n%6]})`;function jo(n){let{esc:e,glyph:t,ic:i}=n,s=n.head||((c,h,u="")=>`<div class="phead"><div><div class="ey"><i></i>${c}</div><h1>${h}</h1></div><div class="ctrl">${u}</div></div>`),r=n.hubTitle||((c,h,u,m="")=>`<div class="phead hubh"><div><div class="ey"><i></i>${c}</div><h1>${h} <span>${u}</span></h1></div><div class="ctrl">${m}</div></div>`),a=n.hubTile||(({href:c,icon:h,title:u,desc:m,value:v="",unit:g="",viz:p="",foot:f=""})=>`<a class="hub" href="${c}"><div class="hub-top"><span class="hub-ic">${t(h,"gi")}</span><span class="hub-go">${i("arrow")}</span></div><h3>${u}</h3><p>${m}</p><div class="hub-v">${v!==""?`<b>${v}</b><span>${g}</span>`:""}</div><div class="hub-viz">${p}</div><div class="hub-f">${f}</div></a>`);return{esc:e,glyph:t,ic:i,head:s,hubTitle:r,hubTile:a,tile:(c,h,u,{cls:m="",go:v="",right:g=""}={})=>`<section class="t ${m}"><header class="t-h"><span class="t-l">${t(h,"gi")}${c}</span>${g}${v?`<a class="t-go" href="#${v}" aria-label="${c} \xF6ffnen">${i("arrow")}</a>`:""}</header>${u}</section>`,empty:(c,h="")=>`<div class="empty"><b>${c}</b>${h?`<span>${h}</span>`:""}</div>`,fail:c=>`<div class="empty"><b>Das hat nicht geklappt.</b><span>${c&&c.code==="forbidden"?"Daf\xFCr fehlt die Berechtigung.":"Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden."}</span></div>`}}var Tt=pi().getFullYear(),Ls={year:0,entries:null},Sn={period:"jahr",cat:"",status:""};async function Jo(n,e=!1){if(!e&&Ls.entries&&Ls.year===Tt)return Ls.entries;let t=await n.api("fin_list",{year:Tt});return Ls={year:Tt,entries:(t.entries||[]).map(ih)},Ls.entries}var ih=n=>({...n,amount_chf:+n.amount_chf||0}),Qo=n=>n.kind==="einnahme"&&(n.document_id||n.due_date);function Ca(n){return n.status==="bezahlt"?["bezahlt","Bezahlt","st-ok"]:n.due_date&&ui(n.due_date)<pi()?["ueberfaellig","\xDCberf\xE4llig","st-bad"]:["offen","Offen","st-warn"]}var nh=(n,e)=>`<span class="fin-st ${n}">${e}</span>`,Ko=n=>Qo(n)?Ca(n):n.status==="bezahlt"?["bezahlt","Bezahlt","st-ok"]:["offen","Offen","st-warn"];function mx(n,e){let t=ui(n.date),i=pi();return e==="monat"?t.getFullYear()===i.getFullYear()&&t.getMonth()===i.getMonth():e==="quartal"?t.getFullYear()===i.getFullYear()&&Math.floor(t.getMonth()/3)===Math.floor(i.getMonth()/3):t.getFullYear()===Tt}var ki=n=>n.reduce((e,t)=>e+t.amount_chf,0);async function Tf(n,e){let t=n.split("/");return t[1]==="eintrag"?yx(t.slice(2).join("/")||"neu",e):t[1]==="einnahmen"?wf("einnahme",e):t[1]==="ausgaben"?wf("ausgabe",e):t[1]==="rechnungen"?_x(e):Af(e)}function gx(n,e=720,t=220){let i=Array(12).fill(0),s=Array(12).fill(0);n.forEach(p=>{let f=ui(p.date).getMonth();(p.kind==="einnahme"?i:s)[f]+=p.amount_chf});let r=Math.max(100,...i,...s),a=vx(r/4),o=Math.ceil(r/a)*a,d=44,l=24,c=8,h=(e-d)/12,u=Math.min(16,h/3.2),m=pi(),v=p=>c+(t-c-l)*(1-p/o),g=`<svg class="fin-chart" viewBox="0 0 ${e} ${t}" width="${e}" height="${t}" role="img" aria-label="Einnahmen und Ausgaben pro Monat">`;for(let p=0;p<=o+.1;p+=a)g+=`<line x1="${d}" x2="${e}" y1="${v(p)}" y2="${v(p)}" class="gl"/><text x="${d-8}" y="${v(p)+4}" text-anchor="end" class="ax">${$t(p,0)}</text>`;for(let p=0;p<12;p++){let f=d+p*h+h/2,x=Tt===m.getFullYear()&&p>m.getMonth(),b=Tt===m.getFullYear()&&p===m.getMonth();b&&(g+=`<rect x="${d+p*h+2}" y="${c}" width="${h-4}" height="${t-c-l}" class="curm"/>`),g+=`<rect x="${f-u-1}" y="${v(i[p])}" width="${u}" height="${Math.max(0,v(0)-v(i[p]))}" fill="${Aa(3)}" opacity="${x?.25:1}"><title>${Yo[p]}: Einnahmen CHF ${$t(i[p])}</title></rect>`,g+=`<rect x="${f+1}" y="${v(s[p])}" width="${u}" height="${Math.max(0,v(0)-v(s[p]))}" fill="var(--ink)" opacity="${x?.15:.82}"><title>${Yo[p]}: Ausgaben CHF ${$t(s[p])}</title></rect>`,g+=`<text x="${f}" y="${t-6}" text-anchor="middle" class="ax${b?" on":""}">${Yo[p]}</text>`}return g+"</svg>"}function vx(n){let e=Math.pow(10,Math.floor(Math.log10(Math.max(1,n)))),t=n/e;return(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*e}function xx(n,e){let t=pi(),i=new Date(t.getTime()-35*Ds),s=new Date(t.getTime()+49*Ds),r=s-i,a=l=>Math.max(0,Math.min(100,(l-i)/r*100)),o=[];for(let l=new Date(i);l<=s;l=new Date(l.getTime()+14*Ds))o.push(new Date(l));let d=n.map((l,c)=>{let h=ui(l.date),u=l.due_date?ui(l.due_date):new Date(h.getTime()+30*Ds),[m]=Ca(l),v=a(h),g=Math.max(9,a(u)-v);return`<a class="ftl-bar${m==="ueberfaellig"?" late":""}" href="#finanzen/eintrag/${encodeURIComponent(l.id)}" style="left:${Math.min(v,100-g)}%;width:${g}%;--fb:${fx(c)};--fg:${Aa(c)};top:${8+c*40}px" title="${e.esc(l.description)} \xB7 CHF ${$t(l.amount_chf)} \xB7 f\xE4llig ${l.due_date?ui(l.due_date).toLocaleDateString("de-CH"):"\u2013"}"><b>${e.esc(l.customer_name||l.description)}</b><span>CHF ${$t(l.amount_chf,0)}</span></a>`}).join("");return`<div class="ftl"><div class="ftl-body" style="height:${Math.max(1,n.length)*40+12}px">${o.map(l=>`<i class="ftl-g" style="left:${a(l)}%"></i>`).join("")}${d}<div class="ftl-now" style="left:${a(t)}%"><span>Heute</span></div></div><div class="ftl-axis">${o.map(l=>`<span style="left:${a(l)}%">${l.toLocaleDateString("de-CH",{day:"numeric",month:"short"})}</span>`).join("")}</div></div>`}async function Af(n){let e=jo(n),{view:t}=n,s=`${`<div class="seg" id="finY">${[Tt-1,Tt].map(b=>`<button data-y="${b}" class="${b===Tt?"on":""}">${b}</button>`).join("")}</div>`}<a class="btn btn--w" href="#finanzen/eintrag/neu-ausgabe">${e.ic("plus")}Ausgabe</a><a class="btn btn--p" href="#finanzen/eintrag/neu-einnahme" data-metal>${e.ic("plus")}Einnahme</a>`;t.innerHTML=e.hubTitle(`Finanzen \xB7 ${Tt}`,"Finanzen","Einnahmen und Ausgaben",s)+'<div class="ld">Daten werden geladen \u2026</div>';let r;try{r=await Jo(n,!0)}catch(b){t.querySelector(".ld").outerHTML=`<section class="t">${e.fail(b)}</section>`;return}let a=r.filter(b=>ui(b.date).getFullYear()===Tt),o=a.filter(b=>b.kind==="einnahme"),d=a.filter(b=>b.kind==="ausgabe"),l=ki(o),c=ki(d),h=l-c,u=r.filter(b=>Qo(b)&&b.status!=="bezahlt").sort((b,_)=>(b.due_date||"").localeCompare(_.due_date||"")),m=u.filter(b=>Ca(b)[0]==="ueberfaellig"),v={};d.forEach(b=>v[b.category||"Anderes"]=(v[b.category||"Anderes"]||0)+b.amount_chf);let g=Object.entries(v).sort((b,_)=>_[1]-b[1]),p=(b,_,E,M,R="")=>e.tile(b,_,`<div class="big fin-big ${R}"><span class="cur">CHF</span>${E}</div><div class="sub" style="margin-top:10px">${M}</div>`,{cls:"c3 fin-kpi"}),f='<div class="g">'+p(`Einnahmen \xB7 ${Tt}`,"rating",$t(l,0),`${o.length} ${o.length===1?"Eintrag":"Eintr\xE4ge"}`,"pos")+p(`Ausgaben \xB7 ${Tt}`,"box",$t(c,0),`${d.length} ${d.length===1?"Eintrag":"Eintr\xE4ge"}`)+p("Ergebnis","bank",`${h<0?"\u2212":""}${$t(Math.abs(h),0)}`,h>=0?"Einnahmen minus Ausgaben":"Mehr ausgegeben als eingenommen",h>=0?"pos":"neg")+p("Offene Rechnungen","report",$t(ki(u),0),u.length?`${u.length} offen${m.length?` \xB7 <b class="fin-late">${m.length} \xFCberf\xE4llig</b>`:""}`:"Alles bezahlt",m.length?"neg":"")+"</div>";r.length?f+='<div class="g" style="margin-top:var(--gap)">'+e.tile(`Einnahmen und Ausgaben pro Monat \xB7 ${Tt}`,"rating",`<div class="legend fin-leg"><span><i style="background:${Aa(3)}"></i>Einnahmen</span><span><i style="background:var(--ink)"></i>Ausgaben</span></div><div class="fin-chart-w" id="finChart"></div>`,{cls:"c8"})+e.tile("Ausgaben nach Kategorie","layers",g.length?`<div class="rows">${g.map(([b,_],E)=>`<div class="row"><span><i class="fin-sw" style="background:${Aa(E)}"></i>${e.esc(b)}</span><span>CHF ${$t(_,0)}<em>${c?Math.round(_/c*100):0} %</em></span><div class="bar"><i style="width:${c?_/c*100:0}%;background:${Aa(E)}"></i></div></div>`).join("")}</div>`:e.empty("Noch keine Ausgaben."),{cls:"c4 fin-cat",go:"finanzen/ausgaben"})+e.tile("Offene Rechnungen \xB7 Zeitachse","cal",u.length?xx(u.slice(0,8),e)+'<div class="legend" style="margin-top:12px"><span><i class="fin-pas"></i>Rechnungsdatum bis F\xE4lligkeit</span><span><i class="fin-now"></i>Heute</span><span><i class="fin-late-i"></i>\xFCberf\xE4llig</span></div>':e.empty("Keine offenen Rechnungen.","Alles bezahlt."),{cls:"c12",go:"finanzen/rechnungen"})+"</div>":f+=`<section class="t" style="margin-top:var(--gap)">${e.empty("Noch keine Eintr\xE4ge.",'Erfassen Sie die erste <a class="ul" href="#finanzen/eintrag/neu-einnahme">Einnahme</a> oder <a class="ul" href="#finanzen/eintrag/neu-ausgabe">Ausgabe</a>. Rechnungen aus \xABDokumente\xBB erscheinen hier automatisch.')}</section>`,f+='<div class="hubs" style="margin-top:var(--gap)">'+e.hubTile({href:"#finanzen/einnahmen",icon:"rating",title:"Einnahmen",desc:"Verkaufte Berichte, Abos und Pr\xFCfungen, mit Kunde und Status.",value:$t(l,0),unit:`CHF \xB7 ${Tt}`,foot:`${o.length} Eintr\xE4ge`})+e.hubTile({href:"#finanzen/ausgaben",icon:"box",title:"Ausgaben",desc:"Software, Domain, Bilder, Werbung: alles, was Nox kostet.",value:$t(c,0),unit:`CHF \xB7 ${Tt}`,foot:g[0]?`Gr\xF6sster Posten: ${e.esc(g[0][0])}`:"Noch keine Ausgaben"})+e.hubTile({href:"#finanzen/rechnungen",icon:"report",title:"Rechnungen",desc:"Gestellte Rechnungen mit F\xE4lligkeit. Bezahlte mit einem Klick abhaken.",value:String(u.length),unit:"offen",foot:m.length?`<span class="fin-st st-bad">${m.length} \xFCberf\xE4llig</span>`:"Nichts \xFCberf\xE4llig"})+"</div>",t.innerHTML=e.hubTitle(`Finanzen \xB7 ${Tt}`,"Finanzen","Einnahmen und Ausgaben",s)+f,bx(n,()=>Af(n));let x=En("#finChart",t);if(x){let b=()=>{if(!x.isConnected){removeEventListener("resize",E);return}let M=Math.max(280,x.clientWidth);x.innerHTML=gx(a,M,M<520?200:240)},_,E=()=>{clearTimeout(_),_=setTimeout(b,120)};b(),addEventListener("resize",E)}}function bx(n,e){ka("#finY button",n.view).forEach(t=>t.addEventListener("click",()=>{Tt=+t.dataset.y,Ls.entries=null,e()}))}async function wf(n,e){let t=jo(e),{view:i}=e,s=n==="einnahme"?"Einnahmen":"Ausgaben",r=`<button class="btn btn--w" id="finCsv">${t.ic("file")}CSV</button><a class="btn btn--p" href="#finanzen/eintrag/neu-${n}" data-metal>${t.ic("plus")}${n==="einnahme"?"Einnahme":"Ausgabe"}</a>`;i.innerHTML=t.head(`Finanzen \xB7 ${Tt}`,s,r)+'<div class="ld">Daten werden geladen \u2026</div>';let a;try{a=await Jo(e)}catch(d){i.querySelector(".ld").outerHTML=`<section class="t">${t.fail(d)}</section>`;return}let o=()=>{let d=a.filter(g=>g.kind===n&&mx(g,Sn.period)&&(!Sn.cat||(g.category||"Anderes")===Sn.cat)&&(!Sn.status||Ko(g)[0]===Sn.status||Sn.status==="offen"&&Ko(g)[0]==="ueberfaellig")).sort((g,p)=>p.date.localeCompare(g.date)),l=[...new Set(a.filter(g=>g.kind===n).map(g=>g.category||"Anderes"))],c=ki(d),h=ki(d.filter(g=>g.status==="bezahlt")),u=`<div class="fin-filt"><div class="seg" id="finP">${[["monat","Monat"],["quartal","Quartal"],["jahr",`Jahr ${Tt}`]].map(([g,p])=>`<button data-p="${g}" class="${Sn.period===g?"on":""}">${p}</button>`).join("")}</div><select class="sel" id="finC" aria-label="Kategorie"><option value="">Alle Kategorien</option>${[...new Set([...Ef[n],...l])].map(g=>`<option ${Sn.cat===g?"selected":""}>${t.esc(g)}</option>`).join("")}</select><select class="sel" id="finS" aria-label="Status"><option value="">Alle Status</option><option value="offen" ${Sn.status==="offen"?"selected":""}>Offen</option><option value="bezahlt" ${Sn.status==="bezahlt"?"selected":""}>Bezahlt</option></select></div>`,m=`<div class="fin-sum"><div><span>Total</span><b>CHF ${$t(c)}</b></div><div><span>${n==="einnahme"?"Eingegangen":"Bezahlt"}</span><b>CHF ${$t(h)}</b></div><div><span>Offen</span><b>CHF ${$t(c-h)}</b></div><div><span>Eintr\xE4ge</span><b>${d.length}</b></div></div>`,v=d.length?`<div class="scroll"><table class="tbl mtbl ftbl"><thead><tr><th>Datum</th><th>Beschreibung</th><th>Kategorie</th><th>${n==="einnahme"?"Kunde":"Lieferant / Notiz"}</th><th>Status</th><th class="r">Betrag CHF</th></tr></thead><tbody>${d.map(g=>{let[,p,f]=Ko(g);return`<tr class="cl" data-id="${t.esc(g.id)}"><td data-l="Datum" style="white-space:nowrap">${ui(g.date).toLocaleDateString("de-CH")}</td><td class="w">${t.esc(g.description||"\u2013")}</td><td data-l="Kategorie">${t.esc(g.category||"Anderes")}</td><td data-l="${n==="einnahme"?"Kunde":"Notiz"}">${t.esc((n==="einnahme"?g.customer_name:g.note)||"\u2013")}</td><td data-l="Status">${nh(f,p)}</td><td class="r fin-amt">${$t(g.amount_chf)}</td></tr>`}).join("")}</tbody><tfoot><tr><td colspan="5">Summe \xB7 ${d.length} ${d.length===1?"Eintrag":"Eintr\xE4ge"}</td><td class="r">${$t(c)}</td></tr></tfoot></table></div>`:t.empty(a.some(g=>g.kind===n)?"Keine Eintr\xE4ge f\xFCr diesen Filter.":"Noch keine Eintr\xE4ge.",a.some(g=>g.kind===n)?"Zeitraum, Kategorie oder Status \xE4ndern.":`<a class="ul" href="#finanzen/eintrag/neu-${n}">Ersten Eintrag erfassen</a>`);En(".fin-list",i).innerHTML=`<section class="t"><header class="t-h fin-th">${u}</header>${m}${v}</section>`,En("#finP",i).addEventListener("click",g=>{let p=g.target.closest("button");p&&(Sn.period=p.dataset.p,o())}),En("#finC",i).addEventListener("change",g=>{Sn.cat=g.target.value,o()}),En("#finS",i).addEventListener("change",g=>{Sn.status=g.target.value,o()}),ka("tr.cl",i).forEach(g=>g.addEventListener("click",()=>e.go(`finanzen/eintrag/${encodeURIComponent(g.dataset.id)}`))),En("#finCsv",i).onclick=()=>kf(d,`nox-${n==="einnahme"?"einnahmen":"ausgaben"}-${Tt}-${Sn.period}.csv`)};i.querySelector(".ld").outerHTML='<div class="fin-list"></div>',o()}function kf(n,e){let t=r=>`"${String(r??"").replace(/"/g,'""')}"`,i=[["Datum","Art","Beschreibung","Kategorie","Kunde","Status","F\xE4llig","Betrag CHF"].map(t).join(";")].concat(n.map(r=>[r.date,r.kind==="einnahme"?"Einnahme":"Ausgabe",r.description,r.category,r.customer_name||"",Ko(r)[1],r.due_date||"",(+r.amount_chf).toFixed(2)].map(t).join(";"))),s=document.createElement("a");s.href=URL.createObjectURL(new Blob(["\uFEFF"+i.join(`\r
`)],{type:"text/csv;charset=utf-8"})),s.download=e,document.body.appendChild(s),s.click(),setTimeout(()=>{URL.revokeObjectURL(s.href),s.remove()},500)}async function _x(n){let e=jo(n),{view:t}=n,i=`<button class="btn btn--w" id="finCsv">${e.ic("file")}CSV</button><a class="btn btn--p" href="#finanzen/eintrag/neu-einnahme" data-metal>${e.ic("plus")}Rechnung erfassen</a>`;t.innerHTML=e.head(`Finanzen \xB7 ${Tt}`,"Rechnungen",i)+'<div class="ld">Daten werden geladen \u2026</div>';let s;try{s=await Jo(n)}catch(o){t.querySelector(".ld").outerHTML=`<section class="t">${e.fail(o)}</section>`;return}let r="offen",a=()=>{let o=s.filter(Qo),d=g=>o.filter(p=>Ca(p)[0]===g),l=(r==="alle"?o:r==="offen"?o.filter(g=>g.status!=="bezahlt"):d(r)).sort((g,p)=>(g.status==="bezahlt")-(p.status==="bezahlt")||(g.due_date||g.date).localeCompare(p.due_date||p.date)),c=(g,p,f,x,b)=>`<button class="fin-k${r===p?" on":""}" data-f="${p}"><span>${nh(b,g)}</span><b>${f}</b><em>CHF ${$t(x,0)}</em></button>`,h=o.filter(g=>g.status!=="bezahlt"),u=`<div class="fin-ks">${c("Offen","offen",h.length,ki(h),"st-warn")}${c("\xDCberf\xE4llig","ueberfaellig",d("ueberfaellig").length,ki(d("ueberfaellig")),"st-bad")}${c("Bezahlt","bezahlt",d("bezahlt").length,ki(d("bezahlt")),"st-ok")}${c("Alle","alle",o.length,ki(o),"st-info")}</div>`,m=pi(),v=l.length?`<div class="scroll"><table class="tbl mtbl ftbl"><thead><tr><th>Rechnung</th><th>Kunde</th><th>Datum</th><th>F\xE4llig</th><th>Status</th><th class="r">Betrag CHF</th><th></th></tr></thead><tbody>${l.map(g=>{let[p,f,x]=Ca(g),b=g.due_date?ui(g.due_date):null,_=b?Math.round((b-m)/Ds):null;return`<tr data-id="${e.esc(g.id)}"><td class="w"><a class="fin-a" href="#finanzen/eintrag/${encodeURIComponent(g.id)}">${e.esc(g.description||"Rechnung")}</a></td><td data-l="Kunde">${e.esc(g.customer_name||"\u2013")}</td><td data-l="Datum" style="white-space:nowrap">${ui(g.date).toLocaleDateString("de-CH")}</td><td data-l="F\xE4llig" style="white-space:nowrap">${b?b.toLocaleDateString("de-CH"):"\u2013"}${b&&p!=="bezahlt"?`<small class="fin-dd ${_<0?"neg":""}">${_<0?`${-_} T. \xFCberf\xE4llig`:_===0?"heute":`in ${_} T.`}</small>`:""}</td><td data-l="Status">${nh(x,f)}</td><td class="r fin-amt" data-l="Betrag">${$t(g.amount_chf)}</td><td class="r">${p!=="bezahlt"?`<button class="btn btn--w btn--s" data-paid="${e.esc(g.id)}">${e.ic("check")}Bezahlt</button>`:""}</td></tr>`}).join("")}</tbody></table></div>`:e.empty(o.length?"Keine Rechnungen in dieser Ansicht.":"Noch keine Rechnungen.",o.length?"":"Rechnungen aus \xABDokumente\xBB erscheinen hier automatisch, oder Sie erfassen eine Einnahme mit F\xE4lligkeit.");En(".fin-list",t).innerHTML=u+`<section class="t" style="margin-top:var(--gap)">${v}</section>`,ka(".fin-k",t).forEach(g=>g.addEventListener("click",()=>{r=g.dataset.f,a()})),ka("[data-paid]",t).forEach(g=>g.addEventListener("click",async()=>{let p=s.find(f=>f.id===g.dataset.paid);if(p){g.disabled=!0;try{let f=await n.api("fin_save",{entry:{...p,status:"bezahlt"}});Object.assign(p,ih(f.entry||{...p,status:"bezahlt"})),n.toast("Als bezahlt markiert"),a()}catch{g.disabled=!1,n.toast("Speichern hat nicht geklappt")}}})),En("#finCsv",t).onclick=()=>kf(l,`nox-rechnungen-${Tt}.csv`)};t.querySelector(".ld").outerHTML='<div class="fin-list"></div>',a()}async function yx(n,e){let t=jo(e),{view:i}=e,s=n.startsWith("neu");i.innerHTML=t.head("Finanzen",s?"Neuer Eintrag":"Eintrag","")+'<div class="ld">Wird geladen \u2026</div>';let r=[],a=[];try{[r,a]=await Promise.all([Jo(e),e.api("crm_list").then(g=>g.customers||[]).catch(()=>[])])}catch(g){i.querySelector(".ld").outerHTML=`<section class="t">${t.fail(g)}</section>`;return}let o=s?{id:"",date:th(pi()),kind:n==="neu-ausgabe"?"ausgabe":"einnahme",amount_chf:"",category:"",description:"",customer_id:"",status:n==="neu-ausgabe"?"bezahlt":"offen",due_date:"",note:""}:r.find(g=>String(g.id)===decodeURIComponent(n));if(!o){i.innerHTML=t.head("Finanzen","Eintrag")+`<section class="t">${t.empty("Diesen Eintrag gibt es nicht mehr.",'<a class="ul" href="#finanzen">Zur\xFCck zu Finanzen</a>')}</section>`;return}let d=o.kind==="ausgabe"?"finanzen/ausgaben":Qo(o)?"finanzen/rechnungen":"finanzen/einnahmen",l=(g,p)=>`<option value="" ${p?"":"selected"} disabled>Kategorie w\xE4hlen</option>${[...new Set([...Ef[g],...p?[p]:[]])].map(f=>`<option ${f===p?"selected":""}>${t.esc(f)}</option>`).join("")}`,c=`<a class="btn btn--w" href="#${d}">${t.ic("left")}Zur\xFCck</a>`;i.innerHTML=t.head(`Finanzen \xB7 ${o.kind==="einnahme"?"Einnahme":"Ausgabe"}`,s?"Neuer Eintrag":t.esc(o.description||"Eintrag"),c)+`<div class="fin-ed"><form class="t form" id="finF" novalidate>
      <div class="seg fin-kind" id="finK" role="radiogroup" aria-label="Art">${[["einnahme","Einnahme"],["ausgabe","Ausgabe"]].map(([g,p])=>`<button type="button" role="radio" data-k="${g}" class="${o.kind===g?"on":""}" aria-checked="${o.kind===g}">${p}</button>`).join("")}</div>
      <div class="two"><label>Datum<input type="date" name="date" value="${t.esc(String(o.date).slice(0,10))}" required></label><label>Betrag CHF<input name="amount" inputmode="decimal" placeholder="0.00" value="${o.amount_chf!==""?(+o.amount_chf).toFixed(2):""}" required></label></div>
      <label>Beschreibung<input name="description" maxlength="140" value="${t.esc(o.description)}" placeholder="${o.kind==="einnahme"?"z. B. Vollbericht f\xFCr beispiel.ch":"z. B. Domain noxsecure.com, 1 Jahr"}" required></label>
      <div class="two"><label>Kategorie<select name="category" required>${l(o.kind,o.category)}</select></label><label>Status<select name="status"><option value="offen" ${o.status!=="bezahlt"?"selected":""}>Offen</option><option value="bezahlt" ${o.status==="bezahlt"?"selected":""}>Bezahlt</option></select></label></div>
      <div class="two fin-inc" ${o.kind==="einnahme"?"":"hidden"}><label>Kunde<select name="customer_id"><option value="">${a.length?"Kein Kunde":"Noch keine Kunden erfasst"}</option>${a.map(g=>`<option value="${t.esc(g.id)}" ${String(g.id)===String(o.customer_id)?"selected":""}>${t.esc(g.name)}</option>`).join("")}</select></label><label>F\xE4llig am<input type="date" name="due_date" value="${t.esc(String(o.due_date||"").slice(0,10))}"></label></div>
      <label>Beleg-Notiz<textarea name="note" rows="3" maxlength="600" placeholder="Belegnummer, Lieferant, wo der Beleg abgelegt ist \u2026">${t.esc(o.note||"")}</textarea></label>
      <p class="form-msg" hidden></p>
      <div class="acts"><button class="btn btn--p" type="submit" data-metal>${t.ic("check")}${s?"Eintrag speichern":"\xC4nderungen speichern"}</button>${s?"":`<button class="btn btn--g btn--d" type="button" id="finDel">${t.ic("trash")}L\xF6schen</button>`}</div>
    </form>
    <aside class="side-col">${t.tile("Hinweis","flag",`<p class="note">${o.document_id?"Dieser Eintrag geh\xF6rt zu einer Rechnung aus \xABDokumente\xBB.":"Rechnungen mit F\xE4lligkeit erscheinen unter \xABRechnungen\xBB und auf der Zeitachse."}</p><p class="note" style="margin-top:8px">Betr\xE4ge in CHF. Die Mehrwertsteuer wird hier nicht separat gef\xFChrt.</p>`)}</aside></div>`;let h=En("#finF",i),u=(g,p=!0)=>{let f=En(".form-msg",h);f.textContent=g,f.hidden=!g,f.classList.toggle("bad",p)},m=o.kind;En("#finK",i).addEventListener("click",g=>{let p=g.target.closest("button");!p||p.dataset.k===m||(m=p.dataset.k,ka("#finK button",i).forEach(f=>{f.classList.toggle("on",f===p),f.setAttribute("aria-checked",f===p)}),h.category.innerHTML=l(m,""),En(".fin-inc",h).hidden=m!=="einnahme")}),h.addEventListener("submit",async g=>{g.preventDefault(),g.stopPropagation();let p=parseFloat(String(h.amount.value).replace(/['’\s]/g,"").replace(",","."));if(!h.date.value)return u("Bitte ein Datum w\xE4hlen.");if(!(p>0))return u("Bitte einen Betrag gr\xF6sser als 0 eingeben.");if(!h.description.value.trim())return u("Bitte eine Beschreibung eingeben.");if(!h.category.value)return u("Bitte eine Kategorie w\xE4hlen.");let f=a.find(_=>String(_.id)===h.customer_id.value),x={...s?{}:{id:o.id},date:h.date.value,kind:m,amount_chf:Math.round(p*100)/100,category:h.category.value,description:h.description.value.trim(),status:h.status.value,note:h.note.value.trim(),customer_id:m==="einnahme"&&h.customer_id.value||null,customer_name:m==="einnahme"&&(f?.name||(s?null:o.customer_name))||null,due_date:m==="einnahme"&&h.due_date.value||null,document_id:o.document_id||null},b=En("button[type=submit]",h);b.disabled=!0,u("");try{let _=await e.api("fin_save",{entry:x}),E=ih(_.entry||x);s?r.push(E):Object.assign(o,E),e.toast(s?"Eintrag gespeichert":"\xC4nderungen gespeichert"),e.go(m==="ausgabe"?"finanzen/ausgaben":E.due_date||E.document_id?"finanzen/rechnungen":"finanzen/einnahmen")}catch(_){b.disabled=!1,u(_&&_.code==="forbidden"?"Daf\xFCr fehlt die Berechtigung.":_&&_.code==="invalid"?"Bitte die Angaben pr\xFCfen.":"Speichern hat nicht geklappt. Bitte nochmals versuchen.")}},!0);let v=En("#finDel",i);v&&v.addEventListener("click",async()=>{if(!v.dataset.sure){v.dataset.sure="1",v.innerHTML=`${t.ic("trash")}Wirklich l\xF6schen?`,setTimeout(()=>{v.isConnected&&(delete v.dataset.sure,v.innerHTML=`${t.ic("trash")}L\xF6schen`)},4e3);return}v.disabled=!0;try{await e.api("fin_delete",{id:o.id}),Ls.entries=r.filter(g=>g!==o),e.toast("Eintrag gel\xF6scht"),e.go(d)}catch{v.disabled=!1,u("L\xF6schen hat nicht geklappt.")}})}var Zo=[{id:"k1",name:"Beispiel Treuhand AG"},{id:"k2",name:"Muster Bau GmbH"},{id:"k3",name:"Demo Praxis Z\xFCrich"},{id:"k4",name:"Alpen Beispiel AG"},{id:"k5",name:"Muster Logistik AG"}],Mf=null;function wx(){let n=pi().getFullYear(),e=(c,h)=>`${n}-${String(c).padStart(2,"0")}-${String(h).padStart(2,"0")}`,t=[],i=0,s=c=>t.push({id:`f${++i}`,document_id:null,due_date:null,customer_id:null,customer_name:null,note:"",...c}),r=c=>({customer_id:Zo[c].id,customer_name:Zo[c].name}),a=pi().getMonth()+1;for(let c=1;c<=a;c++)s({date:e(c,3),kind:"ausgabe",amount_chf:9,category:"Bilder und Medien",description:"Bild-Credits (Beispiel)",status:"bezahlt",note:"Monatsabo, Kreditkarte"}),c>=6&&s({date:e(c,12),kind:"ausgabe",amount_chf:18.5,category:"Software und Dienste",description:"Datenbank und Hosting (Beispiel)",status:"bezahlt"});s({date:e(2,8),kind:"ausgabe",amount_chf:24.9,category:"Domain und E-Mail",description:"Domain noxsecure.com, 1 Jahr (Beispiel)",status:"bezahlt"}),s({date:e(2,8),kind:"ausgabe",amount_chf:59,category:"Domain und E-Mail",description:"E-Mail-Paket, 1 Jahr (Beispiel)",status:"bezahlt"}),s({date:e(4,19),kind:"ausgabe",amount_chf:129,category:"Weiterbildung",description:"Fachbuch Websicherheit (Beispiel)",status:"bezahlt"}),s({date:e(9,2),kind:"ausgabe",amount_chf:150,category:"Werbung",description:"Anzeigen-Test LinkedIn (Beispiel)",status:"bezahlt"}),s({date:e(11,21),kind:"ausgabe",amount_chf:89,category:"Hardware",description:"USB-Sicherheitsschl\xFCssel, 2 St\xFCck (Beispiel)",status:"bezahlt"}),s({date:e(Math.max(1,a),10),kind:"ausgabe",amount_chf:45,category:"Software und Dienste",description:"Schriftlizenz (Beispiel)",status:"offen",note:"Rechnung kommt per Post"}),s({date:e(8,14),kind:"einnahme",amount_chf:290,category:"Bericht",description:"Vollbericht beispiel-treuhand.ch",status:"bezahlt",document_id:"R-2026-001",due_date:e(9,13),...r(0)}),s({date:e(9,20),kind:"einnahme",amount_chf:290,category:"Bericht",description:"Vollbericht muster-bau.ch",status:"bezahlt",document_id:"R-2026-002",due_date:e(10,20),...r(1)});for(let c=10;c<=a;c++)s({date:e(c,1),kind:"einnahme",amount_chf:49,category:"Monitor-Abo",description:`Monitor Basis, ${Yo[c-1]}`,status:c<a?"bezahlt":"offen",document_id:`R-2026-0${c}0`,due_date:e(c,c===2?28:30),...r(0)});s({date:e(10,28),kind:"einnahme",amount_chf:480,category:"Begleitete Pr\xFCfung",description:"Begleitete Pr\xFCfung demo-praxis.ch",status:"bezahlt",document_id:"R-2026-004",due_date:e(11,27),...r(2)});let o=pi(),d=c=>th(new Date(o.getTime()-c*Ds)),l=c=>th(new Date(o.getTime()+c*Ds));return s({date:d(40),kind:"einnahme",amount_chf:290,category:"Bericht",description:"Vollbericht alpen-beispiel.ch",status:"offen",document_id:"R-2026-005",due_date:d(10),...r(3)}),s({date:d(18),kind:"einnahme",amount_chf:640,category:"Lieferanten-Programm",description:"Lieferanten-Programm, 8 Lieferanten",status:"offen",document_id:"R-2026-006",due_date:l(12),...r(4)}),s({date:d(6),kind:"einnahme",amount_chf:290,category:"Bericht",description:"Vollbericht muster-logistik.ch",status:"offen",document_id:"R-2026-007",due_date:l(24),...r(4)}),s({date:d(2),kind:"einnahme",amount_chf:180,category:"Beratung",description:"Workshop E-Mail-Schutz, 2 Std.",status:"offen",document_id:"R-2026-008",due_date:l(28),...r(1)}),s({date:`${n-1}-11-20`,kind:"ausgabe",amount_chf:24.9,category:"Domain und E-Mail",description:"Domain-Reservation (Beispiel)",status:"bezahlt"}),t}var eh=()=>Mf||(Mf=wx()),Ta=n=>new Promise(e=>setTimeout(()=>e(n),140)),Cf={fin_list:({year:n}={})=>Ta({ok:!0,entries:eh().filter(e=>!n||String(e.date).startsWith(String(n))).map(e=>({...e}))}),fin_save:({entry:n}={})=>{if(!n||!(+n.amount_chf>0)||!n.date||!["einnahme","ausgabe"].includes(n.kind))return Promise.reject(Object.assign(new Error("invalid"),{code:"invalid"}));let e=eh(),t=Zo.find(s=>s.id===n.customer_id),i={note:"",document_id:null,...n,customer_name:n.kind==="einnahme"&&(t?.name||n.customer_name)||null};if(n.id){let s=e.findIndex(r=>r.id===n.id);return s>=0&&(e[s]={...e[s],...i}),Ta({ok:!0,entry:{...e[s]}})}return i.id=`f${Date.now().toString(36)}`,e.push(i),Ta({ok:!0,entry:{...i}})},fin_delete:({id:n}={})=>{let e=eh(),t=e.findIndex(i=>i.id===n);return t>=0&&e.splice(t,1),Ta({ok:!0})},crm_list:()=>Ta({ok:!0,customers:Zo.map(n=>({...n}))})};var Df={key:"werbung",label:"Werbung",icon:"flag",items:[["kampagnen","Kampagnen","layers"],["anzeigen","Anzeigen","search"],["plan","Plan","cal"]]},_r=620,rh=4,If=30,br=60,Ci=[{id:"mail",c:1,name:"E-Mail-Schutz",who:"Sucht nach DMARC und SPF, weil Mails im Spam landen oder gef\xE4lscht werden.",share:45,page:["noxsecure.com/pruefen/dmarc/","../pruefen/dmarc/"],path:["pruefen","dmarc"],kw:[["dmarc pr\xFCfen","p"],["dmarc check","p"],["dmarc test","e"],["spf pr\xFCfen","p"],["spf record pr\xFCfen","p"],["dmarc einrichten","p"],["e-mail spoofing schutz","p"]],heads:["DMARC kostenlos pr\xFCfen","E-Mail-Schutz Ihrer Domain","Note A bis F f\xFCr Ihre Domain","Gratis-Check ohne Konto","Spoofing-Risiko erkennen","SPF und DMARC im Blick","Klare Schritte, kein Jargon","F\xFCr Schweizer KMU","Bericht mit PDF-Download","Der Blick von aussen"],descs:["Pr\xFCfen Sie SPF und DMARC Ihrer Domain kostenlos. Das Ergebnis sehen Sie direkt online.","Sehen Sie, ob Betr\xFCger Mails in Ihrem Namen senden k\xF6nnen \u2013 mit klaren Schritten.","Nur \xF6ffentliche Angaben, kein Zugriff auf Ihre Systeme n\xF6tig. Gratis f\xFCr KMU.","Auf Wunsch gibt es den vollst\xE4ndigen Bericht mit PDF. Nur eine E-Mail n\xF6tig."]},{id:"web",c:4,name:"Website-Sicherheit",who:"Will wissen, ob die eigene Website sicher ist, oft nach einem Vorfall oder einer Kundenanfrage.",share:30,page:["noxsecure.com/#check","../#check"],path:["sicherheits-check"],kw:[["website sicherheit pr\xFCfen","p"],["website sicherheitscheck","p"],["webseite auf schwachstellen pr\xFCfen","p"],["sicherheits header pr\xFCfen","p"],["ssl zertifikat pr\xFCfen","p"]],heads:["Website-Sicherheit pr\xFCfen","Gratis Sicherheits-Check","Note A bis F f\xFCr Ihre Website","SSL, Header und Mail im Blick","Ohne Installation","Nur \xF6ffentliche Angaben","Klare Schritte, kein Jargon","F\xFCr Schweizer KMU","Bericht mit PDF-Download","Der Blick von aussen"],descs:["Nox pr\xFCft SSL, Sicherheits-Header und E-Mail-Schutz Ihrer Website. Kostenlos.","Ergebnis mit Note A bis F und den wichtigsten Schritten zur Verbesserung.","Kein Zugriff auf Ihre Systeme n\xF6tig \u2013 gepr\xFCft wird nur, was \xF6ffentlich ist.","Auf Wunsch gibt es den vollst\xE4ndigen Bericht mit PDF. Nur eine E-Mail n\xF6tig."]},{id:"kmu",c:6,name:"IT-Sicherheit KMU",who:"Gesch\xE4ftsleitung, die das Thema angehen will und noch keinen Anbieter hat.",share:25,page:["noxsecure.com","../"],path:[],kw:[["it sicherheit kmu","p"],["cybersecurity kmu","p"],["cyber security check kmu","p"],["phishing schutz firma","p"],["it sicherheitscheck firma","p"]],heads:["IT-Sicherheit f\xFCr KMU","Wie sicher ist Ihre Firma?","Gratis Sicherheits-Rating","Ihre Firma von aussen gesehen","Note A bis F f\xFCr Ihre Domain","Entwickelt in der Schweiz","Ohne Installation","Klare Schritte, kein Jargon","Spoofing-Risiko erkennen","Gratis-Check ohne Konto"],descs:["Sehen Sie Ihre Firma von aussen wie ein Angreifer: E-Mail, Website, SSL. Gratis.","Verst\xE4ndliches Ergebnis mit Note A bis F und konkreten Schritten f\xFCr Ihr KMU.","Nur \xF6ffentliche Angaben, kein Zugriff auf Ihre Systeme n\xF6tig.","Entwickelt in der Schweiz f\xFCr KMU in der Schweiz, Deutschland und \xD6sterreich."]}],Rf=["job","jobs","stelle","stellen","lehre","lehrgang","kurs","ausbildung","studium","weiterbildung","zertifizierung","iso 27001","antivirus","virenscanner","vpn","download","hacken","hack","crack","wikipedia","reddit","pdf vorlage","privat","handy","iphone","android"],Sx=[["Schnell-Check","Note A bis F f\xFCr Ihre Domain"],["Bericht-Vorschau","So sieht ein Bericht aus"],["Preise","Vom Gratis-Check bis Monitor"],["Methodik","So entsteht die Note"]],Ex=[[0,1,2,0,1],[3,0,6,1,2],[1,7,4,2,3]],sh=[{name:"Google-Suche",c:1,sum:"CHF 620",amt:620,bars:[[1,2,"CHF 10 / Tag"],[3,6,"CHF 12 / Tag"],[7,8,"CHF 10 / Tag"]],note:"Hauptkanal: erreicht Leute, die gerade suchen"},{name:"Microsoft (Bing)",c:4,sum:"CHF 110",amt:110,bars:[[3,6,"CHF 3 / Tag"],[7,8,"CHF 2 / Tag"]],note:"\xDCbernimmt die Google-Kampagne"},{name:"LinkedIn",c:6,sum:"USD 250",amt:225,bars:[[5,8,"Test, falls Google Leads bringt"]],note:"Nur ein Test mit einem Leitfaden"}],Tx=[["Vor dem Start","Konto offen, Cookie-Einwilligung und Messung eingebaut, ein Testklick erscheint als Lead."],["Woche 1\u20132","Google l\xE4uft klein an. Nach 7 Tagen die echten Suchbegriffe pr\xFCfen und Unpassendes ausschliessen."],["Woche 3\u20134","Budget leicht erh\xF6hen, Bing dazunehmen. Schwache Anzeigengruppen pausieren."],["Woche 5\u20136","Geld zum besten Kanal verschieben. LinkedIn testen, falls Google Leads bringt."],["Woche 7\u20138","Auswertung: Kosten pro Lead, Qualit\xE4t der Leads, Gespr\xE4che. Danach entscheiden, ob es weitergeht."]],Ax=["Google-Ads-Konto er\xF6ffnen und als Einzelperson mit Ausweis best\xE4tigen","Zahlungsmittel hinterlegen","Budget freigeben, bevor etwas startet","Sp\xE4ter: Microsoft-Konto er\xF6ffnen, f\xFCr den Test auch LinkedIn","Heisse Leads selbst anrufen oder anschreiben"],kx=[["Kampagne, Suchbegriffe und Ausschl\xFCsse",1],["Anzeigentexte, mit der Website abgeglichen",1],["Zielseiten: DMARC, SPF, SSL, Header, Schnell-Check",1],["Messung der Leads und Cookie-Einwilligung",0],["Datenschutzerkl\xE4rung f\xFCr Google Ads erg\xE4nzen",0],["Auswertung hier im Dashboard mit echten Zahlen",0]],el=(n,e=document)=>e.querySelector(n);var fi=(n,e=2)=>(+n||0).toLocaleString("de-CH",{minimumFractionDigits:e,maximumFractionDigits:e}),mi=(n,e)=>`<span class="fin-st ${n}">${e}</span>`,ah=mi("st-erledigt","Entwurf, nicht gestartet"),tl=mi("st-ok","L\xE4uft \xB7 Beispiel"),Ra=n=>`var(--c${n})`;function Cx(n){let{ic:e,glyph:t}=n;return{...n,tile:(s,r,a,{cls:o="",go:d="",right:l=""}={})=>`<section class="t ${o}"><header class="t-h"><span class="t-l">${t(r,"gi")}${s}</span>${l}${d?`<a class="t-go" href="#${d}" aria-label="${s} \xF6ffnen">${e("arrow")}</a>`:""}</header>${a}</section>`}}var Pf=n=>n.DEMO?'<p class="ads-note st-warn"><b>Beispielzahlen.</b> Alle Klicks, Kosten und Leads auf dieser Seite sind erfunden. Sie zeigen, wie die Auswertung nach drei Wochen aussehen k\xF6nnte.</p>':'<p class="ads-note st-info"><b>Entwurf, nicht gestartet.</b> Es l\xE4uft keine Werbung und es kostet nichts. Echte Zahlen erscheinen erst, wenn das Google-Konto offen und die Messung eingebaut ist. Im Demo-Modus sehen Sie die Auswertung mit Beispielzahlen.</p>';async function Nf(n,e){let t=n.split("/")[1],i=Cx(e);return t==="kampagnen"?Lx(i):t==="anzeigen"?Dx(i):t==="plan"?Ix(i):Rx(i)}async function Rx(n){let{view:e,DEMO:t}=n,i=n.hubTitle("Werbung \xB7 Google-Suche Schweiz","Werbung","Kampagnen und Auswertung",t?tl:ah),s='<div class="hubs" style="margin-top:var(--gap)">'+n.hubTile({href:"#werbung/kampagnen",icon:"layers",title:"Kampagnen",desc:"Drei Anzeigengruppen mit Suchbegriffen, Ausschl\xFCssen und Zielseite.",value:String(Ci.length),unit:"Anzeigengruppen",foot:`${Ci.reduce((x,b)=>x+b.kw.length,0)} Suchbegriffe`})+n.hubTile({href:"#werbung/anzeigen",icon:"search",title:"Anzeigen",desc:"So sieht die Anzeige in der Suche aus, auf dem Handy und am Computer.",value:String(Ci.reduce((x,b)=>x+b.heads.length,0)),unit:"Titel",foot:"Texte mit der Website abgeglichen"})+n.hubTile({href:"#werbung/plan",icon:"cal",title:"Plan",desc:"Acht Wochen, Budget pro Kanal und wer was erledigt.",value:"8",unit:"Wochen",foot:"Google zuerst, Bing und LinkedIn sp\xE4ter"})+"</div>";if(!t){let x=(b,_,E,M,R="")=>n.tile(b,_,`<div class="big fin-big">${R?`<span class="cur">${R}</span>`:""}${E}</div><div class="sub" style="margin-top:10px">${M}</div>`,{cls:"c3 fin-kpi"});e.innerHTML=i+Pf(n)+'<div class="g">'+x("Geplantes Budget","bank",_r,"Google-Suche, 8 Wochen","CHF")+x("H\xF6chstgebot pro Klick","flag",rh,"mehr bezahlen wir nicht","CHF")+x("Erwartete Klicks","eye",'<span class="ads-rng">120\u2013310</span>',"Annahme: CHF 2\u20135 pro Klick")+x("Erwartete Leads","rating",'<span class="ads-rng">5\u201335</span>',"Annahme: 4\u201312 % der Klicks, keine Zusage")+n.tile("Klicks und Ausgaben pro Tag","rating",'<div class="empty"><b>Noch keine Daten.</b><span>Hier erscheint der Verlauf, sobald die Kampagne l\xE4uft.</span></div>',{cls:"c8"})+n.tile("Stopp-Regeln","shield",Lf(null),{cls:"c4"})+"</div>"+s;return}e.innerHTML=i+Pf(n)+'<div class="ld">Daten werden geladen \u2026</div>';let r=await n.api("ads_stats"),a=r.days,o={clicks:0,cost:0,leads:0},d=Ci.map(x=>({g:x,clicks:0,cost:0,leads:0}));a.forEach(x=>d.forEach(b=>{let _=x.groups[b.g.id];for(let E of["clicks","cost","leads"])b[E]+=_[E],o[E]+=_[E]}));let l=o.cost/o.clicks,c=o.cost/o.leads,h=Math.max(...d.map(x=>x.leads)),u=(x,b,_,E,M="",R="")=>n.tile(x,b,`<div class="big fin-big">${M?`<span class="cur">${M}</span>`:""}${_}</div><div class="sub" style="margin-top:10px">${E}</div>`,{cls:"ads-kpi "+R}),m=Math.round(o.cost/_r*100);e.querySelector(".ld").outerHTML='<div class="ads-ks">'+u("Ausgaben","bank",fi(o.cost,0),"letzte 21 Tage","CHF")+u("Klicks","eye",o.clicks,"auf die Anzeigen")+u("Kosten pro Klick","flag",fi(l),`H\xF6chstgebot CHF ${rh}`,"CHF")+u("Leads","rating",o.leads,`${fi(o.leads/o.clicks*100,1)} % der Klicks`)+u("Kosten pro Lead","users",fi(c,0),c<=If?mi("st-ok","Gut"):c<=br?mi("st-warn","In Ordnung"):mi("st-bad","Zu teuer"),"CHF","ads-last")+`</div>
    <div class="g" style="margin-top:var(--gap)">`+n.tile("Klicks und Ausgaben pro Tag","rating",'<div class="legend fin-leg"><span><i class="ads-lb"></i>Klicks</span><span><i class="ads-ll"></i>Ausgaben CHF</span></div><div class="fin-chart-w" id="adsChart"></div>',{cls:"c8"})+n.tile("Budget verbraucht","bank",`<div class="big">${m}<span class="ads-pc">%</span></div><div class="sub" style="margin:10px 0 16px">CHF ${fi(o.cost,0)} von CHF ${_r}</div><div class="tick"><div class="fill" style="width:${m}%"></div><div class="cap"></div><div class="rest"></div></div><p class="note" style="margin-top:16px">Drei von acht Wochen sind vorbei. Am Anfang l\xE4uft die Kampagne bewusst mit weniger Budget.</p>`,{cls:"c4"})+n.tile("Leads nach Anzeigengruppe","layers",`<div class="ads-rows">${d.map(x=>{let b=x.leads?x.cost/x.leads:0;return`<div class="ads-row"><div class="ads-rn"><i style="background:${Ra(x.g.c)}"></i><b>${x.g.name}</b></div><span>${x.leads} ${x.leads===1?"Lead":"Leads"}</span><div class="bar"><i style="width:${x.leads/h*100}%;background:${Ra(x.g.c)}"></i></div><small>${x.clicks} Klicks \xB7 CHF ${fi(x.cost,0)} \xB7 CHF ${fi(x.cost/x.clicks)} pro Klick \xB7 ${x.leads?`CHF ${fi(b,0)} pro Lead`:"noch kein Lead"}</small></div>`}).join("")}</div>`,{cls:"c6",go:"werbung/kampagnen"})+n.tile("Stopp-Regeln","shield",Lf({tot:o,by:d}),{cls:"c6"})+"</div>"+s;let v=el("#adsChart",e),g=()=>{if(!v.isConnected)return removeEventListener("resize",f);let x=Math.max(260,v.clientWidth);v.innerHTML=Px(a,x,x<520?210:250)},p,f=()=>{clearTimeout(p),p=setTimeout(g,120)};g(),addEventListener("resize",f)}function Lf(n){let e=(l,c,h,u)=>`<li>${mi(l,c)}<div><b>${h}</b><small>${u}</small></div></li>`,t=["st-erledigt","Noch nicht aktiv"],i=t,s=t,r=t,a="Dann anhalten und zuerst die Zielseite verbessern.",o="Gilt je Anzeigengruppe. Dann diese Gruppe pausieren.",d="Mehr wird ohne neue Freigabe nicht ausgegeben.";if(n){i=n.tot.leads?["st-ok","Gut"]:n.tot.clicks>=60?["st-bad","Anhalten"]:["st-warn","Beobachten"],a=`${n.tot.clicks} Klicks, ${n.tot.leads} Leads.`;let l=n.by.filter(h=>h.clicks>=150&&(!h.leads||h.cost/h.leads>br)),c=n.by.filter(h=>!h.leads||h.cost/h.leads>br);s=l.length?["st-bad","Pausieren"]:c.length?["st-warn","Beobachten"]:["st-ok","Gut"],o=(l.length?l:c).length?`${(l.length?l:c).map(h=>h.g.name).join(", ")}: \xFCber CHF ${br} pro Lead${l.length?".":", aber noch zu wenige Klicks f\xFCr ein Urteil."}`:"Alle Gruppen liegen darunter.",r=n.tot.cost<_r?["st-ok","Gut"]:["st-bad","Anhalten"],d=`Noch CHF ${fi(_r-n.tot.cost,0)} \xFCbrig.`}return`<ul class="ads-rules">${e(...i,"60 Klicks ohne Lead",a)}${e(...s,`\xDCber CHF ${br} pro Lead nach 150 Klicks`,o)}${e(...r,`CHF ${_r} ausgegeben`,d)}</ul>`}function Px(n,e,t){let o=n.length,d=(e-26-34)/o,l=n.map(x=>Ci.reduce((b,_)=>b+x.groups[_.id].clicks,0)),c=n.map(x=>Ci.reduce((b,_)=>b+x.groups[_.id].cost,0)),h=Math.ceil(Math.max(...l)/4)*4,u=Math.ceil(Math.max(...c)/8)*8,m=(x,b)=>10+(t-10-24)*(1-x/b),v=x=>26+d*(x+.5),g=Math.min(18,d*.56),p=x=>new Date(x).toLocaleDateString("de-CH",{day:"numeric",month:"numeric"}),f=`<svg class="fin-chart" viewBox="0 0 ${e} ${t}" width="${e}" height="${t}" role="img" aria-label="Klicks und Ausgaben pro Tag, Beispielzahlen">`;for(let x=0;x<=4;x++)f+=`<line x1="26" x2="${e-34}" y1="${m(x,4)}" y2="${m(x,4)}" class="gl"/><text x="18" y="${m(x,4)+4}" text-anchor="end" class="ax">${h/4*x}</text><text x="${e-34+8}" y="${m(x,4)+4}" class="ax">${u/4*x}</text>`;return l.forEach((x,b)=>{x&&(f+=`<rect x="${v(b)-g/2}" y="${m(x,h)}" width="${g}" height="${m(0,h)-m(x,h)}" fill="var(--ch-hi)"><title>${p(n[b].date)}: ${x} Klicks, CHF ${fi(c[b])}</title></rect>`),b%(e<520?7:3)===0&&(f+=`<text x="${v(b)}" y="${t-6}" text-anchor="middle" class="ax">${p(n[b].date)}</text>`)}),f+`<path d="M${c.map((x,b)=>`${v(b).toFixed(1)} ${m(x,u).toFixed(1)}`).join("L")}" fill="none" style="stroke:var(--ch-line);stroke-width:1.6;stroke-linejoin:round"/></svg>`}function Lx(n){let{view:e,DEMO:t,ic:i}=n,s=(r,a,o="")=>`<div><span>${r}</span><b>${a}</b>${o?`<small>${o}</small>`:""}</div>`;e.innerHTML=n.head("Werbung \xB7 Google-Suche Schweiz","Kampagnen",t?tl:ah)+n.tile("Kampagne \xABNox \xB7 Suche \xB7 Schweiz\xBB","flag",`<div class="ads-facts">${s("Budget pro Tag","CHF 10","ab Woche 3 CHF 12, im Schnitt")}${s("H\xF6chstgebot pro Klick",`CHF ${rh}`,"gilt f\xFCr alle Gruppen")}${s("Gebiet und Sprache","Schweiz, Deutsch","nur wer wirklich hier ist")}${s("Zeiten","Mo\u2013Fr, 7\u201319 Uhr","wenn Firmen suchen")}${s("Wo","Nur Google-Suche","keine Banner auf anderen Seiten")}${s("Ziel","Best\xE4tigter Bericht",`gut bis CHF ${If}, h\xF6chstens CHF ${br}`)}</div><p class="note" style="margin-top:14px">Google darf an einzelnen Tagen mehr ausgeben als das Tagesbudget und gleicht das \xFCber den Monat aus.</p>`)+`<div class="ads-groups">${Ci.map(r=>`<section class="t"><header class="t-h"><span class="ads-gn"><i style="background:${Ra(r.c)}"></i>${r.name}</span>${t?tl:mi("st-erledigt","Entwurf")}</header><p class="ads-who">${r.who}</p>
      <div class="ads-two"><div><span>Anteil am Budget</span><b>ca. ${r.share} %</b></div><div><span>Zielseite</span><a class="ul" href="${r.page[1]}" target="_blank" rel="noopener">${r.page[0]}</a></div></div>
      <h4>Suchbegriffe</h4><ul class="ads-kw">${r.kw.map(([a,o])=>`<li><span>${o==="e"?`[${a}]`:`\xAB${a}\xBB`}</span><em>${o==="e"?"Exakt":"Wortgruppe"}</em></li>`).join("")}</ul></section>`).join("")}</div><div class="g" style="margin-top:var(--gap)">`+n.tile(`Ausschl\xFCsse \xB7 ${Rf.length}`,"lock",`<p class="ads-who">Bei diesen W\xF6rtern erscheint keine Anzeige. So zahlen wir nicht f\xFCr Jobsuchende oder Privatpersonen.</p><div class="ads-neg">${Rf.map(r=>`<span>${r}</span>`).join("")}</div>`,{cls:"c8"})+n.tile("Kurz erkl\xE4rt","abc",'<dl class="ads-dl"><dt>Exakt</dt><dd>Die Anzeige erscheint nur, wenn jemand genau das sucht oder dasselbe meint.</dd><dt>Wortgruppe</dt><dd>Davor und danach d\xFCrfen weitere W\xF6rter stehen, der Sinn bleibt gleich.</dd><dt>H\xF6chstgebot</dt><dd>Mehr kostet ein Klick nicht. Meist ist es weniger.</dd></dl>',{cls:"c4"})+"</div>"}var Is={g:0,dev:innerWidth<760?"m":"d",v:0};function Dx(n){let{view:e,DEMO:t}=n,i=(r,a,o)=>`<div class="seg" id="${r}">${a.map(([d,l])=>`<button type="button" data-k="${d}" class="${String(o)===String(d)?"on":""}" aria-pressed="${String(o)===String(d)}">${l}</button>`).join("")}</div>`;e.innerHTML=n.head("Werbung \xB7 Vorschau","Anzeigen",t?tl:ah)+'<div id="adsV"></div>';let s=()=>{let r=Ci[Is.g],[a,o,d,l,c]=Ex[Is.v],h=Is.dev==="m",u=[a,o,d],m=[l,c];el("#adsV",e).innerHTML=`<div class="ads-bar">${i("adsG",Ci.map((v,g)=>[g,v.name]),Is.g)}${i("adsD",[["m","Handy"],["d","Computer"]],Is.dev)}${i("adsT",[[0,"Variante 1"],[1,"Variante 2"],[2,"Variante 3"]],Is.v)}</div>
      <div class="g"><section class="t c7 ads-stage"><div class="ads-serp${h?" m":""}"><div class="ads-q">${n.glyph("search","gi")}<span>${r.kw[0][0]}</span></div><div class="ads-ad"><div class="ads-sp">Gesponsert</div><div class="ads-src"><span class="ads-fav"><svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg></span><span><b>Nox Security</b><small>${["noxsecure.com",...r.path].join(" \u203A ")}</small></span></div>
      <div class="ads-tt">${u.map(v=>r.heads[v]).join(" \u2013 ")}</div><p>${m.map(v=>r.descs[v]).join(" ")}</p><div class="ads-sl">${Sx.map(([v,g])=>`<div><b>${v}</b>${h?"":`<small>${g}</small>`}</div>`).join("")}</div></div><div class="ads-sk"><i></i><i></i><i></i></div></div>
      <p class="note">Ungef\xE4hre Darstellung. Google stellt Titel und Texte selbst zusammen und zeigt oft nur einen Teil davon.</p></section>
      ${n.tile("Alle Texte dieser Gruppe","abc",`<h4 class="ads-h4">Titel \xB7 h\xF6chstens 30 Zeichen</h4><ul class="ads-tx">${r.heads.map((v,g)=>`<li class="${u.includes(g)?"on":""}"><span>${v}</span><em>${v.length}</em></li>`).join("")}</ul><h4 class="ads-h4">Beschreibungen \xB7 h\xF6chstens 90 Zeichen</h4><ul class="ads-tx">${r.descs.map((v,g)=>`<li class="${m.includes(g)?"on":""}"><span>${v}</span><em>${v.length}</em></li>`).join("")}</ul><p class="note" style="margin-top:12px">Fett: in dieser Vorschau verwendet.</p>`,{cls:"c5"})}</div>`;for(let[v,g]of[["adsG","g"],["adsD","dev"],["adsT","v"]])el("#"+v,e).addEventListener("click",p=>{let f=p.target.closest("button");f&&(Is[g]=g==="dev"?f.dataset.k:+f.dataset.k,s(),el(`#${v} .on`,e)?.focus({preventScroll:!0}))})};s()}function Ix(n){let{view:e,ic:t}=n,i=sh.reduce((s,r)=>s+r.amt,0);e.innerHTML=n.head("Werbung \xB7 8 Wochen ab Start","Plan",mi("st-erledigt","Startdatum offen"))+n.tile("Zeitplan","cal",`<div class="ads-gt"><div class="ads-gr ads-gh"><span></span><div>${Array.from({length:8},(s,r)=>`<i>${r+1}</i>`).join("")}</div></div>${sh.map(s=>`<div class="ads-gr"><span><b>${s.name}</b><small>${s.sum}</small></span><div>${s.bars.map(([r,a,o])=>`<em class="tint-${s.c}" style="grid-column:${r}/${a+1}" title="Woche ${r}\u2013${a}: ${o}">${o}</em>`).join("")}</div></div>`).join("")}</div><p class="note" style="margin-top:12px">Zahlen oben: Wochen ab Start. Bing und LinkedIn kommen nur dazu, wenn die Google-Anzeigen funktionieren.</p>`)+'<div class="g" style="margin-top:var(--gap)">'+n.tile("Budget pro Kanal","bank",`<div class="ads-rows">${sh.map(s=>`<div class="ads-row"><div class="ads-rn"><i style="background:${Ra(s.c)}"></i><b>${s.name}</b></div><span>${s.sum}</span><div class="bar"><i style="width:${s.amt/i*100}%;background:${Ra(s.c)}"></i></div><small>${s.note}</small></div>`).join("")}</div><p class="note" style="margin-top:14px">Zusammen rund USD 1000. Das ist die Obergrenze, nicht das Ziel.</p>`,{cls:"c5"})+n.tile("Woche f\xFCr Woche","flag",`<ol class="ads-wk">${Tx.map(([s,r])=>`<li><b>${s}</b><span>${r}</span></li>`).join("")}</ol>`,{cls:"c7"})+n.tile("Das machst du","users",`<ul class="ads-td">${Ax.map(s=>`<li><i></i><span>${s}</span></li>`).join("")}</ul>`,{cls:"c6"})+n.tile("Das mache ich (Claude)","check",`<ul class="ads-td">${kx.map(([s,r])=>`<li><i class="${r?"ok":""}">${r?t("check"):""}</i><span>${s}</span>${r?mi("st-ok","Bereit"):mi("st-erledigt","Offen")}</li>`).join("")}</ul>`,{cls:"c6"})+"</div>"}var Ff={ads_stats:()=>{let n={mail:[2,1,2,1,2,2,3,2,2,1,2,3,2,3,2],web:[1,2,1,1,2,1,2,1,2,1,2,2,1,2,2],kmu:[1,0,1,1,1,1,0,1,1,2,1,1,2,1,2]},e={mail:2.3,web:2.95,kmu:3.7},t={mail:[4,8,13],web:[11],kmu:[9]},i=[],s=new Date;s.setHours(12,0,0,0);let r=0;for(let a=21;a>=1;a--){let o=new Date(s);o.setDate(o.getDate()-a);let d=o.getDay()===0||o.getDay()===6,l={};for(let c in n){let h=d?0:n[c][r];l[c]={clicks:h,cost:Math.round(h*e[c]*(.94+r*7%5*.03)*100)/100,leads:!d&&t[c].includes(r)?1:0}}d||r++,i.push({date:o.toISOString(),groups:l})}return{ok:!0,days:i}}};var Hf={key:"dokumente",label:"Dokumente",icon:"report",items:[["neu","Neu erstellen","abc"],["archiv","Archiv","layers"],["absender","Absender","bank"]]},Fx=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),mt={},be=n=>(mt.esc||Fx)(n),Pt=n=>mt.ic?mt.ic(n):"",Dn=n=>mt.glyph?mt.glyph(n,"gi"):Pt(n),Ns=n=>mt.toast?mt.toast(n):console.log(n),ol=n=>mt.go?mt.go(n):location.hash=n.replace(/^#/,""),ft=(n,e=document)=>e.querySelector(n),Er=(n,e=document)=>[...e.querySelectorAll(n)],Fs=(n,e,t="")=>mt.head?mt.head(n,e,t):`<div class="phead"><div><div class="ey"><i></i>${n}</div><h1>${e}</h1></div><div class="ctrl">${t}</div></div>`,Uf=(n,e,t,i="")=>`<div class="phead hubh"><div><div class="ey"><i></i>${n}</div><h1>${e} <span>${t}</span></h1></div><div class="ctrl">${i}</div></div>`,oh=({href:n,icon:e,title:t,desc:i,value:s="",unit:r="",viz:a="",foot:o=""})=>`<a class="hub" href="${n}"><div class="hub-top"><span class="hub-ic">${Dn(e)}</span><span class="hub-go">${Pt("arrow")}</span></div><h3>${t}</h3><p>${i}</p><div class="hub-v">${s!==""?`<b>${s}</b><span>${r}</span>`:""}</div><div class="hub-viz">${a}</div><div class="hub-f">${o}</div></a>`,ph=(n,e="")=>`<div class="empty"><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,dl=()=>`<section class="t">${ph("Das hat nicht geklappt.","Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden.")}</section>`,Jt=n=>{let e=Math.round((+n||0)*100)/100,t=e<0,[i,s]=Math.abs(e).toFixed(2).split(".");return`${t?"\u2212":""}${i.replace(/\B(?=(\d{3})+(?!\d))/g,"'")}.${s}`},It=n=>{let e=parseFloat(String(n??"").replace(/['’\s]/g,"").replace(",","."));return isFinite(e)?e:0},Zi=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ji=(n,e)=>{let t=n?new Date(n+"T12:00:00"):new Date;return t.setDate(t.getDate()+e),Zi(t)},Ri=n=>{if(!n)return"";let e=new Date(String(n).length<=10?n+"T12:00:00":n);return isNaN(e)?be(n):e.toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"})},Ux=n=>n?new Date(n).toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"}):"\u2013",At={rechnung:{label:"Rechnung",word:"Rechnung",prefix:"R",icon:"report",desc:"Leistungen verrechnen, mit Zahlungsangaben und F\xE4lligkeit.",money:!0},offerte:{label:"Offerte",word:"Offerte",prefix:"O",icon:"abc",desc:"Projekt, Umfang und Preis anbieten, mit Zeitplan und Annahme.",money:!0},vertrag:{label:"Vertrag",word:"Vertrag",prefix:"V",icon:"lock",desc:"Parteien, Gegenstand, Laufzeit und Bestimmungen, zum Unterschreiben.",money:!1},bericht:{label:"Bericht",word:"Bericht",prefix:"B",icon:"rating",desc:"Ergebnis einer Pr\xFCfung: Note, Befunde, n\xE4chste Schritte.",money:!1},mahnung:{label:"Mahnung",word:"Mahnung",prefix:"M",icon:"bell",desc:"An eine offene Rechnung erinnern, mit neuer Frist.",money:!0}},ll=[["entwurf","Entwurf"],["versendet","Versendet"],["bezahlt","Bezahlt"],["abgelehnt","Abgelehnt"]],zx=n=>(ll.find(e=>e[0]===n)||ll[0])[1],uh={entwurf:"c-grey",versendet:"c-blue",bezahlt:"c-green",abgelehnt:"c-red"},Vf=n=>`<span class="dk-st ${uh[n]||"c-grey"}"><i></i>${zx(n)}</span>`,Gf={name:"Nox Security",person:"Timo Hinners",street:"H\xF6libachstrasse 122b",zip_city:"8912 Obfelden",email:"info@noxsecure.com",web:"noxsecure.com",uid:"",vat:!1,vat_rate:8.1};function Li(n){let e=Zi(new Date),t={recipient:{name:"",contact:"",street:"",zip_city:"",email:""},date:e,title:"",notes:""};return n==="rechnung"?{...t,due:ji(e,30),period:"",positions:[{text:"",qty:1,price:0}],terms:"Zahlbar innert 30 Tagen netto."}:n==="mahnung"?{...t,due:ji(e,10),stage:"1",ref:"",ref_date:"",positions:[{text:"Offener Betrag aus Rechnung",qty:1,price:0}],terms:"Bitte begleichen Sie den offenen Betrag bis zum genannten Datum. Hat sich Ihre Zahlung mit diesem Schreiben gekreuzt, betrachten Sie es als gegenstandslos."}:n==="offerte"?{...t,valid:ji(e,30),rows:[["Projekt",""],["Umfang",""],["Start",""]],positions:[{text:"",qty:1,price:0}],schedule:[["",""]]}:n==="vertrag"?{...t,rows:[["Parteien",""],["Gegenstand",""],["Laufzeit",""],["Verg\xFCtung",""],["K\xFCndigung",""]],clauses:[["Leistung",""],["Mitwirkung",""],["Vertraulichkeit",""],["Haftung",""],["Recht und Gerichtsstand",""]]}:n==="bericht"?{...t,checked:"",rows:[["Gesamtnote",""],["Gepr\xFCft",""],["Befunde",""],["Wichtigster Schritt",""]],findings:[["","","Hinweis"]],areas:[["E-Mail-Schutz",""],["Verschl\xFCsselung",""],["Website",""]],steps:[""]}:t}var Bx=n=>(n.positions||[]).reduce((e,t)=>e+It(t.qty)*It(t.price),0);function Da(n,e,t){let i=Bx(e),s=t.vat?Math.round(i*It(t.vat_rate))/100:0;return{sub:i,vat:s,total:Math.round((i+s)*100)/100,show:!!At[n]?.money}}var Ox='<svg aria-hidden="true" viewBox="0 0 97.7 100" style="width:18px;height:18px;flex:none"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>',_t=(n,e)=>String(n??"").trim()?be(n):`<span class="ph">${e}</span>`,Mr=(...n)=>n.filter(e=>e!=null&&e!=="").map(e=>`<div>${e}</div>`).join("");function Wf(n){return`<div class="dp-brand"><div class="dp-logo">${Ox}<span>nox</span></div><div class="dp-sub">${n}</div></div>`}function $x(n,e,t,i=""){let s=(n.zip_city||"").replace(/^\d{4,5}\s*/,"").trim();return`<div class="dp-foot">${i}<div class="dp-fl"><span>${be(n.name||"Nox Security")}${s?", "+be(s):""}</span><span>Seite ${e} von ${t}</span></div></div>`}function wr(n){return Mr(_t(n.name,"[Firma]"),n.person?be(n.person):"",_t(n.street,"[Strasse Nr.]"),_t(n.zip_city,"[PLZ Ort]"),n.email?be(n.email):"",n.web?be(n.web):"")}function Pa(n){return Mr(_t(n.name,"[Empf\xE4nger]"),n.contact?be(n.contact):"",n.street?be(n.street):"",_t(n.zip_city,"[PLZ Ort]"))}function nl(n,e,t){return`<div class="dp-head">${Wf(n)}<div class="dp-meta">${e.map(([i,s])=>`<div class="dp-ml">${i}</div><div class="dp-mv">${s}</div>`).join("")}</div></div><h1 class="dp-word">${be(t)}</h1><div class="dp-rule"></div>`}function il(n,e){return`<div class="dp-fhead">${Wf(n)}</div><h1 class="dp-fword">${be(e)}</h1><div class="dp-rule"></div>`}var sl=(n,e=!1)=>`<div class="dp-rows">${n.filter(t=>(t[0]||"").trim()||(t[1]||"").trim()).map((t,i)=>`<div class="dp-rl">${e?`<span class="dp-n">${i+1}</span>`:""}${be(t[0])}</div><div class="dp-rv">${_t(t[1],"[\u2026]")}</div>`).join("")}</div>`;function lh(n){return`<table class="dp-tbl"><thead><tr><th>Leistung</th><th>Menge \xD7 Ansatz</th><th>Betrag CHF</th></tr></thead><tbody>${n.map(e=>`<tr><td>${_t(e.text,"[Leistung]")}</td><td>${be(String(It(e.qty)).replace(".","."))} \xD7 ${Jt(e.price)}</td><td>${Jt(It(e.qty)*It(e.price))}</td></tr>`).join("")}</tbody></table>`}function zf(n,e){return`<div class="dp-sums">${n.vat||e.vat?`<span>Zwischensumme</span><span>${Jt(n.sub)}</span><span>MWST ${String(It(e.vat_rate)).replace(".",".")} %</span><span>${Jt(n.vat)}</span>`:""}<span class="dp-tot">Total CHF</span><span class="dp-tot">${Jt(n.total)}</span></div>`}function rl(n,e){return`<div class="dp-block"><div class="dp-bt">${n}</div><div class="dp-bg">${e.map(([t,i])=>`<span>${t}</span><span>${i}</span>`).join("")}</div></div>`}var Bf=(n,e)=>`<div class="dp-sign">${[n,e].map(t=>`<div><div class="dp-sn">${_t(t,"[Name]")}</div><div class="dp-sl"></div><div class="dp-sc">Ort, Datum, Unterschrift</div></div>`).join("")}</div>`,ch=(n,e)=>{let t=[];for(let i=0;i<n.length;i+=e)t.push(n.slice(i,i+e));return t.length?t:[[]]},Hx=n=>String(n||"").replace(/\s+/g,"").replace(/(.{4})(?=.)/g,"$1 "),fh=n=>[["Empf\xE4nger",_t(n.holder,"[Empf\xE4nger]")+(n.holder_address?`<br>${be(n.holder_address)}`:"")],["Bank",_t(n.bank,"[Bank]")],["IBAN",_t(Hx(n.iban),"[IBAN]")]].concat(n.message?[["Mitteilung",`<b>${be(n.message)}</b> (bitte genau so angeben)`]]:[]);function Vx(n,e){let t=n.kind,i=At[t]||At.rechnung,s=n.data||Li(t),r=s.recipient||{},a=n.number||`${i.prefix}-${new Date().getFullYear()}-\u2026`,o=`${be(i.word)} ${be(a)}`,d=Da(t,s,e),l=(s.positions||[]).filter(m=>(m.text||"").trim()||It(m.price)),c=rl("Zahlung",fh(e).concat([["Rechnung",be(a)]]).concat(e.uid||e.vat?[["UID",_t(e.uid,"[UID]")+(e.vat?" MWST":"")]]:[])),h=[];if(t==="rechnung"||t==="mahnung"){let m=t==="rechnung"?[["Von",wr(e)],["An",Pa(r)],[`<div>Rechnungsdatum</div><div>F\xE4llig am</div>${s.period?"<div>Zeitraum</div>":""}`,Mr(_t(Ri(s.date),"[Datum]"),_t(Ri(s.due),"[Datum]"),s.period?be(s.period):"")]]:[["Von",wr(e)],["An",Pa(r)],["<div>Mahndatum</div><div>Zahlbar bis</div>",Mr(_t(Ri(s.date),"[Datum]"),_t(Ri(s.due),"[Datum]"))]],v=t==="mahnung"?sl([["Mahnstufe",`${be(s.stage||"1")}. Mahnung`],["Rechnung",s.ref||""],["Rechnungsdatum",s.ref_date?Ri(s.ref_date):""]]):s.title?`<div class="dp-subj">${be(s.title)}</div>`:"",g=l.slice(0,t==="mahnung"?6:8),p=ch(l.slice(g.length),20),f=l.length>g.length,x=zf(d,e)+'<div class="dp-sep"></div>'+c+(s.notes?`<div class="dp-note">${be(s.notes)}</div>`:""),b=`<div class="dp-terms"><b>Konditionen.</b> ${be(s.terms||"")}</div>`;h.push(nl(o,m,i.word)+v+lh(g)+(f?'<div class="dp-cont">Fortsetzung auf der n\xE4chsten Seite</div>':x)+`__FOOT__${f?"":b}`),f&&p.forEach((_,E)=>h.push(il(o,"Positionen")+lh(_)+(E===p.length-1?x:"")+`__FOOT__${E===p.length-1?b:""}`))}else if(t==="offerte"){let m=[["Erstellt von",wr(e)],["F\xFCr",Pa(r)],["<div>Datum</div><div>G\xFCltig bis</div>",Mr(_t(Ri(s.date),"[Datum]"),_t(Ri(s.valid),"[Datum]"))]],v=(s.rows||[]).slice();v.splice(Math.min(2,v.length),0,["Investition",`CHF ${Jt(d.total)}${e.vat?" inkl. MWST":""}`]),h.push(nl(o,m,i.word)+(s.title?`<div class="dp-subj">${be(s.title)}</div>`:"")+sl(v)+"__FOOT__");let g=ch(l,14);g.forEach((p,f)=>{let x=f===g.length-1,b=(s.schedule||[]).filter(_=>(_[0]||"").trim()||(_[1]||"").trim());h.push(il(o,"Leistungen und Preise")+lh(p)+(x?zf(d,e)+(b.length?'<div class="dp-sep"></div>'+rl("Zeitplan",b.map(_=>[be(_[0]),be(_[1])])):"")+(s.notes?`<div class="dp-note">${be(s.notes)}</div>`:"")+'<div class="dp-accept">Annahme der Offerte</div>'+Bf(e.person||e.name,r.contact||r.name):"")+"__FOOT__")})}else if(t==="vertrag"){let m=[["Anbieter",wr(e)],["Kunde",Pa(r)],["Datum",_t(Ri(s.date),"[Datum]")]];h.push(nl(o,m,i.word)+(s.title?`<div class="dp-subj">${be(s.title)}</div>`:"")+sl(s.rows||[])+"__FOOT__");let v=(s.clauses||[]).filter(p=>(p[0]||"").trim()||(p[1]||"").trim()),g=ch(v,12);g.forEach((p,f)=>{let x=f===g.length-1,b=f*12;h.push(il(o,"Bestimmungen")+`<div class="dp-rows">${p.map((_,E)=>`<div class="dp-rl"><span class="dp-n">${b+E+1}</span>${be(_[0])}</div><div class="dp-rv">${_t(_[1],"[\u2026]")}</div>`).join("")}</div>`+(x?(s.notes?`<div class="dp-note">${be(s.notes)}</div>`:"")+Bf(e.person||e.name,r.contact||r.name):"")+"__FOOT__")})}else if(t==="bericht"){let m=[["Erstellt von",wr(e)],["F\xFCr",Pa(r)],["<div>Stand</div><div>Gepr\xFCft</div>",Mr(_t(Ri(s.date),"[Datum]"),_t(s.checked,"[Domain]"))]];h.push(nl(o,m,i.word)+(s.title?`<div class="dp-subj">${be(s.title)}</div>`:"")+sl(s.rows||[])+"__FOOT__");let v=(s.findings||[]).filter(f=>(f[0]||"").trim()),g=(s.areas||[]).filter(f=>(f[0]||"").trim()),p=(s.steps||[]).filter(f=>(f||"").trim());h.push(il(o,"Befunde")+`<table class="dp-tbl dp-tbl3"><thead><tr><th>Befund</th><th>Host</th><th>Stufe</th></tr></thead><tbody>${(v.length?v:[["","",""]]).slice(0,16).map(f=>`<tr><td>${_t(f[0],"[Befund]")}</td><td>${_t(f[1],"[Host]")}</td><td>${be(f[2]||"")}</td></tr>`).join("")}</tbody></table>`+(g.length?'<div class="dp-sep"></div>'+rl("Noten nach Bereich",g.map(f=>[be(f[0]),_t(f[1],"[Note]")])):"")+(p.length?'<div class="dp-sep"></div>'+rl("N\xE4chste Schritte",p.map((f,x)=>[String(x+1),be(f)])):"")+"__FOOT__")}let u=h.length;return h.map((m,v)=>{let[g,p=""]=m.split("__FOOT__");return g+$x(e,v+1,u,p)})}var qf=(n,e)=>Vx(n,e).map(t=>`<div class="dpage">${t}</div>`).join(""),al={...Gf},Of={holder:"Muster Bank AG",holder_address:"Beispielweg 1, 8000 Z\xFCrich",bank:"Muster Bank AG, Z\xFCrich",iban:"CH9300762011623852957",message:"Beispiel, CH",locked_at:new Date(Date.now()-9*864e5).toISOString()},Ki=[],yr=(n,e,t,i,s,r,a)=>{let o=new Date(Date.now()-i*864e5).toISOString(),d={id:`dd-${e}`,kind:n,number:e,customer_id:null,customer_name:r,title:s,status:t,created_at:o,updated_at:o,data:a};d.total_chf=Da(n,a,al).total,Ki.push(d)};(()=>{let n=(e,t,i,s)=>({name:e,contact:t,street:i,zip_city:s,email:""});yr("rechnung","R-2026-003","versendet",2,"Schnell-Check mit Bericht","Beispiel Treuhand AG",{...Li("rechnung"),recipient:n("Beispiel Treuhand AG","Anna Muster","Musterweg 4","8000 Z\xFCrich"),date:ji(Zi(new Date),-2),due:ji(Zi(new Date),28),period:"Dezember 2026",title:"Sicherheitsbericht beispiel-treuhand.ch",positions:[{text:"Vollbericht Sicherheitspr\xFCfung, eine Domain",qty:1,price:490},{text:"Besprechung der Befunde (Stunden)",qty:1.5,price:140}]}),yr("rechnung","R-2026-002","bezahlt",21,"Monitor Basis, Quartal","Muster Bau GmbH",{...Li("rechnung"),recipient:n("Muster Bau GmbH","","Baustrasse 12","6000 Luzern"),date:ji(Zi(new Date),-21),due:ji(Zi(new Date),9),positions:[{text:"Nox Monitor Basis, 3 Monate",qty:3,price:89}]}),yr("offerte","O-2026-002","versendet",5,"Begleitete Pr\xFCfung","Demo Praxis AG",{...Li("offerte"),recipient:n("Demo Praxis AG","Dr. Beispiel","Praxisgasse 1","3000 Bern"),rows:[["Projekt","Begleitete Pr\xFCfung demo-praxis.ch"],["Umfang","Website, E-Mail-Schutz, DNS, zwei Termine"],["Start","Januar 2027"]],positions:[{text:"Aktive Pr\xFCfung nach Freigabe",qty:1,price:1200},{text:"Workshop mit dem IT-Partner (Stunden)",qty:3,price:140}],schedule:[["Woche 1","Freigabe und Pr\xFCfung"],["Woche 2","Bericht und Besprechung"]]}),yr("vertrag","V-2026-001","entwurf",1,"Monitor-Abo","Beispiel Treuhand AG",{...Li("vertrag"),recipient:n("Beispiel Treuhand AG","Anna Muster","Musterweg 4","8000 Z\xFCrich"),rows:[["Parteien","Nox Security und Beispiel Treuhand AG"],["Gegenstand","Laufende Pr\xFCfung von beispiel-treuhand.ch"],["Laufzeit","12 Monate ab 1. Januar 2027"],["Verg\xFCtung","CHF 89 pro Monat"],["K\xFCndigung","Mit 30 Tagen auf Ende der Laufzeit"]],clauses:[["Leistung","Nox pr\xFCft die vereinbarten Domains w\xF6chentlich von aussen."],["Mitwirkung","Der Kunde nennt eine Ansprechperson f\xFCr Befunde."],["Vertraulichkeit","Beide Seiten behandeln Befunde vertraulich."],["Haftung","Nox haftet nur f\xFCr grobe Fahrl\xE4ssigkeit und Absicht."],["Recht und Gerichtsstand","Schweizer Recht, Gerichtsstand Affoltern am Albis."]]}),yr("bericht","B-2026-004","versendet",3,"Schnell-Check","Demo Praxis AG",{...Li("bericht"),recipient:n("Demo Praxis AG","Dr. Beispiel","Praxisgasse 1","3000 Bern"),checked:"demo-praxis.ch",rows:[["Gesamtnote","C \xB7 712 von 950"],["Gepr\xFCft","demo-praxis.ch und 3 Subdomains"],["Befunde","2 Handeln \xB7 4 Verbessern \xB7 6 In Ordnung"],["Wichtigster Schritt","DMARC auf p=quarantine setzen"]],findings:[["DMARC fehlt","demo-praxis.ch","Handeln"],["Kein HSTS","www.demo-praxis.ch","Verbessern"],["TLS 1.0 aktiv","mail.demo-praxis.ch","Handeln"]],areas:[["E-Mail-Schutz","D"],["Verschl\xFCsselung","C"],["Website","B"]],steps:["DMARC-Eintrag setzen und Berichte auswerten","TLS 1.0 und 1.1 auf dem Mailserver abschalten","HSTS mit einem Jahr Laufzeit aktivieren"]}),yr("mahnung","M-2026-001","entwurf",0,"Zahlungserinnerung R-2026-001","Beispiel Hotel AG",{...Li("mahnung"),recipient:n("Beispiel Hotel AG","","Seestrasse 8","6340 Baar"),ref:"R-2026-001",ref_date:ji(Zi(new Date),-45),positions:[{text:"Offener Betrag aus Rechnung R-2026-001",qty:1,price:490}]})})();var dh=n=>JSON.parse(JSON.stringify(n)),Gx=({data:n,...e})=>e,Xf={doc_list:async()=>({ok:!0,documents:Ki.map(Gx).sort((n,e)=>e.updated_at.localeCompare(n.updated_at))}),doc_get:async({id:n})=>{let e=Ki.find(t=>t.id===n);if(!e)throw Object.assign(new Error("invalid"),{code:"invalid"});return{ok:!0,document:dh(e)}},doc_save:async({document:n})=>{let e=new Date().toISOString(),t=n.id&&Ki.find(i=>i.id===n.id);if(!t){let i=At[n.kind]||At.rechnung,s=new Date().getFullYear(),r=`${i.prefix}-${s}-`,a=Math.max(0,...Ki.filter(o=>o.number?.startsWith(r)).map(o=>+o.number.slice(r.length)||0))+1;t={id:`dd-${Date.now().toString(36)}`,created_at:e,number:n.number||r+String(a).padStart(3,"0")},Ki.push(t)}return Object.assign(t,dh(n),{id:t.id,number:n.number||t.number,updated_at:e,created_at:t.created_at}),{ok:!0,document:dh(t)}},doc_delete:async({id:n})=>{let e=Ki.findIndex(t=>t.id===n);return e>=0&&Ki.splice(e,1),{ok:!0}},bank_get:async()=>({ok:!0,bank:Of&&{...Of}}),bank_save:async()=>{throw Object.assign(new Error("locked"),{code:"locked"})},settings_get:async()=>({ok:!0,sender:{...al}}),settings_save:async({sender:n})=>(al={...al,...n},{ok:!0})},Sr=null;async function mh(){if(Sr)return Sr;let[n,e]=await Promise.all([mt.api("settings_get").catch(()=>({})),mt.api("bank_get").catch(()=>({failed:!0}))]),{bank:t,iban:i,...s}=n.sender||{},r={...Gf,...s,...e.bank||{},bankFailed:!!e.failed};return e.failed?r:(Sr=r,Sr)}var cl=n=>["street","zip_city","bank","iban"].filter(e=>!String(n[e]||"").trim()).concat(n.vat&&!n.uid?["uid"]:[]),Yf={street:"Strasse",zip_city:"PLZ Ort",bank:"Bank",iban:"IBAN",uid:"UID"},La=null;async function Wx(){if(La)return La;try{La=(await mt.api("crm_list")).customers||[]}catch{La=[]}return La}var $f=0;async function Kf(n,e){mt=e||{};let t=++$f,i=mt.view,s=n.split("/"),r=s[1]||"",a=()=>t===$f;try{if(!r)return await qx(i,a);if(r==="neu")return Yx(i);if(r==="archiv")return await Kx(i,a);if(r==="absender")return await Zf(i,a);if(r==="doc"){let o=s.slice(2).join("/")||"neu";return await Qx(i,o,a)}ol("#dokumente")}catch(o){console.error(o),a()&&(i.innerHTML=Fs("Dokumente","Dokumente")+dl())}}async function qx(n,e){n.innerHTML=Uf("Dokumente \xB7 Nox-Vorlage","Dokumente","Rechnungen und Vertr\xE4ge",`<a class="btn btn--p" href="#dokumente/neu" data-metal>${Pt("plus")}Neues Dokument</a>`)+'<div class="ld">Dokumente werden geladen \u2026</div>';let t=[],i;try{[t,i]=await Promise.all([mt.api("doc_list").then(c=>c.documents||[]),mh()])}catch{e()&&(n.querySelector(".ld").outerHTML=dl());return}if(!e())return;let s=t.filter(c=>(c.kind==="rechnung"||c.kind==="mahnung")&&c.status==="versendet"),r=s.reduce((c,h)=>c+It(h.total_chf),0),a=t.filter(c=>c.kind==="rechnung"&&c.status==="bezahlt").reduce((c,h)=>c+It(h.total_chf),0),o=cl(i),d=Object.keys(At).map((c,h)=>[c,t.filter(u=>u.kind===c).length,h]),l=t.length?`<div class="dk-mix">${d.filter(c=>c[1]).map(([c,h,u])=>`<i class="dkc${u+1}" style="flex:${h}" title="${At[c].label}: ${h}"></i>`).join("")}</div>`:"";n.innerHTML=Uf("Dokumente \xB7 Nox-Vorlage","Dokumente","Rechnungen und Vertr\xE4ge",`<a class="btn btn--w" href="#dokumente/archiv">${Pt("table")}Archiv</a><a class="btn btn--p" href="#dokumente/neu" data-metal>${Pt("plus")}Neues Dokument</a>`)+(o.length?`<div class="dk-hint">${Dn("bank")}<span><b>Absender unvollst\xE4ndig.</b> Es fehlen ${o.map(c=>Yf[c]).join(", ")}. Bis dahin stehen Platzhalter in eckigen Klammern auf den Dokumenten.</span><a class="btn btn--w btn--s" href="#dokumente/absender">Erg\xE4nzen</a></div>`:"")+'<div class="hubs">'+oh({href:"#dokumente/neu",icon:"abc",title:"Neu erstellen",desc:"Rechnung, Offerte, Vertrag, Bericht oder Mahnung in der festen Nox-Vorlage, mit Live-Vorschau.",value:"5",unit:"Vorlagen",viz:`<div class="dk-kinds">${Object.entries(At).map(([c,h],u)=>`<span class="dk-k dkc${u+1}">${h.label}</span>`).join("")}</div>`,foot:"Als PDF speichern oder drucken"})+oh({href:"#dokumente/archiv",icon:"layers",title:"Archiv",desc:"Alle Dokumente mit Nummer, Kunde, Status und Betrag.",value:String(t.length),unit:t.length===1?"Dokument":"Dokumente",viz:l,foot:s.length?`<span class="dk-dot c-blue"></span>CHF ${Jt(r)} offen in ${s.length} ${s.length===1?"Rechnung":"Rechnungen"}`:"Nichts offen"})+oh({href:"#dokumente/absender",icon:"bank",title:"Absender",desc:"Adresse, Bank, IBAN und MWST, die auf jedem Dokument stehen.",value:o.length?String(o.length):"\u2713",unit:o.length?"Angaben fehlen":"vollst\xE4ndig",foot:i.vat?`MWST-pflichtig, ${It(i.vat_rate)} %`:"Ohne MWST (nicht MWST-pflichtig)"})+`</div><div class="hub-more"><section class="t"><header class="t-h"><span class="t-l">${Dn("clock")}Zuletzt bearbeitet</span><a class="t-go" href="#dokumente/archiv" aria-label="Archiv \xF6ffnen">${Pt("arrow")}</a></header>${t.length?`<div class="dk-list">${t.slice(0,6).map(Xx).join("")}</div>`:ph("Noch keine Dokumente.","Erstelle das erste \xFCber \xABNeues Dokument\xBB.")}</section><section class="t"><header class="t-h"><span class="t-l">${Dn("report")}Betrag nach Status</span></header><div class="dk-money"><div><span class="dk-ml c-blue">Offen</span><b>${Jt(r)}</b><small>CHF \xB7 ${s.length} offen</small></div><div><span class="dk-ml c-green">Bezahlt</span><b>${Jt(a)}</b><small>CHF \xB7 Rechnungen</small></div><div><span class="dk-ml c-amber">Offerten</span><b>${Jt(t.filter(c=>c.kind==="offerte"&&c.status==="versendet").reduce((c,h)=>c+It(h.total_chf),0))}</b><small>CHF \xB7 versendet</small></div></div></section></div>`}var hl=n=>Object.keys(At).indexOf(n)+1,Xx=n=>`<a class="dk-row" href="#dokumente/doc/${encodeURIComponent(n.id)}"><span class="dk-kb dkc${hl(n.kind)}">${be((At[n.kind]||{}).prefix||"?")}</span><span class="dk-rt"><b>${be(n.title||At[n.kind]?.label||"Dokument")}</b><small>${be(n.number||"ohne Nummer")} \xB7 ${be(n.customer_name||"ohne Kunde")}</small></span>${Vf(n.status)}<span class="dk-ra">${At[n.kind]?.money?"CHF "+Jt(n.total_chf):""}</span></a>`;function Yx(n){n.innerHTML=Fs("Dokumente \xB7 Vorlage w\xE4hlen","Neu erstellen")+`<p class="lead-t">Alle Dokumente folgen derselben Nox-Vorlage: A4, Logo oben links, grosses Titelwort, kurze Werte. W\xE4hle die Art, den Rest f\xFCllst du links aus und siehst rechts sofort das Ergebnis.</p><div class="hubs dk-choose">${Object.entries(At).map(([e,t])=>`<a class="hub" href="#dokumente/doc/neu?kind=${e}"><div class="hub-top"><span class="hub-ic dkc${hl(e)}s">${Dn(t.icon)}</span><span class="hub-go">${Pt("arrow")}</span></div><h3>${t.label}</h3><p>${t.desc}</p><div class="dk-thumb"><div class="dk-tw" style="--w:${t.word.length}">${t.word}</div><i></i><i></i><i style="width:60%"></i></div></a>`).join("")}</div>`}var Pi={kind:"",status:"",q:""};async function Kx(n,e){n.innerHTML=Fs("Dokumente \xB7 alle","Archiv")+'<div class="ld">Dokumente werden geladen \u2026</div>';let t;try{t=(await mt.api("doc_list")).documents||[]}catch{e()&&(n.querySelector(".ld").outerHTML=dl());return}if(!e())return;n.innerHTML=Fs("Dokumente \xB7 alle","Archiv",`<span class="chipd">${Dn("layers")}${t.length} ${t.length===1?"Dokument":"Dokumente"}</span><a class="btn btn--p" href="#dokumente/neu" data-metal>${Pt("plus")}Neu</a>`)+`<section class="t"><div class="dk-flt"><div class="seg" id="dkK"><button data-v="" class="on">Alle</button>${Object.entries(At).map(([a,o])=>`<button data-v="${a}">${o.label}</button>`).join("")}</div><div class="seg" id="dkS"><button data-v="" class="on">Jeder Status</button>${ll.map(([a,o])=>`<button data-v="${a}">${o}</button>`).join("")}</div><label class="dk-q">${Pt("search")}<input id="dkQ" type="search" placeholder="Nummer, Kunde, Titel" autocomplete="off"></label></div><div id="dkT"></div></section>`;let i=()=>{let a=Pi.q.toLowerCase(),o=t.filter(l=>(!Pi.kind||l.kind===Pi.kind)&&(!Pi.status||l.status===Pi.status)&&(!a||`${l.number} ${l.customer_name} ${l.title}`.toLowerCase().includes(a))),d=o.filter(l=>At[l.kind]?.money).reduce((l,c)=>l+It(c.total_chf),0);ft("#dkT").innerHTML=o.length?`<div class="scroll"><table class="tbl dk-tbl"><thead><tr><th>Art</th><th>Nummer</th><th>Kunde</th><th>Titel</th><th>Status</th><th class="r">Betrag CHF</th><th>Datum</th><th></th></tr></thead><tbody>${o.map(l=>`<tr class="cl" data-id="${be(l.id)}"><td><span class="dk-kb dkc${hl(l.kind)}">${be(At[l.kind]?.prefix||"?")}</span> ${be(At[l.kind]?.label||l.kind)}</td><td class="w" style="white-space:nowrap">${be(l.number||"\u2013")}</td><td>${be(l.customer_name||"\u2013")}</td><td>${be(l.title||"\u2013")}</td><td>${Vf(l.status)}</td><td class="r">${At[l.kind]?.money?Jt(l.total_chf):"\u2013"}</td><td style="white-space:nowrap">${Ux(l.created_at)}</td><td class="r">${Pt("arrow")}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="5">${o.length} ${o.length===1?"Dokument":"Dokumente"}</td><td class="r">${Jt(d)}</td><td colspan="2"></td></tr></tfoot></table></div>`:ph("Keine Dokumente in dieser Auswahl.",t.length?"Filter \xE4ndern oder ein neues Dokument erstellen.":"Erstelle das erste \xFCber \xABNeu\xBB."),Er("#dkT tr.cl").forEach(l=>l.onclick=()=>ol(`#dokumente/doc/${encodeURIComponent(l.dataset.id)}`))},s=(a,o)=>Er(`#${a} button`).forEach(d=>{d.classList.toggle("on",d.dataset.v===Pi[o]),d.onclick=()=>{Pi[o]=d.dataset.v,Er(`#${a} button`).forEach(l=>l.classList.toggle("on",l===d)),i()}});s("dkK","kind"),s("dkS","status");let r=ft("#dkQ");r.value=Pi.q,r.oninput=()=>{Pi.q=r.value.trim(),i()},i()}function Zx(n){let e=String(n||"").replace(/\s+/g,"").toUpperCase();if(!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(e)||/^(CH|LI)/.test(e)&&e.length!==21)return!1;let t=0;for(let i of(e.slice(4)+e.slice(0,4)).replace(/[A-Z]/g,s=>String(s.charCodeAt(0)-55)))t=(t*10+ +i)%97;return t===1}function jx(n,e){let t=i=>`<header class="t-h"><span class="t-l">${Dn("bank")}Zahlungsangaben</span>${i}</header>`;return n.bankFailed?`<section class="t dk-pay">${t("")}<p class="note">Die Zahlungsangaben konnten nicht geladen werden. Bitte die Seite neu laden.</p></section>`:n.locked_at?`<section class="t dk-pay">${t('<span class="chipd">Gesperrt</span>')}<div class="dk-spg">${fh(n).map(([i,s])=>`<span>${i}</span><span>${s}</span>`).join("")}</div><p class="note">Fest hinterlegt am ${be(mt.dLong(n.locked_at))}. Diese Angaben lassen sich im Dashboard nicht \xE4ndern oder l\xF6schen, auch nicht vom Gr\xFCnder.</p></section>`:e?`<section class="t dk-pay">${t('<span class="chipd">Fehlt noch</span>')}<form class="form" id="dkP" novalidate autocomplete="off">
    <div class="dk-g2"><label>Empf\xE4nger<input name="holder" placeholder="Wie in der Bank-App angezeigt"></label><label>Adresse des Empf\xE4ngers<input name="holder_address" placeholder="Strasse, PLZ Ort, Land"></label></div>
    <div class="dk-g2"><label>IBAN<input name="iban" placeholder="CH.. .... .... .... .... ." spellcheck="false"></label><label>Bank<input name="bank" placeholder="Name und Ort der Bank"></label></div>
    <label>Mitteilung, falls die Bank eine verlangt<input name="message" placeholder="Genau wie in der Bank-App"></label>
    <label class="dk-chk"><input type="checkbox" name="ok"><span><b>Ich habe alles mit der Bank-App verglichen</b><small>Nach dem Speichern sind die Angaben fest und lassen sich im Dashboard nicht mehr \xE4ndern.</small></span></label>
    <div class="acts"><button class="btn btn--p" type="submit">Fest speichern</button></div><p class="form-msg" hidden></p></form></section>`:`<section class="t dk-pay">${t("")}<p class="note">Noch nicht hinterlegt. Das kann nur der Gr\xFCnder.</p></section>`}function Jx(n,e){let t=n.querySelector("#dkP");if(!t)return;let i=t.querySelector(".form-msg"),s=r=>{i.textContent=r,i.hidden=!1,i.classList.add("bad")};t.addEventListener("submit",async r=>{r.preventDefault();let a=d=>t.elements[d].value.trim();if(!a("holder")||!a("holder_address")||!a("bank"))return s("Empf\xE4nger, Adresse und Bank werden gebraucht.");if(!Zx(a("iban")))return s("Die IBAN stimmt nicht, die Pr\xFCfziffer passt nicht. Bitte nochmals aus der Bank-App kopieren.");if(!t.elements.ok.checked)return s("Bitte zuerst alles vergleichen und das H\xE4kchen setzen.");let o=t.querySelector("button");o.disabled=!0;try{await mt.api("bank_save",{bank:{holder:a("holder"),holder_address:a("holder_address"),iban:a("iban"),bank:a("bank"),message:a("message")}}),mt.toast("Zahlungsangaben fest gespeichert"),e()}catch(d){o.disabled=!1,s({locked:"Die Angaben sind bereits fest hinterlegt.",iban:"Die IBAN stimmt nicht.",forbidden:"Das kann nur der Gr\xFCnder."}[d.code]||"Speichern hat nicht geklappt. Bitte nochmals versuchen.")}})}async function Zf(n,e){n.innerHTML=Fs("Dokumente \xB7 Absender","Absender")+'<div class="ld">Wird geladen \u2026</div>',Sr=null;let t=await mh();if(!e())return;let i=mt.DEMO||!!mt.ME?.owner,s=i?"":"readonly",r=(l,c,h,u="")=>`<label>${c}<input name="${l}" value="${be(t[l]??"")}" placeholder="${h}" ${s} ${u}></label>`;n.innerHTML=Fs("Dokumente \xB7 Absender","Absender",`<span class="chipd">${Dn("bank")}${cl(t).length?`${cl(t).length} Angaben fehlen`:"vollst\xE4ndig"}</span>`)+`<p class="lead-t">Diese Angaben stehen auf jedem Dokument, oben bei \xABVon\xBB und im Block \xABZahlung\xBB. Leere Felder erscheinen als Platzhalter in eckigen Klammern, nichts wird geraten.${i?"":" \xC4ndern kann nur der Gr\xFCnder."}</p>${jx(t,i)}<div class="dk-two"><section class="t"><header class="t-h"><span class="t-l">${Dn("bank")}Angaben</span></header><form class="form" id="dkF" novalidate>
      <div class="dk-g2">${r("name","Firma","Nox Security")}${r("person","Person","Vorname Nachname")}</div>
      <div class="dk-g2">${r("street","Strasse Nr.","[Strasse Nr.]")}${r("zip_city","PLZ Ort","[PLZ Ort]")}</div>
      <div class="dk-g2">${r("email","E-Mail","info@\u2026")}${r("web","Website","noxsecure.com")}</div>
      <div class="dk-g2">${r("uid","UID","CHE-\u2026")}<label>MWST-Satz in %<input name="vat_rate" inputmode="decimal" value="${be(t.vat_rate??8.1)}" ${s}></label></div>
      <label class="dk-chk"><input type="checkbox" name="vat" ${t.vat?"checked":""} ${i?"":"disabled"}><span><b>MWST-pflichtig</b><small>Nur einschalten, wenn Nox im MWST-Register eingetragen ist. Dann erscheinen Zwischensumme, MWST und UID auf Rechnungen und Offerten.</small></span></label>
      ${i?'<div class="acts"><button class="btn btn--p" type="submit" data-metal>Speichern</button></div>':""}<p class="form-msg" hidden></p></form></section>
      <section class="t"><header class="t-h"><span class="t-l">${Dn("eye")}So erscheint es</span></header><div class="dk-sprev" id="dkSP"></div></section></div>`;let a=ft("#dkF"),o=()=>({name:a.name.value.trim(),person:a.person.value.trim(),street:a.street.value.trim(),zip_city:a.zip_city.value.trim(),email:a.email.value.trim(),web:a.web.value.trim(),uid:a.uid.value.trim(),vat:a.vat.checked,vat_rate:It(a.vat_rate.value)||8.1}),d=()=>{let l=o();ft("#dkSP").innerHTML=`<div class="dk-sp"><div class="dk-spl">Von</div><div>${wr(l)}</div><div class="dk-spl">Zahlung</div><div class="dk-spg">${fh({...t,...l}).concat(l.vat||l.uid?[["UID",_t(l.uid,"[UID]")+(l.vat?" MWST":"")]]:[]).map(([c,h])=>`<span>${c}</span><span>${h}</span>`).join("")}</div><div class="dk-spl">MWST</div><div>${l.vat?`${It(l.vat_rate)} % auf Rechnungen und Offerten`:"Keine MWST-Zeile"}</div></div>`};a.addEventListener("input",d),d(),Jx(n,()=>Zf(n,e)),a.addEventListener("submit",async l=>{l.preventDefault();let c=ft(".form-msg",a),h=o();try{await mt.api("settings_save",{sender:h}),Sr={...t,...h},Ns("Absender gespeichert"),c.hidden=!0}catch(u){c.textContent=u.code==="forbidden"?"Nur der Gr\xFCnder darf den Absender \xE4ndern.":"Speichern hat nicht geklappt.",c.hidden=!1,c.classList.add("bad")}})}async function Qx(n,e,t){let i=new URLSearchParams(location.hash.split("?")[1]||"");n.innerHTML=Fs("Dokumente","Dokument")+'<div class="ld">Wird geladen \u2026</div>';let s=await mh(),r=await Wx(),a;if(e==="neu"){let b=At[i.get("kind")]?i.get("kind"):"rechnung";a={kind:b,status:"entwurf",title:"",number:"",customer_id:null,data:Li(b)}}else{try{a=(await mt.api("doc_get",{id:e})).document}catch{t()&&(n.querySelector(".ld").outerHTML=dl());return}a.data={...Li(a.kind),...a.data||{}}}if(!t())return;let o=At[a.kind]||At.rechnung,d=a.data,l=hl(a.kind),c=cl(s);n.innerHTML=`<div class="phead dk-ehead"><div><a class="back" href="#dokumente/archiv">${Pt("left")}Archiv</a><h1><span class="dk-kb dk-kbl dkc${l}">${o.prefix}</span><span id="dkTi">${be(a.number||"Neue "+o.label)}</span></h1></div><div class="ctrl">
      <label class="dk-stsel ${uh[a.status]||"c-grey"}"><i></i><select class="sel" id="dkSt" aria-label="Status">${ll.map(([b,_])=>`<option value="${b}" ${b===a.status?"selected":""}>${_}</option>`).join("")}</select></label>
      ${a.id?`<button class="btn btn--w btn--s" id="dkDup">${Pt("file")}Duplizieren</button><button class="btn btn--w btn--s btn--d" id="dkDel">${Pt("trash")}L\xF6schen</button>`:""}
      <button class="btn btn--w" id="dkPdf">${Pt("doc")}Als PDF</button><button class="btn btn--p" id="dkSave" data-metal>Speichern</button></div></div>`+(c.length?`<div class="dk-hint">${Dn("bank")}<span><b>Absender unvollst\xE4ndig:</b> ${c.map(b=>Yf[b]).join(", ")} fehlen und stehen als Platzhalter auf dem Dokument.</span><a class="btn btn--w btn--s" href="#dokumente/absender">Erg\xE4nzen</a></div>`:"")+(a.kind==="vertrag"?`<div class="dk-hint dk-legal">${Dn("lock")}<span>Vorlage, keine Rechtsberatung. Vertragstexte vor dem Versand pr\xFCfen lassen.</span></div>`:"")+`<div class="dk-ed"><form class="form dk-form" id="dkE" novalidate autocomplete="off">${eb(a,r)}</form><div class="dk-pv"><div class="dk-pvh"><span>${Dn("eye")}Vorschau \xB7 A4</span><span class="sub" id="dkPg"></span></div><div class="dk-stage" id="dkStage"><div class="dk-pages" id="dkPages"></div></div></div></div>`;let h=ft("#dkE"),u=!1,m=0,v=()=>{hh(h,a);let b=qf(a,s);ft("#dkPages").innerHTML=b;let _=(b.match(/class="dpage"/g)||[]).length;if(ft("#dkPg").textContent=`${_} ${_===1?"Seite":"Seiten"}`,g(),o.money){let E=Da(a.kind,a.data,s);ft("#dkSum")&&(ft("#dkSum").textContent=`CHF ${Jt(E.total)}`)}},g=()=>{let b=ft("#dkStage"),_=ft("#dkPages");if(!b||!_)return;let E=b.clientWidth,M=Math.min(1,E/794);_.style.transform=`scale(${M})`;let R=_.children.length;b.style.height=`${(R*1123+(R-1)*24)*M}px`};new ResizeObserver(g).observe(ft("#dkStage"));let f=()=>{u=!0,clearTimeout(m),m=setTimeout(v,60)};h.addEventListener("input",f),h.addEventListener("change",f),tb(h,a,f,r),v(),ft("#dkSt").onchange=()=>{a.status=ft("#dkSt").value;let b=ft(".dk-stsel");b.className=`dk-stsel ${uh[a.status]||"c-grey"}`,u=!0};let x=async b=>{hh(h,a);let _=Da(a.kind,a.data,s),E=a.data.recipient||{},M={id:a.id,kind:a.kind,number:a.number||void 0,customer_id:a.customer_id||null,title:a.data.title||`${o.label}${E.name?" "+E.name:""}`,status:a.status,total_chf:o.money?_.total:0,data:a.data},R=ft("#dkSave");R.disabled=!0;try{let P=await mt.api("doc_save",{document:M}),y=a.id;return Object.assign(a,P.document,{data:a.data}),u=!1,ft("#dkTi").textContent=a.number,b||Ns(`${a.number} gespeichert`),y||history.replaceState(null,"",`#dokumente/doc/${encodeURIComponent(a.id)}`),v(),!0}catch(P){return Ns(P.code==="forbidden"?"Keine Berechtigung":"Speichern hat nicht geklappt"),!1}finally{R.disabled=!1}};ft("#dkSave").onclick=()=>x(),ft("#dkPdf").onclick=async()=>{(u||!a.id)&&await x(!0),nb(a,s)},ft("#dkDup")&&(ft("#dkDup").onclick=async()=>{hh(h,a);let b={kind:a.kind,status:"entwurf",title:(a.data.title||o.label)+" (Kopie)",customer_id:a.customer_id||null,total_chf:Da(a.kind,a.data,s).total,data:{...JSON.parse(JSON.stringify(a.data)),title:(a.data.title||"")+(a.data.title?" (Kopie)":""),date:Zi(new Date)}};try{let _=await mt.api("doc_save",{document:b});Ns(`Kopie ${_.document.number} angelegt`),ol(`#dokumente/doc/${encodeURIComponent(_.document.id)}`)}catch{Ns("Duplizieren hat nicht geklappt")}}),ft("#dkDel")&&(ft("#dkDel").onclick=async b=>{let _=b.currentTarget;if(!_.dataset.sure){_.dataset.sure="1",_.classList.add("sure"),_.innerHTML=`${Pt("trash")}Wirklich l\xF6schen?`,setTimeout(()=>{_.isConnected&&(delete _.dataset.sure,_.classList.remove("sure"),_.innerHTML=`${Pt("trash")}L\xF6schen`)},4e3);return}try{await mt.api("doc_delete",{id:a.id}),Ns(`${a.number} gel\xF6scht`),ol("#dokumente/archiv")}catch{Ns("L\xF6schen hat nicht geklappt")}})}function eb(n,e){let t=n.data,i=t.recipient||{},s=n.kind,r=At[s],a=(v,g,p,f="")=>`<label>${g}<input name="${v}" value="${be(p??"")}" ${f}></label>`,o=(v,g,p)=>`<label>${g}<input type="date" name="${v}" value="${be(p||"")}"></label>`,d=`<fieldset class="dk-fs"><legend>${s==="vertrag"?"Kunde":s==="offerte"||s==="bericht"?"F\xFCr":"An"}</legend>
    ${e.length?`<label>Aus Kunden w\xE4hlen<select name="cust"><option value="">Frei eingeben</option>${e.map(v=>`<option value="${be(v.id)}" ${v.id===n.customer_id?"selected":""}>${be(v.name)}</option>`).join("")}</select></label>`:""}
    <div class="dk-g2">${a("r_name","Firma / Name",i.name,'placeholder="Muster AG"')}${a("r_contact","Kontaktperson",i.contact)}</div>
    <div class="dk-g2">${a("r_street","Strasse Nr.",i.street)}${a("r_zip_city","PLZ Ort",i.zip_city)}</div></fieldset>`,l=r.money?`<fieldset class="dk-fs"><legend>${s==="mahnung"?"Offene Betr\xE4ge":"Leistungen"}</legend><div class="dk-pos" id="dkPos">${(t.positions||[]).map(jf).join("")}</div><div class="dk-posf"><button type="button" class="btn btn--w btn--s" id="dkAdd">${Pt("plus")}Position</button><b id="dkSum"></b></div></fieldset>`:"",c=(v,g,p,f,x="")=>`<fieldset class="dk-fs"><legend>${g}</legend>${x?`<p class="dk-fh">${x}</p>`:""}<div class="dk-pairs" data-pairs="${v}">${(t[v]||[]).map(b=>Jf(b,p,f)).join("")}</div><button type="button" class="btn btn--w btn--s" data-addpair="${v}">${Pt("plus")}Zeile</button></fieldset>`,h="";s==="rechnung"&&(h=`<div class="dk-g3">${o("date","Rechnungsdatum",t.date)}${o("due","F\xE4llig am",t.due)}${a("period","Zeitraum",t.period,'placeholder="z. B. Dezember 2026"')}</div>`),s==="mahnung"&&(h=`<div class="dk-g3">${o("date","Mahndatum",t.date)}${o("due","Zahlbar bis",t.due)}<label>Mahnstufe<select name="stage">${["1","2","3"].map(v=>`<option ${v===String(t.stage)?"selected":""}>${v}</option>`).join("")}</select></label></div><div class="dk-g2">${a("ref","Rechnung Nr.",t.ref,'placeholder="R-2026-001"')}${o("ref_date","Rechnungsdatum",t.ref_date)}</div>`),s==="offerte"&&(h=`<div class="dk-g2">${o("date","Datum",t.date)}${o("valid","G\xFCltig bis",t.valid)}</div>`),s==="vertrag"&&(h=`<div class="dk-g2">${o("date","Datum",t.date)}</div>`),s==="bericht"&&(h=`<div class="dk-g2">${o("date","Stand",t.date)}${a("checked","Gepr\xFCft (Domain)",t.checked,'placeholder="beispiel.ch"')}</div>`);let u=s==="offerte"?c("rows","Eckdaten (Seite 1)","Etikett","Kurzer Wert","\xABInvestition\xBB kommt automatisch aus den Leistungen.")+l+c("schedule","Zeitplan","Wann","Was"):s==="vertrag"?c("rows","Eckdaten (Seite 1)","Etikett","Kurzer Wert")+c("clauses","Bestimmungen (Seite 2)","Titel","Ein kurzer Satz"):s==="bericht"?c("rows","Zusammenfassung (Seite 1)","Etikett","Kurzer Wert")+`<fieldset class="dk-fs"><legend>Befunde</legend><div class="dk-pairs dk-tri" data-pairs="findings">${(t.findings||[]).map(Qf).join("")}</div><button type="button" class="btn btn--w btn--s" data-addpair="findings">${Pt("plus")}Befund</button></fieldset>`+c("areas","Noten nach Bereich","Bereich","Note")+`<fieldset class="dk-fs"><legend>N\xE4chste Schritte</legend><label>Ein Schritt pro Zeile<textarea name="steps" rows="4">${be((t.steps||[]).join(`
`))}</textarea></label></fieldset>`:l,m=s==="rechnung"||s==="mahnung"?`<label>Konditionen<input name="terms" value="${be(t.terms||"")}"></label>`:"";return`<fieldset class="dk-fs dk-top"><legend>${r.label}</legend>${a("title",s==="bericht"?"Titel (optional)":"Betreff (optional)",t.title,'placeholder="Kurz, eine Zeile"')}${h}</fieldset>${d}${u}<fieldset class="dk-fs"><legend>Weiteres</legend>${m}<label>Notiz auf dem Dokument (optional)<textarea name="notes" rows="2">${be(t.notes||"")}</textarea></label></fieldset>`}var jf=n=>`<div class="dk-pr"><input name="p_text" value="${be(n.text||"")}" placeholder="Leistung" aria-label="Leistung"><input name="p_qty" inputmode="decimal" value="${be(n.qty??1)}" aria-label="Menge"><span>\xD7</span><input name="p_price" inputmode="decimal" value="${be(n.price??0)}" aria-label="Ansatz CHF"><output>${Jt(It(n.qty)*It(n.price))}</output><button type="button" class="ib ib-d" data-rmrow title="Entfernen" aria-label="Position entfernen">${Pt("x")}</button></div>`,Jf=(n,e="Etikett",t="Wert")=>`<div class="dk-pp"><input data-a value="${be(n[0]||"")}" placeholder="${e}" aria-label="${e}"><input data-b value="${be(n[1]||"")}" placeholder="${t}" aria-label="${t}"><button type="button" class="ib ib-d" data-rmrow title="Entfernen" aria-label="Zeile entfernen">${Pt("x")}</button></div>`,Qf=n=>`<div class="dk-pp dk-p3"><input data-a value="${be(n[0]||"")}" placeholder="Befund" aria-label="Befund"><input data-b value="${be(n[1]||"")}" placeholder="Host" aria-label="Host"><select data-c aria-label="Stufe">${["Handeln","Verbessern","Hinweis","In Ordnung"].map(e=>`<option ${e===n[2]?"selected":""}>${e}</option>`).join("")}</select><button type="button" class="ib ib-d" data-rmrow title="Entfernen" aria-label="Befund entfernen">${Pt("x")}</button></div>`;function tb(n,e,t,i){n.addEventListener("click",r=>{let a=r.target.closest("[data-rmrow]");if(a){a.parentElement.remove(),t();return}if(r.target.closest("#dkAdd")){ft("#dkPos").insertAdjacentHTML("beforeend",jf({text:"",qty:1,price:0})),ft("#dkPos").lastElementChild.querySelector("input").focus(),t();return}let o=r.target.closest("[data-addpair]");if(o){let d=o.dataset.addpair,l=ft(`[data-pairs="${d}"]`,n);l.insertAdjacentHTML("beforeend",d==="findings"?Qf(["","","Hinweis"]):Jf(["",""])),l.lastElementChild.querySelector("input").focus(),t()}}),n.addEventListener("input",r=>{let a=r.target.closest(".dk-pr");a&&(a.querySelector("output").textContent=Jt(It(a.querySelector('[name="p_qty"]').value)*It(a.querySelector('[name="p_price"]').value)))});let s=n.cust;s&&(s.onchange=()=>{let r=i.find(o=>String(o.id)===s.value);if(e.customer_id=r?r.id:null,!r)return;let a=String(r.address||"").split(/\n|,\s*(?=\d{4})/);n.r_name.value=r.name||"",n.r_contact.value=r.contact_name||"",n.r_street.value=(a[0]||"").trim(),n.r_zip_city.value=(a[1]||"").trim(),t()})}function hh(n,e){let t=e.data,i=s=>n[s]?n[s].value:void 0;t.title=(i("title")??t.title??"").trim();for(let s of["date","due","period","valid","stage","ref","ref_date","checked","terms","notes"])n[s]&&n[s].tagName&&(t[s]=n[s].value);t.recipient={...t.recipient||{},name:i("r_name")??"",contact:i("r_contact")??"",street:i("r_street")??"",zip_city:i("r_zip_city")??""},ft("#dkPos",n)&&(t.positions=Er(".dk-pr",n).map(s=>({text:s.querySelector('[name="p_text"]').value,qty:It(s.querySelector('[name="p_qty"]').value),price:It(s.querySelector('[name="p_price"]').value)}))),Er("[data-pairs]",n).forEach(s=>{t[s.dataset.pairs]=Er(".dk-pp",s).map(r=>{let a=r.querySelector("[data-a]").value,o=r.querySelector("[data-b]").value,d=r.querySelector("[data-c]");return d?[a,o,d.value]:[a,o]})}),n.steps&&(t.steps=n.steps.value.split(`
`).map(s=>s.trim()).filter(Boolean))}function nb(n,e){document.getElementById("dkPrint")?.remove();let t=document.createElement("div");t.id="dkPrint",t.innerHTML=qf(n,e),document.body.appendChild(t),document.body.classList.add("dk-printing");let i=document.title;document.title=`${(At[n.kind]||{}).label||"Dokument"} ${n.number||""}`.trim();let s=()=>{document.body.classList.remove("dk-printing"),t.remove(),document.title=i,removeEventListener("afterprint",s)};addEventListener("afterprint",s),setTimeout(()=>{window.print(),setTimeout(()=>{document.body.classList.contains("dk-printing")&&!matchMedia("print").matches&&s()},1500)},50)}var em=7,Ar=()=>((em=em*16807%2147483647)-1)/2147483646,tm=n=>n[Math.floor(Ar()*n.length)],kr=n=>{let e=new Date;return e.setHours(0,0,0,0),e.setDate(e.getDate()+n),e},Tn=n=>n.toISOString(),sb=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Ia=Array.from({length:365},(n,e)=>{let t=kr(e-364),i=t.getDay(),s=40+e*.55,r=i===0||i===6?.55:1,a=Math.round((s+30*Math.sin(e/9)+Ar()*40)*r+(e>340?60:0));return{day:sb(t),views:a,visitors:Math.round(a*(.52+Ar()*.12))}}),nm=["beispiel-treuhand.ch","muster-bau.ch","demo-praxis.ch","alpen-beispiel.ch","test-garage.ch","beispiel-shop.de","muster-kanzlei.at","demo-schreinerei.ch","beispiel-hotel.ch","muster-logistik.ch","demo-verein.ch","beispiel-studio.ch"],rb=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",Us=Array.from({length:46},(n,e)=>{let t=Math.round(480+Ar()*470),i=new Date(Date.now()-e*36e5*(5+Ar()*9));return{id:`demo-${e}`,domain:tm(nm),score:t,grade:rb(t),created_at:Tn(i),lead_email:Ar()>.62?`kontakt@${tm(nm)}`:null}}),ab=[["DMARC einfach erkl\xE4rt: So sch\xFCtzen KMU ihre Absenderadresse","E-Mail"],["HSTS: Warum HTTPS allein nicht reicht","Verschl\xFCsselung"],["Lieferanten-Risiko: Die f\xFCnf Fragen vor jedem neuen Partner","Lieferanten"],["Sicherheits-Header im \xDCberblick: Was jede Website setzen sollte","Website"],["Zertifikat abgelaufen: So verhindern Sie den Ausfall","Verschl\xFCsselung"],["Was das revDSG f\xFCr die Website eines KMU bedeutet","Recht"],["SPF, DKIM, DMARC: Die Reihenfolge, die funktioniert","E-Mail"],["Offene Ports finden, bevor es andere tun","Angriffsfl\xE4che"],["Schatten-IT im KMU: Erkennen statt verbieten","Angriffsfl\xE4che"],["Phishing-Abwehr beginnt beim DNS","DNS"],["Software-Versionen verraten mehr, als Ihnen lieb ist","Website"],["Die Sicherheitsnote lesen: Was A bis F bedeutet","Nox"],["DNSSEC in f\xFCnf Minuten erkl\xE4rt","DNS"],["Cookies und Sicherheit: Die drei Attribute, die z\xE4hlen","Website"],["KI-Tools im Team: Eine Richtlinie auf einer Seite","KI"],["Vom Befund zur Massnahme: Ein Bericht in der Praxis","Nox"]],ob=n=>n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70),lb=n=>`## Worum es geht

Viele kleine und mittlere Unternehmen in der Schweiz untersch\xE4tzen, wie viel von aussen sichtbar ist. ${n} zeigt, worauf es ankommt.

## Was Sie pr\xFCfen sollten

- Ist der Eintrag gesetzt?
- Stimmt die Konfiguration mit Ihrem Mailanbieter \xFCberein?
- Wer ist intern zust\xE4ndig?

## So gehen Sie vor

Beginnen Sie mit einem **kostenlosen Schnell-Check** auf [noxsecure.com](/#check). Er zeigt in einer Minute, wo Ihre Domain steht.

## Fazit

Wer die Grundlagen sauber setzt, schliesst die h\xE4ufigsten L\xFCcken mit wenig Aufwand.`,In=ab.map(([n,e],t)=>{let i=kr(t-6);return i.setHours(7,30,0,0),{id:`p${t}`,slug:ob(n),title:n,category:e,topic:e,description:`${n.split(":")[0]}: kurz erkl\xE4rt f\xFCr KMU in der Schweiz, mit konkreten Schritten und einem kostenlosen Check.`.slice(0,158),keywords:[e,"KMU","Cybersicherheit"],image_url:"",image_alt:n,reading_min:5,publish_at:Tn(i),status:t===9?"paused":"scheduled",created_at:Tn(kr(-8)),updated_at:Tn(kr(-1)),body_md:lb(n)}}),zs=[{id:"m1",created_at:Tn(new Date(Date.now()-24e5)),email:"anna.muster@beispiel-treuhand.ch",topic:"Frage zum Angebot",message:`Guten Tag

Wir sind ein Treuhandb\xFCro mit 12 Mitarbeitenden. Was kostet der Vollbericht f\xFCr unsere Domain?

Freundliche Gr\xFCsse
Anna Muster (Beispiel)`},{id:"m2",created_at:Tn(new Date(Date.now()-26e6)),email:"it@muster-bau.ch",topic:"Befund beanstanden",message:"Der Befund zu HSTS stimmt aus unserer Sicht nicht, wir haben den Header seit letzter Woche gesetzt."},{id:"m3",created_at:Tn(new Date(Date.now()-19e7)),email:"info@demo-praxis.ch",topic:"Anfrage",message:`plan: report
domain: demo-praxis.ch`}],Na=[{id:"a1",created_at:Tn(new Date(Date.now()-52e5)),job:"security-engineer",name:"Lukas Beispiel",email:"lukas@example.com",message:"Ich arbeite seit vier Jahren im Pentesting und w\xFCrde gerne an den Pr\xFCfregeln mitarbeiten.",links:"github.com/beispiel",status:"neu",files:[{name:"Lebenslauf.pdf",url:"#"},{name:"Zeugnisse.pdf",url:"#"}]},{id:"a2",created_at:Tn(new Date(Date.now()-96e6)),job:"frontend",name:"Mara Muster",email:"mara@example.com",message:"Frontend mit Fokus auf Barrierefreiheit, Portfolio im Link.",links:"mara-muster.example",status:"in Pr\xFCfung",files:[{name:"CV_Mara.pdf",url:"#"}]}],cb=()=>{let n=[];return Us.slice(0,10).forEach(e=>n.push({type:"check",at:e.created_at,title:e.domain,sub:`Schnell-Check \xB7 Note ${e.grade} \xB7 ${e.score}`})),Us.filter(e=>e.lead_email).slice(0,5).forEach(e=>n.push({type:"lead",at:new Date(Date.parse(e.created_at)-6e4).toISOString(),title:e.lead_email,sub:`Lead \xB7 ${e.domain}`})),zs.forEach(e=>n.push({type:"message",at:e.created_at,title:e.topic,sub:e.email})),Na.forEach(e=>n.push({type:"application",at:e.created_at,title:e.name,sub:`Bewerbung \xB7 ${e.job}`})),In.filter(e=>Date.parse(e.publish_at)<Date.now()).forEach(e=>n.push({type:"post",at:e.publish_at,title:e.title,sub:"Blog \xB7 ver\xF6ffentlicht"})),n.sort((e,t)=>Date.parse(t.at)-Date.parse(e.at)).slice(0,30)},Ji=(n,e)=>n.reduce((t,i)=>t+i[e],0),gh={notify_messages:!0,notify_applications:!0},vh={name:"Timo Hinners",function:"Gr\xFCnder"};zs.forEach((n,e)=>{n.status=e===1?"beantwortet":"neu",n.replies=[]});zs[1].replies=[{id:"r0",created_at:Tn(new Date(Date.now()-2e7)),subject:"Re: Ihre Nachricht an Nox: Befund beanstanden",body:`Guten Tag

Danke f\xFCr den Hinweis. Wir pr\xFCfen die Domain heute nochmals und melden uns mit dem Ergebnis.`,sent_by_name:"Timo Hinners",sent_by_email:"team@noxsecure.com"}];var dn=[{email:"timo@hinners.ch",name:"Timo Hinners",function:"Gr\xFCnder",owner:!0,created_at:Tn(kr(-10)),last_login:Tn(new Date(Date.now()-4*6e4))}],Tr=null;async function db(){if(!Tr){Tr=[];try{let n=await fetch("img/team-demo/team.json",{cache:"no-store"});n.ok&&(Tr=await n.json())}catch{}Array.isArray(Tr)||(Tr=[]);for(let n of Tr){if(!n||!n.file)continue;let e=`img/team-demo/${n.file}`,t=String(n.email||"").toLowerCase(),i=dn.find(s=>t&&s.email===t||n.name&&s.name===n.name);i?i.photo_url=e:t&&n.name&&dn.push({email:t,name:n.name,function:n.function||"Team",owner:!1,created_at:Tn(kr(-3-dn.length)),last_login:dn.length%2?Tn(new Date(Date.now()-dn.length*31e5)):null,photo_url:e})}}}var hb=[yf,Cf,Xf,Ff];async function im(n,e){let t=hb.find(a=>a&&a[n]);if(t)return t[n](e||{});await new Promise(a=>setTimeout(a,120)),await db();let i=Date.now(),s=a=>i-Date.parse(a.created_at)<7*864e5,r=a=>!s(a)&&i-Date.parse(a.created_at)<14*864e5;if(n==="overview"){let a=Ia.slice(-7),o=Ia.slice(-14,-7),d=In.filter(l=>l.status==="scheduled"&&Date.parse(l.publish_at)>i).sort((l,c)=>Date.parse(l.publish_at)-Date.parse(c.publish_at))[0];return{ok:!0,kpi:{visitors_today:Ia.at(-1).visitors,views_today:Ia.at(-1).views,views_7d:Ji(a,"views"),views_prev_7d:Ji(o,"views"),visitors_7d:Ji(a,"visitors"),visitors_prev_7d:Ji(o,"visitors"),checks_7d:Us.filter(s).length,checks_prev_7d:Us.filter(r).length,leads_7d:Us.filter(l=>s(l)&&l.lead_email).length,leads_prev_7d:Us.filter(l=>r(l)&&l.lead_email).length,messages_open:zs.filter(l=>(l.status||"neu")==="neu").length,applications_new:Na.filter(l=>l.status==="neu").length,posts_scheduled:In.filter(l=>l.status==="scheduled"&&Date.parse(l.publish_at)>i).length,next_post:d?{title:d.title,publish_at:d.publish_at}:null},activity:cb(),countries:[["CH",1840],["DE",612],["AT",244],["US",120],["FR",76],["IT",58],["LI",31],["NL",22],["GB",19]].map(([l,c])=>({country:l,views:c}))}}if(n==="traffic"){let a=e.days==="all"?365:+e.days||30,o=Ia.slice(-a),d=Ji(o,"visitors");return{ok:!0,series:o,pages:[["/",.38],["/#check",.17],["/#preise",.11],["/blog/dmarc-einfach-erklaert",.08],["/#beispielbericht",.07],["/#methodik",.05],["/#karriere",.04],["/#kontakt",.03]].map(([l,c])=>({path:l,views:Math.round(Ji(o,"views")*c)})),refs:[["Direkt",.46],["google.com",.31],["linkedin.com",.11],["bing.com",.05],["duckduckgo.com",.04]].map(([l,c])=>({host:l,views:Math.round(Ji(o,"views")*c)})),devices:[["desktop",.58],["mobile",.37],["tablet",.05]].map(([l,c])=>({device:l,views:Math.round(Ji(o,"views")*c)})),funnel:{visitors:d,checks:Math.round(d*.064),leads:Math.round(d*.021)}}}if(n==="whoami")return{ok:!0,email:"timo@hinners.ch",name:"Timo Hinners",function:"Gr\xFCnder",owner:!0,photo_url:(dn.find(o=>o.owner)||{}).photo_url||null,prefs:{...gh},signature:{...vh}};if(n==="me_save"){if(e.prefs&&(gh={...gh,...e.prefs}),e.signature){if(!String(e.signature.name||"").trim()||!String(e.signature.function||"").trim())return{ok:!1,error:"invalid"};vh={name:String(e.signature.name).trim(),function:String(e.signature.function).trim()}}return{ok:!0}}if(n==="logout_all")return{ok:!0};if(n==="team_photo"){if(!/^image\/(jpeg|png|webp)$/.test(e.content_type||"")||!e.base64)return{ok:!1,error:"invalid"};let a=dn.find(o=>o.email===e.email);return a?(a.photo_url=`data:${e.content_type};base64,${e.base64}`,{ok:!0,url:a.photo_url}):{ok:!1,error:"invalid"}}if(n==="reply"){let a=zs.find(c=>c.id===e.id),o=String(e.subject||"").trim(),d=String(e.body||"").trim();if(!a||!o||d.length<2)return{ok:!1,error:"invalid"};let l={id:`r${Date.now()}`,created_at:new Date().toISOString(),subject:o,body:d,sent_by_name:vh.name,sent_by_email:"team@noxsecure.com"};return a.replies=[...a.replies||[],l],a.status="beantwortet",{ok:!0,reply:l}}if(n==="team")return{ok:!0,members:dn};if(n==="team_save"){let a=String(e.email||"").trim().toLowerCase(),o=String(e.name||"").trim(),d=String(e.function||"").trim();if(!/^\S+@\S+\.\S+$/.test(a)||o.length<2||!d)return{ok:!1,error:"invalid"};let l=dn.find(h=>h.email===a),c={...l||{owner:!1,created_at:new Date().toISOString(),last_login:null},email:a,name:o,function:d};return dn=l?dn.map(h=>h.email===a?c:h):[...dn,c],{ok:!0,member:c}}if(n==="team_remove"){let a=dn.find(o=>o.email===e.email);return!a||a.owner?{ok:!1,error:"invalid"}:(dn=dn.filter(o=>o.email!==e.email),{ok:!0})}if(n==="checks")return{ok:!0,checks:Us};if(n==="messages")return{ok:!0,messages:zs};if(n==="applications")return{ok:!0,applications:Na};if(n==="set_status"){if(e.table==="contact_messages"){let a=zs.find(o=>o.id===e.id);a&&(a.status=e.status)}else Na=Na.map(a=>a.id===e.id?{...a,status:e.status}:a);return{ok:!0}}if(n==="posts")return{ok:!0,posts:In.map(({body_md:a,...o})=>o)};if(n==="post")return{ok:!0,post:In.find(a=>a.id===e.id)};if(n==="save_post"){let a={...e.post,updated_at:new Date().toISOString()};return a.id?In=In.map(o=>o.id===a.id?{...o,...a}:o):(a.id=`p${Date.now()}`,a.created_at=a.updated_at,In.push(a)),{ok:!0,post:In.find(o=>o.id===a.id)}}return n==="set_post_status"?(In=In.map(a=>a.id===e.id?{...a,status:e.status}:a),{ok:!0}):n==="delete_post"?(In=In.filter(a=>a.id!==e.id),{ok:!0}):n==="upload_image"?{ok:!0,url:`data:${e.content_type};base64,${e.base64}`}:{ok:!1,error:"invalid"}}var sm="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-admin",ub=sm.replace("nox-admin","nox-bank"),Cr=()=>{try{return localStorage.getItem("nox-session")||""}catch{return""}},Qi=new URLSearchParams(location.search).has("demo"),pb=()=>{try{return localStorage.getItem("nox-demo")==="1"}catch{return!1}},Rr=!Qi&&pb()&&!!Cr(),pl=Qi||Rr;function xh(n){try{n?localStorage.setItem("nox-demo","1"):localStorage.removeItem("nox-demo")}catch{}}var fb=new Set(["whoami","me_save","logout_all"]),ul=()=>{location.href="../#login"},Fa=class extends Error{constructor(e){super(e),this.code=e}};async function et(n,e={}){if(Qi||Rr&&!fb.has(n))return im(n,e);let t=Cr();if(!t)throw ul(),new Fa("auth");let i,s={};try{i=await fetch(n.startsWith("bank_")?ub:sm,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:n,session:t,...e})}),s=await i.json()}catch{throw new Fa("server")}if(!s.ok)throw s.error==="auth"&&ul(),new Fa(s.error||"server");return s}var rm=n=>Math.round(n).toLocaleString("de-CH"),mb=n=>new Date(n+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"}),gb=n=>{if(n<=5)return 5;let e=10**Math.floor(Math.log10(n)),t=n/e;return(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*e};function fl(n,e,{hi:t=7,h:i=300,type:s="bars",key:r="views",line:a="visitors",labels:o={views:"Seitenaufrufe",visitors:"Besucher"}}={}){n.classList.add("chart"),n.innerHTML=`<svg role="img" aria-label="Verlauf ${o[r]}"></svg><div class="tt"></div>`;let d=n.querySelector("svg"),l=n.querySelector(".tt"),c=()=>{let u=n.clientWidth;if(!u)return;let m=40,v=26,g=8,p=e.length,f=u-m,x=i-v-g,b=gb(Math.max(1,...e.map(w=>Math.max(w[r],w[a]||0)))*1.1),_=w=>m+(w+.5)*(f/p),E=w=>g+x-w/b*x,M=Math.max(1,Math.min(10,f/p*(p>120?.55:.34))),R="";for(let w=0;w<=4;w++){let k=b/4*w,D=E(k);R+=`<line x1="${m}" x2="${u}" y1="${D}" y2="${D}" stroke="${w?"#eeeeec":"#d9dadb"}"/><text x="${m-10}" y="${D+4}" text-anchor="end" font-size="11" fill="#9aa0a8">${k>=1e3?(k/1e3).toLocaleString("de-CH")+"k":k}</text>`}t&&p>t&&(R+=`<rect x="${m+(p-t)*(f/p)}" y="${g}" width="${t*(f/p)}" height="${x}" style="fill:var(--ch-zone,#0b0d0e);fill-opacity:var(--ch-zone-op,.035)"/>`);for(let w=0;w<p*3;w++){let k=m+w/(p*3)*f;R+=`<line x1="${k}" x2="${k}" y1="${g+x+4}" y2="${g+x+8}" stroke="#e3e3e1"/>`}if(s==="bars")e.forEach((w,k)=>{let D=k===p-1?"var(--ch-last,#0b0d0e)":k>=p-t?"var(--ch-hi,#0b0d0e)":"var(--ch-lo,#cfd2d5)";R+=`<rect x="${_(k)-M/2}" y="${E(w[r])}" width="${M}" height="${Math.max(0,g+x-E(w[r]))}" style="fill:${D}"/>`});else{let w=e.map((k,D)=>`${D?"L":"M"}${_(D).toFixed(1)},${E(k[r]).toFixed(1)}`).join("");R+=`<path d="${w}L${_(p-1)},${g+x}L${_(0)},${g+x}Z" style="fill:var(--ch-area,#0b0d0e);fill-opacity:var(--ch-area-op,.06)"/><path d="${w}" fill="none" style="stroke:var(--ch-hi,#0b0d0e)" stroke-width="1.6"/>`}if(a&&e[0]&&a in e[0]){let w=e.map((D,N)=>[_(N),E(D[a])]),k=`M${w[0][0]},${w[0][1]}`;for(let D=1;D<w.length;D++){let[N,U]=w[D-1],[A,I]=w[D],q=(N+A)/2;k+=`C${q},${U} ${q},${I} ${A},${I}`}R+=`<path d="${k}" fill="none" style="stroke:var(--ch-line,#0b0d0e)" stroke-width="${s==="bars"?1.5:1.2}" ${s==="bars"?"":'stroke-dasharray="3 3"'}/>`}let P=Math.ceil(p/Math.max(2,Math.floor(f/78)));e.forEach((w,k)=>{(k%P===0&&p-1-k>=P||k===p-1)&&(R+=`<text x="${_(k)}" y="${i-6}" text-anchor="${k===p-1?"end":"middle"}" font-size="11" fill="#9aa0a8">${mb(w.day)}</text>`)}),R+=`<line class="cur" x1="0" x2="0" y1="${g}" y2="${g+x}" stroke="#0b0d0e" stroke-width="1" opacity="0"/>`,d.setAttribute("viewBox",`0 0 ${u} ${i}`),d.setAttribute("height",i),d.innerHTML=R;let y=d.querySelector(".cur");d.onpointermove=w=>{let k=d.getBoundingClientRect(),D=Math.max(0,Math.min(p-1,Math.floor((w.clientX-k.left-m)/f*p))),N=e[D];N&&(y.setAttribute("x1",_(D)),y.setAttribute("x2",_(D)),y.setAttribute("opacity",".35"),l.innerHTML=`${new Date(N.day+"T00:00:00").toLocaleDateString("de-CH",{weekday:"short",day:"numeric",month:"long"})}<br><b>${rm(N[r])}</b> ${o[r]}${a&&N[a]!=null?`<br><b>${rm(N[a])}</b> ${o[a]}`:""}`,l.style.left=Math.min(Math.max(_(D),70),u-70)+"px",l.style.top=Math.max(0,E(N[r])-8)+"px",l.style.opacity=1)},d.onpointerleave=()=>{l.style.opacity=0,y.setAttribute("opacity",0)}};new ResizeObserver(c).observe(n),c()}function ml(n,e,t=7){let i=()=>{let s=n.clientWidth,r=n.clientHeight||44;if(!s)return;let a=e.length,o=Math.max(1,...e),d=Math.max(1,s/a*.42);n.innerHTML=`<svg viewBox="0 0 ${s} ${r}" width="${s}" height="${r}" aria-hidden="true">${e.map((l,c)=>{let h=Math.max(1,l/o*(r-2));return`<rect x="${(c+.5)*(s/a)-d/2}" y="${r-h}" width="${d}" height="${h}" style="fill:${c===a-1?"var(--ch-last,#0b0d0e)":c>=a-t?"var(--ch-hi,#0b0d0e)":"var(--ch-lo,#d4d6d9)"}"/>`}).join("")}</svg>`};new ResizeObserver(i).observe(n),i()}function am(n){let s=Math.PI,r=s-Math.PI*Math.max(0,Math.min(1,n)),a=(v,g=100)=>[120+g*Math.cos(v),116-g*Math.sin(v)],[o,d]=a(s),[l,c]=a(r),[h,u]=a(0),m="";for(let v=0;v<=40;v++){let g=Math.PI-v/40*Math.PI,[p,f]=a(g,109),[x,b]=a(g,100+(v%10?13:16));m+=`<line x1="${p}" y1="${f}" x2="${x}" y2="${b}" stroke="#cfd2d5"/>`}return`<svg viewBox="0 0 240 128" aria-hidden="true">${m}<path d="M${o},${d}A100,100 0 0 1 ${h},${u}" fill="none" stroke="#ececea" stroke-width="12"/><path d="M${o},${d}A100,100 0 0 1 ${l},${c}" fill="none" style="stroke:var(--ch-gauge,#0b0d0e)" stroke-width="12"/><circle cx="${l}" cy="${c}" r="5" style="fill:var(--ch-dotfill,#fff);stroke:var(--ch-dot,#e5383b)" stroke-width="2.5"/></svg>`}var es=n=>`<div class="tick" aria-hidden="true"><span class="fill" style="width:${Math.max(2,Math.min(100,n*100)).toFixed(1)}%"></span><span class="cap"></span><span class="rest"></span></div>`;var vb={arrow:'<path d="M7 17 17 7M9 7h8v8"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',out:'<path d="M14 4h6v16h-6M10 8l-4 4 4 4M6 12h10"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',user:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5"/>',shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',mail:'<rect x="3" y="5.5" width="18" height="13"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',doc:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',cap:'<path d="M2.5 9 12 4.5 21.5 9 12 13.5Z"/><path d="M6.5 11v5c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2v-5"/>',pen:'<path d="M4 20h4L19.5 8.5l-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z"/>',bars:'<path d="M5 20V11M10 20V5M15 20v-8M20 20V8"/>',line:'<path d="m3.5 17 5-6 4 3.5 7.5-9"/><path d="M3.5 20.5h17"/>',plus:'<path d="M12 5v14M5 12h14"/>',left:'<path d="M15 5 8 12l7 7"/>',pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M7 5v14l12-7Z"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',file:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',img:'<rect x="3.5" y="4.5" width="17" height="15"/><circle cx="9" cy="9.5" r="1.8"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',device:'<rect x="3" y="5" width="13" height="10"/><path d="M7 19h5M9.5 15v4"/><rect x="17.5" y="9" width="4" height="10"/>',bolt:'<path d="M13 2.5 5 13.5h6.5L10.5 21.5 19 10h-6.5Z"/>',table:'<rect x="3.5" y="4.5" width="17" height="15"/><path d="M3.5 9.5h17M3.5 14.5h17M10 9.5v10"/>'},Pe=n=>`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vb[n]||""}</svg>`,bh='<svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>';var gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Am=0,Zh=1,km=2;var jh=1,Cm=2,bi=3,Bi=0,Kt=1,_i=2,Oi=0,Ws=1,Jh=2,Qh=3,eu=4,Rm=5,ls=100,Pm=101,Lm=102,Dm=103,Im=104,Nm=200,Fm=201,Um=202,zm=203,Nl=204,Fl=205,Bm=206,Om=207,$m=208,Hm=209,Vm=210,Gm=211,Wm=212,qm=213,Xm=214,ic=0,sc=1,rc=2,qs=3,ac=4,oc=5,lc=6,cc=7,tu=0,Ym=1,Km=2,$i=0,Zm=1,jm=2,Jm=3,Qm=4,eg=5,tg=6,ng=7;var nu=300,Zs=301,js=302,dc=303,hc=304,po=306,cs=1e3,si=1001,Ul=1002,Yn=1003,ig=1004;var fo=1005;var Un=1006,uc=1007;var xs=1008;var oi=1009,iu=1010,su=1011,ea=1012,pc=1013,bs=1014,yi=1015,ta=1016,fc=1017,mc=1018,na=1020,ru=35902,au=35899,ou=1021,lu=1022,Zn=1023,Wr=1026,ia=1027,cu=1028,gc=1029,du=1030,vc=1031;var xc=1033,mo=33776,go=33777,vo=33778,xo=33779,bc=35840,_c=35841,yc=35842,wc=35843,Mc=36196,Sc=37492,Ec=37496,Tc=37808,Ac=37809,kc=37810,Cc=37811,Rc=37812,Pc=37813,Lc=37814,Dc=37815,Ic=37816,Nc=37817,Fc=37818,Uc=37819,zc=37820,Bc=37821,Oc=36492,$c=36494,Hc=36495,Vc=36283,Gc=36284,Wc=36285,qc=36286;var Va=2300,zl=2301,Il=2302,Hh=2400,Vh=2401,Gh=2402;var sg=3200,rg=3201;var hu=0,ag=1,jn="",un="srgb",Xs="srgb-linear",Ga="linear",ht="srgb";var Vs=7680;var Wh=519,og=512,lg=513,cg=514,uu=515,dg=516,hg=517,ug=518,pg=519,qh=35044;var pu="300 es",ri=2e3,Wa=2001;var gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],om=1234567,$a=Math.PI/180,qr=180/Math.PI;function sa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function fu(n,e){return(n%e+e)%e}function xb(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function bb(n,e,t){return n!==e?(t-n)/(e-n):0}function Ha(n,e,t){return(1-t)*n+t*e}function _b(n,e,t,i){return Ha(n,e,1-Math.exp(-t*i))}function yb(n,e=1){return e-Math.abs(fu(n,e*2)-e)}function wb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Sb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Eb(n,e){return n+Math.random()*(e-n)}function Tb(n){return n*(.5-Math.random())}function Ab(n){n!==void 0&&(om=n);let e=om+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kb(n){return n*$a}function Cb(n){return n*qr}function Rb(n){return(n&n-1)===0&&n!==0}function Pb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Db(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),d=a(t/2),l=r((e+i)/2),c=a((e+i)/2),h=r((e-i)/2),u=a((e-i)/2),m=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*c,d*h,d*u,o*l);break;case"YZY":n.set(d*u,o*c,d*h,o*l);break;case"ZXZ":n.set(d*h,d*u,o*c,o*l);break;case"XZX":n.set(o*c,d*v,d*m,o*l);break;case"YXY":n.set(d*m,o*c,d*v,o*l);break;case"ZYZ":n.set(d*v,d*m,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mu={DEG2RAD:$a,RAD2DEG:qr,generateUUID:sa,clamp:tt,euclideanModulo:fu,mapLinear:xb,inverseLerp:bb,lerp:Ha,damp:_b,pingpong:yb,smoothstep:wb,smootherstep:Mb,randInt:Sb,randFloat:Eb,randFloatSpread:Tb,seededRandom:Ab,degToRad:kb,radToDeg:Cb,isPowerOfTwo:Rb,ceilPowerOfTwo:Pb,floorPowerOfTwo:Lb,setQuaternionFromProperEuler:Db,normalize:hn,denormalize:Vr},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let d=i[s+0],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a+0],m=r[a+1],v=r[a+2],g=r[a+3];if(o===0){e[t+0]=d,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=m,e[t+2]=v,e[t+3]=g;return}if(h!==g||d!==u||l!==m||c!==v){let p=1-o,f=d*u+l*m+c*v+h*g,x=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let E=Math.sqrt(b),M=Math.atan2(E,f*x);p=Math.sin(p*M)/E,o=Math.sin(o*M)/E}let _=o*x;if(d=d*p+u*_,l=l*p+m*_,c=c*p+v*_,h=h*p+g*_,p===1-o){let E=1/Math.sqrt(d*d+l*l+c*c+h*h);d*=E,l*=E,c*=E,h*=E}}e[t]=d,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],d=i[s+1],l=i[s+2],c=i[s+3],h=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+c*h+d*m-l*u,e[t+1]=d*v+c*u+l*h-o*m,e[t+2]=l*v+c*m+o*u-d*h,e[t+3]=c*v-o*h-d*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,d=Math.sin,l=o(i/2),c=o(s/2),h=o(r/2),u=d(i/2),m=d(s/2),v=d(r/2);switch(a){case"XYZ":this._x=u*c*h+l*m*v,this._y=l*m*h-u*c*v,this._z=l*c*v+u*m*h,this._w=l*c*h-u*m*v;break;case"YXZ":this._x=u*c*h+l*m*v,this._y=l*m*h-u*c*v,this._z=l*c*v-u*m*h,this._w=l*c*h+u*m*v;break;case"ZXY":this._x=u*c*h-l*m*v,this._y=l*m*h+u*c*v,this._z=l*c*v+u*m*h,this._w=l*c*h-u*m*v;break;case"ZYX":this._x=u*c*h-l*m*v,this._y=l*m*h+u*c*v,this._z=l*c*v-u*m*h,this._w=l*c*h+u*m*v;break;case"YZX":this._x=u*c*h+l*m*v,this._y=l*m*h+u*c*v,this._z=l*c*v-u*m*h,this._w=l*c*h-u*m*v;break;case"XZY":this._x=u*c*h-l*m*v,this._y=l*m*h-u*c*v,this._z=l*c*v+u*m*h,this._w=l*c*h+u*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],d=t[9],l=t[2],c=t[6],h=t[10],u=i+o+h;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(c-d)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(c-d)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(d+c)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(d+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,d=t._y,l=t._z,c=t._w;return this._x=i*c+a*o+s*l-r*d,this._y=s*c+a*d+r*o-i*l,this._z=r*c+a*l+i*d-s*o,this._w=a*c-i*o-s*d-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let d=1-o*o;if(d<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(d),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,u=Math.sin(t*c)/l;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,d=e.w,l=2*(a*s-o*i),c=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+d*l+a*h-o*c,this.y=i+d*c+o*l-r*h,this.z=s+d*h+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,d=t.z;return this.x=s*d-r*o,this.y=r*a-i*d,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new B,lm=new Kn,Ve=class n{constructor(e,t,i,s,r,a,o,d,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,d,l)}set(e,t,i,s,r,a,o,d,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=d,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],d=i[6],l=i[1],c=i[4],h=i[7],u=i[2],m=i[5],v=i[8],g=s[0],p=s[3],f=s[6],x=s[1],b=s[4],_=s[7],E=s[2],M=s[5],R=s[8];return r[0]=a*g+o*x+d*E,r[3]=a*p+o*b+d*M,r[6]=a*f+o*_+d*R,r[1]=l*g+c*x+h*E,r[4]=l*p+c*b+h*M,r[7]=l*f+c*_+h*R,r[2]=u*g+m*x+v*E,r[5]=u*p+m*b+v*M,r[8]=u*f+m*_+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],d=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-i*r*c+i*o*d+s*r*l-s*a*d}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],d=e[6],l=e[7],c=e[8],h=c*a-o*l,u=o*d-c*r,m=l*r-a*d,v=t*h+i*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=h*g,e[1]=(s*l-c*i)*g,e[2]=(o*i-s*a)*g,e[3]=u*g,e[4]=(c*t-s*d)*g,e[5]=(s*r-o*t)*g,e[6]=m*g,e[7]=(i*d-l*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let d=Math.cos(r),l=Math.sin(r);return this.set(i*d,i*l,-i*(d*a+l*o)+a+e,-s*l,s*d,-s*(-l*a+d*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yh.makeScale(e,t)),this}rotate(e){return this.premultiply(yh.makeRotation(-e)),this}translate(e,t){return this.premultiply(yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yh=new Ve;function gu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fg(){let n=qa("canvas");return n.style.display="block",n}var cm={};function Xr(n){n in cm||(cm[n]=!0,console.warn(n))}function mg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var dm=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ib(){let n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:e,whitePoint:i,transfer:Ga,toXYZ:dm,fromXYZ:hm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:dm,fromXYZ:hm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var ot=Ib();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pr,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pr===void 0&&(Pr=qa("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nb=0,Yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wh(s[a].image)):r.push(wh(s[a]))}else r=wh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fb=0,Mh=new B,sn=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,s=si,r=Un,a=xs,o=Zn,d=oi,l=n.DEFAULT_ANISOTROPY,c=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=sa(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=d,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=nu;sn.DEFAULT_ANISOTROPY=1;var kt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,d=e.elements,l=d[0],c=d[4],h=d[8],u=d[1],m=d[5],v=d[9],g=d[2],p=d[6],f=d[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(v+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(m+1)/2,E=(f+1)/2,M=(c+u)/4,R=(h+g)/4,P=(v+p)/4;return b>_&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=R/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=P/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=P/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-v)*(p-v)+(h-g)*(h-g)+(u-c)*(u-c));return Math.abs(x)<.001&&(x=1),this.x=(p-v)/x,this.y=(h-g)/x,this.z=(u-c)/x,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new sn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Ol{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xa=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),vl.subVectors(this.max,Ua),Lr.subVectors(e.a,Ua),Dr.subVectors(e.b,Ua),Ir.subVectors(e.c,Ua),ts.subVectors(Dr,Lr),ns.subVectors(Ir,Dr),Bs.subVectors(Lr,Ir);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Bs.z,Bs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Bs.z,0,-Bs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Bs.y,Bs.x,0];return!Sh(t,Lr,Dr,Ir,vl)||(t=[1,0,0,0,1,0,0,0,1],!Sh(t,Lr,Dr,Ir,vl))?!1:(xl.crossVectors(ts,ns),t=[xl.x,xl.y,xl.z],Sh(t,Lr,Dr,Ir,vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new B,new B,new B,new B,new B,new B,new B,new B],ti=new B,gl=new ds,Lr=new B,Dr=new B,Ir=new B,ts=new B,ns=new B,Bs=new B,Ua=new B,vl=new B,xl=new B,Os=new B;function Sh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Os.fromArray(n,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),d=e.dot(Os),l=t.dot(Os),c=i.dot(Os);if(Math.max(-Math.max(d,l,c),Math.min(d,l,c))>o)return!1}return!0}var Ub=new ds,za=new B,Eh=new B,hs=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ub.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(Eh)),this.expandByPoint(za.copy(e.center).sub(Eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new B,Th=new B,bl=new B,is=new B,Ah=new B,_l=new B,kh=new B,us=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Th.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),is.copy(this.origin).sub(Th);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bl),o=is.dot(this.direction),d=-is.dot(bl),l=is.lengthSq(),c=Math.abs(1-a*a),h,u,m,v;if(c>0)if(h=a*d-o,u=a*o-d,v=r*c,h>=0)if(u>=-v)if(u<=v){let g=1/c;h*=g,u*=g,m=h*(h+a*u+2*o)+u*(a*h+u+2*d)+l}else u=r,h=Math.max(0,-(a*u+o)),m=-h*h+u*(u+2*d)+l;else u=-r,h=Math.max(0,-(a*u+o)),m=-h*h+u*(u+2*d)+l;else u<=-v?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-d),r),m=-h*h+u*(u+2*d)+l):u<=v?(h=0,u=Math.min(Math.max(-r,-d),r),m=u*(u+2*d)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-d),r),m=-h*h+u*(u+2*d)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),m=-h*h+u*(u+2*d)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Th).addScaledVector(bl,u),m}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,d=i+a;return d<0?null:o<0?this.at(d,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,d,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,d=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,d=(e.min.z-u.z)*h),i>d||o>s)||((o>i||i!==i)&&(i=o),(d<s||s!==s)&&(s=d),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){Ah.subVectors(t,e),_l.subVectors(i,e),kh.crossVectors(Ah,_l);let a=this.direction.dot(kh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;is.subVectors(this.origin,e);let d=o*this.direction.dot(_l.crossVectors(is,_l));if(d<0)return null;let l=o*this.direction.dot(Ah.cross(is));if(l<0||d+l>a)return null;let c=-o*is.dot(kh);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class n{constructor(e,t,i,s,r,a,o,d,l,c,h,u,m,v,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,d,l,c,h,u,m,v,g,p)}set(e,t,i,s,r,a,o,d,l,c,h,u,m,v,g,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=d,f[2]=l,f[6]=c,f[10]=h,f[14]=u,f[3]=m,f[7]=v,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Nr.setFromMatrixColumn(e,0).length(),r=1/Nr.setFromMatrixColumn(e,1).length(),a=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),d=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*c,m=a*h,v=o*c,g=o*h;t[0]=d*c,t[4]=-d*h,t[8]=l,t[1]=m+v*l,t[5]=u-g*l,t[9]=-o*d,t[2]=g-u*l,t[6]=v+m*l,t[10]=a*d}else if(e.order==="YXZ"){let u=d*c,m=d*h,v=l*c,g=l*h;t[0]=u+g*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=m*o-v,t[6]=g+u*o,t[10]=a*d}else if(e.order==="ZXY"){let u=d*c,m=d*h,v=l*c,g=l*h;t[0]=u-g*o,t[4]=-a*h,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*c,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*d}else if(e.order==="ZYX"){let u=a*c,m=a*h,v=o*c,g=o*h;t[0]=d*c,t[4]=v*l-m,t[8]=u*l+g,t[1]=d*h,t[5]=g*l+u,t[9]=m*l-v,t[2]=-l,t[6]=o*d,t[10]=a*d}else if(e.order==="YZX"){let u=a*d,m=a*l,v=o*d,g=o*l;t[0]=d*c,t[4]=g-u*h,t[8]=v*h+m,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=m*h+v,t[10]=u-g*h}else if(e.order==="XZY"){let u=a*d,m=a*l,v=o*d,g=o*l;t[0]=d*c,t[4]=-h,t[8]=l*c,t[1]=u*h+g,t[5]=a*c,t[9]=m*h-v,t[2]=v*h-m,t[6]=o*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zb,e,Bb)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ss.crossVectors(i,Nn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ss.crossVectors(i,Nn)),ss.normalize(),yl.crossVectors(Nn,ss),s[0]=ss.x,s[4]=yl.x,s[8]=Nn.x,s[1]=ss.y,s[5]=yl.y,s[9]=Nn.y,s[2]=ss.z,s[6]=yl.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],d=i[8],l=i[12],c=i[1],h=i[5],u=i[9],m=i[13],v=i[2],g=i[6],p=i[10],f=i[14],x=i[3],b=i[7],_=i[11],E=i[15],M=s[0],R=s[4],P=s[8],y=s[12],w=s[1],k=s[5],D=s[9],N=s[13],U=s[2],A=s[6],I=s[10],q=s[14],H=s[3],ee=s[7],le=s[11],he=s[15];return r[0]=a*M+o*w+d*U+l*H,r[4]=a*R+o*k+d*A+l*ee,r[8]=a*P+o*D+d*I+l*le,r[12]=a*y+o*N+d*q+l*he,r[1]=c*M+h*w+u*U+m*H,r[5]=c*R+h*k+u*A+m*ee,r[9]=c*P+h*D+u*I+m*le,r[13]=c*y+h*N+u*q+m*he,r[2]=v*M+g*w+p*U+f*H,r[6]=v*R+g*k+p*A+f*ee,r[10]=v*P+g*D+p*I+f*le,r[14]=v*y+g*N+p*q+f*he,r[3]=x*M+b*w+_*U+E*H,r[7]=x*R+b*k+_*A+E*ee,r[11]=x*P+b*D+_*I+E*le,r[15]=x*y+b*N+_*q+E*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],d=e[9],l=e[13],c=e[2],h=e[6],u=e[10],m=e[14],v=e[3],g=e[7],p=e[11],f=e[15];return v*(+r*d*h-s*l*h-r*o*u+i*l*u+s*o*m-i*d*m)+g*(+t*d*m-t*l*u+r*a*u-s*a*m+s*l*c-r*d*c)+p*(+t*l*h-t*o*m-r*a*h+i*a*m+r*o*c-i*l*c)+f*(-s*o*c-t*d*h+t*o*u+s*a*h-i*a*u+i*d*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],d=e[6],l=e[7],c=e[8],h=e[9],u=e[10],m=e[11],v=e[12],g=e[13],p=e[14],f=e[15],x=h*p*l-g*u*l+g*d*m-o*p*m-h*d*f+o*u*f,b=v*u*l-c*p*l-v*d*m+a*p*m+c*d*f-a*u*f,_=c*g*l-v*h*l+v*o*m-a*g*m-c*o*f+a*h*f,E=v*h*d-c*g*d-v*o*u+a*g*u+c*o*p-a*h*p,M=t*x+i*b+s*_+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=x*R,e[1]=(g*u*r-h*p*r-g*s*m+i*p*m+h*s*f-i*u*f)*R,e[2]=(o*p*r-g*d*r+g*s*l-i*p*l-o*s*f+i*d*f)*R,e[3]=(h*d*r-o*u*r-h*s*l+i*u*l+o*s*m-i*d*m)*R,e[4]=b*R,e[5]=(c*p*r-v*u*r+v*s*m-t*p*m-c*s*f+t*u*f)*R,e[6]=(v*d*r-a*p*r-v*s*l+t*p*l+a*s*f-t*d*f)*R,e[7]=(a*u*r-c*d*r+c*s*l-t*u*l-a*s*m+t*d*m)*R,e[8]=_*R,e[9]=(v*h*r-c*g*r-v*i*m+t*g*m+c*i*f-t*h*f)*R,e[10]=(a*g*r-v*o*r+v*i*l-t*g*l-a*i*f+t*o*f)*R,e[11]=(c*o*r-a*h*r-c*i*l+t*h*l+a*i*m-t*o*m)*R,e[12]=E*R,e[13]=(c*g*s-v*h*s+v*i*u-t*g*u-c*i*p+t*h*p)*R,e[14]=(v*o*s-a*g*s-v*i*d+t*g*d+a*i*p-t*o*p)*R,e[15]=(a*h*s-c*o*s+c*i*d-t*h*d-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,d=e.z,l=r*a,c=r*o;return this.set(l*a+i,l*o-s*d,l*d+s*o,0,l*o+s*d,c*o+i,c*d-s*a,0,l*d-s*o,c*d+s*a,r*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,d=t._w,l=r+r,c=a+a,h=o+o,u=r*l,m=r*c,v=r*h,g=a*c,p=a*h,f=o*h,x=d*l,b=d*c,_=d*h,E=i.x,M=i.y,R=i.z;return s[0]=(1-(g+f))*E,s[1]=(m+_)*E,s[2]=(v-b)*E,s[3]=0,s[4]=(m-_)*M,s[5]=(1-(u+f))*M,s[6]=(p+x)*M,s[7]=0,s[8]=(v+b)*R,s[9]=(p-x)*R,s[10]=(1-(u+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Nr.set(s[0],s[1],s[2]).length(),a=Nr.set(s[4],s[5],s[6]).length(),o=Nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let l=1/r,c=1/a,h=1/o;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ri,d=!1){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),m=(i+s)/(i-s),v,g;if(d)v=r/(a-r),g=a*r/(a-r);else if(o===ri)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Wa)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ri,d=!1){let l=this.elements,c=2/(t-e),h=2/(i-s),u=-(t+e)/(t-e),m=-(i+s)/(i-s),v,g;if(d)v=1/(a-r),g=a/(a-r);else if(o===ri)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===Wa)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Nr=new B,ni=new Nt,zb=new B(0,0,0),Bb=new B(1,1,1),ss=new B,yl=new B,Nn=new B,um=new Nt,pm=new Kn,ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],d=s[1],l=s[5],c=s[9],h=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(d,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(d,r));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(d,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(um,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pm.setFromEuler(this),this.setFromQuaternion(pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ob=0,fm=new B,Fr=new Kn,Ni=new Nt,wl=new B,Ba=new B,$b=new B,Hb=new Kn,mm=new B(1,0,0),gm=new B(0,1,0),vm=new B(0,0,1),xm={type:"added"},Vb={type:"removed"},Ur={type:"childadded",child:null},Ch={type:"childremoved",child:null},fn=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new ai,i=new Kn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Ve}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(mm,e)}rotateY(e){return this.rotateOnAxis(gm,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,t){return fm.copy(e).applyQuaternion(this.quaternion),this.position.add(fm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mm,e)}translateY(e){return this.translateOnAxis(gm,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wl.copy(e):wl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Ba,wl,this.up):Ni.lookAt(wl,Ba,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Ni),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xm),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vb),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xm),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,$b),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Hb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let d=o.shapes;if(Array.isArray(d))for(let l=0,c=d.length;l<c;l++){let h=d[l];r(e.shapes,h)}else r(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let d=0,l=this.material.length;d<l;d++)o.push(r(e.materials,this.material[d]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let d=this.animations[o];s.animations.push(r(e.animations,d))}}if(t){let o=a(e.geometries),d=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),d.length>0&&(i.materials=d),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let d=[];for(let l in o){let c=o[l];delete c.metadata,d.push(c)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new B(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new B,Fi=new B,Rh=new B,Ui=new B,zr=new B,Br=new B,bm=new B,Ph=new B,Lh=new B,Dh=new B,Ih=new kt,Nh=new kt,Fh=new kt,os=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ii.subVectors(s,t),Fi.subVectors(i,t),Rh.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Fi),d=ii.dot(Rh),l=Fi.dot(Fi),c=Fi.dot(Rh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,m=(l*d-o*c)*u,v=(a*c-o*d)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,r,a,o,d){return this.getBarycoord(e,t,i,s,Ui)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(r,Ui.x),d.addScaledVector(a,Ui.y),d.addScaledVector(o,Ui.z),d)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ih.setScalar(0),Nh.setScalar(0),Fh.setScalar(0),Ih.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ih,r.x),a.addScaledVector(Nh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(e,t,i,s){return ii.subVectors(i,t),Fi.subVectors(e,t),ii.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ii.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;zr.subVectors(s,i),Br.subVectors(r,i),Ph.subVectors(e,i);let d=zr.dot(Ph),l=Br.dot(Ph);if(d<=0&&l<=0)return t.copy(i);Lh.subVectors(e,s);let c=zr.dot(Lh),h=Br.dot(Lh);if(c>=0&&h<=c)return t.copy(s);let u=d*h-c*l;if(u<=0&&d>=0&&c<=0)return a=d/(d-c),t.copy(i).addScaledVector(zr,a);Dh.subVectors(e,r);let m=zr.dot(Dh),v=Br.dot(Dh);if(v>=0&&m<=v)return t.copy(r);let g=m*l-d*v;if(g<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(Br,o);let p=c*v-m*h;if(p<=0&&h-c>=0&&m-v>=0)return bm.subVectors(r,s),o=(h-c)/(h-c+(m-v)),t.copy(s).addScaledVector(bm,o);let f=1/(p+g+u);return a=g*f,o=u*f,t.copy(i).addScaledVector(zr,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function Uh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=fu(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Uh(a,r,e+1/3),this.g=Uh(a,r,e),this.b=Uh(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=gg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return ot.workingToColorSpace(en.copy(this),e),Math.round(tt(en.r*255,0,255))*65536+Math.round(tt(en.g*255,0,255))*256+Math.round(tt(en.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(en.copy(this),t);let i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r),d,l,c=(o+a)/2;if(o===a)d=0,l=0;else{let h=a-o;switch(l=c<=.5?h/(a+o):h/(2-a-o),a){case i:d=(s-r)/h+(s<r?6:0);break;case s:d=(r-i)/h+2;break;case r:d=(i-s)/h+4;break}d/=6}return e.h=d,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=un){ot.workingToColorSpace(en.copy(this),e);let t=en.r,i=en.g,s=en.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Ml);let i=Ha(rs.h,Ml.h,t),s=Ha(rs.s,Ml.s,t),r=Ha(rs.l,Ml.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new rt;rt.NAMES=gg;var Gb=0,ps=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=Ws,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nl&&(i.blendSrc=this.blendSrc),this.blendDst!==Fl&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let d=r[o];delete d.metadata,a.push(d)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ka=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new B,Sl=new Ne,Wb=0,pn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qh&&(e.usage=this.usage),e}};var Za=class extends pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ja=class extends pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nn=class extends pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},qb=0,qn=new Nt,zh=new fn,Or=new B,Fn=new ds,Oa=new ds,Yt=new B,xi=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?ja:Za)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Fn.min,Oa.min),Fn.expandByPoint(Yt),Yt.addVectors(Fn.max,Oa.max),Fn.expandByPoint(Yt)):(Fn.expandByPoint(Oa.min),Fn.expandByPoint(Oa.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],d=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Yt.fromBufferAttribute(o,l),d&&(Or.fromBufferAttribute(e,l),Yt.add(Or)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],d=[];for(let P=0;P<i.count;P++)o[P]=new B,d[P]=new B;let l=new B,c=new B,h=new B,u=new Ne,m=new Ne,v=new Ne,g=new B,p=new B;function f(P,y,w){l.fromBufferAttribute(i,P),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,w),u.fromBufferAttribute(r,P),m.fromBufferAttribute(r,y),v.fromBufferAttribute(r,w),c.sub(l),h.sub(l),m.sub(u),v.sub(u);let k=1/(m.x*v.y-v.x*m.y);isFinite(k)&&(g.copy(c).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(k),p.copy(h).multiplyScalar(m.x).addScaledVector(c,-v.x).multiplyScalar(k),o[P].add(g),o[y].add(g),o[w].add(g),d[P].add(p),d[y].add(p),d[w].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,y=x.length;P<y;++P){let w=x[P],k=w.start,D=w.count;for(let N=k,U=k+D;N<U;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new B,_=new B,E=new B,M=new B;function R(P){E.fromBufferAttribute(s,P),M.copy(E);let y=o[P];b.copy(y),b.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(M,y);let k=_.dot(d[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,k)}for(let P=0,y=x.length;P<y;++P){let w=x[P],k=w.start,D=w.count;for(let N=k,U=k+D;N<U;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,d=new B,l=new B,c=new B,h=new B;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(i,v),d.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),o.add(c),d.add(c),l.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,d.x,d.y,d.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,d){let l=o.array,c=o.itemSize,h=o.normalized,u=new l.constructor(d.length*c),m=0,v=0;for(let g=0,p=d.length;g<p;g++){o.isInterleavedBufferAttribute?m=d[g]*o.data.stride+o.offset:m=d[g]*c;for(let f=0;f<c;f++)u[v++]=l[m++]}return new pn(u,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let d=s[o],l=e(d,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let d=[],l=r[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],m=e(u,i);d.push(m)}t.morphAttributes[o]=d}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,d=a.length;o<d;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let l in d)d[l]!==void 0&&(e[l]=d[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let d in i){let l=i[d];e.data.attributes[d]=l.toJSON(e.data)}let s={},r=!1;for(let d in this.morphAttributes){let l=this.morphAttributes[d],c=[];for(let h=0,u=l.length;h<u;h++){let m=l[h];c.push(m.toJSON(e.data))}c.length>0&&(s[d]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let u=0,m=h.length;u<m;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_m=new Nt,$s=new us,El=new hs,ym=new B,Tl=new B,Al=new B,kl=new B,Bh=new B,Cl=new B,wm=new B,Rl=new B,mn=class extends fn{constructor(e=new xi,t=new Ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Cl.set(0,0,0);for(let d=0,l=r.length;d<l;d++){let c=o[d],h=r[d];c!==0&&(Bh.fromBufferAttribute(h,e),a?Cl.addScaledVector(Bh,c):Cl.addScaledVector(Bh.sub(t),c))}t.add(Cl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(El.containsPoint($s.origin)===!1&&($s.intersectSphere(El,ym)===null||$s.origin.distanceToSquared(ym)>(e.far-e.near)**2))&&(_m.copy(r).invert(),$s.copy(e.ray).applyMatrix4(_m),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,d=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=u.length;v<g;v++){let p=u[v],f=a[p.materialIndex],x=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=x,E=b;_<E;_+=3){let M=o.getX(_),R=o.getX(_+1),P=o.getX(_+2);s=Pl(this,f,e,i,l,c,h,M,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=v,f=g;p<f;p+=3){let x=o.getX(p),b=o.getX(p+1),_=o.getX(p+2);s=Pl(this,a,e,i,l,c,h,x,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(a))for(let v=0,g=u.length;v<g;v++){let p=u[v],f=a[p.materialIndex],x=Math.max(p.start,m.start),b=Math.min(d.count,Math.min(p.start+p.count,m.start+m.count));for(let _=x,E=b;_<E;_+=3){let M=_,R=_+1,P=_+2;s=Pl(this,f,e,i,l,c,h,M,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),g=Math.min(d.count,m.start+m.count);for(let p=v,f=g;p<f;p+=3){let x=p,b=p+1,_=p+2;s=Pl(this,a,e,i,l,c,h,x,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Xb(n,e,t,i,s,r,a,o){let d;if(e.side===Kt?d=i.intersectTriangle(a,r,s,!0,o):d=i.intersectTriangle(s,r,a,e.side===Bi,o),d===null)return null;Rl.copy(o),Rl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Rl);return l<t.near||l>t.far?null:{distance:l,point:Rl.clone(),object:n}}function Pl(n,e,t,i,s,r,a,o,d,l){n.getVertexPosition(o,Tl),n.getVertexPosition(d,Al),n.getVertexPosition(l,kl);let c=Xb(n,e,t,i,Tl,Al,kl,wm);if(c){let h=new B;os.getBarycoord(wm,Tl,Al,kl,h),s&&(c.uv=os.getInterpolatedAttribute(s,o,d,l,h,new Ne)),r&&(c.uv1=os.getInterpolatedAttribute(r,o,d,l,h,new Ne)),a&&(c.normal=os.getInterpolatedAttribute(a,o,d,l,h,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:d,c:l,normal:new B,materialIndex:0};os.getNormal(Tl,Al,kl,u.normal),c.face=u,c.barycoord=h}return c}var Kr=class n extends xi{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let d=[],l=[],c=[],h=[],u=0,m=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(d),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(c,3)),this.setAttribute("uv",new nn(h,2));function v(g,p,f,x,b,_,E,M,R,P,y){let w=_/R,k=E/P,D=_/2,N=E/2,U=M/2,A=R+1,I=P+1,q=0,H=0,ee=new B;for(let le=0;le<I;le++){let he=le*k-N;for(let Le=0;Le<A;Le++){let Xe=Le*w-D;ee[g]=Xe*x,ee[p]=he*b,ee[f]=U,l.push(ee.x,ee.y,ee.z),ee[g]=0,ee[p]=0,ee[f]=M>0?1:-1,c.push(ee.x,ee.y,ee.z),h.push(Le/R),h.push(1-le/P),q+=1}}for(let le=0;le<P;le++)for(let he=0;he<R;he++){let Le=u+he+A*le,Xe=u+he+A*(le+1),at=u+(he+1)+A*(le+1),Ze=u+(he+1)+A*le;d.push(Le,Xe,Ze),d.push(Xe,at,Ze),H+=6}o.addGroup(m,H,y),m+=H,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=Js(n[t]);for(let s in i)e[s]=i[s]}return e}function Yb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var vg={clone:Js,merge:rn},Kb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kb,this.fragmentShader=Zb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Yb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ja=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new B,Mm=new Ne,Sm=new Ne,tn=class extends Ja{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,Mm,Sm),t.subVectors(Sm,Mm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let d=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/d,t-=a.offsetY*i/l,s*=a.width/d,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Hr=1,Hl=class extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn($r,Hr,e,t);s.layers=this.layers,this.add(s);let r=new tn($r,Hr,e,t);r.layers=this.layers,this.add(r);let a=new tn($r,Hr,e,t);a.layers=this.layers,this.add(a);let o=new tn($r,Hr,e,t);o.layers=this.layers,this.add(o);let d=new tn($r,Hr,e,t);d.layers=this.layers,this.add(d);let l=new tn($r,Hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,d]=t;for(let l of t)this.remove(l);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,d,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,d),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(h,u,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Qa=class extends sn{constructor(e=[],t=Zs,i,s,r,a,o,d,l,c){super(e,t,i,s,r,a,o,d,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vl=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Kr(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Oi});r.uniforms.tEquirect.value=t;let a=new mn(s,r),o=t.minFilter;return t.minFilter===xs&&(t.minFilter=Un),new Hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Gs=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jb={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,d=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(d.matrix.fromArray(r.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,r.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(r.linearVelocity)):d.hasLinearVelocity=!1,r.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(r.angularVelocity)):d.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jb)))}return o!==null&&(o.visible=s!==null),d!==null&&(d.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var eo=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Oh=new B,Jb=new B,Qb=new Ve,Xn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Oh.subVectors(i,t).cross(Jb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Oh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qb.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new hs,e_=new Ne(.5,.5),Ll=new B,jr=class{constructor(e=new Xn,t=new Xn,i=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],d=r[2],l=r[3],c=r[4],h=r[5],u=r[6],m=r[7],v=r[8],g=r[9],p=r[10],f=r[11],x=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,m-c,f-v,E-x).normalize(),s[1].setComponents(l+a,m+c,f+v,E+x).normalize(),s[2].setComponents(l+o,m+h,f+g,E+b).normalize(),s[3].setComponents(l-o,m-h,f-g,E-b).normalize(),i)s[4].setComponents(d,u,p,_).normalize(),s[5].setComponents(l-d,m-u,f-p,E-_).normalize();else if(s[4].setComponents(l-d,m-u,f-p,E-_).normalize(),t===ri)s[5].setComponents(l+d,m+u,f+p,E+_).normalize();else if(t===Wa)s[5].setComponents(d,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=e_.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ll.x=s.normal.x>0?e.max.x:e.min.x,Ll.y=s.normal.y>0?e.max.y:e.min.y,Ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ys=class extends sn{constructor(e,t,i,s,r,a,o,d,l){super(e,t,i,s,r,a,o,d,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},to=class extends sn{constructor(e,t,i=bs,s,r,a,o=Yn,d=Yn,l,c=Wr,h=1){if(c!==Wr&&c!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,d,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},no=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Gl=class n extends xi{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),c(),this.setAttribute("position",new nn(r,3)),this.setAttribute("normal",new nn(r.slice(),3)),this.setAttribute("uv",new nn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new B,_=new B,E=new B;for(let M=0;M<t.length;M+=3)m(t[M+0],b),m(t[M+1],_),m(t[M+2],E),d(b,_,E,x)}function d(x,b,_,E){let M=E+1,R=[];for(let P=0;P<=M;P++){R[P]=[];let y=x.clone().lerp(_,P/M),w=b.clone().lerp(_,P/M),k=M-P;for(let D=0;D<=k;D++)D===0&&P===M?R[P][D]=y:R[P][D]=y.clone().lerp(w,D/k)}for(let P=0;P<M;P++)for(let y=0;y<2*(M-P)-1;y++){let w=Math.floor(y/2);y%2===0?(u(R[P][w+1]),u(R[P+1][w]),u(R[P][w])):(u(R[P][w+1]),u(R[P+1][w+1]),u(R[P+1][w]))}}function l(x){let b=new B;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(x),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function c(){let x=new B;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let _=p(x)/2/Math.PI+.5,E=f(x)/Math.PI+.5;a.push(_,1-E)}v(),h()}function h(){for(let x=0;x<a.length;x+=6){let b=a[x+0],_=a[x+2],E=a[x+4],M=Math.max(b,_,E),R=Math.min(b,_,E);M>.9&&R<.1&&(b<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function m(x,b){let _=x*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function v(){let x=new B,b=new B,_=new B,E=new B,M=new Ne,R=new Ne,P=new Ne;for(let y=0,w=0;y<r.length;y+=9,w+=6){x.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),M.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),P.set(a[w+4],a[w+5]),E.copy(x).add(b).add(_).divideScalar(3);let k=p(E);g(M,w+0,x,k),g(R,w+2,b,k),g(P,w+4,_,k)}}function g(x,b,_,E){E<0&&x.x===1&&(a[b]=x.x-1),_.x===0&&_.z===0&&(a[b]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var io=class n extends Gl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var so=class n extends xi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),d=Math.floor(s),l=o+1,c=d+1,h=e/o,u=t/d,m=[],v=[],g=[],p=[];for(let f=0;f<c;f++){let x=f*u-a;for(let b=0;b<l;b++){let _=b*h-r;v.push(_,-x,0),g.push(0,0,1),p.push(b/o),p.push(1-f/d)}}for(let f=0;f<d;f++)for(let x=0;x<o;x++){let b=x+l*f,_=x+l*(f+1),E=x+1+l*(f+1),M=x+1+l*f;m.push(b,_,M),m.push(_,E,M)}this.setIndex(m),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(g,3)),this.setAttribute("uv",new nn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ro=class n extends xi{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let d=Math.min(a+o,Math.PI),l=0,c=[],h=new B,u=new B,m=[],v=[],g=[],p=[];for(let f=0;f<=i;f++){let x=[],b=f/i,_=0;f===0&&a===0?_=.5/t:f===i&&d===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let M=E/t;h.x=-e*Math.cos(s+M*r)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(s+M*r)*Math.sin(a+b*o),v.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(M+_,1-b),x.push(l++)}c.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){let b=c[f][x+1],_=c[f][x],E=c[f+1][x],M=c[f+1][x+1];(f!==0||a>0)&&m.push(b,_,M),(f!==i-1||d<Math.PI)&&m.push(_,E,M)}this.setIndex(m),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(g,3)),this.setAttribute("uv",new nn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ao=class extends ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wl=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function t_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let d=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends Ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],d=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,o=2*t-i;break;case Gh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(d===void 0)switch(this.getSettings_().endingEnd){case Vh:a=e,d=2*i-t;break;case Gh:a=1,d=i+s[1]-s[0];break;default:a=e-1,d=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(d-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=e*o,l=d-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(i-t)/(s-t),g=v*v,p=g*v,f=-u*p+2*u*g-u*v,x=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*v+1,b=(-1-m)*p+(1.5+m)*g+.5*v,_=m*p-m*g;for(let E=0;E!==o;++E)r[E]=f*a[c+E]+x*a[l+E]+b*a[d+E]+_*a[h+E];return r}},Yl=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=e*o,l=d-o,c=(i-t)/(s-t),h=1-c;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[d+u]*c;return r}},Kl=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dl(t,this.TimeBufferType),this.values=Dl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Dl(e.times,Array),values:Dl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case zl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let d=i[o];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,d),e=!1;break}if(a!==null&&a>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,d,a),e=!1;break}a=d}if(s!==void 0&&t_(s))for(let o=0,d=s.length;o!==d;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,a=1;for(let o=1;o<r;++o){let d=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)d=!0;else{let h=o*i,u=h-i,m=h+i;for(let v=0;v!==i;++v){let g=t[h+v];if(g!==t[u+v]||g!==t[m+v]){d=!0;break}}}if(d){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let m=0;m!==i;++m)t[u+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,d=a*i,l=0;l!==i;++l)t[d+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=zl;var fs=class extends Bn{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Va;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Zl.prototype.ValueTypeName="color";var jl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};jl.prototype.ValueTypeName="number";var Jl=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=(i-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)Kn.slerpFlat(r,0,a,l-o,a,l,d);return r}},oo=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Bn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Va;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Ql.prototype.ValueTypeName="vector";var ec=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,d,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return d?d(c):c},this.setURLModifier=function(c){return d=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let m=l[h],v=l[h+1];if(m.global&&(m.lastIndex=0),m.test(c))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xg=new ec,tc=class{constructor(e){this.manager=e!==void 0?e:xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var $h=new Nt,Em=new B,Tm=new B,Xh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Em.setFromMatrixPosition(e.matrixWorld),t.position.copy(Em),Tm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tm),t.updateMatrixWorld(),$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var co=class extends Ja{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,d=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,d=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Xh{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ho=class extends lo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var nc=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xu="\\[\\]\\.:\\/",n_=new RegExp("["+xu+"]","g"),bu="[^"+xu+"]",i_="[^"+xu.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",bu),r_=/(WCOD+)?/.source.replace("WCOD",i_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),l_=new RegExp("^"+s_+r_+a_+o_+"$"),c_=["material","materials","bones","map"],Kh=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(e){let t=l_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);c_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let d=i(o.children);if(d)return d}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}d=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(d=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Kh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MT=new Float32Array(1);var Qr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uo=class extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _u(n,e,t,i){let s=d_(i);switch(t){case ou:return n*e;case cu:return n*e/s.components*s.byteLength;case gc:return n*e/s.components*s.byteLength;case du:return n*e*2/s.components*s.byteLength;case vc:return n*e*2/s.components*s.byteLength;case lu:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case xc:return n*e*4/s.components*s.byteLength;case mo:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:case wc:return Math.max(n,16)*Math.max(e,8)/4;case bc:case yc:return Math.max(n,8)*Math.max(e,8)/2;case Mc:case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oc:case $c:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wc:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d_(n){switch(n){case oi:case iu:return{byteLength:1,components:1};case ea:case su:case ta:return{byteLength:2,components:1};case fc:case mc:return{byteLength:2,components:4};case bs:case pc:case yi:return{byteLength:4,components:1};case ru:case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hg(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u_(n){let e=new WeakMap;function t(o,d){let l=o.array,c=o.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(d,u),n.bufferData(d,l,c),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,d,l){let c=d.array,h=d.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,c);else{h.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<h.length;m++){let v=h[u],g=h[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,h[u]=g)}h.length=u+1;for(let m=0,v=h.length;m<v;m++){let g=h[m];n.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let d=e.get(o);d&&(n.deleteBuffer(d.buffer),e.delete(o))}function a(o,d){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,d));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,d),l.version=o.version}}return{get:s,remove:r,update:a}}var p_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,__=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,T_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,A_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,F_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,U_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,z_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ey=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ry=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,py=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,by=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,My=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Py=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ny=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,By=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$y=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,n1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,a1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,o1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,b1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,y1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,P1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,D1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,I1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,U1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,H1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,G1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:p_,alphahash_pars_fragment:f_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:v_,alphatest_pars_fragment:x_,aomap_fragment:b_,aomap_pars_fragment:__,batching_pars_vertex:y_,batching_vertex:w_,begin_vertex:M_,beginnormal_vertex:S_,bsdfs:E_,iridescence_fragment:T_,bumpmap_pars_fragment:A_,clipping_planes_fragment:k_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:P_,color_fragment:L_,color_pars_fragment:D_,color_pars_vertex:I_,color_vertex:N_,common:F_,cube_uv_reflection_fragment:U_,defaultnormal_vertex:z_,displacementmap_pars_vertex:B_,displacementmap_vertex:O_,emissivemap_fragment:$_,emissivemap_pars_fragment:H_,colorspace_fragment:V_,colorspace_pars_fragment:G_,envmap_fragment:W_,envmap_common_pars_fragment:q_,envmap_pars_fragment:X_,envmap_pars_vertex:Y_,envmap_physical_pars_fragment:ry,envmap_vertex:K_,fog_vertex:Z_,fog_pars_vertex:j_,fog_fragment:J_,fog_pars_fragment:Q_,gradientmap_pars_fragment:ey,lightmap_pars_fragment:ty,lights_lambert_fragment:ny,lights_lambert_pars_fragment:iy,lights_pars_begin:sy,lights_toon_fragment:ay,lights_toon_pars_fragment:oy,lights_phong_fragment:ly,lights_phong_pars_fragment:cy,lights_physical_fragment:dy,lights_physical_pars_fragment:hy,lights_fragment_begin:uy,lights_fragment_maps:py,lights_fragment_end:fy,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:xy,map_fragment:by,map_pars_fragment:_y,map_particle_fragment:yy,map_particle_pars_fragment:wy,metalnessmap_fragment:My,metalnessmap_pars_fragment:Sy,morphinstance_vertex:Ey,morphcolor_vertex:Ty,morphnormal_vertex:Ay,morphtarget_pars_vertex:ky,morphtarget_vertex:Cy,normal_fragment_begin:Ry,normal_fragment_maps:Py,normal_pars_fragment:Ly,normal_pars_vertex:Dy,normal_vertex:Iy,normalmap_pars_fragment:Ny,clearcoat_normal_fragment_begin:Fy,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:zy,iridescence_pars_fragment:By,opaque_fragment:Oy,packing:$y,premultiplied_alpha_fragment:Hy,project_vertex:Vy,dithering_fragment:Gy,dithering_pars_fragment:Wy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:Yy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Zy,shadowmask_pars_fragment:jy,skinbase_vertex:Jy,skinning_pars_vertex:Qy,skinning_vertex:e1,skinnormal_vertex:t1,specularmap_fragment:n1,specularmap_pars_fragment:i1,tonemapping_fragment:s1,tonemapping_pars_fragment:r1,transmission_fragment:a1,transmission_pars_fragment:o1,uv_pars_fragment:l1,uv_pars_vertex:c1,uv_vertex:d1,worldpos_vertex:h1,background_vert:u1,background_frag:p1,backgroundCube_vert:f1,backgroundCube_frag:m1,cube_vert:g1,cube_frag:v1,depth_vert:x1,depth_frag:b1,distanceRGBA_vert:_1,distanceRGBA_frag:y1,equirect_vert:w1,equirect_frag:M1,linedashed_vert:S1,linedashed_frag:E1,meshbasic_vert:T1,meshbasic_frag:A1,meshlambert_vert:k1,meshlambert_frag:C1,meshmatcap_vert:R1,meshmatcap_frag:P1,meshnormal_vert:L1,meshnormal_frag:D1,meshphong_vert:I1,meshphong_frag:N1,meshphysical_vert:F1,meshphysical_frag:U1,meshtoon_vert:z1,meshtoon_frag:B1,points_vert:O1,points_frag:$1,shadow_vert:H1,shadow_frag:V1,sprite_vert:G1,sprite_frag:W1},ce={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},wi={basic:{uniforms:rn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:rn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new rt(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:rn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:rn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:rn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new rt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:rn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:rn([ce.points,ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:rn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:rn([ce.common,ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:rn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:rn([ce.sprite,ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:rn([ce.common,ce.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:rn([ce.lights,ce.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};wi.physical={uniforms:rn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Xc={r:0,b:0,g:0},Qs=new ai,q1=new Nt;function X1(n,e,t,i,s,r,a){let o=new rt(0),d=r===!0?0:1,l,c,h=null,u=0,m=null;function v(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function g(b){let _=!1,E=v(b);E===null?f(o,d):E&&E.isColor&&(f(E,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,_){let E=v(_);E&&(E.isCubeTexture||E.mapping===po)?(c===void 0&&(c=new mn(new Kr(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Js(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Qs.copy(_.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(Qs)),c.material.toneMapped=ot.getTransfer(E.colorSpace)!==ht,(h!==E||u!==E.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new mn(new so(2,2),new zn({name:"BackgroundMaterial",uniforms:Js(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ot.getTransfer(E.colorSpace)!==ht,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,m=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,_){b.getRGB(Xc,vu(n)),i.buffers.color.setClear(Xc.r,Xc.g,Xc.b,_,a)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),d=_,f(o,d)},getClearAlpha:function(){return d},setClearAlpha:function(b){d=b,f(o,d)},render:g,addToRenderList:p,dispose:x}}function Y1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(w,k,D,N,U){let A=!1,I=h(N,D,k);r!==I&&(r=I,l(r.object)),A=m(w,N,D,U),A&&v(w,N,D,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,_(w,k,D,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function d(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function c(w){return n.deleteVertexArray(w)}function h(w,k,D){let N=D.wireframe===!0,U=i[w.id];U===void 0&&(U={},i[w.id]=U);let A=U[k.id];A===void 0&&(A={},U[k.id]=A);let I=A[N];return I===void 0&&(I=u(d()),A[N]=I),I}function u(w){let k=[],D=[],N=[];for(let U=0;U<t;U++)k[U]=0,D[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:N,object:w,attributes:{},index:null}}function m(w,k,D,N){let U=r.attributes,A=k.attributes,I=0,q=D.getAttributes();for(let H in q)if(q[H].location>=0){let le=U[H],he=A[H];if(he===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),le===void 0||le.attribute!==he||he&&le.data!==he.data)return!0;I++}return r.attributesNum!==I||r.index!==N}function v(w,k,D,N){let U={},A=k.attributes,I=0,q=D.getAttributes();for(let H in q)if(q[H].location>=0){let le=A[H];le===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(le=w.instanceColor));let he={};he.attribute=le,le&&le.data&&(he.data=le.data),U[H]=he,I++}r.attributes=U,r.attributesNum=I,r.index=N}function g(){let w=r.newAttributes;for(let k=0,D=w.length;k<D;k++)w[k]=0}function p(w){f(w,0)}function f(w,k){let D=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;D[w]=1,N[w]===0&&(n.enableVertexAttribArray(w),N[w]=1),U[w]!==k&&(n.vertexAttribDivisor(w,k),U[w]=k)}function x(){let w=r.newAttributes,k=r.enabledAttributes;for(let D=0,N=k.length;D<N;D++)k[D]!==w[D]&&(n.disableVertexAttribArray(D),k[D]=0)}function b(w,k,D,N,U,A,I){I===!0?n.vertexAttribIPointer(w,k,D,U,A):n.vertexAttribPointer(w,k,D,N,U,A)}function _(w,k,D,N){g();let U=N.attributes,A=D.getAttributes(),I=k.defaultAttributeValues;for(let q in A){let H=A[q];if(H.location>=0){let ee=U[q];if(ee===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor)),ee!==void 0){let le=ee.normalized,he=ee.itemSize,Le=e.get(ee);if(Le===void 0)continue;let Xe=Le.buffer,at=Le.type,Ze=Le.bytesPerElement,Y=at===n.INT||at===n.UNSIGNED_INT||ee.gpuType===pc;if(ee.isInterleavedBufferAttribute){let j=ee.data,me=j.stride,Ue=ee.offset;if(j.isInstancedInterleavedBuffer){for(let Me=0;Me<H.locationSize;Me++)f(H.location+Me,j.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Me=0;Me<H.locationSize;Me++)p(H.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let Me=0;Me<H.locationSize;Me++)b(H.location+Me,he/H.locationSize,at,le,me*Ze,(Ue+he/H.locationSize*Me)*Ze,Y)}else{if(ee.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)f(H.location+j,ee.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let j=0;j<H.locationSize;j++)p(H.location+j);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let j=0;j<H.locationSize;j++)b(H.location+j,he/H.locationSize,at,le,he*Ze,he/H.locationSize*j*Ze,Y)}}else if(I!==void 0){let le=I[q];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(H.location,le);break;case 3:n.vertexAttrib3fv(H.location,le);break;case 4:n.vertexAttrib4fv(H.location,le);break;default:n.vertexAttrib1fv(H.location,le)}}}}x()}function E(){P();for(let w in i){let k=i[w];for(let D in k){let N=k[D];for(let U in N)c(N[U].object),delete N[U];delete k[D]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let k=i[w.id];for(let D in k){let N=k[D];for(let U in N)c(N[U].object),delete N[U];delete k[D]}delete i[w.id]}function R(w){for(let k in i){let D=i[k];if(D[w.id]===void 0)continue;let N=D[w.id];for(let U in N)c(N[U].object),delete N[U];delete D[w.id]}}function P(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function K1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let m=0;for(let v=0;v<h;v++)m+=c[v];t.update(m,i,1)}function d(l,c,h,u){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)a(l[v],c[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,c,0,u,0,h);let v=0;for(let g=0;g<h;g++)v+=c[g]*u[g];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=d}function Z1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Zn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==oi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==yi&&!P)}function d(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=d(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=v>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:d,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:M}}function j1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Xn,o=new Ve,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let m=h.length!==0||u||i!==0||s;return s=u,i=h.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,m){let v=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?c(null):l();else{let x=r?0:i,b=x*4,_=f.clippingState||null;d.value=_,_=c(v,u,b,m);for(let E=0;E!==b;++E)_[E]=t[E];f.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,u,m,v){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=d.value,v!==!0||p===null){let f=m+g*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,_=m;b!==g;++b,_+=4)a.copy(h[b]).applyMatrix4(x,o),a.normal.toArray(p,_),p[_+3]=a.constant}d.value=p,d.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function J1(n){let e=new WeakMap;function t(a,o){return o===dc?a.mapping=Zs:o===hc&&(a.mapping=js),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===dc||o===hc)if(e.has(a)){let d=e.get(a).texture;return t(d,a.mapping)}else{let d=a.image;if(d&&d.height>0){let l=new Vl(d.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let d=e.get(o);d!==void 0&&(e.delete(o),d.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var aa=4,bg=[.125,.215,.35,.446,.526,.582],nr=20,yu=new co,_g=new rt,wu=null,Mu=0,Su=0,Eu=!1,tr=(1+Math.sqrt(5))/2,ra=1/tr,yg=[new B(-tr,ra,0),new B(tr,ra,0),new B(-ra,0,tr),new B(ra,0,tr),new B(0,tr,-ra),new B(0,tr,ra),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Q1=new B,Zc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Q1}=r;wu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),Su=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,i,s,d,o),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wu,Mu,Su),this._renderer.xr.enabled=Eu,e.scissorTest=!1,Yc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),Su=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:ta,format:Zn,colorSpace:Xs,depthBuffer:!1},s=wg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ew(r)),this._blurMaterial=tw(r,e,t)}return s}_compileMaterial(e){let t=new mn(this._lodPlanes[0],e);this._renderer.compile(t,yu)}_sceneToCubeUV(e,t,i,s,r){let d=new tn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,m=h.toneMapping;h.getClearColor(_g),h.toneMapping=$i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Ka({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),p=new mn(new Kr,g),f=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,f=!0):(g.color.copy(_g),f=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(d.up.set(0,l[b],0),d.position.set(r.x,r.y,r.z),d.lookAt(r.x+c[b],r.y,r.z)):_===1?(d.up.set(0,0,l[b]),d.position.set(r.x,r.y,r.z),d.lookAt(r.x,r.y+c[b],r.z)):(d.up.set(0,l[b],0),d.position.set(r.x,r.y,r.z),d.lookAt(r.x,r.y,r.z+c[b]));let E=this._cubeSize;Yc(s,_*E,b>2?E:0,E,E),h.setRenderTarget(s),f&&h.render(p,d),h.render(e,d)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zs||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let d=this._cubeSize;Yc(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(a,yu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yg[(s-r-1)%yg.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let d=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new mn(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*nr-1),g=r/v,p=isFinite(r)?1+Math.floor(c*g):nr;p>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${nr}`);let f=[],x=0;for(let R=0;R<nr;++R){let P=R/g,y=Math.exp(-P*P/2);f.push(y),R===0?x+=y:R<p&&(x+=2*y)}for(let R=0;R<f.length;R++)f[R]=f[R]/x;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=v,u.mipInt.value=b-i;let _=this._sizeLods[s],E=3*_*(s>b-aa?s-b+aa:0),M=4*(this._cubeSize-_);Yc(t,E,M,3*_,2*_),d.setRenderTarget(t),d.render(h,yu)}};function ew(n){let e=[],t=[],i=[],s=n,r=n-aa+1+bg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let d=1/o;a>n-aa?d=bg[a-n+aa-1]:a===0&&(d=0),i.push(d);let l=1/(o-2),c=-l,h=1+l,u=[c,c,h,c,h,h,c,c,h,h,c,h],m=6,v=6,g=3,p=2,f=1,x=new Float32Array(g*v*m),b=new Float32Array(p*v*m),_=new Float32Array(f*v*m);for(let M=0;M<m;M++){let R=M%3*2/3-1,P=M>2?0:-1,y=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];x.set(y,g*v*M),b.set(u,p*v*M);let w=[M,M,M,M,M,M];_.set(w,f*v*M)}let E=new xi;E.setAttribute("position",new pn(x,g)),E.setAttribute("uv",new pn(b,p)),E.setAttribute("faceIndex",new pn(_,f)),e.push(E),s>aa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function wg(n,e,t){let i=new vi(n,e,t);return i.texture.mapping=po,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function tw(n,e,t){let i=new Float32Array(nr),s=new B(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Mg(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Sg(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Nu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nw(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let d=o.mapping,l=d===dc||d===hc,c=d===Zs||d===js;if(l||c){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Zc(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return l&&m&&m.height>0||c&&m&&s(m)?(t===null&&(t=new Zc(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let d=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&d++;return d===l}function r(o){let d=o.target;d.removeEventListener("dispose",r);let l=e.get(d);l!==void 0&&(e.delete(d),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function iw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sw(n,e,t,i){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);m&&(e.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function d(h){let u=h.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER)}function l(h){let u=[],m=h.index,v=h.attributes.position,g=0;if(m!==null){let x=m.array;g=m.version;for(let b=0,_=x.length;b<_;b+=3){let E=x[b+0],M=x[b+1],R=x[b+2];u.push(E,M,M,R,R,E)}}else if(v!==void 0){let x=v.array;g=v.version;for(let b=0,_=x.length/3-1;b<_;b+=3){let E=b+0,M=b+1,R=b+2;u.push(E,M,M,R,R,E)}}else return;let p=new(gu(u)?ja:Za)(u,1);p.version=g;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function c(h){let u=r.get(h);if(u){let m=h.index;m!==null&&u.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:d,getWireframeAttribute:c}}function rw(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function d(u,m){n.drawElements(i,m,r,u*a),t.update(m,i,1)}function l(u,m,v){v!==0&&(n.drawElementsInstanced(i,m,r,u*a,v),t.update(m,i,v))}function c(u,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,v);let p=0;for(let f=0;f<v;f++)p+=m[f];t.update(p,i,1)}function h(u,m,v,g){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)l(u[f]/a,m[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,g,0,v);let f=0;for(let x=0;x<v;x++)f+=m[x]*g[x];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=d,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function aw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ow(n,e,t){let i=new WeakMap,s=new kt;function r(a,o,d){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==h){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;m===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*E*4*h),R=new Xa(M,_,E,h);R.type=yi,R.needsUpdate=!0;let P=b*4;for(let w=0;w<h;w++){let k=p[w],D=f[w],N=x[w],U=_*E*4*w;for(let A=0;A<k.count;A++){let I=A*P;m===!0&&(s.fromBufferAttribute(k,A),M[U+I+0]=s.x,M[U+I+1]=s.y,M[U+I+2]=s.z,M[U+I+3]=0),v===!0&&(s.fromBufferAttribute(D,A),M[U+I+4]=s.x,M[U+I+5]=s.y,M[U+I+6]=s.z,M[U+I+7]=0),g===!0&&(s.fromBufferAttribute(N,A),M[U+I+8]=s.x,M[U+I+9]=s.y,M[U+I+10]=s.z,M[U+I+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:R,size:new Ne(_,E)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];let v=o.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",l)}d.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function lw(n,e,t,i){let s=new WeakMap;function r(d){let l=i.render.frame,c=d.geometry,h=e.get(d,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),d.isInstancedMesh&&(d.hasEventListener("dispose",o)===!1&&d.addEventListener("dispose",o),s.get(d)!==l&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),s.set(d,l))),d.isSkinnedMesh){let u=d.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function a(){s=new WeakMap}function o(d){let l=d.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Vg=new sn,Eg=new to(1,1),Gg=new Xa,Wg=new $l,qg=new Qa,Tg=[],Ag=[],kg=new Float32Array(16),Cg=new Float32Array(9),Rg=new Float32Array(4);function la(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Tg[s];if(r===void 0&&(r=new Float32Array(s),Tg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jc(n,e){let t=Ag[e];t===void 0&&(t=new Int32Array(e),Ag[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function pw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Rg.set(i),n.uniformMatrix2fv(this.addr,!1,Rg),Vt(t,i)}}function fw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Cg.set(i),n.uniformMatrix3fv(this.addr,!1,Cg),Vt(t,i)}}function mw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;kg.set(i),n.uniformMatrix4fv(this.addr,!1,kg),Vt(t,i)}}function gw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function _w(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function Sw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Eg.compareFunction=uu,r=Eg):r=Vg,t.setTexture2D(e||r,s)}function Ew(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wg,s)}function Tw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||qg,s)}function Aw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gg,s)}function kw(n){switch(n){case 5126:return cw;case 35664:return dw;case 35665:return hw;case 35666:return uw;case 35674:return pw;case 35675:return fw;case 35676:return mw;case 5124:case 35670:return gw;case 35667:case 35671:return vw;case 35668:case 35672:return xw;case 35669:case 35673:return bw;case 5125:return _w;case 36294:return yw;case 36295:return ww;case 36296:return Mw;case 35678:case 36198:case 36298:case 36306:case 35682:return Sw;case 35679:case 36299:case 36307:return Ew;case 35680:case 36300:case 36308:case 36293:return Tw;case 36289:case 36303:case 36311:case 36292:return Aw}}function Cw(n,e){n.uniform1fv(this.addr,e)}function Rw(n,e){let t=la(e,this.size,2);n.uniform2fv(this.addr,t)}function Pw(n,e){let t=la(e,this.size,3);n.uniform3fv(this.addr,t)}function Lw(n,e){let t=la(e,this.size,4);n.uniform4fv(this.addr,t)}function Dw(n,e){let t=la(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Iw(n,e){let t=la(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nw(n,e){let t=la(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fw(n,e){n.uniform1iv(this.addr,e)}function Uw(n,e){n.uniform2iv(this.addr,e)}function zw(n,e){n.uniform3iv(this.addr,e)}function Bw(n,e){n.uniform4iv(this.addr,e)}function Ow(n,e){n.uniform1uiv(this.addr,e)}function $w(n,e){n.uniform2uiv(this.addr,e)}function Hw(n,e){n.uniform3uiv(this.addr,e)}function Vw(n,e){n.uniform4uiv(this.addr,e)}function Gw(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vg,r[a])}function Ww(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wg,r[a])}function qw(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||qg,r[a])}function Xw(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gg,r[a])}function Yw(n){switch(n){case 5126:return Cw;case 35664:return Rw;case 35665:return Pw;case 35666:return Lw;case 35674:return Dw;case 35675:return Iw;case 35676:return Nw;case 5124:case 35670:return Fw;case 35667:case 35671:return Uw;case 35668:case 35672:return zw;case 35669:case 35673:return Bw;case 5125:return Ow;case 36294:return $w;case 36295:return Hw;case 36296:return Vw;case 35678:case 36198:case 36298:case 36306:case 35682:return Gw;case 35679:case 36299:case 36307:return Ww;case 35680:case 36300:case 36308:case 36293:return qw;case 36289:case 36303:case 36311:case 36292:return Xw}}var Au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kw(t.type)}},ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yw(t.type)}},Cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function Pg(n,e){n.seq.push(e),n.map[e.id]=e}function Kw(n,e,t){let i=n.name,s=i.length;for(Tu.lastIndex=0;;){let r=Tu.exec(i),a=Tu.lastIndex,o=r[1],d=r[2]==="]",l=r[3];if(d&&(o=o|0),l===void 0||l==="["&&a+2===s){Pg(t,l===void 0?new Au(o,n,e):new ku(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Cu(o),Pg(t,h)),t=h}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Kw(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],d=i[o.id];d.needsUpdate!==!1&&o.setValue(e,d.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Lg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zw=37297,jw=0;function Jw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Dg=new Ve;function Qw(n){ot._getMatrix(Dg,ot.workingColorSpace,n);let e=`mat3( ${Dg.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Ga:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ig(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jw(n.getShaderSource(e),o)}else return r}function eM(n,e){let t=Qw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tM(n,e){let t;switch(e){case Zm:t="Linear";break;case jm:t="Reinhard";break;case Jm:t="Cineon";break;case Qm:t="ACESFilmic";break;case tg:t="AgX";break;case ng:t="Neutral";break;case eg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new B;function nM(){ot.getLuminanceCoefficients(Kc);let n=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function sM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function bo(n){return n!==""}function Ng(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(n){return n.replace(aM,lM)}var oM=new Map;function lM(n,e){let t=Je[e];if(t===void 0){let i=oM.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ru(t)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(n){return n.replace(cM,dM)}function dM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function uM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case js:e="ENVMAP_TYPE_CUBE";break;case po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===js&&(e="ENVMAP_MODE_REFRACTION"),e}function fM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tu:e="ENVMAP_BLENDING_MULTIPLY";break;case Ym:e="ENVMAP_BLENDING_MIX";break;case Km:e="ENVMAP_BLENDING_ADD";break}return e}function mM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,d=hM(t),l=uM(t),c=pM(t),h=fM(t),u=mM(t),m=iM(t),v=sM(r),g=s.createProgram(),p,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(bo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(bo).join(`
`),f.length>0&&(f+=`
`)):(p=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),f=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Je.tonemapping_pars_fragment:"",t.toneMapping!==$i?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,eM("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),a=Ru(a),a=Ng(a,t),a=Fg(a,t),o=Ru(o),o=Ng(o,t),o=Fg(o,t),a=Ug(a),o=Ug(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=x+p+a,_=x+f+o,E=Lg(s,s.VERTEX_SHADER,b),M=Lg(s,s.FRAGMENT_SHADER,_);s.attachShader(g,E),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(k){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(M)||"",A=D.trim(),I=N.trim(),q=U.trim(),H=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,M);else{let le=Ig(s,E,"vertex"),he=Ig(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+A+`
`+le+`
`+he)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(I===""||q==="")&&(ee=!1);ee&&(k.diagnostics={runnable:H,programLog:A,vertexShader:{log:I,prefix:p},fragmentShader:{log:q,prefix:f}})}s.deleteShader(E),s.deleteShader(M),P=new oa(s,g),y=rM(s,g)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,Zw)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}var vM=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lu(e),t.set(e,i)),i}},Lu=class{constructor(e){this.id=vM++,this.code=e,this.usedTimes=0}};function xM(n,e,t,i,s,r,a){let o=new Ya,d=new Pu,l=new Set,c=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,w,k,D,N){let U=D.fog,A=N.geometry,I=y.isMeshStandardMaterial?D.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||I),H=q&&q.mapping===po?q.image.height:null,ee=v[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let le=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,he=le!==void 0?le.length:0,Le=0;A.morphAttributes.position!==void 0&&(Le=1),A.morphAttributes.normal!==void 0&&(Le=2),A.morphAttributes.color!==void 0&&(Le=3);let Xe,at,Ze,Y;if(ee){let dt=wi[ee];Xe=dt.vertexShader,at=dt.fragmentShader}else Xe=y.vertexShader,at=y.fragmentShader,d.update(y),Ze=d.getVertexShaderID(y),Y=d.getFragmentShaderID(y);let j=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,je=!!y.map,Ot=!!y.matcap,L=!!q,vt=!!y.aoMap,$e=!!y.lightMap,De=!!y.bumpMap,_e=!!y.normalMap,ut=!!y.displacementMap,xe=!!y.emissiveMap,We=!!y.metalnessMap,ie=!!y.roughnessMap,ge=y.anisotropy>0,C=y.clearcoat>0,S=y.dispersion>0,$=y.iridescence>0,X=y.sheen>0,Q=y.transmission>0,W=ge&&!!y.anisotropyMap,Ae=C&&!!y.clearcoatMap,ae=C&&!!y.clearcoatNormalMap,Se=C&&!!y.clearcoatRoughnessMap,Ee=$&&!!y.iridescenceMap,se=$&&!!y.iridescenceThicknessMap,pe=X&&!!y.sheenColorMap,ze=X&&!!y.sheenRoughnessMap,Te=!!y.specularMap,de=!!y.specularColorMap,Ye=!!y.specularIntensityMap,F=Q&&!!y.transmissionMap,re=Q&&!!y.thicknessMap,oe=!!y.gradientMap,ve=!!y.alphaMap,te=y.alphaTest>0,Z=!!y.alphaHash,we=!!y.extensions,qe=$i;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(qe=n.toneMapping);let bt={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:Xe,fragmentShader:at,defines:y.defines,customVertexShaderID:Ze,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xs,alphaToCoverage:!!y.alphaToCoverage,map:je,matcap:Ot,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:H,aoMap:vt,lightMap:$e,bumpMap:De,normalMap:_e,displacementMap:u&&ut,emissiveMap:xe,normalMapObjectSpace:_e&&y.normalMapType===ag,normalMapTangentSpace:_e&&y.normalMapType===hu,metalnessMap:We,roughnessMap:ie,anisotropy:ge,anisotropyMap:W,clearcoat:C,clearcoatMap:Ae,clearcoatNormalMap:ae,clearcoatRoughnessMap:Se,dispersion:S,iridescence:$,iridescenceMap:Ee,iridescenceThicknessMap:se,sheen:X,sheenColorMap:pe,sheenRoughnessMap:ze,specularMap:Te,specularColorMap:de,specularIntensityMap:Ye,transmission:Q,transmissionMap:F,thicknessMap:re,gradientMap:oe,opaque:y.transparent===!1&&y.blending===Ws&&y.alphaToCoverage===!1,alphaMap:ve,alphaTest:te,alphaHash:Z,combine:y.combine,mapUv:je&&g(y.map.channel),aoMapUv:vt&&g(y.aoMap.channel),lightMapUv:$e&&g(y.lightMap.channel),bumpMapUv:De&&g(y.bumpMap.channel),normalMapUv:_e&&g(y.normalMap.channel),displacementMapUv:ut&&g(y.displacementMap.channel),emissiveMapUv:xe&&g(y.emissiveMap.channel),metalnessMapUv:We&&g(y.metalnessMap.channel),roughnessMapUv:ie&&g(y.roughnessMap.channel),anisotropyMapUv:W&&g(y.anisotropyMap.channel),clearcoatMapUv:Ae&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ze&&g(y.sheenRoughnessMap.channel),specularMapUv:Te&&g(y.specularMap.channel),specularColorMapUv:de&&g(y.specularColorMap.channel),specularIntensityMapUv:Ye&&g(y.specularIntensityMap.channel),transmissionMapUv:F&&g(y.transmissionMap.channel),thicknessMapUv:re&&g(y.thicknessMap.channel),alphaMapUv:ve&&g(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(_e||ge),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(je||ve),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Le,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:je&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===ht,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===ht,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_i,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:we&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&y.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function f(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let k in y.defines)w.push(k),w.push(y.defines[k]);return y.isRawShaderMaterial===!1&&(x(w,y),b(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function b(y,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let w=v[y.type],k;if(w){let D=wi[w];k=vg.clone(D.uniforms)}else k=y.uniforms;return k}function E(y,w){let k;for(let D=0,N=c.length;D<N;D++){let U=c[D];if(U.cacheKey===w){k=U,++k.usedTimes;break}}return k===void 0&&(k=new gM(n,w,y,r),c.push(k)),k}function M(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),y.destroy()}}function R(y){d.remove(y)}function P(){d.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:P}}function bM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,d){n.get(a)[o]=d}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _M(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Og(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,u,m,v,g,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:u,material:m,groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=m,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=g,f.group=p),e++,f}function o(h,u,m,v,g,p){let f=a(h,u,m,v,g,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function d(h,u,m,v,g,p){let f=a(h,u,m,v,g,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,u){t.length>1&&t.sort(h||_M),i.length>1&&i.sort(u||Bg),s.length>1&&s.sort(u||Bg)}function c(){for(let h=e,u=n.length;h<u;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:d,finish:c,sort:l}}function yM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Og,n.set(i,[a])):s>=r.length?(a=new Og,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function wM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new rt};break;case"SpotLight":t={position:new B,direction:new B,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function MM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var SM=0;function EM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function TM(n){let e=new wM,t=MM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new Nt,a=new Nt;function o(l){let c=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,v=0,g=0,p=0,f=0,x=0,b=0,_=0,E=0,M=0,R=0;l.sort(EM);for(let y=0,w=l.length;y<w;y++){let k=l[y],D=k.color,N=k.intensity,U=k.distance,A=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)c+=D.r*N,h+=D.g*N,u+=D.b*N;else if(k.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(k.sh.coefficients[I],N);R++}else if(k.isDirectionalLight){let I=e.get(k);if(I.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,H=t.get(k);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=A,i.directionalShadowMatrix[m]=k.shadow.matrix,x++}i.directional[m]=I,m++}else if(k.isSpotLight){let I=e.get(k);I.position.setFromMatrixPosition(k.matrixWorld),I.color.copy(D).multiplyScalar(N),I.distance=U,I.coneCos=Math.cos(k.angle),I.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),I.decay=k.decay,i.spot[g]=I;let q=k.shadow;if(k.map&&(i.spotLightMap[E]=k.map,E++,q.updateMatrices(k),k.castShadow&&M++),i.spotLightMatrix[g]=q.matrix,k.castShadow){let H=t.get(k);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.spotShadow[g]=H,i.spotShadowMap[g]=A,_++}g++}else if(k.isRectAreaLight){let I=e.get(k);I.color.copy(D).multiplyScalar(N),I.halfWidth.set(k.width*.5,0,0),I.halfHeight.set(0,k.height*.5,0),i.rectArea[p]=I,p++}else if(k.isPointLight){let I=e.get(k);if(I.color.copy(k.color).multiplyScalar(k.intensity),I.distance=k.distance,I.decay=k.decay,k.castShadow){let q=k.shadow,H=t.get(k);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,i.pointShadow[v]=H,i.pointShadowMap[v]=A,i.pointShadowMatrix[v]=k.shadow.matrix,b++}i.point[v]=I,v++}else if(k.isHemisphereLight){let I=e.get(k);I.skyColor.copy(k.color).multiplyScalar(N),I.groundColor.copy(k.groundColor).multiplyScalar(N),i.hemi[f]=I,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=u;let P=i.hash;(P.directionalLength!==m||P.pointLength!==v||P.spotLength!==g||P.rectAreaLength!==p||P.hemiLength!==f||P.numDirectionalShadows!==x||P.numPointShadows!==b||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+E-M,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,P.directionalLength=m,P.pointLength=v,P.spotLength=g,P.rectAreaLength=p,P.hemiLength=f,P.numDirectionalShadows=x,P.numPointShadows=b,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=R,i.version=SM++)}function d(l,c){let h=0,u=0,m=0,v=0,g=0,p=c.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){let b=l[f];if(b.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(b.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let _=i.rectArea[v];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),u++}else if(b.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:o,setupView:d,state:i}}function $g(n){let e=new TM(n),t=[],i=[];function s(c){l.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function d(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:d,pushLight:r,pushShadow:a}}function AM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $g(n),e.set(s,[o])):r>=a.length?(o=new $g(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var kM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function RM(n,e,t){let i=new jr,s=new Ne,r=new Ne,a=new kt,o=new Wl({depthPacking:rg}),d=new ql,l={},c=t.maxTextureSize,h={[Bi]:Kt,[Kt]:Bi,[_i]:_i},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:kM,fragmentShader:CM}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new xi;v.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mn(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let f=this.type;this.render=function(M,R,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let y=n.getRenderTarget(),w=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Oi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=f!==bi&&this.type===bi,U=f===bi&&this.type!==bi;for(let A=0,I=M.length;A<I;A++){let q=M[A],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||N===!0||U===!0){let he=this.type!==bi?{minFilter:Yn,magFilter:Yn}:{};H.map!==null&&H.map.dispose(),H.map=new vi(s.x,s.y,he),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let le=H.getViewportCount();for(let he=0;he<le;he++){let Le=H.getViewport(he);a.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),D.viewport(a),H.updateMatrices(q,he),i=H.getFrustum(),_(R,P,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===bi&&x(H,P),H.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(y,w,k)};function x(M,R){let P=e.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new vi(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,P,u,g,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,P,m,g,null)}function b(M,R,P,y){let w=null,k=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)w=k;else if(w=P.isPointLight===!0?d:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=w.uuid,N=R.uuid,U=l[D];U===void 0&&(U={},l[D]=U);let A=U[N];A===void 0&&(A=w.clone(),U[N]=A,R.addEventListener("dispose",E)),w=A}if(w.visible=R.visible,w.wireframe=R.wireframe,y===bi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:h[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=n.properties.get(w);D.light=P}return w}function _(M,R,P,y,w){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===bi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let N=e.update(M),U=M.material;if(Array.isArray(U)){let A=N.groups;for(let I=0,q=A.length;I<q;I++){let H=A[I],ee=U[H.materialIndex];if(ee&&ee.visible){let le=b(M,ee,y,w);M.onBeforeShadow(n,M,R,P,N,le,H),n.renderBufferDirect(P,null,N,le,M,H),M.onAfterShadow(n,M,R,P,N,le,H)}}}else if(U.visible){let A=b(M,U,y,w);M.onBeforeShadow(n,M,R,P,N,A,null),n.renderBufferDirect(P,null,N,A,M,null),M.onAfterShadow(n,M,R,P,N,A,null)}}let D=M.children;for(let N=0,U=D.length;N<U;N++)_(D[N],R,P,y,w)}function E(M){M.target.removeEventListener("dispose",E);for(let P in l){let y=l[P],w=M.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}var PM={[ic]:sc,[rc]:lc,[ac]:cc,[qs]:oc,[sc]:ic,[lc]:rc,[cc]:ac,[oc]:qs};function LM(n,e){function t(){let F=!1,re=new kt,oe=null,ve=new kt(0,0,0,0);return{setMask:function(te){oe!==te&&!F&&(n.colorMask(te,te,te,te),oe=te)},setLocked:function(te){F=te},setClear:function(te,Z,we,qe,bt){bt===!0&&(te*=qe,Z*=qe,we*=qe),re.set(te,Z,we,qe),ve.equals(re)===!1&&(n.clearColor(te,Z,we,qe),ve.copy(re))},reset:function(){F=!1,oe=null,ve.set(-1,0,0,0)}}}function i(){let F=!1,re=!1,oe=null,ve=null,te=null;return{setReversed:function(Z){if(re!==Z){let we=e.get("EXT_clip_control");Z?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),re=Z;let qe=te;te=null,this.setClear(qe)}},getReversed:function(){return re},setTest:function(Z){Z?j(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(Z){oe!==Z&&!F&&(n.depthMask(Z),oe=Z)},setFunc:function(Z){if(re&&(Z=PM[Z]),ve!==Z){switch(Z){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Z}},setLocked:function(Z){F=Z},setClear:function(Z){te!==Z&&(re&&(Z=1-Z),n.clearDepth(Z),te=Z)},reset:function(){F=!1,oe=null,ve=null,te=null,re=!1}}}function s(){let F=!1,re=null,oe=null,ve=null,te=null,Z=null,we=null,qe=null,bt=null;return{setTest:function(dt){F||(dt?j(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(dt){re!==dt&&!F&&(n.stencilMask(dt),re=dt)},setFunc:function(dt,Ti,hi){(oe!==dt||ve!==Ti||te!==hi)&&(n.stencilFunc(dt,Ti,hi),oe=dt,ve=Ti,te=hi)},setOp:function(dt,Ti,hi){(Z!==dt||we!==Ti||qe!==hi)&&(n.stencilOp(dt,Ti,hi),Z=dt,we=Ti,qe=hi)},setLocked:function(dt){F=dt},setClear:function(dt){bt!==dt&&(n.clearStencil(dt),bt=dt)},reset:function(){F=!1,re=null,oe=null,ve=null,te=null,Z=null,we=null,qe=null,bt=null}}}let r=new t,a=new i,o=new s,d=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,m=[],v=null,g=!1,p=null,f=null,x=null,b=null,_=null,E=null,M=null,R=new rt(0,0,0),P=0,y=!1,w=null,k=null,D=null,N=null,U=null,A=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=q>=2);let ee=null,le={},he=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),Xe=new kt().fromArray(he),at=new kt().fromArray(Le);function Ze(F,re,oe,ve){let te=new Uint8Array(4),Z=n.createTexture();n.bindTexture(F,Z),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<oe;we++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(re+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return Z}let Y={};Y[n.TEXTURE_2D]=Ze(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(qs),De(!1),_e(Zh),j(n.CULL_FACE),vt(Oi);function j(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function me(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function Ue(F,re){return h[F]!==re?(n.bindFramebuffer(F,re),h[F]=re,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Me(F,re){let oe=m,ve=!1;if(F){oe=u.get(re),oe===void 0&&(oe=[],u.set(re,oe));let te=F.textures;if(oe.length!==te.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,we=te.length;Z<we;Z++)oe[Z]=n.COLOR_ATTACHMENT0+Z;oe.length=te.length,ve=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,ve=!0);ve&&n.drawBuffers(oe)}function je(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let Ot={[ls]:n.FUNC_ADD,[Pm]:n.FUNC_SUBTRACT,[Lm]:n.FUNC_REVERSE_SUBTRACT};Ot[Dm]=n.MIN,Ot[Im]=n.MAX;let L={[Nm]:n.ZERO,[Fm]:n.ONE,[Um]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[Vm]:n.SRC_ALPHA_SATURATE,[$m]:n.DST_COLOR,[Bm]:n.DST_ALPHA,[zm]:n.ONE_MINUS_SRC_COLOR,[Fl]:n.ONE_MINUS_SRC_ALPHA,[Hm]:n.ONE_MINUS_DST_COLOR,[Om]:n.ONE_MINUS_DST_ALPHA,[Gm]:n.CONSTANT_COLOR,[Wm]:n.ONE_MINUS_CONSTANT_COLOR,[qm]:n.CONSTANT_ALPHA,[Xm]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(F,re,oe,ve,te,Z,we,qe,bt,dt){if(F===Oi){g===!0&&(me(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),F!==Rm){if(F!==p||dt!==y){if((f!==ls||_!==ls)&&(n.blendEquation(n.FUNC_ADD),f=ls,_=ls),dt)switch(F){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jh:n.blendFunc(n.ONE,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,b=null,E=null,M=null,R.set(0,0,0),P=0,p=F,y=dt}return}te=te||re,Z=Z||oe,we=we||ve,(re!==f||te!==_)&&(n.blendEquationSeparate(Ot[re],Ot[te]),f=re,_=te),(oe!==x||ve!==b||Z!==E||we!==M)&&(n.blendFuncSeparate(L[oe],L[ve],L[Z],L[we]),x=oe,b=ve,E=Z,M=we),(qe.equals(R)===!1||bt!==P)&&(n.blendColor(qe.r,qe.g,qe.b,bt),R.copy(qe),P=bt),p=F,y=!1}function $e(F,re){F.side===_i?me(n.CULL_FACE):j(n.CULL_FACE);let oe=F.side===Kt;re&&(oe=!oe),De(oe),F.blending===Ws&&F.transparent===!1?vt(Oi):vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(F){w!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),w=F)}function _e(F){F!==Am?(j(n.CULL_FACE),F!==k&&(F===Zh?n.cullFace(n.BACK):F===km?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),k=F}function ut(F){F!==D&&(I&&n.lineWidth(F),D=F)}function xe(F,re,oe){F?(j(n.POLYGON_OFFSET_FILL),(N!==re||U!==oe)&&(n.polygonOffset(re,oe),N=re,U=oe)):me(n.POLYGON_OFFSET_FILL)}function We(F){F?j(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function ie(F){F===void 0&&(F=n.TEXTURE0+A-1),ee!==F&&(n.activeTexture(F),ee=F)}function ge(F,re,oe){oe===void 0&&(ee===null?oe=n.TEXTURE0+A-1:oe=ee);let ve=le[oe];ve===void 0&&(ve={type:void 0,texture:void 0},le[oe]=ve),(ve.type!==F||ve.texture!==re)&&(ee!==oe&&(n.activeTexture(oe),ee=oe),n.bindTexture(F,re||Y[F]),ve.type=F,ve.texture=re)}function C(){let F=le[ee];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(F){Xe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Xe.copy(F))}function ze(F){at.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function Te(F,re){let oe=l.get(re);oe===void 0&&(oe=new WeakMap,l.set(re,oe));let ve=oe.get(F);ve===void 0&&(ve=n.getUniformBlockIndex(re,F.name),oe.set(F,ve))}function de(F,re){let ve=l.get(re).get(F);d.get(re)!==ve&&(n.uniformBlockBinding(re,ve,F.__bindingPointIndex),d.set(re,ve))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ee=null,le={},h={},u=new WeakMap,m=[],v=null,g=!1,p=null,f=null,x=null,b=null,_=null,E=null,M=null,R=new rt(0,0,0),P=0,y=!1,w=null,k=null,D=null,N=null,U=null,Xe.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:me,bindFramebuffer:Ue,drawBuffers:Me,useProgram:je,setBlending:vt,setMaterial:$e,setFlipSided:De,setCullFace:_e,setLineWidth:ut,setPolygonOffset:xe,setScissorTest:We,activeTexture:ie,bindTexture:ge,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:$,texImage2D:Ee,texImage3D:se,updateUBOMapping:Te,uniformBlockBinding:de,texStorage2D:ae,texStorage3D:Se,texSubImage2D:X,texSubImage3D:Q,compressedTexSubImage2D:W,compressedTexSubImage3D:Ae,scissor:pe,viewport:ze,reset:Ye}}function DM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,c=new WeakMap,h,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,S){return m?new OffscreenCanvas(C,S):qa("canvas")}function g(C,S,$){let X=1,Q=ge(C);if((Q.width>$||Q.height>$)&&(X=$/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let W=Math.floor(X*Q.width),Ae=Math.floor(X*Q.height);h===void 0&&(h=v(W,Ae));let ae=S?v(W,Ae):h;return ae.width=W,ae.height=Ae,ae.getContext("2d").drawImage(C,0,0,W,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+W+"x"+Ae+")."),ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function p(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,S,$,X,Q=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let W=S;if(S===n.RED&&($===n.FLOAT&&(W=n.R32F),$===n.HALF_FLOAT&&(W=n.R16F),$===n.UNSIGNED_BYTE&&(W=n.R8)),S===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.R8UI),$===n.UNSIGNED_SHORT&&(W=n.R16UI),$===n.UNSIGNED_INT&&(W=n.R32UI),$===n.BYTE&&(W=n.R8I),$===n.SHORT&&(W=n.R16I),$===n.INT&&(W=n.R32I)),S===n.RG&&($===n.FLOAT&&(W=n.RG32F),$===n.HALF_FLOAT&&(W=n.RG16F),$===n.UNSIGNED_BYTE&&(W=n.RG8)),S===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RG8UI),$===n.UNSIGNED_SHORT&&(W=n.RG16UI),$===n.UNSIGNED_INT&&(W=n.RG32UI),$===n.BYTE&&(W=n.RG8I),$===n.SHORT&&(W=n.RG16I),$===n.INT&&(W=n.RG32I)),S===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RGB8UI),$===n.UNSIGNED_SHORT&&(W=n.RGB16UI),$===n.UNSIGNED_INT&&(W=n.RGB32UI),$===n.BYTE&&(W=n.RGB8I),$===n.SHORT&&(W=n.RGB16I),$===n.INT&&(W=n.RGB32I)),S===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),$===n.UNSIGNED_INT&&(W=n.RGBA32UI),$===n.BYTE&&(W=n.RGBA8I),$===n.SHORT&&(W=n.RGBA16I),$===n.INT&&(W=n.RGBA32I)),S===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),S===n.RGBA){let Ae=Q?Ga:ot.getTransfer(X);$===n.FLOAT&&(W=n.RGBA32F),$===n.HALF_FLOAT&&(W=n.RGBA16F),$===n.UNSIGNED_BYTE&&(W=Ae===ht?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function _(C,S){let $;return C?S===null||S===bs||S===na?$=n.DEPTH24_STENCIL8:S===yi?$=n.DEPTH32F_STENCIL8:S===ea&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bs||S===na?$=n.DEPTH_COMPONENT24:S===yi?$=n.DEPTH_COMPONENT32F:S===ea&&($=n.DEPTH_COMPONENT16),$}function E(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Yn&&C.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function M(C){let S=C.target;S.removeEventListener("dispose",M),P(S),S.isVideoTexture&&c.delete(S)}function R(C){let S=C.target;S.removeEventListener("dispose",R),w(S)}function P(C){let S=i.get(C);if(S.__webglInit===void 0)return;let $=C.source,X=u.get($);if(X){let Q=X[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(C),Object.keys(X).length===0&&u.delete($)}i.remove(C)}function y(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let $=C.source,X=u.get($);delete X[S.__cacheKey],a.memory.textures--}function w(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let Q=0;Q<S.__webglFramebuffer[X].length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[X][Q]);else n.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)n.deleteFramebuffer(S.__webglFramebuffer[X]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=C.textures;for(let X=0,Q=$.length;X<Q;X++){let W=i.get($[X]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove($[X])}i.remove(C)}let k=0;function D(){k=0}function N(){let C=k;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function U(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function A(C,S){let $=i.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let X=C.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,C,S);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+S)}function I(C,S){let $=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Y($,C,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+S)}function q(C,S){let $=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Y($,C,S);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+S)}function H(C,S){let $=i.get(C);if(C.version>0&&$.__version!==C.version){j($,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+S)}let ee={[cs]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Ul]:n.MIRRORED_REPEAT},le={[Yn]:n.NEAREST,[ig]:n.NEAREST_MIPMAP_NEAREST,[fo]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[uc]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},he={[og]:n.NEVER,[pg]:n.ALWAYS,[lg]:n.LESS,[uu]:n.LEQUAL,[cg]:n.EQUAL,[ug]:n.GEQUAL,[dg]:n.GREATER,[hg]:n.NOTEQUAL};function Le(C,S){if(S.type===yi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===uc||S.magFilter===fo||S.magFilter===xs||S.minFilter===Un||S.minFilter===uc||S.minFilter===fo||S.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ee[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ee[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ee[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,le[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,le[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,he[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Yn||S.minFilter!==fo&&S.minFilter!==xs||S.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Xe(C,S){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",M));let X=S.source,Q=u.get(X);Q===void 0&&(Q={},u.set(X,Q));let W=U(S);if(W!==C.__cacheKey){Q[W]===void 0&&(Q[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),Q[W].usedTimes++;let Ae=Q[C.__cacheKey];Ae!==void 0&&(Q[C.__cacheKey].usedTimes--,Ae.usedTimes===0&&y(S)),C.__cacheKey=W,C.__webglTexture=Q[W].texture}return $}function at(C,S,$){return Math.floor(Math.floor(C/$)/S)}function Ze(C,S,$,X){let W=C.updateRanges;if(W.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,$,X,S.data);else{W.sort((se,pe)=>se.start-pe.start);let Ae=0;for(let se=1;se<W.length;se++){let pe=W[Ae],ze=W[se],Te=pe.start+pe.count,de=at(ze.start,S.width,4),Ye=at(pe.start,S.width,4);ze.start<=Te+1&&de===Ye&&at(ze.start+ze.count-1,S.width,4)===de?pe.count=Math.max(pe.count,ze.start+ze.count-pe.start):(++Ae,W[Ae]=ze)}W.length=Ae+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),Ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let se=0,pe=W.length;se<pe;se++){let ze=W[se],Te=Math.floor(ze.start/4),de=Math.ceil(ze.count/4),Ye=Te%S.width,F=Math.floor(Te/S.width),re=de,oe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Ye,F,re,oe,$,X,S.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function Y(C,S,$){let X=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=n.TEXTURE_3D);let Q=Xe(C,S),W=S.source;t.bindTexture(X,C.__webglTexture,n.TEXTURE0+$);let Ae=i.get(W);if(W.version!==Ae.__version||Q===!0){t.activeTexture(n.TEXTURE0+$);let ae=ot.getPrimaries(ot.workingColorSpace),Se=S.colorSpace===jn?null:ot.getPrimaries(S.colorSpace),Ee=S.colorSpace===jn||ae===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let se=g(S.image,!1,s.maxTextureSize);se=ie(S,se);let pe=r.convert(S.format,S.colorSpace),ze=r.convert(S.type),Te=b(S.internalFormat,pe,ze,S.colorSpace,S.isVideoTexture);Le(X,S);let de,Ye=S.mipmaps,F=S.isVideoTexture!==!0,re=Ae.__version===void 0||Q===!0,oe=W.dataReady,ve=E(S,se);if(S.isDepthTexture)Te=_(S.format===ia,S.type),re&&(F?t.texStorage2D(n.TEXTURE_2D,1,Te,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Te,se.width,se.height,0,pe,ze,null));else if(S.isDataTexture)if(Ye.length>0){F&&re&&t.texStorage2D(n.TEXTURE_2D,ve,Te,Ye[0].width,Ye[0].height);for(let te=0,Z=Ye.length;te<Z;te++)de=Ye[te],F?oe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,pe,ze,de.data):t.texImage2D(n.TEXTURE_2D,te,Te,de.width,de.height,0,pe,ze,de.data);S.generateMipmaps=!1}else F?(re&&t.texStorage2D(n.TEXTURE_2D,ve,Te,se.width,se.height),oe&&Ze(S,se,pe,ze)):t.texImage2D(n.TEXTURE_2D,0,Te,se.width,se.height,0,pe,ze,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){F&&re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Te,Ye[0].width,Ye[0].height,se.depth);for(let te=0,Z=Ye.length;te<Z;te++)if(de=Ye[te],S.format!==Zn)if(pe!==null)if(F){if(oe)if(S.layerUpdates.size>0){let we=_u(de.width,de.height,S.format,S.type);for(let qe of S.layerUpdates){let bt=de.data.subarray(qe*we/de.data.BYTES_PER_ELEMENT,(qe+1)*we/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,qe,de.width,de.height,1,pe,bt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,se.depth,pe,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Te,de.width,de.height,se.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,se.depth,pe,ze,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Te,de.width,de.height,se.depth,0,pe,ze,de.data)}else{F&&re&&t.texStorage2D(n.TEXTURE_2D,ve,Te,Ye[0].width,Ye[0].height);for(let te=0,Z=Ye.length;te<Z;te++)de=Ye[te],S.format!==Zn?pe!==null?F?oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,pe,de.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Te,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?oe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,pe,ze,de.data):t.texImage2D(n.TEXTURE_2D,te,Te,de.width,de.height,0,pe,ze,de.data)}else if(S.isDataArrayTexture)if(F){if(re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Te,se.width,se.height,se.depth),oe)if(S.layerUpdates.size>0){let te=_u(se.width,se.height,S.format,S.type);for(let Z of S.layerUpdates){let we=se.data.subarray(Z*te/se.data.BYTES_PER_ELEMENT,(Z+1)*te/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,se.width,se.height,1,pe,ze,we)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,ze,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,se.width,se.height,se.depth,0,pe,ze,se.data);else if(S.isData3DTexture)F?(re&&t.texStorage3D(n.TEXTURE_3D,ve,Te,se.width,se.height,se.depth),oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,ze,se.data)):t.texImage3D(n.TEXTURE_3D,0,Te,se.width,se.height,se.depth,0,pe,ze,se.data);else if(S.isFramebufferTexture){if(re)if(F)t.texStorage2D(n.TEXTURE_2D,ve,Te,se.width,se.height);else{let te=se.width,Z=se.height;for(let we=0;we<ve;we++)t.texImage2D(n.TEXTURE_2D,we,Te,te,Z,0,pe,ze,null),te>>=1,Z>>=1}}else if(Ye.length>0){if(F&&re){let te=ge(Ye[0]);t.texStorage2D(n.TEXTURE_2D,ve,Te,te.width,te.height)}for(let te=0,Z=Ye.length;te<Z;te++)de=Ye[te],F?oe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,pe,ze,de):t.texImage2D(n.TEXTURE_2D,te,Te,pe,ze,de);S.generateMipmaps=!1}else if(F){if(re){let te=ge(se);t.texStorage2D(n.TEXTURE_2D,ve,Te,te.width,te.height)}oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,ze,se)}else t.texImage2D(n.TEXTURE_2D,0,Te,pe,ze,se);p(S)&&f(X),Ae.__version=W.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function j(C,S,$){if(S.image.length!==6)return;let X=Xe(C,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+$);let W=i.get(Q);if(Q.version!==W.__version||X===!0){t.activeTexture(n.TEXTURE0+$);let Ae=ot.getPrimaries(ot.workingColorSpace),ae=S.colorSpace===jn?null:ot.getPrimaries(S.colorSpace),Se=S.colorSpace===jn||Ae===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ee=S.isCompressedTexture||S.image[0].isCompressedTexture,se=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let Z=0;Z<6;Z++)!Ee&&!se?pe[Z]=g(S.image[Z],!0,s.maxCubemapSize):pe[Z]=se?S.image[Z].image:S.image[Z],pe[Z]=ie(S,pe[Z]);let ze=pe[0],Te=r.convert(S.format,S.colorSpace),de=r.convert(S.type),Ye=b(S.internalFormat,Te,de,S.colorSpace),F=S.isVideoTexture!==!0,re=W.__version===void 0||X===!0,oe=Q.dataReady,ve=E(S,ze);Le(n.TEXTURE_CUBE_MAP,S);let te;if(Ee){F&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Ye,ze.width,ze.height);for(let Z=0;Z<6;Z++){te=pe[Z].mipmaps;for(let we=0;we<te.length;we++){let qe=te[we];S.format!==Zn?Te!==null?F?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,0,0,qe.width,qe.height,Te,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,0,0,qe.width,qe.height,Te,de,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,Ye,qe.width,qe.height,0,Te,de,qe.data)}}}else{if(te=S.mipmaps,F&&re){te.length>0&&ve++;let Z=ge(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Ye,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(se){F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pe[Z].width,pe[Z].height,Te,de,pe[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ye,pe[Z].width,pe[Z].height,0,Te,de,pe[Z].data);for(let we=0;we<te.length;we++){let bt=te[we].image[Z].image;F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,0,0,bt.width,bt.height,Te,de,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,Ye,bt.width,bt.height,0,Te,de,bt.data)}}else{F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Te,de,pe[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ye,Te,de,pe[Z]);for(let we=0;we<te.length;we++){let qe=te[we];F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,0,0,Te,de,qe.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,Ye,Te,de,qe.image[Z])}}}p(S)&&f(n.TEXTURE_CUBE_MAP),W.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function me(C,S,$,X,Q,W){let Ae=r.convert($.format,$.colorSpace),ae=r.convert($.type),Se=b($.internalFormat,Ae,ae,$.colorSpace),Ee=i.get(S),se=i.get($);if(se.__renderTarget=S,!Ee.__hasExternalTextures){let pe=Math.max(1,S.width>>W),ze=Math.max(1,S.height>>W);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,W,Se,pe,ze,S.depth,0,Ae,ae,null):t.texImage2D(Q,W,Se,pe,ze,0,Ae,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,Q,se.__webglTexture,0,ut(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,Q,se.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(C,S,$){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let X=S.depthTexture,Q=X&&X.isDepthTexture?X.type:null,W=_(S.stencilBuffer,Q),Ae=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=ut(S);xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,W,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,W,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,W,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,C)}else{let X=S.textures;for(let Q=0;Q<X.length;Q++){let W=X[Q],Ae=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),Se=b(W.internalFormat,Ae,ae,W.colorSpace),Ee=ut(S);$&&xe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Se,S.width,S.height):xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,Se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Se,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(S.depthTexture);X.__renderTarget=S,(!X.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),A(S.depthTexture,0);let Q=X.__webglTexture,W=ut(S);if(S.depthTexture.format===Wr)xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(S.depthTexture.format===ia)xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function je(C){let S=i.get(C),$=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let X=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=X}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let X=C.texture.mipmaps;X&&X.length>0?Me(S.__webglFramebuffer[0],C):Me(S.__webglFramebuffer,C)}else if($){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=n.createRenderbuffer(),Ue(S.__webglDepthbuffer[X],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,W)}}else{let X=C.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ue(S.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,W)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(C,S,$){let X=i.get(C);S!==void 0&&me(X.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&je(C)}function L(C){let S=C.texture,$=i.get(C),X=i.get(S);C.addEventListener("dispose",R);let Q=C.textures,W=C.isWebGLCubeRenderTarget===!0,Ae=Q.length>1;if(Ae||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=S.version,a.memory.textures++),W){$.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[ae]=[];for(let Se=0;Se<S.mipmaps.length;Se++)$.__webglFramebuffer[ae][Se]=n.createFramebuffer()}else $.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let ae=0;ae<S.mipmaps.length;ae++)$.__webglFramebuffer[ae]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ae=0,Se=Q.length;ae<Se;ae++){let Ee=i.get(Q[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){let Se=Q[ae];$.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ae]);let Ee=r.convert(Se.format,Se.colorSpace),se=r.convert(Se.type),pe=b(Se.internalFormat,Ee,se,Se.colorSpace,C.isXRRenderTarget===!0),ze=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,pe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,$.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Le(n.TEXTURE_CUBE_MAP,S);for(let ae=0;ae<6;ae++)if(S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)me($.__webglFramebuffer[ae][Se],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se);else me($.__webglFramebuffer[ae],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(S)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ae=0,Se=Q.length;ae<Se;ae++){let Ee=Q[ae],se=i.get(Ee),pe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,se.__webglTexture),Le(pe,Ee),me($.__webglFramebuffer,C,Ee,n.COLOR_ATTACHMENT0+ae,pe,0),p(Ee)&&f(pe)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,X.__webglTexture),Le(ae,S),S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)me($.__webglFramebuffer[Se],C,S,n.COLOR_ATTACHMENT0,ae,Se);else me($.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,ae,0);p(S)&&f(ae),t.unbindTexture()}C.depthBuffer&&je(C)}function vt(C){let S=C.textures;for(let $=0,X=S.length;$<X;$++){let Q=S[$];if(p(Q)){let W=x(C),Ae=i.get(Q).__webglTexture;t.bindTexture(W,Ae),f(W),t.unbindTexture()}}}let $e=[],De=[];function _e(C){if(C.samples>0){if(xe(C)===!1){let S=C.textures,$=C.width,X=C.height,Q=n.COLOR_BUFFER_BIT,W=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(C),ae=S.length>1;if(ae)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Se=C.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let se=i.get(S[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,$,X,0,0,$,X,Q,n.NEAREST),d===!0&&($e.length=0,De.length=0,$e.push(n.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.resolveDepthBuffer===!1&&($e.push(W),De.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let se=i.get(S[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&d){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ut(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(C){let S=a.render.frame;c.get(C)!==S&&(c.set(C,S),C.update())}function ie(C,S){let $=C.colorSpace,X=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Xs&&$!==jn&&(ot.getTransfer($)===ht?(X!==Zn||Q!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=A,this.setTexture2DArray=I,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Ot,this.setupRenderTarget=L,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xe}function IM(n,e){function t(i,s=jn){let r,a=ot.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===iu)return n.BYTE;if(i===su)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===ta)return n.HALF_FLOAT;if(i===ou)return n.ALPHA;if(i===lu)return n.RGB;if(i===Zn)return n.RGBA;if(i===Wr)return n.DEPTH_COMPONENT;if(i===ia)return n.DEPTH_STENCIL;if(i===cu)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===du)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===mo||i===go||i===vo||i===xo)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===_c||i===yc||i===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===Sc||i===Ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===Sc)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ac||i===kc||i===Cc||i===Rc||i===Pc||i===Lc||i===Dc||i===Ic||i===Nc||i===Fc||i===Uc||i===zc||i===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oc||i===$c||i===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oc)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Gc||i===Wc||i===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zn({vertexShader:NM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mn(new so(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",d=1,l=null,c=null,h=null,u=null,m=null,v=null,g=typeof XRWebGLBinding<"u",p=new Du,f={},x=t.getContextAttributes(),b=null,_=null,E=[],M=[],R=new Ne,P=null,y=new tn;y.viewport=new kt;let w=new tn;w.viewport=new kt;let k=[y,w],D=new nc,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=E[Y];return j===void 0&&(j=new Zr,E[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=E[Y];return j===void 0&&(j=new Zr,E[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=E[Y];return j===void 0&&(j=new Zr,E[Y]=j),j.getHandSpace()};function A(Y){let j=M.indexOf(Y.inputSource);if(j===-1)return;let me=E[j];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<E.length;Y++){let j=M[Y];j!==null&&(M[Y]=null,E[Y].disconnect(j))}N=null,U=null,p.reset();for(let Y in f)delete f[Y];e.setRenderTarget(b),m=null,u=null,h=null,s=null,_=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",I),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ue=null,Me=null;x.depth&&(Me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=x.stencil?ia:Wr,Ue=x.stencil?na:bs);let je={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(je),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new vi(u.textureWidth,u.textureHeight,{format:Zn,type:oi,depthTexture:new to(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new vi(m.framebufferWidth,m.framebufferHeight,{format:Zn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(d),l=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Y){for(let j=0;j<Y.removed.length;j++){let me=Y.removed[j],Ue=M.indexOf(me);Ue>=0&&(M[Ue]=null,E[Ue].disconnect(me))}for(let j=0;j<Y.added.length;j++){let me=Y.added[j],Ue=M.indexOf(me);if(Ue===-1){for(let je=0;je<E.length;je++)if(je>=M.length){M.push(me),Ue=je;break}else if(M[je]===null){M[je]=me,Ue=je;break}if(Ue===-1)break}let Me=E[Ue];Me&&Me.connect(me)}}let H=new B,ee=new B;function le(Y,j,me){H.setFromMatrixPosition(j.matrixWorld),ee.setFromMatrixPosition(me.matrixWorld);let Ue=H.distanceTo(ee),Me=j.projectionMatrix.elements,je=me.projectionMatrix.elements,Ot=Me[14]/(Me[10]-1),L=Me[14]/(Me[10]+1),vt=(Me[9]+1)/Me[5],$e=(Me[9]-1)/Me[5],De=(Me[8]-1)/Me[0],_e=(je[8]+1)/je[0],ut=Ot*De,xe=Ot*_e,We=Ue/(-De+_e),ie=We*-De;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ie),Y.translateZ(We),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Me[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ge=Ot+We,C=L+We,S=ut-ie,$=xe+(Ue-ie),X=vt*L/C*ge,Q=$e*L/C*ge;Y.projectionMatrix.makePerspective(S,$,X,Q,ge,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,me=Y.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(me=p.depthFar)),D.near=w.near=y.near=j,D.far=w.far=y.far=me,(N!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,U=D.far),D.layers.mask=Y.layers.mask|6,y.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let Ue=Y.parent,Me=D.cameras;he(D,Ue);for(let je=0;je<Me.length;je++)he(Me[je],Ue);Me.length===2?le(D,y,w):D.projectionMatrix.copy(y.projectionMatrix),Le(Y,D,Ue)};function Le(Y,j,me){me===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return d},this.setFoveation=function(Y){d=Y,u!==null&&(u.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Y){return f[Y]};let Xe=null;function at(Y,j){if(c=j.getViewerPose(l||a),v=j,c!==null){let me=c.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let Ue=!1;me.length!==D.cameras.length&&(D.cameras.length=0,Ue=!0);for(let L=0;L<me.length;L++){let vt=me[L],$e=null;if(m!==null)$e=m.getViewport(vt);else{let _e=h.getViewSubImage(u,vt);$e=_e.viewport,L===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let De=k[L];De===void 0&&(De=new tn,De.layers.enable(L),De.viewport=new kt,k[L]=De),De.matrix.fromArray(vt.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(vt.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set($e.x,$e.y,$e.width,$e.height),L===0&&(D.matrix.copy(De.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ue===!0&&D.cameras.push(De)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let L=h.getDepthInformation(me[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(Me&&Me.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<me.length;L++){let vt=me[L].camera;if(vt){let $e=f[vt];$e||($e=new no,f[vt]=$e);let De=h.getCameraImage(vt);$e.sourceTexture=De}}}}for(let me=0;me<E.length;me++){let Ue=M[me],Me=E[me];Ue!==null&&Me!==void 0&&Me.update(Ue,j,l||a)}Xe&&Xe(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),v=null}let Ze=new Hg;Ze.setAnimationLoop(at),this.setAnimationLoop=function(Y){Xe=Y},this.dispose=function(){}}},er=new ai,UM=new Nt;function zM(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,vu(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,x,b,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),c(p,f)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,_)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?d(p,f,x,b):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Kt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Kt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=e.get(f),b=x.envMap,_=x.envMapRotation;b&&(p.envMap.value=b,er.copy(_),er.x*=-1,er.y*=-1,er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),p.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(er)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function d(p,f,x,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=b*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let x=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function BM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(x,b){let _=b.program;i.uniformBlockBinding(x,_)}function l(x,b){let _=s[x.id];_===void 0&&(v(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",p));let E=b.program;i.updateUBOMapping(x,E);let M=e.render.frame;r[x.id]!==M&&(u(x),r[x.id]=M)}function c(x){let b=h();x.__bindingPointIndex=b;let _=n.createBuffer(),E=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let b=s[x.id],_=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,R=_.length;M<R;M++){let P=Array.isArray(_[M])?_[M]:[_[M]];for(let y=0,w=P.length;y<w;y++){let k=P[y];if(m(k,M,y,E)===!0){let D=k.__offset,N=Array.isArray(k.value)?k.value:[k.value],U=0;for(let A=0;A<N.length;A++){let I=N[A],q=g(I);typeof I=="number"||typeof I=="boolean"?(k.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,D+U,k.__data)):I.isMatrix3?(k.__data[0]=I.elements[0],k.__data[1]=I.elements[1],k.__data[2]=I.elements[2],k.__data[3]=0,k.__data[4]=I.elements[3],k.__data[5]=I.elements[4],k.__data[6]=I.elements[5],k.__data[7]=0,k.__data[8]=I.elements[6],k.__data[9]=I.elements[7],k.__data[10]=I.elements[8],k.__data[11]=0):(I.toArray(k.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,b,_,E){let M=x.value,R=b+"_"+_;if(E[R]===void 0)return typeof M=="number"||typeof M=="boolean"?E[R]=M:E[R]=M.clone(),!0;{let P=E[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return E[R]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function v(x){let b=x.uniforms,_=0,E=16;for(let R=0,P=b.length;R<P;R++){let y=Array.isArray(b[R])?b[R]:[b[R]];for(let w=0,k=y.length;w<k;w++){let D=y[w],N=Array.isArray(D.value)?D.value:[D.value];for(let U=0,A=N.length;U<A;U++){let I=N[U],q=g(I),H=_%E,ee=H%q.boundary,le=H+ee;_+=ee,le!==0&&E-le<q.storage&&(_+=E-le),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=q.storage}}}let M=_%E;return M>0&&(_+=E-M),x.__size=_,x.__cache={},this}function g(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function p(x){let b=x.target;b.removeEventListener("dispose",p);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:d,update:l,dispose:f}}var jc=class{constructor(e={}){let{canvas:t=fg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=un;let M=0,R=0,P=null,y=-1,w=null,k=new kt,D=new kt,N=null,U=new rt(0),A=0,I=t.width,q=t.height,H=1,ee=null,le=null,he=new kt(0,0,I,q),Le=new kt(0,0,I,q),Xe=!1,at=new jr,Ze=!1,Y=!1,j=new Nt,me=new B,Ue=new kt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Ot(){return P===null?H:1}let L=i;function vt(T,z){return t.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",te,!1),L===null){let z="webgl2";if(L=vt(z,T),L===null)throw vt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let $e,De,_e,ut,xe,We,ie,ge,C,S,$,X,Q,W,Ae,ae,Se,Ee,se,pe,ze,Te,de,Ye;function F(){$e=new iw(L),$e.init(),Te=new IM(L,$e),De=new Z1(L,$e,e,Te),_e=new LM(L,$e),De.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),ut=new aw(L),xe=new bM,We=new DM(L,$e,_e,xe,De,Te,ut),ie=new J1(_),ge=new nw(_),C=new u_(L),de=new Y1(L,C),S=new sw(L,C,ut,de),$=new lw(L,S,C,ut),se=new ow(L,De,We),ae=new j1(xe),X=new xM(_,ie,ge,$e,De,de,ae),Q=new zM(_,xe),W=new yM,Ae=new AM($e),Ee=new X1(_,ie,ge,_e,$,m,d),Se=new RM(_,$,De),Ye=new BM(L,ut,De,_e),pe=new K1(L,$e,ut),ze=new rw(L,$e,ut),ut.programs=X.programs,_.capabilities=De,_.extensions=$e,_.properties=xe,_.renderLists=W,_.shadowMap=Se,_.state=_e,_.info=ut}F();let re=new Iu(_,L);this.xr=re,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=$e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=$e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(I,q,!1))},this.getSize=function(T){return T.set(I,q)},this.setSize=function(T,z,V=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,q=z,t.width=Math.floor(T*H),t.height=Math.floor(z*H),V===!0&&(t.style.width=T+"px",t.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(I*H,q*H).floor()},this.setDrawingBufferSize=function(T,z,V){I=T,q=z,H=V,t.width=Math.floor(T*V),t.height=Math.floor(z*V),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,z,V,G){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,z,V,G),_e.viewport(k.copy(he).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Le)},this.setScissor=function(T,z,V,G){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,z,V,G),_e.scissor(D.copy(Le).multiplyScalar(H).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){_e.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,V=!0){let G=0;if(T){let O=!1;if(P!==null){let ne=P.texture.format;O=ne===xc||ne===vc||ne===gc}if(O){let ne=P.texture.type,ue=ne===oi||ne===bs||ne===ea||ne===na||ne===fc||ne===mc,ye=Ee.getClearColor(),fe=Ee.getClearAlpha(),Ie=ye.r,Oe=ye.g,ke=ye.b;ue?(v[0]=Ie,v[1]=Oe,v[2]=ke,v[3]=fe,L.clearBufferuiv(L.COLOR,0,v)):(g[0]=Ie,g[1]=Oe,g[2]=ke,g[3]=fe,L.clearBufferiv(L.COLOR,0,g))}else G|=L.COLOR_BUFFER_BIT}z&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),W.dispose(),Ae.dispose(),xe.dispose(),ie.dispose(),ge.dispose(),$.dispose(),de.dispose(),Ye.dispose(),X.dispose(),re.dispose(),re.removeEventListener("sessionstart",hi),re.removeEventListener("sessionend",Zp),Cs.stop()};function oe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=ut.autoReset,z=Se.enabled,V=Se.autoUpdate,G=Se.needsUpdate,O=Se.type;F(),ut.autoReset=T,Se.enabled=z,Se.autoUpdate=V,Se.needsUpdate=G,Se.type=O}function te(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Z(T){let z=T.target;z.removeEventListener("dispose",Z),we(z)}function we(T){qe(T),xe.remove(T)}function qe(T){let z=xe.get(T).programs;z!==void 0&&(z.forEach(function(V){X.releaseProgram(V)}),T.isShaderMaterial&&X.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,V,G,O,ne){z===null&&(z=Me);let ue=O.isMesh&&O.matrixWorld.determinant()<0,ye=Uv(T,z,V,G,O);_e.setMaterial(G,ue);let fe=V.index,Ie=1;if(G.wireframe===!0){if(fe=S.getWireframeAttribute(V),fe===void 0)return;Ie=2}let Oe=V.drawRange,ke=V.attributes.position,st=Oe.start*Ie,pt=(Oe.start+Oe.count)*Ie;ne!==null&&(st=Math.max(st,ne.start*Ie),pt=Math.min(pt,(ne.start+ne.count)*Ie)),fe!==null?(st=Math.max(st,0),pt=Math.min(pt,fe.count)):ke!=null&&(st=Math.max(st,0),pt=Math.min(pt,ke.count));let Rt=pt-st;if(Rt<0||Rt===1/0)return;de.setup(O,G,ye,V,fe);let yt,xt=pe;if(fe!==null&&(yt=C.get(fe),xt=ze,xt.setIndex(yt)),O.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*Ot()),xt.setMode(L.LINES)):xt.setMode(L.TRIANGLES);else if(O.isLine){let Re=G.linewidth;Re===void 0&&(Re=1),_e.setLineWidth(Re*Ot()),O.isLineSegments?xt.setMode(L.LINES):O.isLineLoop?xt.setMode(L.LINE_LOOP):xt.setMode(L.LINE_STRIP)}else O.isPoints?xt.setMode(L.POINTS):O.isSprite&&xt.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))xt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Re=O._multiDrawStarts,St=O._multiDrawCounts,lt=O._multiDrawCount,Pn=fe?C.get(fe).bytesPerElement:1,mr=xe.get(G).currentProgram.getUniforms();for(let Ln=0;Ln<lt;Ln++)mr.setValue(L,"_gl_DrawID",Ln),xt.render(Re[Ln]/Pn,St[Ln])}else if(O.isInstancedMesh)xt.renderInstances(st,Rt,O.count);else if(V.isInstancedBufferGeometry){let Re=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,St=Math.min(V.instanceCount,Re);xt.renderInstances(st,Rt,St)}else xt.render(st,Rt)};function bt(T,z,V){T.transparent===!0&&T.side===_i&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,Ho(T,z,V),T.side=Bi,T.needsUpdate=!0,Ho(T,z,V),T.side=_i):Ho(T,z,V)}this.compile=function(T,z,V=null){V===null&&(V=T),f=Ae.get(V),f.init(z),b.push(f),V.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),T!==V&&T.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let G=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ne=O.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){let ye=ne[ue];bt(ye,V,O),G.add(ye)}else bt(ne,V,O),G.add(ne)}),f=b.pop(),G},this.compileAsync=function(T,z,V=null){let G=this.compile(T,z,V);return new Promise(O=>{function ne(){if(G.forEach(function(ue){xe.get(ue).currentProgram.isReady()&&G.delete(ue)}),G.size===0){O(T);return}setTimeout(ne,10)}$e.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let dt=null;function Ti(T){dt&&dt(T)}function hi(){Cs.stop()}function Zp(){Cs.start()}let Cs=new Hg;Cs.setAnimationLoop(Ti),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){dt=T,re.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},re.addEventListener("sessionstart",hi),re.addEventListener("sessionend",Zp),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(z),z=re.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,P),f=Ae.get(T,b.length),f.init(z),b.push(f),j.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),at.setFromProjectionMatrix(j,ri,z.reversedDepth),Y=this.localClippingEnabled,Ze=ae.init(this.clippingPlanes,Y),p=W.get(T,x.length),p.init(),x.push(p),re.enabled===!0&&re.isPresenting===!0){let ne=_.xr.getDepthSensingMesh();ne!==null&&Xd(ne,z,-1/0,_.sortObjects)}Xd(T,z,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ee,le),je=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,je&&Ee.addToRenderList(p,T),this.info.render.frame++,Ze===!0&&ae.beginShadows();let V=f.state.shadowsArray;Se.render(V,T,z),Ze===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=p.opaque,O=p.transmissive;if(f.setupLights(),z.isArrayCamera){let ne=z.cameras;if(O.length>0)for(let ue=0,ye=ne.length;ue<ye;ue++){let fe=ne[ue];Jp(G,O,T,fe)}je&&Ee.render(T);for(let ue=0,ye=ne.length;ue<ye;ue++){let fe=ne[ue];jp(p,T,fe,fe.viewport)}}else O.length>0&&Jp(G,O,T,z),je&&Ee.render(T),jp(p,T,z);P!==null&&R===0&&(We.updateMultisampleRenderTarget(P),We.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(_,T,z),de.resetDefaultState(),y=-1,w=null,b.pop(),b.length>0?(f=b[b.length-1],Ze===!0&&ae.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Xd(T,z,V,G){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||at.intersectsSprite(T)){G&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);let ue=$.update(T),ye=T.material;ye.visible&&p.push(T,ue,ye,V,Ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||at.intersectsObject(T))){let ue=$.update(T),ye=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ue.copy(ue.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(ye)){let fe=ue.groups;for(let Ie=0,Oe=fe.length;Ie<Oe;Ie++){let ke=fe[Ie],st=ye[ke.materialIndex];st&&st.visible&&p.push(T,ue,st,V,Ue.z,ke)}}else ye.visible&&p.push(T,ue,ye,V,Ue.z,null)}}let ne=T.children;for(let ue=0,ye=ne.length;ue<ye;ue++)Xd(ne[ue],z,V,G)}function jp(T,z,V,G){let O=T.opaque,ne=T.transmissive,ue=T.transparent;f.setupLightsView(V),Ze===!0&&ae.setGlobalState(_.clippingPlanes,V),G&&_e.viewport(k.copy(G)),O.length>0&&$o(O,z,V),ne.length>0&&$o(ne,z,V),ue.length>0&&$o(ue,z,V),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Jp(T,z,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new vi(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?ta:oi,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ne=f.state.transmissionRenderTarget[G.id],ue=G.viewport||k;ne.setSize(ue.z*_.transmissionResolutionScale,ue.w*_.transmissionResolutionScale);let ye=_.getRenderTarget(),fe=_.getActiveCubeFace(),Ie=_.getActiveMipmapLevel();_.setRenderTarget(ne),_.getClearColor(U),A=_.getClearAlpha(),A<1&&_.setClearColor(16777215,.5),_.clear(),je&&Ee.render(V);let Oe=_.toneMapping;_.toneMapping=$i;let ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),Ze===!0&&ae.setGlobalState(_.clippingPlanes,G),$o(T,V,G),We.updateMultisampleRenderTarget(ne),We.updateRenderTargetMipmap(ne),$e.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,Rt=z.length;pt<Rt;pt++){let yt=z[pt],xt=yt.object,Re=yt.geometry,St=yt.material,lt=yt.group;if(St.side===_i&&xt.layers.test(G.layers)){let Pn=St.side;St.side=Kt,St.needsUpdate=!0,Qp(xt,V,G,Re,St,lt),St.side=Pn,St.needsUpdate=!0,st=!0}}st===!0&&(We.updateMultisampleRenderTarget(ne),We.updateRenderTargetMipmap(ne))}_.setRenderTarget(ye,fe,Ie),_.setClearColor(U,A),ke!==void 0&&(G.viewport=ke),_.toneMapping=Oe}function $o(T,z,V){let G=z.isScene===!0?z.overrideMaterial:null;for(let O=0,ne=T.length;O<ne;O++){let ue=T[O],ye=ue.object,fe=ue.geometry,Ie=ue.group,Oe=ue.material;Oe.allowOverride===!0&&G!==null&&(Oe=G),ye.layers.test(V.layers)&&Qp(ye,z,V,fe,Oe,Ie)}}function Qp(T,z,V,G,O,ne){T.onBeforeRender(_,z,V,G,O,ne),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(_,z,V,G,T,ne),O.transparent===!0&&O.side===_i&&O.forceSinglePass===!1?(O.side=Kt,O.needsUpdate=!0,_.renderBufferDirect(V,z,G,O,T,ne),O.side=Bi,O.needsUpdate=!0,_.renderBufferDirect(V,z,G,O,T,ne),O.side=_i):_.renderBufferDirect(V,z,G,O,T,ne),T.onAfterRender(_,z,V,G,O,ne)}function Ho(T,z,V){z.isScene!==!0&&(z=Me);let G=xe.get(T),O=f.state.lights,ne=f.state.shadowsArray,ue=O.state.version,ye=X.getParameters(T,O.state,ne,z,V),fe=X.getProgramCacheKey(ye),Ie=G.programs;G.environment=T.isMeshStandardMaterial?z.environment:null,G.fog=z.fog,G.envMap=(T.isMeshStandardMaterial?ge:ie).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",Z),Ie=new Map,G.programs=Ie);let Oe=Ie.get(fe);if(Oe!==void 0){if(G.currentProgram===Oe&&G.lightsStateVersion===ue)return tf(T,ye),Oe}else ye.uniforms=X.getUniforms(T),T.onBeforeCompile(ye,_),Oe=X.acquireProgram(ye,fe),Ie.set(fe,Oe),G.uniforms=ye.uniforms;let ke=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=ae.uniform),tf(T,ye),G.needsLights=Bv(T),G.lightsStateVersion=ue,G.needsLights&&(ke.ambientLightColor.value=O.state.ambient,ke.lightProbe.value=O.state.probe,ke.directionalLights.value=O.state.directional,ke.directionalLightShadows.value=O.state.directionalShadow,ke.spotLights.value=O.state.spot,ke.spotLightShadows.value=O.state.spotShadow,ke.rectAreaLights.value=O.state.rectArea,ke.ltc_1.value=O.state.rectAreaLTC1,ke.ltc_2.value=O.state.rectAreaLTC2,ke.pointLights.value=O.state.point,ke.pointLightShadows.value=O.state.pointShadow,ke.hemisphereLights.value=O.state.hemi,ke.directionalShadowMap.value=O.state.directionalShadowMap,ke.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ke.spotShadowMap.value=O.state.spotShadowMap,ke.spotLightMatrix.value=O.state.spotLightMatrix,ke.spotLightMap.value=O.state.spotLightMap,ke.pointShadowMap.value=O.state.pointShadowMap,ke.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Oe,G.uniformsList=null,Oe}function ef(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=oa.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function tf(T,z){let V=xe.get(T);V.outputColorSpace=z.outputColorSpace,V.batching=z.batching,V.batchingColor=z.batchingColor,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.instancingMorph=z.instancingMorph,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function Uv(T,z,V,G,O){z.isScene!==!0&&(z=Me),We.resetTextureUnits();let ne=z.fog,ue=G.isMeshStandardMaterial?z.environment:null,ye=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Xs,fe=(G.isMeshStandardMaterial?ge:ie).get(G.envMap||ue),Ie=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!V.morphAttributes.position,st=!!V.morphAttributes.normal,pt=!!V.morphAttributes.color,Rt=$i;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Rt=_.toneMapping);let yt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xt=yt!==void 0?yt.length:0,Re=xe.get(G),St=f.state.lights;if(Ze===!0&&(Y===!0||T!==w)){let cn=T===w&&G.id===y;ae.setState(G,T,cn)}let lt=!1;G.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==St.state.version||Re.outputColorSpace!==ye||O.isBatchedMesh&&Re.batching===!1||!O.isBatchedMesh&&Re.batching===!0||O.isBatchedMesh&&Re.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Re.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Re.instancing===!1||!O.isInstancedMesh&&Re.instancing===!0||O.isSkinnedMesh&&Re.skinning===!1||!O.isSkinnedMesh&&Re.skinning===!0||O.isInstancedMesh&&Re.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Re.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Re.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Re.instancingMorph===!1&&O.morphTexture!==null||Re.envMap!==fe||G.fog===!0&&Re.fog!==ne||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ae.numPlanes||Re.numIntersection!==ae.numIntersection)||Re.vertexAlphas!==Ie||Re.vertexTangents!==Oe||Re.morphTargets!==ke||Re.morphNormals!==st||Re.morphColors!==pt||Re.toneMapping!==Rt||Re.morphTargetsCount!==xt)&&(lt=!0):(lt=!0,Re.__version=G.version);let Pn=Re.currentProgram;lt===!0&&(Pn=Ho(G,z,O));let mr=!1,Ln=!1,Sa=!1,Et=Pn.getUniforms(),Gn=Re.uniforms;if(_e.useProgram(Pn.program)&&(mr=!0,Ln=!0,Sa=!0),G.id!==y&&(y=G.id,Ln=!0),mr||w!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Et.setValue(L,"projectionMatrix",T.projectionMatrix),Et.setValue(L,"viewMatrix",T.matrixWorldInverse);let wn=Et.map.cameraPosition;wn!==void 0&&wn.setValue(L,me.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&Et.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Et.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Ln=!0,Sa=!0)}if(O.isSkinnedMesh){Et.setOptional(L,O,"bindMatrix"),Et.setOptional(L,O,"bindMatrixInverse");let cn=O.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Et.setValue(L,"boneTexture",cn.boneTexture,We))}O.isBatchedMesh&&(Et.setOptional(L,O,"batchingTexture"),Et.setValue(L,"batchingTexture",O._matricesTexture,We),Et.setOptional(L,O,"batchingIdTexture"),Et.setValue(L,"batchingIdTexture",O._indirectTexture,We),Et.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Et.setValue(L,"batchingColorTexture",O._colorsTexture,We));let Wn=V.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&se.update(O,V,Pn),(Ln||Re.receiveShadow!==O.receiveShadow)&&(Re.receiveShadow=O.receiveShadow,Et.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Gn.envMap.value=fe,Gn.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&z.environment!==null&&(Gn.envMapIntensity.value=z.environmentIntensity),Ln&&(Et.setValue(L,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&zv(Gn,Sa),ne&&G.fog===!0&&Q.refreshFogUniforms(Gn,ne),Q.refreshMaterialUniforms(Gn,G,H,q,f.state.transmissionRenderTarget[T.id]),oa.upload(L,ef(Re),Gn,We)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(oa.upload(L,ef(Re),Gn,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Et.setValue(L,"center",O.center),Et.setValue(L,"modelViewMatrix",O.modelViewMatrix),Et.setValue(L,"normalMatrix",O.normalMatrix),Et.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let cn=G.uniformsGroups;for(let wn=0,Yd=cn.length;wn<Yd;wn++){let Rs=cn[wn];Ye.update(Rs,Pn),Ye.bind(Rs,Pn)}}return Pn}function zv(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Bv(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,z,V){let G=xe.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),xe.get(T.texture).__webglTexture=z,xe.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let V=xe.get(T);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0};let Ov=L.createFramebuffer();this.setRenderTarget=function(T,z=0,V=0){P=T,M=z,R=V;let G=!0,O=null,ne=!1,ue=!1;if(T){let fe=xe.get(T);if(fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(T);else if(fe.__hasExternalTextures)We.rebindTextures(T,xe.get(T.texture).__webglTexture,xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(fe.__boundDepthTexture!==ke){if(ke!==null&&xe.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(T)}}let Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ue=!0);let Oe=xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[z])?O=Oe[z][V]:O=Oe[z],ne=!0):T.samples>0&&We.useMultisampledRTT(T)===!1?O=xe.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?O=Oe[V]:O=Oe,k.copy(T.viewport),D.copy(T.scissor),N=T.scissorTest}else k.copy(he).multiplyScalar(H).floor(),D.copy(Le).multiplyScalar(H).floor(),N=Xe;if(V!==0&&(O=Ov),_e.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&_e.drawBuffers(T,O),_e.viewport(k),_e.scissor(D),_e.setScissorTest(N),ne){let fe=xe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,fe.__webglTexture,V)}else if(ue){let fe=z;for(let Ie=0;Ie<T.textures.length;Ie++){let Oe=xe.get(T.textures[Ie]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ie,Oe.__webglTexture,V,fe)}}else if(T!==null&&V!==0){let fe=xe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fe.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(T,z,V,G,O,ne,ue,ye=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ue!==void 0&&(fe=fe[ue]),fe){_e.bindFramebuffer(L.FRAMEBUFFER,fe);try{let Ie=T.textures[ye],Oe=Ie.format,ke=Ie.type;if(!De.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-G&&V>=0&&V<=T.height-O&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye),L.readPixels(z,V,G,O,Te.convert(Oe),Te.convert(ke),ne))}finally{let Ie=P!==null?xe.get(P).__webglFramebuffer:null;_e.bindFramebuffer(L.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,z,V,G,O,ne,ue,ye=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ue!==void 0&&(fe=fe[ue]),fe)if(z>=0&&z<=T.width-G&&V>=0&&V<=T.height-O){_e.bindFramebuffer(L.FRAMEBUFFER,fe);let Ie=T.textures[ye],Oe=Ie.format,ke=Ie.type;if(!De.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,ne.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye),L.readPixels(z,V,G,O,Te.convert(Oe),Te.convert(ke),0);let pt=P!==null?xe.get(P).__webglFramebuffer:null;_e.bindFramebuffer(L.FRAMEBUFFER,pt);let Rt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await mg(L,Rt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ne),L.deleteBuffer(st),L.deleteSync(Rt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,V=0){let G=Math.pow(2,-V),O=Math.floor(T.image.width*G),ne=Math.floor(T.image.height*G),ue=z!==null?z.x:0,ye=z!==null?z.y:0;We.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ue,ye,O,ne),_e.unbindTexture()};let $v=L.createFramebuffer(),Hv=L.createFramebuffer();this.copyTextureToTexture=function(T,z,V=null,G=null,O=0,ne=null){ne===null&&(O!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=O,O=0):ne=0);let ue,ye,fe,Ie,Oe,ke,st,pt,Rt,yt=T.isCompressedTexture?T.mipmaps[ne]:T.image;if(V!==null)ue=V.max.x-V.min.x,ye=V.max.y-V.min.y,fe=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,Oe=V.min.y,ke=V.isBox3?V.min.z:0;else{let Wn=Math.pow(2,-O);ue=Math.floor(yt.width*Wn),ye=Math.floor(yt.height*Wn),T.isDataArrayTexture?fe=yt.depth:T.isData3DTexture?fe=Math.floor(yt.depth*Wn):fe=1,Ie=0,Oe=0,ke=0}G!==null?(st=G.x,pt=G.y,Rt=G.z):(st=0,pt=0,Rt=0);let xt=Te.convert(z.format),Re=Te.convert(z.type),St;z.isData3DTexture?(We.setTexture3D(z,0),St=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(We.setTexture2DArray(z,0),St=L.TEXTURE_2D_ARRAY):(We.setTexture2D(z,0),St=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let lt=L.getParameter(L.UNPACK_ROW_LENGTH),Pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),mr=L.getParameter(L.UNPACK_SKIP_PIXELS),Ln=L.getParameter(L.UNPACK_SKIP_ROWS),Sa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ie),L.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);let Et=T.isDataArrayTexture||T.isData3DTexture,Gn=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Wn=xe.get(T),cn=xe.get(z),wn=xe.get(Wn.__renderTarget),Yd=xe.get(cn.__renderTarget);_e.bindFramebuffer(L.READ_FRAMEBUFFER,wn.__webglFramebuffer),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yd.__webglFramebuffer);for(let Rs=0;Rs<fe;Rs++)Et&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(T).__webglTexture,O,ke+Rs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(z).__webglTexture,ne,Rt+Rs)),L.blitFramebuffer(Ie,Oe,ue,ye,st,pt,ue,ye,L.DEPTH_BUFFER_BIT,L.NEAREST);_e.bindFramebuffer(L.READ_FRAMEBUFFER,null),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||xe.has(T)){let Wn=xe.get(T),cn=xe.get(z);_e.bindFramebuffer(L.READ_FRAMEBUFFER,$v),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,Hv);for(let wn=0;wn<fe;wn++)Et?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wn.__webglTexture,O,ke+wn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wn.__webglTexture,O),Gn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,cn.__webglTexture,ne,Rt+wn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,cn.__webglTexture,ne),O!==0?L.blitFramebuffer(Ie,Oe,ue,ye,st,pt,ue,ye,L.COLOR_BUFFER_BIT,L.NEAREST):Gn?L.copyTexSubImage3D(St,ne,st,pt,Rt+wn,Ie,Oe,ue,ye):L.copyTexSubImage2D(St,ne,st,pt,Ie,Oe,ue,ye);_e.bindFramebuffer(L.READ_FRAMEBUFFER,null),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Gn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(St,ne,st,pt,Rt,ue,ye,fe,xt,Re,yt.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(St,ne,st,pt,Rt,ue,ye,fe,xt,yt.data):L.texSubImage3D(St,ne,st,pt,Rt,ue,ye,fe,xt,Re,yt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ne,st,pt,ue,ye,xt,Re,yt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ne,st,pt,yt.width,yt.height,xt,yt.data):L.texSubImage2D(L.TEXTURE_2D,ne,st,pt,ue,ye,xt,Re,yt);L.pixelStorei(L.UNPACK_ROW_LENGTH,lt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,mr),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ln),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Sa),ne===0&&z.generateMipmaps&&L.generateMipmap(St),_e.unbindTexture()},this.initRenderTarget=function(T){xe.get(T).__webglFramebuffer===void 0&&We.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?We.setTextureCube(T,0):T.isData3DTexture?We.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?We.setTexture2DArray(T,0):We.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){M=0,R=0,P=null,_e.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Xg={type:"change"},Uu={type:"start"},Kg={type:"end"},Qc=new us,Yg=new Xn,OM=Math.cos(70*mu.DEG2RAD),Gt=new B,An=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fu=1e-6,ed=class extends uo{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Kn,this._lastTargetPosition=new B,this._quat=new Kn().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qr,this._sphericalDelta=new Qr,this._scale=1,this._panOffset=new B,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new B,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=HM.bind(this),this._onPointerDown=$M.bind(this),this._onPointerUp=VM.bind(this),this._onContextMenu=ZM.bind(this),this._onMouseWheel=qM.bind(this),this._onKeyDown=XM.bind(this),this._onTouchStart=YM.bind(this),this._onTouchMove=KM.bind(this),this._onMouseDown=GM.bind(this),this._onMouseMove=WM.bind(this),this._interceptControlDown=jM.bind(this),this._interceptControlUp=JM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xg),this.update(),this.state=gt.NONE}update(e=null){let t=this.object.position;Gt.copy(t).sub(this.target),Gt.applyQuaternion(this._quat),this._spherical.setFromVector3(Gt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=An:i>Math.PI&&(i-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Gt.setFromSpherical(this._spherical),Gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Gt.length();a=this._clampDistance(o*this._scale);let d=o-a;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),r=!!d}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=d!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Qc.origin.copy(this.object.position),Qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qc.direction))<OM?this.object.lookAt(this.target):(Yg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qc.intersectPlane(Yg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fu||this._lastTargetPosition.distanceToSquared(this.target)>Fu?(this.dispatchEvent(Xg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?An/60*this.autoRotateSpeed*e:An/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Gt.setFromMatrixColumn(t,0),Gt.multiplyScalar(-e),this._panOffset.add(Gt)}_panUp(e,t){this.screenSpacePanning===!0?Gt.setFromMatrixColumn(t,1):(Gt.setFromMatrixColumn(t,0),Gt.crossVectors(this.object.up,Gt)),Gt.multiplyScalar(e),this._panOffset.add(Gt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Gt.copy(s).sub(this.target);let r=Gt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function $M(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function HM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function VM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kg),this.state=gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function GM(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=gt.DOLLY;break;case gs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}break;case gs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Uu)}function WM(n){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function qM(n){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(n.preventDefault(),this.dispatchEvent(Uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Kg))}function XM(n){this.enabled!==!1&&this._handleKeyDown(n)}function YM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=gt.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=gt.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Uu)}function KM(n){switch(this._trackPointer(n),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=gt.NONE}}function ZM(n){this.enabled!==!1&&n.preventDefault()}function jM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function JM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function td(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function QM(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function Zg(n){let e,t,i;n.length!==2?(e=td,t=(o,d)=>td(n(o),d),i=(o,d)=>n(o)-d):(e=n===td||n===QM?n:eS,t=n,i=n);function s(o,d,l=0,c=o.length){if(l<c){if(e(d,d)!==0)return c;do{let h=l+c>>>1;t(o[h],d)<0?l=h+1:c=h}while(l<c)}return l}function r(o,d,l=0,c=o.length){if(l<c){if(e(d,d)!==0)return c;do{let h=l+c>>>1;t(o[h],d)<=0?l=h+1:c=h}while(l<c)}return l}function a(o,d,l=0,c=o.length){let h=s(o,d,l,c-1);return h>l&&i(o[h-1],d)>-i(o[h],d)?h-1:h}return{left:s,center:a,right:r}}function eS(){return 0}function tS(n){return n===null?NaN:+n}var jg=Zg(td),Kk=jg.right,Zk=jg.left,jk=Zg(tS).center;var Jk=Jg(Qg),Qk=Jg(nS);function Jg(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:s,width:r,height:a}=e;if(!((r=Math.floor(r))>=0))throw new RangeError("invalid width");if(!((a=Math.floor(a!==void 0?a:s.length/r))>=0))throw new RangeError("invalid height");if(!r||!a||!t&&!i)return e;let o=t&&n(t),d=i&&n(i),l=s.slice();return o&&d?(ca(o,l,s,r,a),ca(o,s,l,r,a),ca(o,l,s,r,a),da(d,s,l,r,a),da(d,l,s,r,a),da(d,s,l,r,a)):o?(ca(o,s,l,r,a),ca(o,l,s,r,a),ca(o,s,l,r,a)):d&&(da(d,s,l,r,a),da(d,l,s,r,a),da(d,s,l,r,a)),e}}function ca(n,e,t,i,s){for(let r=0,a=i*s;r<a;)n(e,t,r,r+=i,1)}function da(n,e,t,i,s){for(let r=0,a=i*s;r<i;++r)n(e,t,r,r+a,i)}function nS(n){let e=Qg(n);return(t,i,s,r,a)=>{s<<=2,r<<=2,a<<=2,e(t,i,s+0,r+0,a),e(t,i,s+1,r+1,a),e(t,i,s+2,r+2,a),e(t,i,s+3,r+3,a)}}function Qg(n){let e=Math.floor(n);if(e===n)return iS(n);let t=n-e,i=2*n+1;return(s,r,a,o,d)=>{if(!((o-=d)>=a))return;let l=e*r[a],c=d*e,h=c+d;for(let u=a,m=a+c;u<m;u+=d)l+=r[Math.min(o,u)];for(let u=a,m=o;u<=m;u+=d)l+=r[Math.min(o,u+c)],s[u]=(l+t*(r[Math.max(a,u-h)]+r[Math.min(o,u+h)]))/i,l-=r[Math.max(a,u-c)]}}function iS(n){let e=2*n+1;return(t,i,s,r,a)=>{if(!((r-=a)>=s))return;let o=n*i[s],d=a*n;for(let l=s,c=s+d;l<c;l+=a)o+=i[Math.min(r,l)];for(let l=s,c=r;l<=c;l+=a)o+=i[Math.min(r,l+d)],t[l]=o/e,o-=i[Math.max(s,l-d)]}}var Mt=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let s=0;s<this._n&&s<32;s++){let r=t[s],a=e+r,o=Math.abs(e)<Math.abs(r)?e-(a-r):r-(a-e);o&&(t[i++]=o),e=a}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,s,r,a=0;if(t>0){for(a=e[--t];t>0&&(i=a,s=e[--t],a=i+s,r=s-(a-i),!r););t>0&&(r<0&&e[t-1]<0||r>0&&e[t-1]>0)&&(s=r*2,i=a+s,s==i-a&&(a=i))}return a}};var sS=Array.prototype,eC=sS.slice;var tC=Math.sqrt(50),nC=Math.sqrt(10),iC=Math.sqrt(2);function*rS(n){for(let e of n)yield*e}function nd(n){return Array.from(rS(n))}var sC=aS(Math.random);function aS(n){return function(t,i=0,s=t.length){let r=s-(i=+i);for(;r;){let a=n()*r--|0,o=t[r+i];t[r+i]=t[a+i],t[a+i]=o}return t}}var Ke=1e-6,ir=1e-12,nt=Math.PI,gn=nt/2,ha=nt/4,Wt=nt*2,qt=180/nt,Ge=nt/180,it=Math.abs,e0=Math.atan,an=Math.atan2,Be=Math.cos;var id=Math.hypot;var He=Math.sin,t0=Math.sign||function(n){return n>0?1:n<0?-1:0},Zt=Math.sqrt;function n0(n){return n>1?0:n<-1?nt:Math.acos(n)}function Jn(n){return n>1?gn:n<-1?-gn:Math.asin(n)}function ct(){}function sd(n,e){n&&s0.hasOwnProperty(n.type)&&s0[n.type](n,e)}var i0={Feature:function(n,e){sd(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,s=t.length;++i<s;)sd(t[i].geometry,e)}},s0={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){zu(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)zu(t[i],e,0)},Polygon:function(n,e){r0(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)r0(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,s=t.length;++i<s;)sd(t[i],e)}};function zu(n,e,t){var i=-1,s=n.length-t,r;for(e.lineStart();++i<s;)r=n[i],e.point(r[0],r[1],r[2]);e.lineEnd()}function r0(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)zu(n[t],e,1);e.polygonEnd()}function on(n,e){n&&i0.hasOwnProperty(n.type)?i0[n.type](n,e):sd(n,e)}var _o=new Mt,rd=new Mt,a0,o0,Bu,Ou,$u,li={point:ct,lineStart:ct,lineEnd:ct,polygonStart:function(){_o=new Mt,li.lineStart=oS,li.lineEnd=lS},polygonEnd:function(){var n=+_o;rd.add(n<0?Wt+n:n),this.lineStart=this.lineEnd=this.point=ct},sphere:function(){rd.add(Wt)}};function oS(){li.point=cS}function lS(){l0(a0,o0)}function cS(n,e){li.point=l0,a0=n,o0=e,n*=Ge,e*=Ge,Bu=n,Ou=Be(e=e/2+ha),$u=He(e)}function l0(n,e){n*=Ge,e*=Ge,e=e/2+ha;var t=n-Bu,i=t>=0?1:-1,s=i*t,r=Be(e),a=He(e),o=$u*a,d=Ou*r+o*Be(s),l=o*i*He(s);_o.add(an(l,d)),Bu=n,Ou=r,$u=a}function Hu(n){return rd=new Mt,on(n,li),rd*2}function sr(n){return[an(n[1],n[0]),Jn(n[2])]}function Qn(n){var e=n[0],t=n[1],i=Be(t);return[i*Be(e),i*He(e),He(t)]}function yo(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Hi(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function ad(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function wo(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function rr(n){var e=Zt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}var Ct,kn,Lt,$n,ar,u0,p0,ua,Mo,_s,Gi,Vi={point:Vu,lineStart:c0,lineEnd:d0,polygonStart:function(){Vi.point=m0,Vi.lineStart=dS,Vi.lineEnd=hS,Mo=new Mt,li.polygonStart()},polygonEnd:function(){li.polygonEnd(),Vi.point=Vu,Vi.lineStart=c0,Vi.lineEnd=d0,_o<0?(Ct=-(Lt=180),kn=-($n=90)):Mo>Ke?$n=90:Mo<-Ke&&(kn=-90),Gi[0]=Ct,Gi[1]=Lt},sphere:function(){Ct=-(Lt=180),kn=-($n=90)}};function Vu(n,e){_s.push(Gi=[Ct=n,Lt=n]),e<kn&&(kn=e),e>$n&&($n=e)}function f0(n,e){var t=Qn([n*Ge,e*Ge]);if(ua){var i=Hi(ua,t),s=[i[1],-i[0],0],r=Hi(s,i);rr(r),r=sr(r);var a=n-ar,o=a>0?1:-1,d=r[0]*qt*o,l,c=it(a)>180;c^(o*ar<d&&d<o*n)?(l=r[1]*qt,l>$n&&($n=l)):(d=(d+360)%360-180,c^(o*ar<d&&d<o*n)?(l=-r[1]*qt,l<kn&&(kn=l)):(e<kn&&(kn=e),e>$n&&($n=e))),c?n<ar?On(Ct,n)>On(Ct,Lt)&&(Lt=n):On(n,Lt)>On(Ct,Lt)&&(Ct=n):Lt>=Ct?(n<Ct&&(Ct=n),n>Lt&&(Lt=n)):n>ar?On(Ct,n)>On(Ct,Lt)&&(Lt=n):On(n,Lt)>On(Ct,Lt)&&(Ct=n)}else _s.push(Gi=[Ct=n,Lt=n]);e<kn&&(kn=e),e>$n&&($n=e),ua=t,ar=n}function c0(){Vi.point=f0}function d0(){Gi[0]=Ct,Gi[1]=Lt,Vi.point=Vu,ua=null}function m0(n,e){if(ua){var t=n-ar;Mo.add(it(t)>180?t+(t>0?360:-360):t)}else u0=n,p0=e;li.point(n,e),f0(n,e)}function dS(){li.lineStart()}function hS(){m0(u0,p0),li.lineEnd(),it(Mo)>Ke&&(Ct=-(Lt=180)),Gi[0]=Ct,Gi[1]=Lt,ua=null}function On(n,e){return(e-=n)<0?e+360:e}function uS(n,e){return n[0]-e[0]}function h0(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function Gu(n){var e,t,i,s,r,a,o;if($n=Lt=-(Ct=kn=1/0),_s=[],on(n,Vi),t=_s.length){for(_s.sort(uS),e=1,i=_s[0],r=[i];e<t;++e)s=_s[e],h0(i,s[0])||h0(i,s[1])?(On(i[0],s[1])>On(i[0],i[1])&&(i[1]=s[1]),On(s[0],i[1])>On(i[0],i[1])&&(i[0]=s[0])):r.push(i=s);for(a=-1/0,t=r.length-1,e=0,i=r[t];e<=t;i=s,++e)s=r[e],(o=On(i[1],s[0]))>a&&(a=o,Ct=s[0],Lt=i[1])}return _s=Gi=null,Ct===1/0||kn===1/0?[[NaN,NaN],[NaN,NaN]]:[[Ct,kn],[Lt,$n]]}var So,od,ld,cd,dd,hd,ud,pd,Wu,qu,Xu,x0,b0,vn,xn,bn,ci={sphere:ct,point:Yu,lineStart:g0,lineEnd:v0,polygonStart:function(){ci.lineStart=mS,ci.lineEnd=gS},polygonEnd:function(){ci.lineStart=g0,ci.lineEnd=v0}};function Yu(n,e){n*=Ge,e*=Ge;var t=Be(e);Eo(t*Be(n),t*He(n),He(e))}function Eo(n,e,t){++So,ld+=(n-ld)/So,cd+=(e-cd)/So,dd+=(t-dd)/So}function g0(){ci.point=pS}function pS(n,e){n*=Ge,e*=Ge;var t=Be(e);vn=t*Be(n),xn=t*He(n),bn=He(e),ci.point=fS,Eo(vn,xn,bn)}function fS(n,e){n*=Ge,e*=Ge;var t=Be(e),i=t*Be(n),s=t*He(n),r=He(e),a=an(Zt((a=xn*r-bn*s)*a+(a=bn*i-vn*r)*a+(a=vn*s-xn*i)*a),vn*i+xn*s+bn*r);od+=a,hd+=a*(vn+(vn=i)),ud+=a*(xn+(xn=s)),pd+=a*(bn+(bn=r)),Eo(vn,xn,bn)}function v0(){ci.point=Yu}function mS(){ci.point=vS}function gS(){_0(x0,b0),ci.point=Yu}function vS(n,e){x0=n,b0=e,n*=Ge,e*=Ge,ci.point=_0;var t=Be(e);vn=t*Be(n),xn=t*He(n),bn=He(e),Eo(vn,xn,bn)}function _0(n,e){n*=Ge,e*=Ge;var t=Be(e),i=t*Be(n),s=t*He(n),r=He(e),a=xn*r-bn*s,o=bn*i-vn*r,d=vn*s-xn*i,l=id(a,o,d),c=Jn(l),h=l&&-c/l;Wu.add(h*a),qu.add(h*o),Xu.add(h*d),od+=c,hd+=c*(vn+(vn=i)),ud+=c*(xn+(xn=s)),pd+=c*(bn+(bn=r)),Eo(vn,xn,bn)}function Ku(n){So=od=ld=cd=dd=hd=ud=pd=0,Wu=new Mt,qu=new Mt,Xu=new Mt,on(n,ci);var e=+Wu,t=+qu,i=+Xu,s=id(e,t,i);return s<ir&&(e=hd,t=ud,i=pd,od<Ke&&(e=ld,t=cd,i=dd),s=id(e,t,i),s<ir)?[NaN,NaN]:[an(t,e)*qt,Jn(i/s)*qt]}function To(n,e){function t(i,s){return i=n(i,s),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,s){return i=e.invert(i,s),i&&n.invert(i[0],i[1])}),t}function Zu(n,e){return it(n)>nt&&(n-=Math.round(n/Wt)*Wt),[n,e]}Zu.invert=Zu;function S0(n,e,t){return(n%=Wt)?e||t?To(w0(n),M0(e,t)):w0(n):e||t?M0(e,t):Zu}function y0(n){return function(e,t){return e+=n,it(e)>nt&&(e-=Math.round(e/Wt)*Wt),[e,t]}}function w0(n){var e=y0(n);return e.invert=y0(-n),e}function M0(n,e){var t=Be(n),i=He(n),s=Be(e),r=He(e);function a(o,d){var l=Be(d),c=Be(o)*l,h=He(o)*l,u=He(d),m=u*t+c*i;return[an(h*s-m*r,c*t-u*i),Jn(m*s+h*r)]}return a.invert=function(o,d){var l=Be(d),c=Be(o)*l,h=He(o)*l,u=He(d),m=u*s-h*r;return[an(h*s+u*r,c*t+m*i),Jn(m*t-c*i)]},a}function T0(n,e,t,i,s,r){if(t){var a=Be(e),o=He(e),d=i*t;s==null?(s=e+i*Wt,r=e-d/2):(s=E0(a,s),r=E0(a,r),(i>0?s<r:s>r)&&(s+=i*Wt));for(var l,c=s;i>0?c>r:c<r;c-=d)l=sr([a,-o*Be(c),-o*He(c)]),n.point(l[0],l[1])}}function E0(n,e){e=Qn(e),e[0]-=n,rr(e);var t=n0(-e[1]);return((-e[2]<0?-t:t)+Wt-Ke)%Wt}function fd(){var n=[],e;return{point:function(t,i,s){e.push([t,i,s])},lineStart:function(){n.push(e=[])},lineEnd:ct,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}function pa(n,e){return it(n[0]-e[0])<Ke&&it(n[1]-e[1])<Ke}function md(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function gd(n,e,t,i,s){var r=[],a=[],o,d;if(n.forEach(function(v){if(!((g=v.length-1)<=0)){var g,p=v[0],f=v[g],x;if(pa(p,f)){if(!p[2]&&!f[2]){for(s.lineStart(),o=0;o<g;++o)s.point((p=v[o])[0],p[1]);s.lineEnd();return}f[0]+=2*Ke}r.push(x=new md(p,v,null,!0)),a.push(x.o=new md(p,null,x,!1)),r.push(x=new md(f,v,null,!1)),a.push(x.o=new md(f,null,x,!0))}}),!!r.length){for(a.sort(e),A0(r),A0(a),o=0,d=a.length;o<d;++o)a[o].e=t=!t;for(var l=r[0],c,h;;){for(var u=l,m=!0;u.v;)if((u=u.n)===l)return;c=u.z,s.lineStart();do{if(u.v=u.o.v=!0,u.e){if(m)for(o=0,d=c.length;o<d;++o)s.point((h=c[o])[0],h[1]);else i(u.x,u.n.x,1,s);u=u.n}else{if(m)for(c=u.p.z,o=c.length-1;o>=0;--o)s.point((h=c[o])[0],h[1]);else i(u.x,u.p.x,-1,s);u=u.p}u=u.o,c=u.z,m=!m}while(!u.v);s.lineEnd()}}}function A0(n){if(e=n.length){for(var e,t=0,i=n[0],s;++t<e;)i.n=s=n[t],s.p=i,i=s;i.n=s=n[0],s.p=i}}function ju(n){return it(n[0])<=nt?n[0]:t0(n[0])*((it(n[0])+nt)%Wt-nt)}function vd(n,e){var t=ju(e),i=e[1],s=He(i),r=[He(t),-Be(t),0],a=0,o=0,d=new Mt;s===1?i=gn+Ke:s===-1&&(i=-gn-Ke);for(var l=0,c=n.length;l<c;++l)if(u=(h=n[l]).length)for(var h,u,m=h[u-1],v=ju(m),g=m[1]/2+ha,p=He(g),f=Be(g),x=0;x<u;++x,v=_,p=M,f=R,m=b){var b=h[x],_=ju(b),E=b[1]/2+ha,M=He(E),R=Be(E),P=_-v,y=P>=0?1:-1,w=y*P,k=w>nt,D=p*M;if(d.add(an(D*y*He(w),f*R+D*Be(w))),a+=k?P+y*Wt:P,k^v>=t^_>=t){var N=Hi(Qn(m),Qn(b));rr(N);var U=Hi(r,N);rr(U);var A=(k^P>=0?-1:1)*Jn(U[2]);(i>A||i===A&&(N[0]||N[1]))&&(o+=k^P>=0?1:-1)}}return(a<-Ke||a<Ke&&d<-ir)^o&1}function xd(n,e,t,i){return function(s){var r=e(s),a=fd(),o=e(a),d=!1,l,c,h,u={point:m,lineStart:g,lineEnd:p,polygonStart:function(){u.point=f,u.lineStart=x,u.lineEnd=b,c=[],l=[]},polygonEnd:function(){u.point=m,u.lineStart=g,u.lineEnd=p,c=nd(c);var _=vd(l,i);c.length?(d||(s.polygonStart(),d=!0),gd(c,bS,_,t,s)):_&&(d||(s.polygonStart(),d=!0),s.lineStart(),t(null,null,1,s),s.lineEnd()),d&&(s.polygonEnd(),d=!1),c=l=null},sphere:function(){s.polygonStart(),s.lineStart(),t(null,null,1,s),s.lineEnd(),s.polygonEnd()}};function m(_,E){n(_,E)&&s.point(_,E)}function v(_,E){r.point(_,E)}function g(){u.point=v,r.lineStart()}function p(){u.point=m,r.lineEnd()}function f(_,E){h.push([_,E]),o.point(_,E)}function x(){o.lineStart(),h=[]}function b(){f(h[0][0],h[0][1]),o.lineEnd();var _=o.clean(),E=a.result(),M,R=E.length,P,y,w;if(h.pop(),l.push(h),h=null,!!R){if(_&1){if(y=E[0],(P=y.length-1)>0){for(d||(s.polygonStart(),d=!0),s.lineStart(),M=0;M<P;++M)s.point((w=y[M])[0],w[1]);s.lineEnd()}return}R>1&&_&2&&E.push(E.pop().concat(E.shift())),c.push(E.filter(xS))}}return u}}function xS(n){return n.length>1}function bS(n,e){return((n=n.x)[0]<0?n[1]-gn-Ke:gn-n[1])-((e=e.x)[0]<0?e[1]-gn-Ke:gn-e[1])}var Ju=xd(function(){return!0},_S,wS,[-nt,-gn]);function _S(n){var e=NaN,t=NaN,i=NaN,s;return{lineStart:function(){n.lineStart(),s=1},point:function(r,a){var o=r>0?nt:-nt,d=it(r-e);it(d-nt)<Ke?(n.point(e,t=(t+a)/2>0?gn:-gn),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(r,t),s=0):i!==o&&d>=nt&&(it(e-i)<Ke&&(e-=i*Ke),it(r-o)<Ke&&(r-=o*Ke),t=yS(e,t,r,a),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),s=0),n.point(e=r,t=a),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-s}}}function yS(n,e,t,i){var s,r,a=He(n-t);return it(a)>Ke?e0((He(e)*(r=Be(i))*He(t)-He(i)*(s=Be(e))*He(n))/(s*r*a)):(e+i)/2}function wS(n,e,t,i){var s;if(n==null)s=t*gn,i.point(-nt,s),i.point(0,s),i.point(nt,s),i.point(nt,0),i.point(nt,-s),i.point(0,-s),i.point(-nt,-s),i.point(-nt,0),i.point(-nt,s);else if(it(n[0]-e[0])>Ke){var r=n[0]<e[0]?nt:-nt;s=t*r/2,i.point(-r,s),i.point(0,s),i.point(r,s)}else i.point(e[0],e[1])}function k0(n){var e=Be(n),t=2*Ge,i=e>0,s=it(e)>Ke;function r(c,h,u,m){T0(m,n,t,u,c,h)}function a(c,h){return Be(c)*Be(h)>e}function o(c){var h,u,m,v,g;return{lineStart:function(){v=m=!1,g=1},point:function(p,f){var x=[p,f],b,_=a(p,f),E=i?_?0:l(p,f):_?l(p+(p<0?nt:-nt),f):0;if(!h&&(v=m=_)&&c.lineStart(),_!==m&&(b=d(h,x),(!b||pa(h,b)||pa(x,b))&&(x[2]=1)),_!==m)g=0,_?(c.lineStart(),b=d(x,h),c.point(b[0],b[1])):(b=d(h,x),c.point(b[0],b[1],2),c.lineEnd()),h=b;else if(s&&h&&i^_){var M;!(E&u)&&(M=d(x,h,!0))&&(g=0,i?(c.lineStart(),c.point(M[0][0],M[0][1]),c.point(M[1][0],M[1][1]),c.lineEnd()):(c.point(M[1][0],M[1][1]),c.lineEnd(),c.lineStart(),c.point(M[0][0],M[0][1],3)))}_&&(!h||!pa(h,x))&&c.point(x[0],x[1]),h=x,m=_,u=E},lineEnd:function(){m&&c.lineEnd(),h=null},clean:function(){return g|(v&&m)<<1}}}function d(c,h,u){var m=Qn(c),v=Qn(h),g=[1,0,0],p=Hi(m,v),f=yo(p,p),x=p[0],b=f-x*x;if(!b)return!u&&c;var _=e*f/b,E=-e*x/b,M=Hi(g,p),R=wo(g,_),P=wo(p,E);ad(R,P);var y=M,w=yo(R,y),k=yo(y,y),D=w*w-k*(yo(R,R)-1);if(!(D<0)){var N=Zt(D),U=wo(y,(-w-N)/k);if(ad(U,R),U=sr(U),!u)return U;var A=c[0],I=h[0],q=c[1],H=h[1],ee;I<A&&(ee=A,A=I,I=ee);var le=I-A,he=it(le-nt)<Ke,Le=he||le<Ke;if(!he&&H<q&&(ee=q,q=H,H=ee),Le?he?q+H>0^U[1]<(it(U[0]-A)<Ke?q:H):q<=U[1]&&U[1]<=H:le>nt^(A<=U[0]&&U[0]<=I)){var Xe=wo(y,(-w+N)/k);return ad(Xe,R),[U,sr(Xe)]}}}function l(c,h){var u=i?n:nt-n,m=0;return c<-u?m|=1:c>u&&(m|=2),h<-u?m|=4:h>u&&(m|=8),m}return xd(a,o,r,i?[0,-n]:[-nt,n-nt])}function C0(n,e,t,i,s,r){var a=n[0],o=n[1],d=e[0],l=e[1],c=0,h=1,u=d-a,m=l-o,v;if(v=t-a,!(!u&&v>0)){if(v/=u,u<0){if(v<c)return;v<h&&(h=v)}else if(u>0){if(v>h)return;v>c&&(c=v)}if(v=s-a,!(!u&&v<0)){if(v/=u,u<0){if(v>h)return;v>c&&(c=v)}else if(u>0){if(v<c)return;v<h&&(h=v)}if(v=i-o,!(!m&&v>0)){if(v/=m,m<0){if(v<c)return;v<h&&(h=v)}else if(m>0){if(v>h)return;v>c&&(c=v)}if(v=r-o,!(!m&&v<0)){if(v/=m,m<0){if(v>h)return;v>c&&(c=v)}else if(m>0){if(v<c)return;v<h&&(h=v)}return c>0&&(n[0]=a+c*u,n[1]=o+c*m),h<1&&(e[0]=a+h*u,e[1]=o+h*m),!0}}}}}var Ao=1e9,bd=-Ao;function Qu(n,e,t,i){function s(l,c){return n<=l&&l<=t&&e<=c&&c<=i}function r(l,c,h,u){var m=0,v=0;if(l==null||(m=a(l,h))!==(v=a(c,h))||d(l,c)<0^h>0)do u.point(m===0||m===3?n:t,m>1?i:e);while((m=(m+h+4)%4)!==v);else u.point(c[0],c[1])}function a(l,c){return it(l[0]-n)<Ke?c>0?0:3:it(l[0]-t)<Ke?c>0?2:1:it(l[1]-e)<Ke?c>0?1:0:c>0?3:2}function o(l,c){return d(l.x,c.x)}function d(l,c){var h=a(l,1),u=a(c,1);return h!==u?h-u:h===0?c[1]-l[1]:h===1?l[0]-c[0]:h===2?l[1]-c[1]:c[0]-l[0]}return function(l){var c=l,h=fd(),u,m,v,g,p,f,x,b,_,E,M,R={point:P,lineStart:D,lineEnd:N,polygonStart:w,polygonEnd:k};function P(A,I){s(A,I)&&c.point(A,I)}function y(){for(var A=0,I=0,q=m.length;I<q;++I)for(var H=m[I],ee=1,le=H.length,he=H[0],Le,Xe,at=he[0],Ze=he[1];ee<le;++ee)Le=at,Xe=Ze,he=H[ee],at=he[0],Ze=he[1],Xe<=i?Ze>i&&(at-Le)*(i-Xe)>(Ze-Xe)*(n-Le)&&++A:Ze<=i&&(at-Le)*(i-Xe)<(Ze-Xe)*(n-Le)&&--A;return A}function w(){c=h,u=[],m=[],M=!0}function k(){var A=y(),I=M&&A,q=(u=nd(u)).length;(I||q)&&(l.polygonStart(),I&&(l.lineStart(),r(null,null,1,l),l.lineEnd()),q&&gd(u,o,A,r,l),l.polygonEnd()),c=l,u=m=v=null}function D(){R.point=U,m&&m.push(v=[]),E=!0,_=!1,x=b=NaN}function N(){u&&(U(g,p),f&&_&&h.rejoin(),u.push(h.result())),R.point=P,_&&c.lineEnd()}function U(A,I){var q=s(A,I);if(m&&v.push([A,I]),E)g=A,p=I,f=q,E=!1,q&&(c.lineStart(),c.point(A,I));else if(q&&_)c.point(A,I);else{var H=[x=Math.max(bd,Math.min(Ao,x)),b=Math.max(bd,Math.min(Ao,b))],ee=[A=Math.max(bd,Math.min(Ao,A)),I=Math.max(bd,Math.min(Ao,I))];C0(H,ee,n,e,t,i)?(_||(c.lineStart(),c.point(H[0],H[1])),c.point(ee[0],ee[1]),q||c.lineEnd(),M=!1):q&&(c.lineStart(),c.point(A,I),M=!1)}x=A,b=I,_=q}return R}}var ep,tp,_d,yd,fa={sphere:ct,point:ct,lineStart:MS,lineEnd:ct,polygonStart:ct,polygonEnd:ct};function MS(){fa.point=ES,fa.lineEnd=SS}function SS(){fa.point=fa.lineEnd=ct}function ES(n,e){n*=Ge,e*=Ge,tp=n,_d=He(e),yd=Be(e),fa.point=TS}function TS(n,e){n*=Ge,e*=Ge;var t=He(e),i=Be(e),s=it(n-tp),r=Be(s),a=He(s),o=i*a,d=yd*t-_d*i*r,l=_d*t+yd*i*r;ep.add(an(Zt(o*o+d*d),l)),tp=n,_d=t,yd=i}function R0(n){return ep=new Mt,on(n,fa),+ep}var np=[null,null],AS={type:"LineString",coordinates:np};function wd(n,e){return np[0]=n,np[1]=e,R0(AS)}var P0={Feature:function(n,e){return Md(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,s=t.length;++i<s;)if(Md(t[i].geometry,e))return!0;return!1}},L0={Sphere:function(){return!0},Point:function(n,e){return D0(n.coordinates,e)},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)if(D0(t[i],e))return!0;return!1},LineString:function(n,e){return I0(n.coordinates,e)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)if(I0(t[i],e))return!0;return!1},Polygon:function(n,e){return N0(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)if(N0(t[i],e))return!0;return!1},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,s=t.length;++i<s;)if(Md(t[i],e))return!0;return!1}};function Md(n,e){return n&&L0.hasOwnProperty(n.type)?L0[n.type](n,e):!1}function D0(n,e){return wd(n,e)===0}function I0(n,e){for(var t,i,s,r=0,a=n.length;r<a;r++){if(i=wd(n[r],e),i===0||r>0&&(s=wd(n[r],n[r-1]),s>0&&t<=s&&i<=s&&(t+i-s)*(1-Math.pow((t-i)/s,2))<ir*s))return!0;t=i}return!1}function N0(n,e){return!!vd(n.map(kS),F0(e))}function kS(n){return n=n.map(F0),n.pop(),n}function F0(n){return[n[0]*Ge,n[1]*Ge]}function ip(n,e){return(n&&P0.hasOwnProperty(n.type)?P0[n.type]:Md)(n,e)}var ko=n=>n;var sp=new Mt,rp=new Mt,U0,z0,ap,op,ys={point:ct,lineStart:ct,lineEnd:ct,polygonStart:function(){ys.lineStart=CS,ys.lineEnd=PS},polygonEnd:function(){ys.lineStart=ys.lineEnd=ys.point=ct,sp.add(it(rp)),rp=new Mt},result:function(){var n=sp/2;return sp=new Mt,n}};function CS(){ys.point=RS}function RS(n,e){ys.point=B0,U0=ap=n,z0=op=e}function B0(n,e){rp.add(op*n-ap*e),ap=n,op=e}function PS(){B0(U0,z0)}var lp=ys;var ma=1/0,Sd=ma,Co=-ma,Ed=Co,LS={point:DS,lineStart:ct,lineEnd:ct,polygonStart:ct,polygonEnd:ct,result:function(){var n=[[ma,Sd],[Co,Ed]];return Co=Ed=-(Sd=ma=1/0),n}};function DS(n,e){n<ma&&(ma=n),n>Co&&(Co=n),e<Sd&&(Sd=e),e>Ed&&(Ed=e)}var ga=LS;var cp=0,dp=0,Ro=0,Td=0,Ad=0,va=0,hp=0,up=0,Po=0,H0,V0,Mi,Si,di={point:or,lineStart:O0,lineEnd:$0,polygonStart:function(){di.lineStart=FS,di.lineEnd=US},polygonEnd:function(){di.point=or,di.lineStart=O0,di.lineEnd=$0},result:function(){var n=Po?[hp/Po,up/Po]:va?[Td/va,Ad/va]:Ro?[cp/Ro,dp/Ro]:[NaN,NaN];return cp=dp=Ro=Td=Ad=va=hp=up=Po=0,n}};function or(n,e){cp+=n,dp+=e,++Ro}function O0(){di.point=IS}function IS(n,e){di.point=NS,or(Mi=n,Si=e)}function NS(n,e){var t=n-Mi,i=e-Si,s=Zt(t*t+i*i);Td+=s*(Mi+n)/2,Ad+=s*(Si+e)/2,va+=s,or(Mi=n,Si=e)}function $0(){di.point=or}function FS(){di.point=zS}function US(){G0(H0,V0)}function zS(n,e){di.point=G0,or(H0=Mi=n,V0=Si=e)}function G0(n,e){var t=n-Mi,i=e-Si,s=Zt(t*t+i*i);Td+=s*(Mi+n)/2,Ad+=s*(Si+e)/2,va+=s,s=Si*n-Mi*e,hp+=s*(Mi+n),up+=s*(Si+e),Po+=s*3,or(Mi=n,Si=e)}var pp=di;function kd(n){this._context=n}kd.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Wt);break}}},result:ct};var mp=new Mt,fp,W0,q0,Lo,Do,Cd={point:ct,lineStart:function(){Cd.point=BS},lineEnd:function(){fp&&X0(W0,q0),Cd.point=ct},polygonStart:function(){fp=!0},polygonEnd:function(){fp=null},result:function(){var n=+mp;return mp=new Mt,n}};function BS(n,e){Cd.point=X0,W0=Lo=n,q0=Do=e}function X0(n,e){Lo-=n,Do-=e,mp.add(Zt(Lo*Lo+Do*Do)),Lo=n,Do=e}var gp=Cd;var Y0,Rd,K0,Z0,xa=class{constructor(e){this._append=e==null?j0:OS(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==K0||this._append!==Rd){let i=this._radius,s=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,K0=i,Rd=this._append,Z0=this._,this._=s}this._+=Z0;break}}}result(){let e=this._;return this._="",e.length?e:null}};function j0(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function OS(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return j0;if(e!==Y0){let t=10**e;Y0=e,Rd=function(s){let r=1;this._+=s[0];for(let a=s.length;r<a;++r)this._+=Math.round(arguments[r]*t)/t+s[r]}}return Rd}function vp(n,e){let t=3,i=4.5,s,r;function a(o){return o&&(typeof i=="function"&&r.pointRadius(+i.apply(this,arguments)),on(o,s(r))),r.result()}return a.area=function(o){return on(o,s(lp)),lp.result()},a.measure=function(o){return on(o,s(gp)),gp.result()},a.bounds=function(o){return on(o,s(ga)),ga.result()},a.centroid=function(o){return on(o,s(pp)),pp.result()},a.projection=function(o){return arguments.length?(s=o==null?(n=null,ko):(n=o).stream,a):n},a.context=function(o){return arguments.length?(r=o==null?(e=null,new xa(t)):new kd(e=o),typeof i!="function"&&r.pointRadius(i),a):e},a.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(r.pointRadius(+o),+o),a):i},a.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let d=Math.floor(o);if(!(d>=0))throw new RangeError(`invalid digits: ${o}`);t=d}return e===null&&(r=new xa(t)),a},a.projection(n).digits(t).context(e)}function Io(n){return function(e){var t=new xp;for(var i in n)t[i]=n[i];return t.stream=e,t}}function xp(){}xp.prototype={constructor:xp,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function bp(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),on(t,n.stream(ga)),e(ga.result()),i!=null&&n.clipExtent(i),n}function _p(n,e,t){return bp(n,function(i){var s=e[1][0]-e[0][0],r=e[1][1]-e[0][1],a=Math.min(s/(i[1][0]-i[0][0]),r/(i[1][1]-i[0][1])),o=+e[0][0]+(s-a*(i[1][0]+i[0][0]))/2,d=+e[0][1]+(r-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([o,d])},t)}function J0(n,e,t){return _p(n,[[0,0],e],t)}function Q0(n,e,t){return bp(n,function(i){var s=+e,r=s/(i[1][0]-i[0][0]),a=(s-r*(i[1][0]+i[0][0]))/2,o=-r*i[0][1];n.scale(150*r).translate([a,o])},t)}function ev(n,e,t){return bp(n,function(i){var s=+e,r=s/(i[1][1]-i[0][1]),a=-r*i[0][0],o=(s-r*(i[1][1]+i[0][1]))/2;n.scale(150*r).translate([a,o])},t)}var tv=16,$S=Be(30*Ge);function yp(n,e){return+e?VS(n,e):HS(n)}function HS(n){return Io({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function VS(n,e){function t(i,s,r,a,o,d,l,c,h,u,m,v,g,p){var f=l-i,x=c-s,b=f*f+x*x;if(b>4*e&&g--){var _=a+u,E=o+m,M=d+v,R=Zt(_*_+E*E+M*M),P=Jn(M/=R),y=it(it(M)-1)<Ke||it(r-h)<Ke?(r+h)/2:an(E,_),w=n(y,P),k=w[0],D=w[1],N=k-i,U=D-s,A=x*N-f*U;(A*A/b>e||it((f*N+x*U)/b-.5)>.3||a*u+o*m+d*v<$S)&&(t(i,s,r,a,o,d,k,D,y,_/=R,E/=R,M,g,p),p.point(k,D),t(k,D,y,_,E,M,l,c,h,u,m,v,g,p))}}return function(i){var s,r,a,o,d,l,c,h,u,m,v,g,p={point:f,lineStart:x,lineEnd:_,polygonStart:function(){i.polygonStart(),p.lineStart=E},polygonEnd:function(){i.polygonEnd(),p.lineStart=x}};function f(P,y){P=n(P,y),i.point(P[0],P[1])}function x(){h=NaN,p.point=b,i.lineStart()}function b(P,y){var w=Qn([P,y]),k=n(P,y);t(h,u,c,m,v,g,h=k[0],u=k[1],c=P,m=w[0],v=w[1],g=w[2],tv,i),i.point(h,u)}function _(){p.point=f,i.lineEnd()}function E(){x(),p.point=M,p.lineEnd=R}function M(P,y){b(s=P,y),r=h,a=u,o=m,d=v,l=g,p.point=b}function R(){t(h,u,c,m,v,g,r,a,s,o,d,l,tv,i),p.lineEnd=_,_()}return p}}var GS=Io({point:function(n,e){this.stream.point(n*Ge,e*Ge)}});function WS(n){return Io({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function qS(n,e,t,i,s){function r(a,o){return a*=i,o*=s,[e+n*a,t-n*o]}return r.invert=function(a,o){return[(a-e)/n*i,(t-o)/n*s]},r}function nv(n,e,t,i,s,r){if(!r)return qS(n,e,t,i,s);var a=Be(r),o=He(r),d=a*n,l=o*n,c=a/n,h=o/n,u=(o*t-a*e)/n,m=(o*e+a*t)/n;function v(g,p){return g*=i,p*=s,[d*g-l*p+e,t-l*g-d*p]}return v.invert=function(g,p){return[i*(c*g-h*p+u),s*(m-h*g-c*p)]},v}function wp(n){return XS(function(){return n})()}function XS(n){var e,t=150,i=480,s=250,r=0,a=0,o=0,d=0,l=0,c,h=0,u=1,m=1,v=null,g=Ju,p=null,f,x,b,_=ko,E=.5,M,R,P,y,w;function k(A){return P(A[0]*Ge,A[1]*Ge)}function D(A){return A=P.invert(A[0],A[1]),A&&[A[0]*qt,A[1]*qt]}k.stream=function(A){return y&&w===A?y:y=GS(WS(c)(g(M(_(w=A)))))},k.preclip=function(A){return arguments.length?(g=A,v=void 0,U()):g},k.postclip=function(A){return arguments.length?(_=A,p=f=x=b=null,U()):_},k.clipAngle=function(A){return arguments.length?(g=+A?k0(v=A*Ge):(v=null,Ju),U()):v*qt},k.clipExtent=function(A){return arguments.length?(_=A==null?(p=f=x=b=null,ko):Qu(p=+A[0][0],f=+A[0][1],x=+A[1][0],b=+A[1][1]),U()):p==null?null:[[p,f],[x,b]]},k.scale=function(A){return arguments.length?(t=+A,N()):t},k.translate=function(A){return arguments.length?(i=+A[0],s=+A[1],N()):[i,s]},k.center=function(A){return arguments.length?(r=A[0]%360*Ge,a=A[1]%360*Ge,N()):[r*qt,a*qt]},k.rotate=function(A){return arguments.length?(o=A[0]%360*Ge,d=A[1]%360*Ge,l=A.length>2?A[2]%360*Ge:0,N()):[o*qt,d*qt,l*qt]},k.angle=function(A){return arguments.length?(h=A%360*Ge,N()):h*qt},k.reflectX=function(A){return arguments.length?(u=A?-1:1,N()):u<0},k.reflectY=function(A){return arguments.length?(m=A?-1:1,N()):m<0},k.precision=function(A){return arguments.length?(M=yp(R,E=A*A),U()):Zt(E)},k.fitExtent=function(A,I){return _p(k,A,I)},k.fitSize=function(A,I){return J0(k,A,I)},k.fitWidth=function(A,I){return Q0(k,A,I)},k.fitHeight=function(A,I){return ev(k,A,I)};function N(){var A=nv(t,0,0,u,m,h).apply(null,e(r,a)),I=nv(t,i-A[0],s-A[1],u,m,h);return c=S0(o,d,l),R=To(e,I),P=To(c,R),M=yp(R,E),U()}function U(){return y=w=null,k}return function(){return e=n.apply(this,arguments),k.invert=e.invert&&D,N()}}function Pd(n,e){return[n,e]}Pd.invert=Pd;function Mp(){return wp(Pd).scale(152.63)}function Sp(n){return n}function Ld(n){if(n==null)return Sp;var e,t,i=n.scale[0],s=n.scale[1],r=n.translate[0],a=n.translate[1];return function(o,d){d||(e=t=0);var l=2,c=o.length,h=new Array(c);for(h[0]=(e+=o[0])*i+r,h[1]=(t+=o[1])*s+a;l<c;)h[l]=o[l],++l;return h}}function iv(n,e){for(var t,i=n.length,s=i-e;s<--i;)t=n[s],n[s++]=n[i],n[i]=t}function Ep(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return sv(n,t)})}:sv(n,e)}function sv(n,e){var t=e.id,i=e.bbox,s=e.properties==null?{}:e.properties,r=Dd(n,e);return t==null&&i==null?{type:"Feature",properties:s,geometry:r}:i==null?{type:"Feature",id:t,properties:s,geometry:r}:{type:"Feature",id:t,bbox:i,properties:s,geometry:r}}function Dd(n,e){var t=Ld(n.transform),i=n.arcs;function s(c,h){h.length&&h.pop();for(var u=i[c<0?~c:c],m=0,v=u.length;m<v;++m)h.push(t(u[m],m));c<0&&iv(h,v)}function r(c){return t(c)}function a(c){for(var h=[],u=0,m=c.length;u<m;++u)s(c[u],h);return h.length<2&&h.push(h[0]),h}function o(c){for(var h=a(c);h.length<4;)h.push(h[0]);return h}function d(c){return c.map(o)}function l(c){var h=c.type,u;switch(h){case"GeometryCollection":return{type:h,geometries:c.geometries.map(l)};case"Point":u=r(c.coordinates);break;case"MultiPoint":u=c.coordinates.map(r);break;case"LineString":u=a(c.arcs);break;case"MultiLineString":u=c.arcs.map(a);break;case"Polygon":u=d(c.arcs);break;case"MultiPolygon":u=c.arcs.map(d);break;default:return null}return{type:h,coordinates:u}}return l(e)}function Tp(n,e){var t={},i={},s={},r=[],a=-1;e.forEach(function(l,c){var h=n.arcs[l<0?~l:l],u;h.length<3&&!h[1][0]&&!h[1][1]&&(u=e[++a],e[a]=l,e[c]=u)}),e.forEach(function(l){var c=o(l),h=c[0],u=c[1],m,v;if(m=s[h])if(delete s[m.end],m.push(l),m.end=u,v=i[u]){delete i[v.start];var g=v===m?m:m.concat(v);i[g.start=m.start]=s[g.end=v.end]=g}else i[m.start]=s[m.end]=m;else if(m=i[u])if(delete i[m.start],m.unshift(l),m.start=h,v=s[h]){delete s[v.end];var p=v===m?m:v.concat(m);i[p.start=v.start]=s[p.end=m.end]=p}else i[m.start]=s[m.end]=m;else m=[l],i[m.start=h]=s[m.end=u]=m});function o(l){var c=n.arcs[l<0?~l:l],h=c[0],u;return n.transform?(u=[0,0],c.forEach(function(m){u[0]+=m[0],u[1]+=m[1]})):u=c[c.length-1],l<0?[u,h]:[h,u]}function d(l,c){for(var h in l){var u=l[h];delete c[u.start],delete u.start,delete u.end,u.forEach(function(m){t[m<0?~m:m]=1}),r.push(u)}}return d(s,i),d(i,s),e.forEach(function(l){t[l<0?~l:l]||r.push([l])}),r}function Id(n){return Dd(n,rv.apply(this,arguments))}function rv(n,e,t){var i,s,r;if(arguments.length>1)i=YS(n,e,t);else for(s=0,i=new Array(r=n.arcs.length);s<r;++s)i[s]=s;return{type:"MultiLineString",arcs:Tp(n,i)}}function YS(n,e,t){var i=[],s=[],r;function a(h){var u=h<0?~h:h;(s[u]||(s[u]=[])).push({i:h,g:r})}function o(h){h.forEach(a)}function d(h){h.forEach(o)}function l(h){h.forEach(d)}function c(h){switch(r=h,h.type){case"GeometryCollection":h.geometries.forEach(c);break;case"LineString":o(h.arcs);break;case"MultiLineString":case"Polygon":d(h.arcs);break;case"MultiPolygon":l(h.arcs);break}}return c(e),s.forEach(t==null?function(h){i.push(h[0].i)}:function(h){t(h[0].g,h[h.length-1].g)&&i.push(h[0].i)}),i}var ws=100,Ap=6.5,Hn=Math.PI/180,av=20,uv=n=>Math.max(0,Math.min(1,n)),ov=[1,.2,.9,.4,1],lv=n=>n<0?0:ov[Math.min(ov.length-1,Math.floor(n/.045))],jS=n=>fetch(n+"world.json").then(e=>e.json()).then(e=>{let t=Ep(e,e.objects.countries).features;return{countries:t,coast:Id(e,e.objects.countries,(i,s)=>i===s),inner:Id(e,e.objects.countries,(i,s)=>i!==s),bounds:new Map(t.map(i=>[i.id,Gu(i)]))}}),JS=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n+"earth-height.jpg"}),cv=(n,e,t=ws)=>new B(Math.cos(n*Hn)*Math.sin(e*Hn)*t,Math.sin(n*Hn)*t,Math.cos(n*Hn)*Math.cos(e*Hn)*t),QS=n=>{let e=n.clone().normalize();return{lat:Math.asin(e.y)/Hn,lng:Math.atan2(e.x,e.z)/Hn}},kp=(n,e,t,i)=>vp(Mp().scale(i*180/Math.PI).translate([-e*i,t*i]).precision(0),n);function eE(n,e,t){for(let i of n.countries){let[[s,r],[a,o]]=n.bounds.get(i.id);if(!(e<r||e>o)&&!(s<=a?t<s||t>a:t<s&&t>a)&&ip(i,[t,e]))return i}return null}function tE(n){let e=n.geometry.type==="Polygon"?[n.geometry.coordinates]:n.geometry.type==="MultiPolygon"?n.geometry.coordinates:[],t=n,i=0;for(let a of e){let o={type:"Polygon",coordinates:a},d=Hu(o);d>i&&(i=d,t=o)}let[s,r]=Ku(t);return{lat:r,lng:s}}function dv(n,e,t,i){let s=t/2,r=document.createElement("canvas");r.width=t,r.height=s;let a=r.getContext("2d"),o=t/4096,d=kp(a,-180,90,t/360),l=u=>(90-u)/180*s;a.fillStyle="#fbfbfc",a.fillRect(0,0,t,s),a.strokeStyle="rgba(11,13,14,.05)",a.lineWidth=Math.max(1,o),a.beginPath();for(let u=0;u<=360;u+=15)a.moveTo(u/360*t,l(75)),a.lineTo(u/360*t,l(-60));for(let u=-60;u<=75;u+=15)a.moveTo(0,l(u)),a.lineTo(t,l(u));a.stroke();let c=12*o;for(let u=c/2,m=0;u<s;u+=c,m++){let v=90-u/s*180,g=uv((80-Math.abs(v))/14);if(g<=0)continue;a.fillStyle=`rgba(70,78,86,${(.2*g).toFixed(3)})`;let p=c/Math.cos(v*Hn);for(let f=m%2?p/2:0;f<t;f+=p)a.fillRect(f-o*.9,u-o*.9,o*1.8,o*1.8)}a.beginPath();for(let u of n.countries)d(u);if(a.fillStyle="#dde0e3",a.fill(),a.save(),a.clip(),a.globalCompositeOperation="lighter",a.globalAlpha=.3,a.drawImage(e,0,0,t,s),a.restore(),i&&i.size)for(let u of n.countries){let m=i.get(u.id);m&&(a.beginPath(),d(u),a.fillStyle=`rgba(11,13,14,${(.16+.6*Math.min(1,m)).toFixed(3)})`,a.fill())}a.save(),a.beginPath(),a.rect(2*o,0,t-4*o,l(-85)),a.clip(),a.lineJoin="round",a.beginPath(),d(n.inner),a.strokeStyle="rgba(255,255,255,.95)",a.lineWidth=1.3*o,a.stroke(),a.beginPath(),d(n.coast),a.strokeStyle="rgba(70,78,86,.5)",a.lineWidth=1.1*o,a.stroke(),a.restore();let h=new Ys(r);return h.colorSpace=un,h.wrapS=cs,h}function nE(n,e){let[[t,i],[s,r]]=n.bounds.get(e.id),a=t>s;a?(t=-180,s=180):(t=Math.max(-180,t-1),s=Math.min(180,s+1)),i=Math.max(-90,i-1),r=Math.min(90,r+1);let o=s-t,d=r-i,l=Math.min(90,(a?4096:2048)/o,2048/d),c=document.createElement("canvas");c.width=Math.max(2,Math.round(o*l)),c.height=Math.max(2,Math.round(d*l));let h=c.getContext("2d");h.fillStyle="#000",h.fillRect(0,0,c.width,c.height),h.beginPath(),kp(h,t,r,l)(e),h.fillStyle="rgb(255,0,0)",h.fill(),h.beginPath(),h.rect(2,0,c.width-4,c.height),h.clip(),h.beginPath(),kp(h,t,r,l)(e),h.globalCompositeOperation="lighter",h.strokeStyle="rgb(0,255,0)",h.lineWidth=2.4,h.lineJoin="round",h.stroke();let u=new Ys(c);u.colorSpace=jn,u.generateMipmaps=!1,u.minFilter=Un,u.wrapS=a?cs:si,u.wrapT=si;let m=o/360,v=d/180,g=(t+180)/360,p=(i+90)/180;return u.repeat.set(1/m,1/v),u.offset.set(-g/m,-p/v),u.updateMatrix(),u}var iE=()=>{let n=document.createElement("canvas");n.width=n.height=2;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2,2);let t=new Ys(n);return t.colorSpace=jn,t};function sE(n){let e=new io(ws,n),t=e.getAttribute("position"),i=new Float32Array(t.count*2),s=new B,r=[0,0,0],a=[0,0,0];for(let o=0;o<t.count;o+=3){for(let l=0;l<3;l++)s.fromBufferAttribute(t,o+l).normalize(),r[l]=Math.atan2(s.x,s.z)/(2*Math.PI)+.5,a[l]=Math.asin(Math.max(-1,Math.min(1,s.y)))/Math.PI+.5;let d=Math.max(r[0],r[1],r[2]);for(let l=0;l<3;l++)d-r[l]>.5&&(r[l]+=1);for(let l=0;l<3;l++)(a[l]>.9999||a[l]<1e-4)&&(r[l]=(r[(l+1)%3]+r[(l+2)%3])/2);for(let l=0;l<3;l++)i[(o+l)*2]=r[l],i[(o+l)*2+1]=a[l]}return e.setAttribute("uv",new pn(i,2)),e}var rE=`
uniform sampler2D selMap; uniform mat3 selT; uniform float selI; uniform vec3 selCol;
uniform sampler2D hovMap; uniform mat3 hovT; uniform float hovI;`,aE=`
vec4 gSel = texture2D(selMap, (selT * vec3(vMapUv, 1.0)).xy) * selI;
vec4 gHov = texture2D(hovMap, (hovT * vec3(vMapUv, 1.0)).xy) * hovI;
float gLum = dot(diffuseColor.rgb, vec3(0.3333));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, gHov.r * 0.85);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03), gHov.g * 0.7);
diffuseColor.rgb = mix(diffuseColor.rgb, selCol * (0.45 + gLum * 0.9), gSel.r * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), gSel.g * 0.9);`,hv=()=>{try{return getComputedStyle(document.documentElement).getPropertyValue("--globe-sel").trim()}catch{return""}};function pv(n,e={}){let t=n.querySelector("[data-g=host]"),i=n.querySelector("[data-g=state]"),s=n.querySelector("[data-g=tip]"),r=n.querySelector("[data-g=chip]"),a=e.name||(c=>c.properties.n),o=c=>{n.dataset.state=c,i&&(i.hidden=c==="ready")};o("loading");let d=e.base||"",l=!!e.full;Promise.all([jS(d),JS(d)]).then(([c,h])=>{let u;try{u=new jc({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{o("nogl");return}let m=Math.min(window.innerWidth,window.innerHeight)<700;u.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),u.setClearColor(0,0);let v=u.domElement;t.appendChild(v),v.style.cssText="display:block;width:100%;height:100%;outline:none;cursor:grab",v.setAttribute("aria-label","3D-Weltkugel als Horizont. Ziehen zum Drehen, Land anklicken zum Ausw\xE4hlen.");let g=new eo,p=new tn(av,1,1,4e3);g.add(p),g.add(new ho(16777215,1.75));let f=new Jr(16777215,2.3);f.position.set(-1.9,1.5,.2),f.target.position.set(0,0,-1),p.add(f,f.target);let x=new Jr(15133679,.6);x.position.set(2.2,-.9,-1.6),x.target.position.set(0,0,-1),p.add(x,x.target);let b=new sn(h);b.wrapS=cs,b.needsUpdate=!0;let _=m||u.capabilities.maxTextureSize<4096?2048:4096,E=e.marks||null,M=dv(c,h,_,E);M.anisotropy=Math.min(8,u.capabilities.getMaxAnisotropy());let R=iE(),P={selMap:{value:R},selT:{value:new Ve},selI:{value:0},selCol:{value:new rt(hv()||e.accent||"#e5383b")},hovMap:{value:R},hovT:{value:new Ve},hovI:{value:0}},y=new ao({map:M,displacementMap:b,displacementScale:Ap,flatShading:!0,roughness:.95,metalness:0});y.onBeforeCompile=ie=>{Object.assign(ie.uniforms,P),ie.fragmentShader=ie.fragmentShader.replace("#include <common>",`#include <common>
${rE}`).replace("#include <map_fragment>",`#include <map_fragment>
${aE}`)},g.add(new mn(sE(m?64:128),y)),g.add(new mn(new ro(ws*1.1,64,48),new zn({side:Kt,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 n; void main(){ float i = pow(clamp(0.72 - dot(n, vec3(0.0,0.0,1.0)), 0.0, 1.0), 4.5); gl_FragColor = vec4(0.36,0.40,0.44, i * 0.3); }"})));let w=new Map,k=ie=>{let ge=w.get(ie.id);if(!ge&&(ge=nE(c,ie),w.set(ie.id,ge),w.size>40)){for(let[C,S]of w)if(S!==P.selMap.value&&S!==P.hovMap.value&&S!==ge){S.dispose(),w.delete(C);break}}return ge},D=new ed(p,v);D.enablePan=!1,D.enableZoom=!1,D.enableDamping=!0,D.dampingFactor=.07,D.rotateSpeed=.32,D.minPolarAngle=l?25*Hn:52*Hn,D.maxPolarAngle=l?120*Hn:84*Hn,D.autoRotate=!0,D.autoRotateSpeed=.28,v.style.touchAction="pan-y",p.position.copy(cv(l?34:20,l?9:11,ws*3.3));let N=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;N&&(D.autoRotate=!1);let U=null,A=null,I=0,q=!1,H=0,ee=null,le=0,he,Le=!0,Xe=0,at=ie=>{let ge=ie&&ie.id!==U?ie.id:null;if(ge===ee)return;if(ee=ge,!ge){P.hovI.value=0;return}let C=k(ie);P.hovMap.value=C,P.hovT.value.copy(C.matrix),le=performance.now()},Ze=ie=>{if(clearTimeout(he),U=ie?ie.id:null,!ie){q=!1,I=performance.now(),H=P.selI.value,A=null,r.style.visibility="hidden",N||(D.autoRotate=!0),e.onSelect&&e.onSelect(null);return}ee===ie.id&&(ee=null,P.hovI.value=0);let ge=k(ie);P.selMap.value=ge,P.selT.value.copy(ge.matrix),P.selI.value=0,q=!0,I=performance.now();let C=tE(ie);A=cv(C.lat,C.lng,ws+Ap+1),r.innerHTML=e.chip?e.chip(a(ie),ie.id):a(ie),s.style.opacity="0",D.autoRotate=!1,e.onSelect&&e.onSelect(ie.id)},Y=new us,j=new hs(new B,ws+Ap*.3),me=new B,Ue=new B,Me=ie=>{let ge=v.getBoundingClientRect();if(Ue.set((ie.clientX-ge.left)/ge.width*2-1,-((ie.clientY-ge.top)/ge.height)*2+1,.5).unproject(p),Y.origin.copy(p.position),Y.direction.copy(Ue.sub(p.position).normalize()),!Y.intersectSphere(j,me))return null;let C=QS(me);return eE(c,C.lat,C.lng)},je=null,Ot=0;v.addEventListener("pointerdown",ie=>{je={x:ie.clientX,y:ie.clientY},v.style.cursor="grabbing"}),v.addEventListener("pointerup",ie=>{v.style.cursor="grab";let ge=!je||Math.hypot(ie.clientX-je.x,ie.clientY-je.y)>5;if(je=null,ge)return;let C=Me(ie);Ze(C&&C.id!==U?C:null)}),v.addEventListener("pointermove",ie=>{if(ie.pointerType!=="mouse"||ie.buttons){s.style.opacity="0",at(null);return}D.autoRotate&&(D.autoRotate=!1,clearTimeout(he));let ge=performance.now();if(ge-Ot<40)return;Ot=ge;let C=Me(ie),S=t.getBoundingClientRect();if(v.style.cursor=C?"pointer":"grab",at(C),!C||C.id===U){s.style.opacity="0";return}s.textContent=a(C),s.style.opacity="1",s.style.transform=`translate(${ie.clientX-S.left+14}px, ${ie.clientY-S.top+14}px)`}),v.addEventListener("pointerleave",()=>{s.style.opacity="0",at(null),clearTimeout(he),!N&&!U&&(he=setTimeout(()=>{U||(D.autoRotate=!0)},1200))}),addEventListener("nox-accent",()=>{let ie=hv();ie&&P.selCol.value.set(ie)}),D.addEventListener("start",()=>{D.autoRotate=!1,clearTimeout(he)}),D.addEventListener("end",()=>{clearTimeout(he),N||(he=setTimeout(()=>{U||(D.autoRotate=!0)},2500))});let L=new Ne(1,1),vt=(ie,ge)=>{if(!ie||!ge)return;L.set(ie,ge),u.setSize(ie,ge,!1),p.aspect=ie/ge;let C=l?.4*Math.min(ie,ge):Math.min(.92*ge,.8*ie),S=2*C*Math.tan(av/2*Hn)/ge;p.position.setLength(ws/Math.sin(Math.atan(S))),l?p.clearViewOffset():p.setViewOffset(ie,ge,0,-.5*ge,ie,ge),p.updateProjectionMatrix()};new ResizeObserver(([ie])=>vt(ie.contentRect.width,ie.contentRect.height)).observe(t),vt(t.clientWidth,t.clientHeight);let $e=new B,De=new B,_e=new B,ut=ie=>{if(!Le)return;Xe=requestAnimationFrame(ut),D.update();let ge=(ie-I)/1e3;if(P.selI.value=q?lv(ge):H*(1-uv(ge/.25)),ee&&(P.hovI.value=lv((ie-le)/1e3)),A){let C=De.copy(A).normalize().dot(_e.copy(p.position).normalize())>ws/p.position.length()+.02;$e.copy(A).project(p);let S=($e.x+1)/2*L.x,$=(1-$e.y)/2*L.y;r.style.visibility=C&&$<L.y-8&&S>0&&S<L.x?"visible":"hidden",r.style.transform=`translate(${S.toFixed(1)}px, ${$.toFixed(1)}px)`}u.render(g,p)},xe=ie=>{ie!==Le&&(Le=ie,ie?Xe=requestAnimationFrame(ut):cancelAnimationFrame(Xe))},We=!0;new IntersectionObserver(([ie])=>{We=ie.isIntersecting,xe(We&&!document.hidden)}).observe(t),document.addEventListener("visibilitychange",()=>xe(We&&!document.hidden)),n.__globe={setMarks:ie=>{E=ie;let ge=y.map;y.map=dv(c,h,_,E),y.map.anisotropy=ge.anisotropy,y.needsUpdate=!0,ge.dispose()}},n.__pendingMarks&&n.__globe.setMarks(n.__pendingMarks),window.__noxGlobe={cam:p,controls:D,select:ie=>Ze(ie?c.countries.find(ge=>ge.id===ie)??null:null)},u.compile(g,p),Xe=requestAnimationFrame(ie=>{ut(ie),o("ready")})}).catch(()=>o("nogl"))}var oE=matchMedia("(prefers-reduced-motion: reduce)"),Uo=()=>oE.matches,Ss=()=>performance.now(),lE=n=>1-(1-n)**3,cE=62,dE=12,hE=42,uE=14,Cn=null,No=null,Ip=!1,Fo=null,Pp=0,ba=0,Fd=0,fv=0,mv=!1,pE=".big, .hub-v b, .pair b, .gaugeh b, .crm-kpi b, .fin-k b, .figs b, .fig b",fE=/^([−-]?)(\d{1,3}(?:['’  ]\d{3})+|\d+)(?:([.,])(\d+))?$/;function Np(n){let e=[];for(let t of n.querySelectorAll(pE))if(!t.closest(".m-skipnum"))for(let i of t.childNodes){if(i.nodeType!==3)continue;let s=i.data,r=s.trim(),a=r.match(fE);if(!a)continue;let o=(a[2].match(/['’  ]/)||[""])[0],d=a[4]?a[4].length:0,l=a[3]||".",c=(a[1]?-1:1)*parseFloat(a[2].replace(/['’  ]/g,"")+(d?"."+a[4]:""));e.push({n:i,el:t,raw:s,val:c,fmt:{sign:a[1],sep:o,dec:d,dch:l,lead:s.slice(0,s.indexOf(r)),tail:s.slice(s.indexOf(r)+r.length)}})}return e}var vv=(n,e)=>{let t=Math.abs(n),i=t.toFixed(e.dec),[s,r]=i.split("."),a=e.sep?s.replace(/\B(?=(\d{3})+(?!\d))/g,e.sep):s;return e.lead+(n<0?e.sign||"-":"")+a+(e.dec?e.dch+r:"")+e.tail},cr=new Set,Lp=0;function xv(){let n=Ss();for(let e of cr){let t=Math.min(1,Math.max(0,(n-e.t0)/e.dur));if(!e.n.isConnected){cr.delete(e);continue}if(t>=1){e.n.data=e.end,cr.delete(e);continue}n>=e.t0&&(e.n.data=vv(e.from+(e.to-e.from)*lE(t),e.f))}Lp=cr.size?requestAnimationFrame(xv):0}function bv(n,e,t=0,i=1100){if(!(Uo()||Math.abs(n.val-e)<1e-9)){for(let s of cr)s.n===n.n&&cr.delete(s);n.n.data=vv(e,n.fmt),cr.add({n:n.n,from:e,to:n.val,end:n.raw,f:n.fmt,t0:Ss()+t,dur:i}),Lp||(Lp=requestAnimationFrame(xv))}}var _v=(n,e)=>`${n.el.closest("[id]")?.id||""}|${e}`;function Fp(n=Cn){let e=new Map;return Np(n).forEach((t,i)=>e.set(_v(t,i),t.val)),e}function Up(n=Cn,e){!e||Uo()||Np(n).forEach((t,i)=>{let s=e.get(_v(t,i));s!=null&&s!==t.val&&bv(t,s,0,900)})}var mE=".phead, .set-ix, .ld",gE="tbody > tr, .feed > .ev, .rows > .row, .fin-list > *, .set-ix > a, .dp-rows > *",Ud="button, input, select, textarea, label, svg, img, .btn, .av, .chipd, .seg, .sn, .gi",Dp=n=>{let e=getComputedStyle(n);return e.backgroundColor!=="rgba(0, 0, 0, 0)"&&e.backgroundColor!=="transparent"&&e.display!=="inline"&&e.display!=="contents"};function vE(n){if(n.matches(Ud))return!1;if(n.matches(mE))return!0;if(!Dp(n))return!1;let e=n.getBoundingClientRect();if(e.height<40||e.width<120)return!1;let t=0;for(let i of n.children)if(!i.matches(Ud)&&Dp(i)&&i.getBoundingClientRect().height>=40&&++t>=2)return!1;return!0}function yv(n,e){if(!(n.nodeType!==1||n.closest(".m-rv")||n.matches(Ud))){if(vE(n)){e.push(n);return}for(let t of n.children)yv(t,e)}}var Nd=n=>{let e=n.closest(".m-rv, .m-row");return e&&parseFloat(e.style.getPropertyValue("--m-d"))||0};function Ms(n,e,t){n.style.setProperty("--m-d",`${Math.round(t)}ms`),n.classList.add(e);let i=s=>{s.target===n&&(n.classList.remove(e),n.style.removeProperty("--m-d"),e==="m-line"&&n.style.removeProperty("--m-len"),n.removeEventListener("animationend",i))};n.addEventListener("animationend",i)}var Cp=new WeakMap;function gv(n,e){let t=n.viewBox?.baseVal?.width||n.clientWidth||0;if(t<80||n.closest(".gi, .btn, .hub-ic, .ic, button, .g-host"))return;Cp.has(n)||Cp.set(n,Ss()+e);let i=Ss()-Cp.get(n),s=[...n.querySelectorAll("rect")].filter(r=>{let a=+r.getAttribute("width")||0;return(+r.getAttribute("height")||0)>.5&&a>0&&a<t*.2&&!r.classList.contains("curm")&&!/fill-opacity/.test(r.getAttribute("style")||"")});s.forEach((r,a)=>Ms(r,"m-bar",a/Math.max(1,s.length)*620-i));for(let r of n.querySelectorAll("path, circle, text, rect"))if(!(s.includes(r)||r.classList.contains("cur"))){if(r.tagName==="path"){let a=r.getAttribute("style")||"",o=r.getAttribute("fill")==="none"||/fill:\s*none/.test(a),d=/stroke/.test(a),l=r.hasAttribute("stroke-dasharray");if(o&&d&&!l&&r.getTotalLength){let c=Math.ceil(r.getTotalLength());r.style.setProperty("--m-len",c),Ms(r,"m-line",260-i);continue}if(o&&!d)continue;Ms(r,"m-fade",420-i);continue}if(r.tagName==="circle"){Ms(r,"m-pop",1150-i);continue}Ms(r,"m-fade",(r.tagName==="text"?120:200)-i)}}function xE(n,e){for(let t of n.querySelectorAll("[style*='width']")){if(t.matches(Ud)||t.closest(".m-x"))continue;let i=t.getAttribute("style");if(!/width:\s*[\d.]+%/.test(i))continue;let s=t.offsetHeight;!s||s>16||!Dp(t)||Ms(t,"m-x",e+200)}}function bE(n){if(!Ip)return;let e=Ss();if(e>ba)return zd();let t=document.activeElement;if(t&&Cn.contains(t)&&t.matches("input, textarea, select, [contenteditable]"))return zd();let i=[],s=new Set;for(let o of n)for(let d of o.addedNodes){if(d.nodeType!==1)continue;let l=d.closest?.("svg");if(l&&l!==d){s.add(l);continue}if(d.tagName==="svg"){s.add(d);continue}i.push(d)}if(!i.length&&!s.size)return;let r=0,a=[];if(Fo.reveal){for(let o of i)yv(o,a);a.sort((o,d)=>o.compareDocumentPosition(d)&4?-1:1),a.sort((o,d)=>(d.matches(".phead")?1:0)-(o.matches(".phead")?1:0));for(let o of a){let d=Math.min(r++,dE)*cE;Ms(o,"m-rv",d),o.matches(".gt")&&!mv&&(mv=!0,o.classList.add("m-globe"),setTimeout(()=>o.classList.remove("m-globe"),d+1600)),[...o.querySelectorAll(gE)].forEach((l,c)=>Ms(l,"m-row",d+140+Math.min(c,uE)*hE))}a.length&&(ba=Math.min(Pp+5e3,Math.max(ba,e+900)))}for(let o of i){let d=o.closest?.(".m-rv")?Nd(o):0;Fo.numbers&&Np(o.parentElement||o).filter(l=>o.contains(l.n)).forEach(l=>bv(l,0,Nd(l.el)+160)),Fo.charts&&(xE(o,d),o.querySelectorAll("svg").forEach(l=>gv(l,Nd(l)+120)))}if(Fo.charts)for(let o of s)gv(o,Nd(o)+120)}function zd(){Ip=!1,No?.disconnect(),clearTimeout(Fd)}function zp(n=3200,e={reveal:!0,numbers:!0,charts:!0}){!Cn||Uo()||(Fo=e,Ip=!0,Pp=Ss(),ba=Pp+n,No||(No=new MutationObserver(bE)),No.disconnect(),No.observe(Cn,{childList:!0,subtree:!0}),clearTimeout(Fd),Fd=setTimeout(function t(){Ss()>=ba?zd():Fd=setTimeout(t,ba-Ss()+20)},n))}async function Bp(){let n=++fv;return!Cn||Uo()||!Cn.firstElementChild?!0:(zd(),Cn.classList.add("m-out"),await new Promise(e=>setTimeout(e,280)),n===fv)}function Op(){Cn&&(Cn.classList.add("m-now"),Cn.classList.remove("m-out"),Cn.offsetHeight,Cn.classList.remove("m-now"),zp())}var lr={v:null,h:null},Wi={v:null,h:null};function Rp(n,e,t,i){if(!t||!e||!e.offsetParent&&getComputedStyle(e).position!=="fixed"){n.style.opacity="0",Wi[i]=null;return}let s=e.getBoundingClientRect(),r=t.getBoundingClientRect(),a=getComputedStyle(t,i==="v"?"::before":"::after"),o=i==="v"?{x:r.left-s.left-8,y:r.top-s.top+8,w:2,h:r.height-16}:{x:r.left-s.left+8,y:r.bottom-s.top-1,w:r.width-16,h:2};n.parentElement!==e&&e.appendChild(n),n.style.backgroundColor=a.backgroundColor;let d=c=>{n.style.transform=`translate3d(${c.x}px,${c.y}px,0)`,n.style.width=c.w+"px",n.style.height=c.h+"px"},l=Wi[i];l&&!Uo()?(n.classList.add("m-now"),d(l),n.style.opacity="1",n.offsetWidth,n.classList.remove("m-now")):(n.classList.add("m-now"),n.style.opacity="1",n.offsetWidth,n.classList.remove("m-now")),d(o),Wi[i]=o}function Bd(){lr.v||(lr.v=Object.assign(document.createElement("i"),{className:"m-ind m-ind-v",ariaHidden:"true"}),lr.h=Object.assign(document.createElement("i"),{className:"m-ind m-ind-h",ariaHidden:"true"}));let n=document.querySelector(".rail"),e=document.getElementById("subnav");if(Rp(lr.v,n,n?.querySelector(".ri.on"),"v"),e&&!e.hidden){let t=e.querySelector(".sn.on"),i=e.querySelector(".sn-in");i&&t&&t.offsetLeft+t.offsetWidth>i.scrollLeft+i.clientWidth&&(i.scrollLeft=t.offsetLeft+t.offsetWidth-i.clientWidth+16),Rp(lr.h,e,t,"h"),i&&!i.__m&&(i.__m=1,i.addEventListener("scroll",()=>{let s=e.querySelector(".sn.on");s&&(Wi.h=null,Rp(lr.h,e,s,"h"))},{passive:!0}))}else lr.h.style.opacity="0",Wi.h=null;document.documentElement.classList.add("m-nav")}function wv(n){Cn=n,new MutationObserver(()=>{Wi.v=Wi.h=null,requestAnimationFrame(Bd)}).observe(document.documentElement,{attributes:!0,attributeFilter:["data-accent"]}),addEventListener("resize",()=>{Wi.v=Wi.h=null,Bd()},{passive:!0})}var Qe=n=>`<path d="${n}"/>`,hr=n=>`<path class="f" d="${n}"/>`,ei=(n,e,t)=>`<circle cx="${n}" cy="${e}" r="${t}"/>`,dr=(n,e,t=1.5)=>`<circle class="f" cx="${n}" cy="${e}" r="${t}"/>`,Od=(n,e,t)=>hr(`M${n} ${e}h${t}v${t}h${-t}z`),Es=n=>+n.toFixed(2),Mv=(n,e,t,i,s=.34,r=0)=>Qe(Array.from({length:i},(a,o)=>{let d=r+(o+s/2)/i*2*Math.PI,l=r+(o+1-s/2)/i*2*Math.PI;return`M${Es(n+t*Math.cos(d))} ${Es(e+t*Math.sin(d))}A${t} ${t} 0 0 1 ${Es(n+t*Math.cos(l))} ${Es(e+t*Math.sin(l))}`}).join("")),yE=(n,e,t,i,s,r=0)=>Qe(Array.from({length:s},(a,o)=>{let d=r+o/s*2*Math.PI,l=Math.cos(d),c=Math.sin(d);return`M${Es(n+t*l)} ${Es(e+t*c)}L${Es(n+i*l)} ${Es(e+i*c)}`}).join("")),$d={rating:Qe("M4 20v-4M8 20v-7M12 20v-10M16 20v-13M20 20V4M2.5 21.5h19"),surface:Qe("M3.5 8V3.5H8M16 3.5h4.5V8M20.5 16v4.5H16M8 20.5H3.5V16")+ei(12,12,3.6)+dr(12,12,1.2),vendor:Qe("M12 7.4v4.4M12 11.8l-5 4.6M12 11.8l5 4.6")+Od(9.8,3,4.4)+ei(5.6,18,2.3)+ei(18.4,18,2.3),monitor:ei(12,12,8.6)+Mv(12,12,4.8,4,.36,Math.PI/4)+Qe("M12 12l6.1-6.1")+dr(12,12,1.5),report:Qe("M5 3.5h10l4 4V20.5H5z")+Qe("M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4")+hr("M15 3.5l4 4h-4z"),shield:Qe("M3.5 3.5h17v17h-17z")+Qe("M12 6.8l5.2 5.2-5.2 5.2L6.8 12z")+dr(12,12,1.3),lock:Qe("M3.5 3.5h17v17h-17z")+Qe("M3.5 3.5l5.5 5.5M20.5 3.5L15 9M20.5 20.5L15 15M3.5 20.5L9 15")+Od(9,9,6),check:ei(12,12,8.6)+Qe("M7.8 12.3l2.9 2.9 5.6-6.2"),bell:Qe("M12 3.8l8.8 16H3.2z")+Qe("M12 9.8v4.6")+dr(12,17,.9),search:ei(12,12,5.6)+Qe("M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"),layers:hr("M12 3.6l8 4-8 4-8-4z")+Qe("M4 12l8 4 8-4M4 16.4l8 4 8-4"),mail:Qe("M3.5 5.5h17v13h-17z")+Qe("M3.5 5.5l8.5 7 8.5-7"),flag:Qe("M3.5 3.5h17v17h-17z")+hr("M3.5 20.5v-17l17 17z"),users:ei(9,12,5.6)+ei(15,12,5.6)+dr(12,12,1.2),clock:ei(12,12,8.6)+Qe("M12 7V12h4")+Qe("M12 1.6v1.6M12 20.8v1.6M1.6 12h1.6M20.8 12h1.6"),globe:ei(12,12,8.6)+'<ellipse cx="12" cy="12" rx="3.7" ry="8.6"/>'+Qe("M3.4 12h17.2M5 7.6h14M5 16.4h14"),bank:Qe("M3.5 8.5L12 3.5l8.5 5z")+Qe("M6.5 11.5v6M10.2 11.5v6M13.8 11.5v6M17.5 11.5v6M3.5 20.5h17"),code:Qe("M5 5.5l6.5 6.5L5 18.5")+hr("M12.5 5.5L19 12l-6.5 6.5z"),health:Mv(12,12,8.6,4,.22,Math.PI/4)+Qe("M12 7.6v8.8M7.6 12h8.8"),cap:ei(12,12,8.6)+Qe("M12 6.4l5.2 9H6.8z"),factory:Qe("M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6z")+ei(12,12,3)+Qe("M12 3.2V9M4.4 16.4l5-2.9M19.6 16.4l-5-2.9"),box:Qe("M3.5 3.5h17v17h-17z")+Qe("M8 8h8v8H8z")+Qe("M3.5 3.5L8 8M20.5 3.5L16 8M20.5 20.5L16 16M3.5 20.5L8 16"),book:Qe("M3.5 4.5h17v15h-17z")+Qe("M12 4.5v15M6.5 9h2.8M6.5 12h2.8")+hr("M14.6 8.2h3.2v6.6h-3.2z"),news:hr("M3.5 4.2h9v3.2h-9z")+Qe("M15.5 5.8h5M3.5 11h17M3.5 15h17M3.5 19h10"),flask:yE(12,12,4.6,9.4,8)+Qe("M9.8 9.8h4.4v4.4H9.8z"),abc:Qe("M7.5 3.5h-4v17h4M16.5 3.5h4v17h-4")+Od(9.4,9.4,5.2),cal:[5,12,19].map(n=>[5,12,19].map(e=>e===12&&n===12?Od(9.4,9.4,5.2):dr(e,n,1.15)).join("")).join(""),eye:dr(12,12,1.7)+Qe("M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4")},ln=(n,e="ic")=>`<svg class="${e} gl" viewBox="0 0 24 24" aria-hidden="true">${$d[n]||$d.check}</svg>`,Sv=".gl{fill:none;stroke:currentColor;stroke-width:1.3px;stroke-linecap:square;stroke-linejoin:miter;overflow:visible}.gl *{vector-effect:non-scaling-stroke}.gl .f{fill:currentColor;stroke:none}";function $p(){let n="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",e=`
precision highp float;
uniform vec2 uRes;      // button size in device px
uniform float uT;       // time (s)
uniform vec2 uM;        // pointer in px (button space, y up), -1e4 when away
uniform float uHot;     // 0..1 pointer energy
uniform float uSeed;
uniform float uSpeed;
uniform float uLight;   // 0 dark metal, 1 light (blue silver)
uniform float uIri;     // iridescence amount
uniform vec2 uOff;      // viewport origin inside the shared canvas

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+17.1;a*=.5;}return v;}

// chrome ramp: soft bright bands on a mid-grey body, like polished steel
vec3 chrome(float x){
  float b=.5+.5*sin(x*6.2832);
  b=smoothstep(.15,.95,b);
  b=b*b*(3.-2.*b);
  float lo=mix(.40,.62,uLight), hi=mix(.98,1.,uLight);
  vec3 c=vec3(mix(lo,hi,b));
  return mix(c, c*vec3(.84,.89,1.04)+vec3(0.,.01,.05), uLight);
}

void main(){
  vec2 px=gl_FragCoord.xy-uOff;
  float s=min(uRes.x,uRes.y);
  vec2 p=px/s;                        // height-normalised
  float t=uT*uSpeed+uSeed*13.;
  // slow, broad flow stretched along a diagonal like poured metal
  vec2 q=vec2(p.x*.32+p.y*.22, p.y*.55-p.x*.08);
  vec2 w=vec2(n(q*1.3+vec2(t*.23,0.)), n(q*1.3+vec2(4.7,-t*.19)));
  float f=n(q*1.1+w*1.1+vec2(-t*.11,t*.07))*.7+n(q*2.3-w*.6+t*.05)*.3;
  float x=f*2.0+q.x*.3-t*.09;     // bands travel along the rim, not only shimmer in place
  // faint dispersion: oil-slick hint only where bands change fast
  float d=.01*uIri;
  vec3 col=vec3(chrome(x+d).r, chrome(x).g, chrome(x-d*1.6).b);
  col=mix(col,col*vec3(.93,.97,1.05),.6);   // cool steel, no warm cast
  // pointer highlight
  float r=length(px-uM)/s;
  col+=(exp(-r*r*5.)*.45+exp(-r*r*40.)*.5)*uHot*mix(vec3(.82,.9,1.),vec3(1.),uLight);
  // light from above: top edge brighter, bottom a touch darker
  float y=px.y/uRes.y;
  col*=mix(mix(.72,.88,uLight),1.12,smoothstep(.0,1.,y));
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`,t=".capture > .btn--p, .phero .acts > .btn--p:first-of-type, .hero .acts > .btn--p:first-of-type, .sc-foot > .btn--p, [data-metal]",i=matchMedia("(prefers-reduced-motion: reduce)"),s,r={},a,o=!1;try{if(a=document.createElement("canvas"),s=a.getContext("webgl",{premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"}),s){let y=(D,N)=>{let U=s.createShader(D);if(s.shaderSource(U,N),s.compileShader(U),!s.getShaderParameter(U,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(U));return U},w=s.createProgram();s.attachShader(w,y(s.VERTEX_SHADER,n)),s.attachShader(w,y(s.FRAGMENT_SHADER,e)),s.linkProgram(w),s.useProgram(w),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let k=s.getAttribLocation(w,"p");s.enableVertexAttribArray(k),s.vertexAttribPointer(k,2,s.FLOAT,!1,0,0);for(let D of["uRes","uT","uM","uHot","uSeed","uSpeed","uLight","uIri","uOff"])r[D]=s.getUniformLocation(w,D);o=!0,a.addEventListener("webglcontextlost",D=>{D.preventDefault(),o=!1,c.forEach(N=>N.btn.classList.add("mb--static"))})}}catch{o=!1}function d(y){return y.hasAttribute("data-metal")||!y.parentElement.classList.contains("capture")||y.closest("#cta, .cta-band, .sc-unlock")?!0:[...(y.closest("[data-page]")||y.closest("main, body")).querySelectorAll(".capture")].find(D=>!D.closest("#cta, .cta-band, .sc-unlock"))===y.parentElement}function l(y){for(let w=y.parentElement;w;w=w.parentElement){let k=getComputedStyle(w).backgroundColor.match(/[\d.]+/g);if(k&&(k[3]===void 0||+k[3]>.5))return(.2126*k[0]+.7152*k[1]+.0722*k[2])/255<.45?"light":"dark"}return"dark"}let c=new Set,h=new Set,u=new IntersectionObserver(y=>{for(let w of y){let k=w.target._mb;k&&(w.isIntersecting?h.add(k):h.delete(k))}M()},{rootMargin:"60px"});function m(y){if(y._mb||y._mbSkip)return;if(l(y)==="light"||getComputedStyle(y).backgroundColor.match(/\d+/g).slice(0,3).reduce((A,I)=>+A+ +I,0)>300){y._mbSkip=!0;return}y.classList.add("mb","mb--dark");let w=document.createElement("span");for(w.className="mb__label";y.firstChild;)w.appendChild(y.firstChild);let k=(A,I)=>{let q=document.createElement(A);return q.className=I,q.setAttribute("aria-hidden","true"),q},D=k("canvas","mb__rim");y.append(k("span","mb__halo"),D,k("span","mb__inner"),w);let N={btn:y,cv:D,ctx:D.getContext("2d"),seed:Math.random()*40,ph:Math.random()*60,rate:.9+Math.random()*.25,mx:-1e4,my:-1e4,hot:0,target:0};y._mb=N,c.add(N),o||y.classList.add("mb--static");let U=A=>{let I=y.getBoundingClientRect();N.mx=A.clientX-I.left,N.my=A.clientY-I.top,N.target=1,y.style.setProperty("--mb-lx",((N.mx-I.width/2)*.45).toFixed(1)+"px"),y.style.setProperty("--mb-ly",((N.my-I.height/2)*.45).toFixed(1)+"px"),M()};y.addEventListener("pointermove",U),y.addEventListener("pointerenter",U),y.addEventListener("pointerleave",()=>{N.target=0,y.style.removeProperty("--mb-lx"),y.style.removeProperty("--mb-ly"),M()}),y.addEventListener("focus",()=>{let A=y.getBoundingClientRect();N.mx=A.width*.3,N.my=0,N.target=.7,M()}),y.addEventListener("blur",()=>{N.target=0,M()}),u.observe(y)}function v(y,w){let k=Math.min(devicePixelRatio||1,2),D=y.btn.getBoundingClientRect(),N=Math.max(1,Math.round(D.width*k)),U=Math.max(1,Math.round(D.height*k));if(!D.width)return;(y.cv.width!==N||y.cv.height!==U)&&(y.cv.width=N,y.cv.height=U),(a.width<N||a.height<U)&&(a.width=Math.max(a.width,N),a.height=Math.max(a.height,U));let A=a.height;s.viewport(0,A-U,N,U),s.uniform2f(r.uOff,0,A-U),s.uniform2f(r.uRes,N,U),s.uniform1f(r.uT,w),s.uniform2f(r.uM,y.mx*k,U-y.my*k),s.uniform1f(r.uHot,y.hot),s.uniform1f(r.uSeed,y.seed),s.uniform1f(r.uSpeed,1),s.uniform1f(r.uLight,0),s.uniform1f(r.uIri,1),s.drawArrays(s.TRIANGLES,0,3),y.ctx.clearRect(0,0,N,U),y.ctx.drawImage(a,0,0,N,U,0,0,N,U)}let g=1.7,p=1.6,f=60,x=0,b=0,_=0;function E(y){if(x=0,document.hidden||!o){_=0;return}let w=!i.matches;if(w&&b&&y-b<1e3/f-2){x=requestAnimationFrame(E);return}let k=_?Math.min((y-_)/1e3,.1):0;_=y,b=y;let D=!1;for(let N of h){if(!N.btn.isConnected){h.delete(N),c.delete(N),u.unobserve(N.btn);continue}N.hot+=(N.target-N.hot)*Math.min(1,k*9||.14),Math.abs(N.target-N.hot)>.01&&(D=!0),w&&(N.ph+=k*N.rate*(g+p*N.hot)),v(N,w?N.ph:N.seed)}w&&h.size||D?x=requestAnimationFrame(E):_=0}function M(){o&&!x&&(x=requestAnimationFrame(E))}document.addEventListener("visibilitychange",M),i.addEventListener?.("change",M),addEventListener("resize",M);let R=()=>{for(let y of c)y.btn.isConnected||(c.delete(y),h.delete(y),u.unobserve(y.btn));document.querySelectorAll(t).forEach(y=>{d(y)&&m(y)}),M()},P=0;new MutationObserver(()=>{P||(P=requestAnimationFrame(()=>{P=0,R()}))}).observe(document.body,{childList:!0,subtree:!0}),R()}var K=(n,e=document)=>e.querySelector(n),pr=(n,e=document)=>[...e.querySelectorAll(n)],J=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Fe=n=>Math.round(+n||0).toLocaleString("de-CH"),qi=(n,e=1)=>(+n||0).toLocaleString("de-CH",{minimumFractionDigits:e,maximumFractionDigits:e}),wa=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,qd=n=>new Date(n).toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"}),Xi=n=>new Date(n).toLocaleString("de-CH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});function ks(n){let e=(Date.now()-Date.parse(n))/6e4;return e<0?Xi(n):e<1?"gerade eben":e<60?`vor ${Math.round(e)} Min.`:e<1440?`vor ${Math.round(e/60)} Std.`:e<2880?"gestern":qd(n)}function ur(n,e,t=""){if(!e&&!n)return`<span class="delta eq">\xB10 %${t}</span>`;if(!e)return`<span class="delta">neu${t}</span>`;let i=(n-e)/e*100,s=Math.round(i);return s===0?`<span class="delta eq">\xB10 %${t}</span>`:`<span class="delta${s<0?" dn":""}">${s>0?"+":"\u2212"}${Math.abs(s)} %${t}</span>`}var Yp=null;try{Yp=new Intl.DisplayNames(["de-CH"],{type:"region"})}catch{}var Ev=n=>{try{return Yp&&/^[A-Z]{2}$/.test(n)&&Yp.of(n)||n}catch{return n}},Rn=(n,e,t,{cls:i="",go:s=""}={})=>`<section class="t ${i}"><header class="t-h"><span class="t-l">${Ei(e)}${n}</span>${s?`<a class="t-go" href="#${s}" aria-label="${n} \xF6ffnen">${Pe("arrow")}</a>`:""}</header>${t}</section>`,Ut=(n,e="")=>`<div class="empty"><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,Vn=n=>`<div class="empty"><b>Das hat nicht geklappt.</b><span>${n&&n.code==="invalid"?"Die Anfrage war ung\xFCltig.":"Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden."}</span></div>`,Tv,Ft=n=>{let e=K("#toast");e.textContent=n,e.classList.add("on"),clearTimeout(Tv),Tv=setTimeout(()=>e.classList.remove("on"),2200)},Hp={A:"#1a7543",B:"#44751a",C:"#8a6203",D:"#a65014",E:"#b5411a",F:"#b8261b"},zo=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",Vp={"security-engineer":"Security Engineer",frontend:"Frontend-Entwickler/in","partner-vertrieb":"Partner und Vertrieb",initiativ:"Initiativbewerbung"},Av=["neu","in Pr\xFCfung","Gespr\xE4ch","Zusage","Absage"],wE=["E-Mail","Verschl\xFCsselung","DNS","Website","Angriffsfl\xE4che","Lieferanten","Recht","KI","Nox"],ME={user:"users",eye:"eye",shield:"shield",bolt:"flag",bars:"rating",line:"rating",doc:"report",mail:"mail",cap:"cap",globe:"globe",cal:"cal",table:"layers",img:"surface",search:"search",check:"check",link:"vendor",device:"monitor",filter:"layers",file:"report"},Ei=n=>{let e=ME[n]||n;return $d[e]?ln(e,"gi"):Pe(n)},ya=[{key:"uebersicht",label:"\xDCbersicht",icon:"monitor",items:[]},{key:"website",label:"Website",icon:"globe",items:[["besucher","Besucher","eye"],["blog","Blog","news"]]},{key:"kunden",label:"Kunden",icon:"shield",items:[...pf,["checks","Checks & Leads","rating"],["nachrichten","Nachrichten","mail"]]},Df,Sf,Hf,{key:"team",label:"Team",icon:"users",items:[["mitglieder","Mitglieder","users"],["bewerbungen","Bewerbungen","cap"]]},{key:"einstellungen",label:"Einstellungen",short:"Setup",icon:"factory",items:[]}],kv={webseite:"website/besucher",blog:"website/blog",checks:"kunden/checks",nachrichten:"kunden/nachrichten",bewerbungen:"team/bewerbungen",mitglieder:"team/mitglieder"},Bo={messages_open:0,applications_new:0},Dt=null,SE=n=>(n||"").trim().split(/\s+/).map(e=>e[0]).slice(0,2).join("").toUpperCase()||"\u2013",fr=(n,e="")=>n?.photo_url?`<span class="av av-img ${e}" title="${J(n.name||"")}"><img src="${J(n.photo_url)}" alt="" loading="lazy" decoding="async"></span>`:`<span class="av av-mono ${e}" title="${J(n?.name||"")}">${J(SE(n?.name))}</span>`,EE=n=>n==="nachrichten"?Bo.messages_open:n==="bewerbungen"?Bo.applications_new:0,TE=n=>n==="kunden"?Bo.messages_open:n==="team"?Bo.applications_new:0,Gp=(n,e,t)=>{let i=TE(n.key);return`<a class="${t}${e?" on":""}" href="#${n.key}" title="${n.label}" ${e?'aria-current="page"':""}>${ln(n.icon,"gi")}<span>${n.short||n.label}</span>${i?`<em>${i}</em>`:""}</a>`};document.head.insertAdjacentHTML("beforeend",`<style>${Sv}</style>`);document.body.innerHTML=`
<div class="app">
  <aside class="rail" aria-label="Bereiche">
    <a class="rail-logo" href="#uebersicht" aria-label="Nox Team, \xDCbersicht">${bh}</a>
    <nav class="rail-nav" id="railNav"></nav>
    <div class="rail-foot" id="railFoot"></div>
  </aside>
  <div class="shell-col">
    <header class="hd">
      <nav class="crumb" id="crumb" aria-label="Pfad"></nav>
      <div class="hd-r"><span class="hd-date" id="hdDate"></span>${Qi?'<span class="hd-demo" title="Diese Ansicht zeigt erfundene Zahlen zur Vorschau"><i></i>Vorschau<span> \xB7 Beispieldaten</span></span>':Rr?'<span class="hd-demo hd-demo--on" title="Demo-Modus: Beispieldaten, nichts wird gespeichert"><i></i>Demo-Modus<span> \xB7 nichts wird gespeichert</span><button type="button" id="demoOff">Beenden</button></span>':""}<a class="hd-me" href="#einstellungen"><span class="hd-who"><b id="meName"></b><small id="meFn"></small></span><span class="av" id="meAv"></span></a></div>
    </header>
    <div class="subnav" id="subnav" hidden></div>
    <main id="main"><div id="view"></div></main>
  </div>
  <nav class="dock" id="dock" aria-label="Bereiche"></nav>
</div>
<div class="toast" id="toast" role="status"></div>`;K("#hdDate").textContent=new Date().toLocaleDateString("de-CH",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"});K("#view").addEventListener("click",n=>{let e=n.target.closest("[data-id]");e&&zt==="website/blog"&&(location.hash=`website/blog/${e.dataset.id}`)});try{$p()}catch{}!Qi&&!Cr()&&ul();K("#demoOff")?.addEventListener("click",()=>{xh(!1),location.reload()});async function AE(){if(!Qi){try{await fetch("https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"logout",session:Cr()})})}catch{}try{localStorage.removeItem("nox-session")}catch{}}location.href="../"}function Gd(n){let[e,t]=n.split("/"),i=ya.find(a=>a.key===e)||ya[0],s=i.items.find(a=>a[0]===t);K("#railNav").innerHTML=ya.filter(a=>a.key!=="einstellungen").map(a=>Gp(a,a.key===i.key,"ri")).join(""),K("#railFoot").innerHTML=Gp(ya.find(a=>a.key==="einstellungen"),i.key==="einstellungen","ri ri-set")+`<a class="rail-av" href="#einstellungen" title="${J(Dt?.name||"")}">${fr(Dt)}</a>`,K("#dock").innerHTML=ya.map(a=>Gp(a,a.key===i.key,"di")).join(""),K("#crumb").innerHTML=`<a class="cr-home" href="#uebersicht">Nox Team</a><i>/</i>${s||n.split("/").length>2?`<a href="#${i.key}">${i.label}</a>`:`<span class="cur">${i.label}</span>`}${s?`<i>/</i>${n.split("/").length>2?`<a href="#${i.key}/${s[0]}">${s[1]}</a><i>/</i><span class="cur">${i.key==="website"?"Artikel":"Detail"}</span>`:`<span class="cur">${s[1]}</span>`}`:""}`;let r=K("#subnav");r.hidden=!i.items.length,i.items.length&&(r.innerHTML=`<div class="sn-in">${s?`<a class="sn-back" href="#${i.key}" aria-label="Zur\xFCck zu ${i.label}">${Pe("left")}</a>`:""}${[[null,"\xDCbersicht"],...i.items].map(([a,o,d])=>{let l=a?s?.[0]===a:!s,c=a?EE(a):0;return`<a class="sn${l?" on":""}" href="#${a?`${i.key}/${a}`:i.key}" ${l?'aria-current="page"':""}>${d?ln(d,"gi"):""}${o}${c?`<em>${c}</em>`:""}</a>`}).join("")}</div>`),Bd()}var Oo=n=>{Object.assign(Bo,n),Gd(zt||"uebersicht")},Ce=K("#view");wv(Ce);var yn=(n,e,t="")=>`<div class="phead"><div><div class="ey"><i></i>${n}</div><h1>${e}</h1></div><div class="ctrl">${t}</div></div>`,kE=()=>new Date().toLocaleDateString("de-CH",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),As=(n,e,t,i="")=>`<div class="phead hubh"><div><div class="ey"><i></i>${n}</div><h1>${e} <span>${t}</span></h1></div><div class="ctrl">${i}</div></div>`,Ts=({href:n,icon:e,title:t,desc:i,value:s="",unit:r="",viz:a="",foot:o="",ext:d=!1})=>`<a class="hub" href="${n}" ${d?'target="_blank" rel="noopener"':""}><div class="hub-top"><span class="hub-ic">${ln(e,"gi")}</span><span class="hub-go">${Pe("arrow")}</span></div><h3>${t}</h3><p>${i}</p><div class="hub-v">${s!==""?`<b>${s}</b><span>${r}</span>`:""}</div><div class="hub-viz">${a}</div><div class="hub-f">${o}</div></a>`,Wd=(n,e)=>{let t=(n||[]).filter(s=>e.includes(s.type)).slice(0,6),i={check:"shield",lead:"flag",message:"mail",application:"cap",post:"report"};return t.length?`<div class="feed">${t.map(s=>`<div class="ev"><span class="ic">${ln(i[s.type]||"flag","gi")}</span><div><b>${J(s.title)}</b><span>${J(s.sub)}</span></div><time>${ks(s.at)}</time></div>`).join("")}</div>`:""},Ma=(n,e,t,i="")=>`<section class="t"><header class="t-h"><span class="t-l">${ln(e,"gi")}${n}</span>${i}</header>${t}</section>`;async function CE(){let n=`<a class="btn btn--w" href="../" target="_blank" rel="noopener">${ln("globe","gi")}Website \xF6ffnen</a><a class="btn btn--p" href="#website/blog/neu" data-metal>${Pe("plus")}Neuer Artikel</a>`;Ce.innerHTML=As("Website \xB7 noxsecure.com","Website","Besucher und Blog",n)+'<div class="ld">Daten werden geladen \u2026</div>';let e,t,i;try{[e,t,i]=await Promise.all([et("overview"),et("traffic",{days:30}),et("posts")])}catch(c){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(c)}</section>`;return}if(zt!=="website")return;let s=e.kpi;Oo(s);let r=i.posts||[],a=Date.now(),o=r.filter(c=>c.status==="scheduled"&&Date.parse(c.publish_at)<=a).length,d=(t.pages||[]).slice(0,6),l=Math.max(1,...d.map(c=>c.views));Ce.innerHTML=As("Website \xB7 noxsecure.com","Website","Besucher und Blog",n)+`<div class="hubs">${Ts({href:"#website/besucher",icon:"eye",title:"Besucher",desc:"Seitenaufrufe, Herkunft, Ger\xE4te und Trichter, ohne Cookies gez\xE4hlt.",value:Fe(s.visitors_7d),unit:"Besucher \xB7 7 Tage",viz:'<div class="spk" style="height:40px"></div>',foot:`${Fe(s.views_7d)} Seitenaufrufe ${ur(s.views_7d,s.views_prev_7d)}`})}`+Ts({href:"#website/blog",icon:"news",title:"Blog",desc:"Redaktionsplan, Artikel bearbeiten, SEO pr\xFCfen. T\xE4glich um 07:30 Uhr online.",value:Fe(s.posts_scheduled),unit:"geplant",viz:es(r.length?o/r.length:0),foot:s.next_post?`N\xE4chster: ${J(Xi(s.next_post.publish_at))}`:"Kein Artikel geplant"})+`</div><div class="hub-more">${Ma("Meistbesuchte Seiten \xB7 30 Tage","rating",d.length?`<div class="rows">${d.map(c=>`<div class="row"><span>${J(c.path)}</span><span>${Fe(c.views)}</span><div class="bar"><i style="width:${c.views/l*100}%"></i></div></div>`).join("")}</div>`:Ut("Noch keine Seitenaufrufe."),`<a class="t-go" href="#website/besucher" aria-label="Besucher \xF6ffnen">${Pe("arrow")}</a>`)}`+Ma("Zuletzt ver\xF6ffentlicht","report",Wd(e.activity,["post"])||Ut("Noch kein Artikel online."),`<a class="t-go" href="#website/blog" aria-label="Blog \xF6ffnen">${Pe("arrow")}</a>`)+"</div>",ml(K(".spk",Ce),(t.series||[]).slice(-30).map(c=>c.visitors),7)}async function RE(){Ce.innerHTML=As("Kunden \xB7 Anfragen und Checks","Kunden","Checks und Nachrichten")+'<div class="ld">Daten werden geladen \u2026</div>';let n,e,t;try{[n,e,t]=await Promise.all([et("overview"),et("messages"),et("crm_list").catch(()=>({customers:[]}))])}catch(o){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(o)}</section>`;return}if(zt!=="kunden")return;let i=bf(t.customers),s=n.kpi;Oo(s);let r=e.messages||[],a=r[0];Ce.innerHTML=As("Kunden \xB7 Anfragen und Checks","Kunden","Checks und Nachrichten",`<a class="btn btn--w" href="../#check" target="_blank" rel="noopener">${ln("rating","gi")}Schnell-Check \xF6ffnen</a>`)+`<div class="hubs">${Ts({href:"#kunden/firmen",icon:"factory",title:"Firmen & Leads",desc:"Leads aus Schnell-Check, Bericht und Kontaktformular landen hier automatisch, mit Quelle und Lead-Score.",value:Fe(i.fresh),unit:i.fresh===1?"neuer Lead \xB7 7 Tage":"neue Leads \xB7 7 Tage",foot:i.top?`Heissester: ${J(i.top.name)} \xB7 Score ${Fe(i.top.lead_score||0)}`:`${Fe(i.leads)} Leads \xB7 ${Fe(i.total)} Firmen`})}`+Ts({href:"#kunden/checks",icon:"rating",title:"Checks & Leads",desc:"Jeder Schnell-Check auf noxsecure.com, mit Note und E-Mail, falls angegeben.",value:Fe(s.checks_7d),unit:"Checks \xB7 7 Tage",viz:es(s.checks_7d?s.leads_7d/s.checks_7d:0),foot:`${Fe(s.leads_7d)} Leads ${ur(s.leads_7d,s.leads_prev_7d)}`})+Ts({href:"#kunden/nachrichten",icon:"mail",title:"Nachrichten",desc:"Anfragen aus dem Kontaktformular, direkt per E-Mail beantworten.",value:Fe(r.length),unit:r.length===1?"Nachricht":"Nachrichten",foot:a?`Letzte ${ks(a.created_at)}`:"Noch keine Nachricht"})+`</div><div class="hub-more">${Ma("Zuletzt","flag",Wd(n.activity,["check","lead"])||Ut("Noch keine Checks."),`<a class="t-go" href="#kunden/checks" aria-label="Checks \xF6ffnen">${Pe("arrow")}</a>`)}`+Ma("Neueste Nachrichten","mail",Wd(n.activity,["message"])||Ut("Keine Nachrichten."),`<a class="t-go" href="#kunden/nachrichten" aria-label="Nachrichten \xF6ffnen">${Pe("arrow")}</a>`)+"</div>"}async function PE(){Ce.innerHTML=As("Team \xB7 Zugang und Karriere","Team","Mitglieder und Bewerbungen")+'<div class="ld">Daten werden geladen \u2026</div>';let n,e,t;try{[n,e,t]=await Promise.all([et("overview"),et("team"),et("applications")])}catch(a){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(a)}</section>`;return}if(zt!=="team")return;let i=n.kpi;Oo(i);let s=e.members||[],r=t.applications||[];Ce.innerHTML=As("Team \xB7 Zugang und Karriere","Team","Mitglieder und Bewerbungen",Dt?.owner?`<a class="btn btn--p" href="#team/mitglieder" data-metal>${Pe("plus")}Person eintragen</a>`:"")+`<div class="hubs">${Ts({href:"#team/mitglieder",icon:"users",title:"Mitglieder",desc:"Wer eingetragen ist, meldet sich mit der E-Mail an und kommt direkt ins Dashboard.",value:Fe(s.length),unit:s.length===1?"Person":"Personen",viz:`<div class="avs">${s.slice(0,8).map(a=>fr(a)).join("")}</div>`,foot:Dt?.owner?"Du verwaltest das Team":"Verwaltet vom Gr\xFCnder"})}`+Ts({href:"#team/bewerbungen",icon:"cap",title:"Bewerbungen",desc:"Bewerbungen aus der Karriere-Seite, mit Unterlagen und Status.",value:Fe(i.applications_new),unit:"neu",foot:`${Fe(r.length)} insgesamt`})+`</div><div class="hub-more">${Ma("Mitglieder","users",s.length?`<div class="feed">${s.map(a=>`<div class="ev">${fr(a)}<div><b>${J(a.name)}</b><span>${J(a.function||"\u2013")}</span></div><time>${a.last_login?ks(a.last_login):"noch nie"}</time></div>`).join("")}</div>`:Ut("Noch niemand eingetragen."),`<a class="t-go" href="#team/mitglieder" aria-label="Mitglieder \xF6ffnen">${Pe("arrow")}</a>`)}`+Ma("Neueste Bewerbungen","cap",Wd(n.activity,["application"])||Ut("Keine Bewerbungen."),`<a class="t-go" href="#team/bewerbungen" aria-label="Bewerbungen \xF6ffnen">${Pe("arrow")}</a>`)+"</div>"}var Wp=["Gr\xFCnder","Security Engineer","Frontend-Entwicklung","Partner und Vertrieb"];async function Vd(){Ce.innerHTML=yn("Team \xB7 Zugang zum Dashboard","Mitglieder")+'<div class="ld">Mitglieder werden geladen \u2026</div>';let n;try{n=await et("team")}catch(c){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(c)}</section>`;return}if(zt!=="team/mitglieder")return;let e=n.members||[],t=!!Dt?.owner,i=(c="")=>{let h=!c||Wp.includes(c);return`<label>Funktion<select name="fn" required>${c?"":'<option value="" selected disabled>Funktion w\xE4hlen</option>'}${Wp.map(u=>`<option ${u===c?"selected":""}>${u}</option>`).join("")}<option value="__" ${h?"":"selected"}>Anderes \u2026</option></select></label><label class="fn-other" ${h?"hidden":""}>Andere Funktion<input name="fn_other" maxlength="60" value="${h?"":J(c)}" placeholder="z. B. Buchhaltung"></label>`};if(Ce.innerHTML=yn("Team \xB7 Zugang zum Dashboard","Mitglieder",`<span class="chipd">${ln("users","gi")}${Fe(e.length)} ${e.length===1?"Person":"Personen"}</span>`)+`<p class="lead-t">Eingetragene Personen k\xF6nnen sich mit ihrer E-Mail anmelden und kommen direkt ins Dashboard.${t?"":" Personen eintragen und entfernen kann nur der Gr\xFCnder."}</p><div class="mem-g"><section class="t">${e.length?`<div class="scroll"><table class="tbl mtbl"><thead><tr><th>Name</th><th>E-Mail</th><th>Funktion</th><th>Seit</th><th>Letzte Anmeldung</th>${t?"<th></th>":""}</tr></thead><tbody>${e.map(c=>`<tr><td class="w"><span class="nm">${fr(c,"av-m")}${J(c.name)}${c.owner?' <span class="tag">Inhaber</span>':""}</span></td><td data-l="E-Mail">${J(c.email)}</td><td data-l="Funktion">${J(c.function||"\u2013")}</td><td data-l="Seit" style="white-space:nowrap">${c.created_at?qd(c.created_at):"\u2013"}</td><td data-l="Letzte Anmeldung" style="white-space:nowrap">${c.last_login?ks(c.last_login):"noch nie"}</td>${t?`<td class="r" style="white-space:nowrap"><button class="ib" data-photo="${J(c.email)}" title="Bild \xE4ndern" aria-label="Bild von ${J(c.name)} \xE4ndern">${Pe("img")}</button><button class="ib" data-edit="${J(c.email)}" title="Bearbeiten" aria-label="${J(c.name)} bearbeiten">${Pe("pen")}</button>${c.owner?"":`<button class="ib ib-d" data-rm="${J(c.email)}" title="Entfernen" aria-label="${J(c.name)} entfernen">${Pe("trash")}</button>`}</td>`:""}</tr>`).join("")}</tbody></table></div>`:Ut("Noch niemand eingetragen.")}</section>`+(t?`<section class="t"><header class="t-h"><span class="t-l">${ln("users","gi")}<span id="mfT">Person eintragen</span></span></header><form class="form" id="mf" novalidate><label>Name<input name="name" maxlength="80" required autocomplete="off" placeholder="Vorname Nachname"></label><label>E-Mail<input name="email" type="email" maxlength="200" required autocomplete="off" placeholder="name@noxsecure.com"></label>${i()}<p class="form-msg" hidden></p><div class="acts"><button class="btn btn--p" type="submit" data-metal>Eintragen</button><button class="btn btn--g" type="button" id="mfX" hidden>Abbrechen</button></div></form></section>`:"")+"</div>",!t)return;let s=document.createElement("input");s.type="file",s.accept="image/jpeg,image/png,image/webp",s.hidden=!0,Ce.appendChild(s);let r="";Ce.querySelectorAll("[data-photo]").forEach(c=>c.onclick=()=>{r=c.dataset.photo,s.value="",s.click()}),s.onchange=async()=>{let c=s.files?.[0];if(!c||!r)return;if(!/^image\/(jpeg|png|webp)$/.test(c.type)){Ft("Bitte ein JPG, PNG oder WebP w\xE4hlen");return}if(c.size>5*1024*1024){Ft("Das Bild ist gr\xF6sser als 5 MB");return}let h=await new Promise((u,m)=>{let v=new FileReader;v.onload=()=>u(String(v.result).split(",")[1]||""),v.onerror=m,v.readAsDataURL(c)});try{await et("team_photo",{email:r,content_type:c.type,base64:h,filename:c.name}),Ft("Bild gespeichert"),r===Dt?.email&&(Dt=await et("whoami"),Nv()),Vd()}catch(u){Ft(u.code==="forbidden"?"Nur der Gr\xFCnder darf Bilder \xE4ndern":"Hochladen hat nicht geklappt")}};let a=K("#mf"),o=(c,h)=>{let u=K(".form-msg",a);u.textContent=c,u.hidden=!c,u.classList.toggle("bad",!!h)};(()=>{let c=a.fn,h=K(".fn-other",a);c.onchange=()=>{h.hidden=c.value!=="__",h.hidden||a.fn_other.focus()}})();let l=()=>{a.reset(),a.fn.value="",a.email.readOnly=!1,K("#mfT").textContent="Person eintragen",K("button[type=submit]",a).textContent="Eintragen",K("#mfX").hidden=!0,K(".fn-other",a).hidden=!0,o("")};K("#mfX").onclick=l,Ce.querySelectorAll("[data-edit]").forEach(c=>c.onclick=()=>{let h=e.find(m=>m.email===c.dataset.edit);if(!h)return;a.name.value=h.name,a.email.value=h.email,a.email.readOnly=!0;let u=Wp.includes(h.function);a.fn.value=u?h.function:"__",K(".fn-other",a).hidden=u,a.fn_other.value=u?"":h.function||"",K("#mfT").textContent=`${h.name} bearbeiten`,K("button[type=submit]",a).textContent="Speichern",K("#mfX").hidden=!1,o(""),a.name.focus(),a.scrollIntoView({block:"nearest",behavior:"smooth"})}),Ce.querySelectorAll("[data-rm]").forEach(c=>c.onclick=async()=>{if(!c.dataset.sure){c.dataset.sure="1",c.classList.add("sure"),c.title="Nochmals klicken zum Entfernen",Ft("Nochmals klicken, um die Person zu entfernen"),setTimeout(()=>{c.isConnected&&(delete c.dataset.sure,c.classList.remove("sure"),c.title="Entfernen")},4e3);return}try{await et("team_remove",{email:c.dataset.rm}),Ft("Entfernt"),Vd()}catch(h){Ft(h.code==="forbidden"?"Nur der Gr\xFCnder darf Personen entfernen":"Entfernen hat nicht geklappt")}}),a.addEventListener("submit",async c=>{c.preventDefault();let h=a.name.value.trim(),u=a.email.value.trim().toLowerCase(),m=a.fn.value==="__"?a.fn_other.value.trim():a.fn.value;if(h.length<2){o("Bitte einen Namen eingeben.",!0),a.name.focus();return}if(!/^\S+@\S+\.\S+$/.test(u)){o("Bitte eine g\xFCltige E-Mail-Adresse eingeben.",!0),a.email.focus();return}if(!m){o("Bitte eine Funktion angeben.",!0),(a.fn.value==="__"?a.fn_other:a.fn).focus();return}let v=K("button[type=submit]",a);v.disabled=!0;try{await et("team_save",{email:u,name:h,function:m}),Ft(a.email.readOnly?"Gespeichert":`${h} ist eingetragen`),Vd()}catch(g){o(g.code==="forbidden"?"Nur der Gr\xFCnder darf Personen eintragen.":g.code==="invalid"?"Diese Angaben passen nicht. Bitte pr\xFCfen.":"Speichern hat nicht geklappt. Bitte nochmals versuchen.",!0),v.disabled=!1}})}var LE="Nox Security \xB7 H\xF6libachstrasse 122b \xB7 8912 Obfelden \xB7 Schweiz",Cv=(n,e)=>`<div class="sig"><div class="sig-g">Freundliche Gr\xFCsse</div><b class="sig-n">${J(n||"Name")}</b><span class="sig-f">${J(e||"Funktion")}</span><i class="sig-r"></i><div class="sig-b"><div><span class="sig-l">${bh}<b>Nox Security</b></span><small>Der Blick von aussen</small></div><span class="sig-w">noxsecure.com</span></div><div class="sig-a">${LE}</div></div>`,_a=(n,e,t,i,s)=>`<section class="set-row" id="${n}"><div class="set-l"><span class="set-ic">${ln(e,"gi")}</span><h2>${t}</h2><p>${i}</p></div><div class="set-c">${s}</div></section>`,qp=(n,e,t,i)=>`<label class="sw"><input type="checkbox" name="${n}" ${i?"checked":""}><span class="sw-t" aria-hidden="true"><i></i></span><span class="sw-x"><b>${e}</b><small>${t}</small></span></label>`;async function DE(){let n=Dt||{},e=n.prefs||{},t=n.signature||{},i=t.name||n.name||"",s=t.function||n.function||"";Ce.innerHTML=yn("Konto, Benachrichtigungen und Sicherheit","Einstellungen",`<span class="chipd">${ln("lock","gi")}${n.owner?"Inhaber":"Mitglied"}</span>`)+`<nav class="set-ix" aria-label="Abschnitte">${[["s-profil","Profil"],["s-demo","Demo-Modus"],["s-look","Darstellung"],["s-mail","Benachrichtigungen"],["s-sig","Signatur"],["s-sec","Sicherheit"]].map(([l,c])=>`<a href="#einstellungen" data-jump="${l}">${c}</a>`).join("")}</nav><div class="set">`+_a("s-profil","users","Profil",`So erscheinen Sie im Dashboard und in der Mitgliederliste.${n.owner?" Name und Funktion \xE4ndern Sie unter Mitglieder.":" \xC4ndern kann das der Gr\xFCnder unter Mitglieder."}`,`<div class="prof">${fr(n,"av-xl")}<div class="kv"><span>Name</span><b>${J(n.name||"\u2013")}</b><span>Funktion</span><b>${J(n.function||"\u2013")}</b><span>E-Mail</span><b>${J(n.email||"\u2013")}</b><span>Rolle</span><b>${n.owner?"Inhaber, verwaltet das Team":"Mitglied"}</b></div></div><div class="acts"><a class="btn btn--w btn--s" href="#team/mitglieder">${ln("users","gi")}Zu den Mitgliedern</a></div>`)+_a("s-demo","eye","Demo-Modus","Zeigt in jedem Bereich Beispieldaten: Besucher, Checks, Nachrichten, Blog, Kunden, Finanzen, Dokumente, Team. Ihre echten Daten bleiben unber\xFChrt, und was Sie im Demo-Modus anlegen oder \xE4ndern, wird nicht gespeichert. Gilt nur in diesem Browser.",Qi?'<p class="note">Sie sehen gerade den offenen Vorschau-Link. Er zeigt immer Beispieldaten.</p><div class="acts"><a class="btn btn--w btn--s" href="./">Echtes Dashboard \xF6ffnen</a></div>':`<form class="sws" id="demoSw">${qp("demo","Beispieldaten anzeigen",Rr?"Aktiv. Ausschalten zeigt wieder Ihre echten Daten.":"Aus. Sie sehen Ihre echten Daten.",Rr)}</form>`)+_a("s-look","layers","Darstellung","Farben f\xFCr Kennzahlen, Diagramme und Status. Das Grundger\xFCst bleibt schwarz-weiss. Gilt sofort, gespeichert in diesem Browser.",`<div class="look">${cf()}</div>`)+_a("s-mail","bell","Benachrichtigungen",`Mails gehen an ${J(n.email||"Ihre Login-Adresse")}. \xC4nderungen gelten sofort.`,`<form class="sws" id="prefs">${qp("notify_messages","Neue Nachricht","Wenn jemand das Kontaktformular sendet.",e.notify_messages!==!1)}${qp("notify_applications","Neue Bewerbung","Wenn eine Bewerbung \xFCber die Karriere-Seite eingeht.",e.notify_applications!==!1)}</form>`)+_a("s-sig","mail","Signatur f\xFCr Antworten","Steht unter jeder Antwort, die Sie aus dem Dashboard senden. Absender ist immer team@noxsecure.com, Antworten der Kunden kommen an Ihre Login-Adresse.",`<form class="form sigf" id="sigf" novalidate><div class="two-f"><label>Name<input name="name" maxlength="80" value="${J(i)}" required></label><label>Funktion<input name="function" maxlength="80" value="${J(s)}" required></label></div><div class="sig-wrap"><span class="note">Vorschau</span><div id="sigPv">${Cv(i,s)}</div></div><p class="form-msg" hidden></p><div class="acts"><button class="btn btn--p" type="submit" data-metal>Signatur speichern</button></div></form>`)+_a("s-sec","lock","Sicherheit","Die Anmeldung gilt 30 Tage pro Ger\xE4t. Ist ein Ger\xE4t verloren oder fremd, melden Sie hier alle Ger\xE4te auf einmal ab.",`<div class="sec-l"><div class="sec-i"><div><b>Dieses Ger\xE4t</b><small>Abmelden und zur\xFCck zur Website.</small></div><button class="btn btn--g btn--s" id="logout">${Pe("out")}Abmelden</button></div><div class="sec-i"><div><b>Alle Ger\xE4te</b><small>Beendet jede Sitzung mit ${J(n.email||"dieser Adresse")}, auch diese.</small></div><button class="btn btn--w btn--s btn--d" id="logoutAll">${Pe("x")}Alle Ger\xE4te abmelden</button></div><div class="sec-i"><div><b>Website</b><small>noxsecure.com in diesem Fenster \xF6ffnen.</small></div><a class="btn btn--w btn--s" href="../">${ln("globe","gi")}Zur Website</a></div></div>`)+"</div>",df(Ce),K("#demoSw")?.addEventListener("change",l=>{xh(l.target.checked),location.hash="einstellungen",location.reload()}),pr("[data-jump]",Ce).forEach(l=>l.onclick=c=>{c.preventDefault(),K("#"+l.dataset.jump)?.scrollIntoView({behavior:"smooth",block:"start"})}),K("#logout").onclick=AE;let r=K("#logoutAll");r.onclick=async()=>{if(!r.dataset.sure){r.dataset.sure="1",r.classList.add("sure"),r.innerHTML=`${Pe("x")}Wirklich alle abmelden?`,setTimeout(()=>{r.isConnected&&r.dataset.sure&&(delete r.dataset.sure,r.classList.remove("sure"),r.innerHTML=`${Pe("x")}Alle Ger\xE4te abmelden`)},4e3);return}r.disabled=!0;try{await et("logout_all");try{localStorage.removeItem("nox-session")}catch{}location.href="../#login"}catch{r.disabled=!1,Ft("Das hat nicht geklappt")}};let a=K("#prefs");a.addEventListener("change",async l=>{let c=l.target;if(!c.name)return;let h={notify_messages:a.notify_messages.checked,notify_applications:a.notify_applications.checked};try{await et("me_save",{prefs:h}),Dt={...Dt,prefs:h},Ft(c.checked?"Benachrichtigung an":"Benachrichtigung aus")}catch{c.checked=!c.checked,Ft("Speichern hat nicht geklappt")}});let o=K("#sigf"),d=(l,c)=>{let h=K(".form-msg",o);h.textContent=l,h.hidden=!l,h.classList.toggle("bad",!!c)};o.addEventListener("input",()=>{K("#sigPv").innerHTML=Cv(o.name.value.trim(),o.function.value.trim()),d("")}),o.addEventListener("submit",async l=>{l.preventDefault();let c={name:o.name.value.trim(),function:o.function.value.trim()};if(!c.name||!c.function){d("Bitte Name und Funktion ausf\xFCllen.",!0);return}let h=K("button[type=submit]",o);h.disabled=!0;try{await et("me_save",{signature:c}),Dt={...Dt,signature:c},Ft("Signatur gespeichert")}catch{d("Speichern hat nicht geklappt. Bitte nochmals versuchen.",!0)}h.disabled=!1})}var _n=null;async function Dv(){Ce.innerHTML=yn(`Live \xB7 ${kE()}`,"\xDCbersicht",`<div class="seg" id="ovr"><button data-d="7" class="on">7 Tage</button><button data-d="30">30 Tage</button><button data-d="90">90 Tage</button></div><span class="chipd">${Pe("cal")}<span id="ovRange"></span></span>`)+'<div class="g" id="ov"><div class="c3 col" id="ovL"></div><div class="c6" id="ovG"></div><div class="c3 col" id="ovR"></div><div class="c8" id="ovC"></div><div class="c4" id="ovA"></div><div class="c4" id="ov1"></div><div class="c4" id="ov2"></div><div class="c4" id="ov3"></div></div>',_n||(_n=document.createElement("section"),_n.className="t gt",_n.innerHTML=`<header class="t-h"><span class="t-l">${Ei("globe")}Besucher nach Land</span><span class="live"><i></i>Live</span></header><div class="g-hd"><div class="big" id="gBig">\u2013</div><div class="sub">Seitenaufrufe aus <span id="gN">0</span> L\xE4ndern \xB7 30 Tage</div></div><div class="g-host" data-g="host"></div><div class="g-tip" data-g="tip"></div><div class="g-chip" data-g="chip"></div><div class="g-state" data-g="state">Weltkugel wird geladen \u2026</div><div class="g-leg"><div class="cl" id="gTop"></div><div class="sc">wenige<i></i>viele</div></div>`,pv(_n,{base:"../",full:!0,accent:"#0b0d0e",name:t=>Ev(t.id)||t.properties.n,chip:t=>`<span>${J(t)}</span>`}),new MutationObserver(()=>{_n.dataset.state==="nogl"&&(K("[data-g=state]",_n).textContent="Die Weltkugel braucht WebGL. In diesem Browser ist es ausgeschaltet.")}).observe(_n,{attributes:!0,attributeFilter:["data-state"]})),K("#ovG").appendChild(_n);let n=7,e=async()=>{let t=new Date;t.setDate(t.getDate()-n+1),K("#ovRange").textContent=`${t.toLocaleDateString("de-CH",{day:"numeric",month:"short"})} \u2013 ${new Date().toLocaleDateString("de-CH",{day:"numeric",month:"short"})}`;let i,s;try{[i,s]=await Promise.all([et("overview"),et("traffic",{days:Math.max(n*2,30)})])}catch(M){K("#ovL").innerHTML=`<section class="t">${Vn(M)}</section>`;return}if(zt!=="uebersicht")return;let r=i.kpi;Oo(r);let a=s.series||[],o=a.slice(-n),d=a.slice(-2*n,-n),l=(M,R)=>M.reduce((P,y)=>P+(y[R]||0),0),c=n===7?r.views_7d:l(o,"views"),h=n===7?r.views_prev_7d:l(d,"views"),u=n===7?r.visitors_7d:l(o,"visitors"),m=n===7?r.visitors_prev_7d:l(d,"visitors"),v=r.checks_7d?r.leads_7d/r.checks_7d*100:0;K("#ovL").innerHTML=Rn("Besucher heute","user",`<div class="big">${Fe(r.visitors_today)}</div><div class="spk" style="height:46px;margin-top:18px"></div><div class="pair"><div><b>${Fe(r.views_today)}</b><span>Seitenaufrufe heute</span></div><div><b>${ur(u,m)}</b><span>Besucher gg\xFC. Vorperiode</span></div></div>`,{go:"website/besucher"})+Rn(`Seitenaufrufe \xB7 ${n} Tage`,"eye",`<div class="big">${Fe(c)}</div><div class="spk2" style="height:46px;margin-top:18px"></div><div class="pair"><div><b>${Fe(u)}</b><span>Besucher</span></div><div><b>${ur(c,h)}</b><span>gg\xFC. Vorperiode</span></div></div>`,{go:"website/besucher"}),ml(K(".spk",K("#ovL")),a.slice(-30).map(M=>M.visitors),1),ml(K(".spk2",K("#ovL")),a.slice(-30).map(M=>M.views),Math.min(n,30)),K("#ovR").innerHTML=Rn("Schnell-Checks \xB7 7 Tage","shield",`<div class="big">${Fe(r.checks_7d)}</div><div style="margin-top:22px">${es(r.checks_7d?r.leads_7d/r.checks_7d:0)}</div><div class="sub" style="margin-top:6px">Anteil mit E-Mail</div><div class="pair"><div><b>${Fe(r.leads_7d)}</b><span>davon Leads</span></div><div><b>${ur(r.checks_7d,r.checks_prev_7d)}</b><span>gg\xFC. Vorwoche</span></div></div>`,{go:"kunden/checks"})+Rn("Lead-Quote \xB7 7 Tage","bolt",`<div class="gaugeh"><div><b>${Fe(r.checks_7d)}</b><span>Checks</span></div><div><b>${Fe(r.leads_7d)}</b><span>Leads</span></div></div><div class="gauge">${am(v/100)}<div class="gv"><div class="big">${qi(v)}<sup>%</sup></div></div></div><div class="pair" style="padding-top:10px"><div><span>Leads gg\xFC. Vorwoche</span></div><div>${ur(r.leads_7d,r.leads_prev_7d)}</div></div>`,{go:"kunden/checks"});let g=(i.countries||[]).filter(M=>M.country),p=g.reduce((M,R)=>M+R.views,0),f=Math.max(1,...g.map(M=>M.views));K("#gBig",_n).textContent=Fe(p),K("#gN",_n).textContent=g.length,K("#gTop",_n).innerHTML=g.length?g.slice(0,4).map(M=>`<div><span>${J(Ev(M.country))}</span><em>${qi(M.views/p*100,0)} %</em></div>`).join(""):"<div><em>Noch keine Besucher erfasst</em></div>";let x=new Map(g.map(M=>[M.country,Math.sqrt(M.views/f)]));_n.__globe?_n.__globe.setMarks(x):_n.__pendingMarks=x,K("#ovC").innerHTML=`<section class="t"><header class="t-h"><span class="t-l">${Ei("bars")}Seitenaufrufe und Besucher \xB7 30 Tage</span><a class="t-go" href="#website/besucher" aria-label="Webseite \xF6ffnen">${Pe("arrow")}</a></header><div class="chead"><div><div class="big">${Fe(l(a.slice(-30),"views"))}</div><div class="sub" style="margin-top:6px">Seitenaufrufe in 30 Tagen \xB7 die letzten 7 Tage dunkel</div></div><div class="legend"><span><i></i>Seitenaufrufe</span><span><i class="o"></i>Besucher (Linie)</span></div></div><div id="ovChart" style="margin-top:18px"></div></section>`,a.length?fl(K("#ovChart"),a.slice(-30),{hi:7,h:300}):K("#ovChart").innerHTML=Ut("Noch keine Seitenaufrufe.","Sobald jemand die Website besucht, erscheint hier der Verlauf.");let b={check:"shield",lead:"bolt",message:"mail",application:"cap",post:"doc"},_=i.activity||[];K("#ovA").innerHTML=`<section class="t" style="height:100%"><header class="t-h"><span class="t-l">${Ei("bolt")}Live-Aktivit\xE4t</span><span class="live"><i></i>aktualisiert ${new Date().toLocaleTimeString("de-CH",{hour:"2-digit",minute:"2-digit"})}</span></header><div class="feed">${_.length?_.slice(0,8).map(M=>`<div class="ev" data-q="${J(M.title+" "+M.sub)}"><span class="ic">${Pe(b[M.type]||"bolt")}</span><div><b>${J(M.title)}</b><span>${J(M.sub)}</span></div><time>${ks(M.at)}</time></div>`).join(""):Ut("Noch nichts passiert.","Checks, Leads, Nachrichten und Bewerbungen erscheinen hier, sobald sie eingehen.")}</div></section>`;let E=r.next_post;K("#ov1").innerHTML=Rn("N\xE4chster Artikel","doc",E?`<div class="mid" style="font-size:22px;line-height:1.2">${J(E.title)}</div><div class="pair"><div><b>${Xi(E.publish_at)}</b><span>geht automatisch online</span></div><div><b>${Fe(r.posts_scheduled)}</b><span>Artikel geplant</span></div></div>`:Ut("Kein Artikel geplant.","Der Wochenauftrag f\xFCllt den Plan jeden Sonntag auf."),{go:"website/blog"}),K("#ov2").innerHTML=Rn("Nachrichten","mail",`<div class="big">${Fe(r.messages_open)}</div><div class="sub" style="margin-top:8px">${r.messages_open?"Nachrichten im Posteingang":"Keine Nachrichten"}</div>`,{go:"kunden/nachrichten"}),K("#ov3").innerHTML=Rn("Neue Bewerbungen","cap",`<div class="big">${Fe(r.applications_new)}</div><div class="sub" style="margin-top:8px">${r.applications_new?"warten auf eine Antwort":"Keine neuen Bewerbungen"}</div>`,{go:"team/bewerbungen"})};K("#ovr").addEventListener("click",t=>{let i=t.target.closest("button");if(!i)return;pr("#ovr button").forEach(r=>r.classList.toggle("on",r===i)),n=+i.dataset.d;let s=Fp(Ce);zp(1400,{charts:!0}),e().then(()=>Up(Ce,s))}),await e()}var Hd=[["T",1,"Heute"],["W",7,"7 Tage"],["M",30,"30 Tage"],["Q",90,"90 Tage"],["J",365,"12 Monate"]];async function IE(){Ce.innerHTML=yn("Website \xB7 ohne Cookies gez\xE4hlt","Besucher",`<span class="chipd">${Pe("cal")}<span id="wRange"></span></span>`)+'<div class="ld">Daten werden geladen \u2026</div>';let n,e;try{[n,e]=await Promise.all([et("traffic",{days:365}),et("checks")])}catch(x){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(x)}</section>`;return}if(zt!=="website/besucher")return;let t=n.series||[],i=new Map(t.map(x=>[x.day,{...x,checks:0,leads:0}]));for(let x of e.checks||[]){let b=wa(new Date(x.created_at)),_=i.get(b);_&&(_.checks++,x.lead_email&&_.leads++)}let s=[...i.values()],r={views:["Seitenaufrufe","eye"],visitors:["Besucher","user"],checks:["Schnell-Checks","shield"],leads:["Leads","bolt"]},a={pages:["Seiten","doc"],refs:["Herkunft","link"],devices:["Ger\xE4te","device"],funnel:["Trichter","filter"]},o="views",d=30,l="bars",c=null,h=null,u="",m=(x,b)=>x.reduce((_,E)=>_+(E[b]||0),0);Ce.innerHTML=yn("Website \xB7 ohne Cookies gez\xE4hlt","Besucher",`<span class="chipd">${Pe("cal")}<span id="wRange"></span></span>`)+'<div class="an"><aside class="side"><div class="seg" id="wMode"><button class="on" data-m="v">Verlauf</button><button data-m="b">Quellen</button></div><div class="mlist" id="wList"></div></aside><div class="ctr" id="wCtr"></div><aside class="figs" id="wFigs"></aside></div><section class="dtab" id="wTab"></section>';let v=()=>{let x=c?"b":"v";pr("#wMode button").forEach(b=>b.classList.toggle("on",b.dataset.m===x)),K("#wList").innerHTML=`<h4>Verkehr</h4>${["views","visitors"].map(b=>`<button data-k="${b}" class="${!c&&o===b?"on":""}">${r[b][0]}</button>`).join("")}<hr><h4>Wirkung</h4>${["checks","leads"].map(b=>`<button data-k="${b}" class="${!c&&o===b?"on":""}">${r[b][0]}</button>`).join("")}<hr><h4>Aufschl\xFCsselung</h4>${Object.keys(a).map(b=>`<button data-b="${b}" class="${c===b?"on":""}">${a[b][0]}</button>`).join("")}`},g=()=>{let x=new Date;x.setDate(x.getDate()-d+1),K("#wRange").textContent=d===1?"Heute":`${x.toLocaleDateString("de-CH",{day:"numeric",month:"short",year:d>90?"numeric":void 0})} \u2013 heute`},p=()=>{let x=(_,E=0)=>s.slice(s.length-_-E,s.length-E),b=[["Heute",1],["Letzte 7 Tage",7],["Letzte 30 Tage",30],["Letzte 90 Tage",90]];K("#wFigs").innerHTML=b.map(([_,E])=>{let M=m(x(E),o),R=m(x(E,E),o);return`<div class="fig"><span>${_}</span><div class="mid">${Fe(M)} ${ur(M,R)}</div></div>`}).join("")+`<div class="fig"><span>${r[o][0]} pro Tag (30 T.)</span><div class="mid">${qi(m(x(30),o)/30,1)}</div></div>`},f=async()=>{if(g(),c){if(u!==`${c}:${d}`)try{h=await et("traffic",{days:Math.max(d,1)}),u=`${c}:${d}`}catch(M){K("#wCtr").innerHTML=Vn(M);return}let x=c==="pages"?(h.pages||[]).map(M=>[M.path,M.views]):c==="refs"?(h.refs||[]).map(M=>[M.host||"Direkt",M.views]):c==="devices"?(h.devices||[]).map(M=>[{desktop:"Computer",mobile:"Handy",tablet:"Tablet"}[M.device]||M.device,M.views]):null,b=x?x.reduce((M,R)=>M+R[1],0):0,_=x?Math.max(1,...x.map(M=>M[1])):1,E;if(c==="funnel"){let M=h.funnel||{visitors:0,checks:0,leads:0},R=[["Besucher",M.visitors,""],["Schnell-Check",M.checks,M.visitors?`${qi(M.checks/M.visitors*100)} % der Besucher`:""],["Lead (E-Mail)",M.leads,M.checks?`${qi(M.leads/M.checks*100)} % der Checks`:""]];E=M.visitors?`<div class="fun" style="margin-top:8px">${R.map(([P,y,w])=>`<div class="st"><div>${P}<small>${w}</small></div><div class="b"><i style="width:${y/Math.max(1,M.visitors)*100}%"></i></div><em>${Fe(y)}</em></div>`).join("")}</div>`:Ut("Noch keine Daten.","Der Trichter f\xFCllt sich mit den ersten Besuchen.")}else E=x&&x.length?`<div class="rows">${x.map(([M,R])=>`<div class="row" data-q="${J(M)}"><span>${J(M)}</span><span>${Fe(R)}<em>${qi(R/b*100,0)} %</em></span><div class="bar"><i style="width:${R/_*100}%"></i></div></div>`).join("")}</div>`:Ut("Noch keine Daten in diesem Zeitraum.");K("#wCtr").innerHTML=`<h2>${a[c][0]}</h2><div class="rule"></div><div class="tools"><span class="sub">${d===1?"Heute":`Letzte ${Hd.find(M=>M[1]===d)[2]}`}</span><div class="seg sm" id="wPer">${Hd.map(([M,R])=>`<button data-p="${R}" class="${R===d?"on":""}" title="${Hd.find(P=>P[1]===R)[2]}">${M}</button>`).join("")}</div></div>${E}`,K("#wTab").innerHTML="",K("#wTab").hidden=!0}else{let x=s.slice(-Math.max(d,7));K("#wCtr").innerHTML=`<h2>${r[o][0]}</h2><div class="rule"></div><div class="tools"><div class="ibs"><button class="ib ${l==="bars"?"on":""}" data-t="bars" title="Balken" aria-label="Balken">${Pe("bars")}</button><button class="ib ${l==="line"?"on":""}" data-t="line" title="Linie" aria-label="Linie">${Pe("line")}</button></div><div class="seg sm" id="wPer">${Hd.map(([y,w,k])=>`<button data-p="${w}" class="${w===d?"on":""}" title="${k}">${y}</button>`).join("")}</div></div><div id="wChart"></div><div class="legend" style="margin-top:12px"><span><i></i>${r[o][0]}</span>${o==="views"?'<span><i class="o"></i>Besucher</span>':o==="checks"?'<span><i class="o"></i>Leads</span>':""}<span><i class="l"></i>fr\xFChere Tage</span></div>`;let b=o==="views"?"visitors":o==="checks"?"leads":null;m(x,o)||b&&m(x,b)?fl(K("#wChart"),x,{hi:Math.min(7,x.length),h:300,type:l,key:o,line:b,labels:{views:"Seitenaufrufe",visitors:"Besucher",checks:"Checks",leads:"Leads"}}):K("#wChart").innerHTML=`<div style="height:300px;display:grid;place-items:center">${Ut("Noch keine Daten in diesem Zeitraum.","Der Z\xE4hler l\xE4uft seit dem Start des Dashboards.")}</div>`;let _=Math.max(d,7),E=s.slice(-_),M=Math.max(1,Math.ceil(_/7)),R=[];for(let y=0;y<E.length;y+=M)R.push(E.slice(y,y+M));let P=y=>M===1?new Date(y[0].day+"T00:00:00").toLocaleDateString("de-CH",{weekday:"short",day:"numeric",month:"short"}):`${new Date(y[0].day+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"})} \u2013 ${new Date(y.at(-1).day+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"})}`;K("#wTab").hidden=!1,K("#wTab").innerHTML=`<div class="chead"><h3>Diagrammdaten</h3><span class="sub">${M===1?"pro Tag":`je ${M} Tage`}</span></div><div class="rule"></div><div class="scroll"><table class="tbl"><thead><tr><th></th>${R.map(y=>`<th class="r">${P(y)}</th>`).join("")}</tr></thead><tbody>${Object.keys(r).map(y=>`<tr><td class="w">${r[y][0]}</td>${R.map(w=>`<td class="r">${Fe(m(w,y))}</td>`).join("")}</tr>`).join("")}<tr><td class="w">Lead-Quote</td>${R.map(y=>{let w=m(y,"checks");return`<td class="r">${w?qi(m(y,"leads")/w*100)+" %":"\u2013"}</td>`}).join("")}</tr></tbody></table></div>`}p()};K("#wMode").addEventListener("click",x=>{let b=x.target.closest("button");b&&(c=b.dataset.m==="b"?c||"pages":null,v(),f())}),K("#wList").addEventListener("click",x=>{let b=x.target.closest("button");b&&(b.dataset.k?(o=b.dataset.k,c=null):c=b.dataset.b,v(),f())}),K("#wCtr").addEventListener("click",x=>{let b=x.target.closest("[data-p]"),_=x.target.closest("[data-t]");b&&(d=+b.dataset.p,f()),_&&(l=_.dataset.t,f())}),v(),f()}var Rv=n=>n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70),Iv=n=>(n||"").replace(/[#>*_`\[\]()!-]/g," ").split(/\s+/).filter(Boolean).length;function NE(n){let e=s=>J(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/`(.+?)`/g,"<code>$1</code>").replace(/\[(.+?)\]\((.+?)\)/g,(r,a,o)=>`<a href="${/^(https?:|\/|#)/.test(o.replace(/&amp;/g,"&"))?o:"#"}" target="_blank" rel="noopener">${a}</a>`),t=[],i=null;for(let s of(n||"").split(/\n/)){let r=s.trimEnd(),a=r.match(/^\s*(?:[-*]|\d+\.)\s+(.*)/);if(a){let d=/^\s*\d+\./.test(r)?"ol":"ul";(!i||i.t!==d)&&(i&&t.push(`</${i.t}>`),i={t:d},t.push(`<${d}>`)),t.push(`<li>${e(a[1])}</li>`);continue}i&&(t.push(`</${i.t}>`),i=null);let o=r.match(/^(#{1,3})\s+(.*)/);o?t.push(`<h${o[1].length}>${e(o[2])}</h${o[1].length}>`):r.trim()&&t.push(`<p>${e(r)}</p>`)}return i&&t.push(`</${i.t}>`),t.join("")}function FE(n){let e=((n.keywords||[])[0]||"").toLowerCase().trim(),t=n.body_md||"",i=(n.title||"").toLowerCase(),s=[...t.matchAll(/^#{2,3}\s+(.*)$/gm)].map(l=>l[1].toLowerCase()),r=(t.split(/\n\s*\n/).find(l=>l.trim()&&!/^#/.test(l.trim()))||"").toLowerCase(),a=Iv(t),o=(n.title||"").length,d=(n.description||"").length;return[[o>=30&&o<=60,`Titel 30\u201360 Zeichen (${o})`],[d>=120&&d<=160,`Beschreibung 120\u2013160 Zeichen (${d})`],[!!e,"Hauptkeyword gesetzt"],[!!e&&i.includes(e),"Keyword im Titel"],[!!e&&s.some(l=>l.includes(e)),"Keyword in einer Zwischen\xFCberschrift"],[!!e&&r.includes(e),"Keyword im ersten Absatz"],[s.length>=2,`Mindestens zwei Zwischen\xFCberschriften (${s.length})`],[a>=800,`Mindestens 800 W\xF6rter (${a})`],[!!n.image_url&&!!(n.image_alt||"").trim(),"Bild mit Alt-Text"],[/\]\((\/|#|https?:\/\/(www\.)?noxsecure\.com)/.test(t),"Interner Link zu noxsecure.com"],[!!n.slug&&n.slug.length<=60&&/^[a-z0-9-]+$/.test(n.slug),"Kurzer, sauberer Slug"]]}var UE=n=>{let e=(n.title||"").length,t=(n.description||"").length,i=[e>=30&&e<=60,t>=120&&t<=160,!!n.image_url&&!!n.image_alt,!!(n.keywords||[]).length,(n.slug||"").length<=60];return i.filter(Boolean).length/i.length},Pv=n=>n.status==="paused"?["Pausiert","pa","d"]:n.status==="draft"?["Entwurf","pa","d"]:Date.parse(n.publish_at)<=Date.now()?["Online","pub",""]:["Geplant","","p"];async function zE(){Ce.innerHTML=yn("Blog \xB7 t\xE4glich 07:30 Uhr","Blog",`<a class="btn btn--p" href="#website/blog/neu" data-metal>${Pe("plus")}Neuer Artikel</a>`)+'<div class="ld">Artikel werden geladen \u2026</div>';let n;try{n=await et("posts")}catch(p){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(p)}</section>`;return}if(zt!=="website/blog")return;let e=(n.posts||[]).sort((p,f)=>Date.parse(p.publish_at)-Date.parse(f.publish_at)),t=Date.now(),i=e.filter(p=>p.status==="scheduled"&&Date.parse(p.publish_at)>t),s=e.filter(p=>p.status==="scheduled"&&Date.parse(p.publish_at)<=t),r=i[0],a=i.at(-1),o=a?Math.ceil((Date.parse(a.publish_at)-t)/864e5):0,d=new Date;d.setHours(0,0,0,0),d.setDate(d.getDate()-2);let l=14,c=Array.from({length:l},(p,f)=>{let x=new Date(d);return x.setDate(x.getDate()+f),x}),h=p=>Math.floor((Date.parse(p.publish_at)-d.getTime())/864e5),u=e.filter(p=>h(p)>=0&&h(p)<l),m=new Map,v=u.map(p=>{let f=h(p),x=(m.get(f)||0)+1;m.set(f,x);let[b,_]=Pv(p);return`<button class="tl-bar ${_}" style="grid-column:${f+1};grid-row:${x}" data-id="${J(p.id)}" title="${J(p.title)} \xB7 ${b} \xB7 ${Xi(p.publish_at)}"><span>${J(p.title)}</span></button>`}).join("")+c.map((p,f)=>f>=2&&!m.has(f)?`<a class="tl-bar gap" style="grid-column:${f+1};grid-row:1" href="#website/blog/neu?d=${wa(p)}">+ planen</a>`:"").join(""),g=(t-d.getTime())/(l*864e5)*100;Ce.innerHTML=yn("Blog \xB7 t\xE4glich 07:30 Uhr","Blog",`<a class="btn btn--p" href="#website/blog/neu" data-metal>${Pe("plus")}Neuer Artikel</a>`)+`<div class="g">${Rn("Geplant","cal",`<div class="big">${Fe(i.length)}</div><div class="pair"><div><b>${o?`${o} Tage`:"\u2013"}</b><span>Plan reicht bis</span></div><div><b>${a?qd(a.publish_at):"\u2013"}</b><span>letzter Termin</span></div></div>`,{cls:"c3"})}`+Rn("N\xE4chster Artikel","doc",r?`<div class="mid" style="font-size:20px;line-height:1.25">${J(r.title)}</div><div class="pair"><div><b>${Xi(r.publish_at)}</b><span>automatisch</span></div><div><b>${J(r.category||"")}</b><span>Kategorie</span></div></div>`:Ut("Nichts geplant.","Der Wochenauftrag f\xFCllt den Plan jeden Sonntag auf."),{cls:"c6"})+Rn("Online","globe",`<div class="big">${Fe(s.length)}</div><div class="pair"><div><b>${Fe(e.filter(p=>p.status!=="scheduled").length)}</b><span>pausiert oder Entwurf</span></div><div><a class="sub" href="../blog/" style="text-decoration:underline">Blog ansehen</a></div></div>`,{cls:"c3"})+`<section class="t c12"><header class="t-h"><span class="t-l">${Ei("cal")}Redaktionsplan \xB7 14 Tage</span><div class="legend"><span><i></i>online</span><span><i class="l"></i>geplant</span><span><i class="pa"></i>pausiert</span></div></header><div class="tl-wrap"><div class="tl" style="--n:${l}"><div class="tl-axis">${c.map((p,f)=>`<div class="${f===2?"today":""} ${p.getDay()%6===0?"we":""}"><b>${p.getDate()}</b>${p.toLocaleDateString("de-CH",{weekday:"short",month:f===0||p.getDate()===1?"short":void 0})}</div>`).join("")}</div><div class="tl-body">${v}</div>${g>=0&&g<=100?`<div class="tl-now" style="left:${g}%"></div>`:""}</div></div></section><section class="t c12"><header class="t-h"><span class="t-l">${Ei("table")}Alle Artikel</span><span class="sub">${e.length} insgesamt</span></header>${e.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Ver\xF6ffentlichung</th><th>Titel</th><th>Kategorie</th><th>Status</th><th style="width:160px">SEO (Meta)</th><th></th></tr></thead><tbody>${[...e].reverse().map(p=>{let[f,,x]=Pv(p),b=UE(p);return`<tr class="cl" data-id="${J(p.id)}" data-q="${J(p.title+" "+(p.category||"")+" "+p.slug)}"><td style="white-space:nowrap">${Xi(p.publish_at)}</td><td class="w">${J(p.title)}</td><td>${J(p.category||"\u2013")}</td><td style="white-space:nowrap"><span class="dot ${x}"></span>${f}</td><td>${es(b)}</td><td class="r">${Pe("arrow").replace("<svg",'<svg style="width:14px;height:14px;display:inline"')}</td></tr>`}).join("")}</tbody></table></div>`:Ut("Noch keine Artikel.","Lege einen an oder warte auf den Wochenauftrag.")}</section></div>`}async function BE(n,e){Ce.innerHTML='<div class="ld">Artikel wird geladen \u2026</div>';let t;if(n==="neu"){let g=e?new Date(e+"T07:30:00"):(()=>{let p=new Date;return p.setDate(p.getDate()+1),p.setHours(7,30,0,0),p})();t={id:null,title:"",slug:"",description:"",keywords:[],category:"E-Mail",body_md:"",image_url:"",image_alt:"",publish_at:g.toISOString(),status:"scheduled"}}else{try{t=(await et("post",{id:n})).post}catch(g){Ce.innerHTML=`<section class="t">${Vn(g)}</section>`;return}if(!t){Ce.innerHTML=`<section class="t">${Ut("Artikel nicht gefunden.")}</section>`;return}}if(!zt.startsWith("website/blog/"))return;let i=!!t.slug,s=!1,r=new Date(t.publish_at),a=wa(r),o=`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`;Ce.innerHTML=`<div class="phead" style="padding-bottom:16px"><div><a class="back" href="#website/blog">${Pe("left")}Alle Artikel</a><h1 style="font-size:clamp(30px,3.6vw,46px);margin-top:12px" id="eTitle">${J(t.title)||"Neuer Artikel"}</h1></div><div class="ctrl">${t.id?`<button class="btn btn--w btn--s" id="ePause">${t.status==="paused"?Pe("play")+"Fortsetzen":Pe("pause")+"Pausieren"}</button><button class="btn btn--w btn--s btn--d" id="eDel">${Pe("trash")}L\xF6schen</button>`:""}<button class="btn btn--p" id="eSave" data-metal>Speichern</button></div></div>
  <div class="ed"><form class="t form" id="eForm" novalidate>
    <label><span class="lbl">Titel <span class="cnt" data-c="title"></span></span><input name="title" value="${J(t.title)}" maxlength="120" required placeholder="Worum geht es, in einem klaren Satz?"></label>
    <div class="two"><label>Slug<input name="slug" value="${J(t.slug)}" maxlength="80" placeholder="wird aus dem Titel gebildet"></label><label>Kategorie<select name="category">${wE.map(g=>`<option ${g===t.category?"selected":""}>${g}</option>`).join("")}</select></label></div>
    <label><span class="lbl">Beschreibung f\xFCr Google <span class="cnt" data-c="description"></span></span><textarea name="description" rows="2" maxlength="200" placeholder="120 bis 160 Zeichen, mit dem Hauptkeyword">${J(t.description)}</textarea></label>
    <label>Keywords <span class="note" style="font-weight:400">\xB7 das erste ist das Hauptkeyword, mit Komma trennen</span><input name="keywords" value="${J((t.keywords||[]).join(", "))}" placeholder="DMARC, E-Mail-Sicherheit, KMU"></label>
    <div class="lbl" style="align-items:center"><span style="font-size:12.5px;font-weight:500">Text (Markdown)</span><div class="seg sm" id="eView"><button type="button" data-v="w" class="on">Schreiben</button><button type="button" data-v="s">Geteilt</button><button type="button" data-v="p">Vorschau</button></div></div>
    <div class="two" id="eBody" style="grid-template-columns:1fr"><textarea class="md" name="body_md" spellcheck="true" placeholder="## Zwischen\xFCberschrift&#10;&#10;Text \u2026">${J(t.body_md)}</textarea><div class="pv" id="ePv" hidden></div></div>
  </form>
  <aside class="side-col">
    <section class="t"><header class="t-h"><span class="t-l">${Ei("cal")}Ver\xF6ffentlichung</span></header><div class="form"><div class="two"><label>Datum<input type="date" id="eDate" value="${a}"></label><label>Uhrzeit<input type="time" id="eTime" value="${o}"></label></div><label>Status<select id="eStatus">${[["scheduled","Geplant (geht automatisch online)"],["paused","Pausiert"],["draft","Entwurf"]].map(([g,p])=>`<option value="${g}" ${t.status===g?"selected":""}>${p}</option>`).join("")}</select></label><p class="note" id="eWhen"></p></div></section>
    <section class="t"><header class="t-h"><span class="t-l">${Ei("img")}Titelbild</span></header><label class="img-drop" id="eDrop">${t.image_url?`<img src="${J(t.image_url)}" alt="">`:"<span>Bild hierher ziehen oder klicken<br>JPG, PNG oder WebP, max. 5 MB, 16:9</span>"}<input type="file" accept="image/jpeg,image/png,image/webp"></label><div class="form" style="margin-top:12px"><label>Alt-Text<input id="eAlt" value="${J(t.image_alt)}" placeholder="Was ist auf dem Bild zu sehen?"></label></div></section>
    <section class="t"><header class="t-h"><span class="t-l">${Ei("search")}SEO-Check</span><b id="eScore" style="font-weight:500"></b></header><div id="eTick"></div><div class="seo" id="eSeo" style="margin-top:10px"></div></section>
    <p class="msg" id="eMsg" hidden></p>
  </aside></div>`;let d=K("#eForm"),l=()=>{let g=K("#eDate").value,p=K("#eTime").value||"07:30";return{...t,title:d.title.value.trim(),slug:Rv(d.slug.value||d.title.value),category:d.category.value,description:d.description.value.trim(),keywords:d.keywords.value.split(",").map(f=>f.trim()).filter(Boolean),body_md:d.body_md.value,image_alt:K("#eAlt").value.trim(),publish_at:g?new Date(`${g}T${p}:00`).toISOString():t.publish_at,status:K("#eStatus").value,reading_min:Math.max(1,Math.round(Iv(d.body_md.value)/200))}},c=()=>{let g=l(),p=(_,E,M)=>{let R=K(`[data-c="${_}"]`),P=(g[_]||"").length;R.textContent=`${P} / ${E}\u2013${M}`,R.className=`cnt ${P>=E&&P<=M?"ok":P?"bad":""}`};p("title",30,60),p("description",120,160),K("#eTitle").textContent=g.title||"Neuer Artikel";let f=FE(g),x=f.filter(_=>_[0]).length;K("#eScore").textContent=`${Math.round(x/f.length*100)} %`,K("#eTick").innerHTML=es(x/f.length),K("#eSeo").innerHTML=f.map(([_,E])=>`<div class="${_?"":"no"}">${Pe(_?"check":"x")}<span>${J(E)}</span></div>`).join("");let b=new Date(g.publish_at);K("#eWhen").textContent=g.status==="scheduled"?b>new Date?`Geht am ${b.toLocaleString("de-CH",{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})} online.`:"Ist online (Zeitpunkt liegt in der Vergangenheit).":g.status==="paused"?"Pausiert: geht nicht online, bis du fortsetzt.":"Entwurf: nur hier sichtbar.",K("#ePv").hidden||(K("#ePv").innerHTML=(t.image_url?`<img class="cover" src="${J(t.image_url)}" alt="">`:"")+`<h1>${J(g.title)}</h1>`+NE(g.body_md))};d.addEventListener("input",g=>{s=!0,g.target.name==="slug"&&(i=!0),g.target.name==="title"&&!i&&(d.slug.value=Rv(d.title.value)),c()}),["eDate","eTime","eStatus","eAlt"].forEach(g=>K("#"+g).addEventListener("input",()=>{s=!0,c()})),K("#eView").addEventListener("click",g=>{let p=g.target.closest("button");if(!p)return;pr("#eView button").forEach(x=>x.classList.toggle("on",x===p));let f=p.dataset.v;d.body_md.hidden=f==="p",K("#ePv").hidden=f==="w",K("#eBody").style.gridTemplateColumns=f==="s"?"":"1fr",c()});let h=K("#eDrop"),u=K("input",h),m=async g=>{if(!g)return;if(!/^image\/(jpeg|png|webp)$/.test(g.type))return v("Nur JPG, PNG oder WebP.",!0);if(g.size>5*1024*1024)return v("Das Bild ist gr\xF6sser als 5 MB.",!0);h.innerHTML="<span>Wird hochgeladen \u2026</span>",h.appendChild(u);let p=await new Promise(f=>{let x=new FileReader;x.onload=()=>f(String(x.result).split(",")[1]),x.readAsDataURL(g)});try{let f=await et("upload_image",{filename:g.name,content_type:g.type,base64:p});t.image_url=f.url,s=!0,h.innerHTML=`<img src="${J(f.url)}" alt="">`,h.appendChild(u),K("#eAlt").value||K("#eAlt").focus(),c()}catch{h.innerHTML="<span>Hochladen fehlgeschlagen. Nochmals versuchen.</span>",h.appendChild(u)}};u.addEventListener("change",()=>m(u.files[0])),h.addEventListener("dragover",g=>{g.preventDefault(),h.classList.add("over")}),h.addEventListener("dragleave",()=>h.classList.remove("over")),h.addEventListener("drop",g=>{g.preventDefault(),h.classList.remove("over"),m(g.dataTransfer.files[0])});let v=(g,p=!1)=>{let f=K("#eMsg");f.textContent=g,f.hidden=!1,f.classList.toggle("bad",p)};K("#eSave").addEventListener("click",async()=>{let g=l();if(g.title.length<5)return d.title.focus(),v("Bitte einen Titel setzen.",!0);if(!g.body_md.trim()&&g.status==="scheduled")return v("Ein geplanter Artikel braucht Text.",!0);K("#eSave").disabled=!0;try{let p=await et("save_post",{post:g});s=!1,Ft("Gespeichert"),!t.id&&p.post?.id&&(history.replaceState(null,"",`#website/blog/${p.post.id}`),zt=`blog/${p.post.id}`),t={...g,...p.post||{}},c()}catch(p){v(p.code==="invalid"?"Der Slug ist schon vergeben oder ein Feld ist ung\xFCltig.":"Speichern hat nicht geklappt.",!0)}finally{K("#eSave").disabled=!1}}),K("#ePause")?.addEventListener("click",async()=>{let g=t.status==="paused"?"scheduled":"paused";try{await et("set_post_status",{id:t.id,status:g}),t.status=g,K("#eStatus").value=g,K("#ePause").innerHTML=g==="paused"?Pe("play")+"Fortsetzen":Pe("pause")+"Pausieren",Ft(g==="paused"?"Pausiert":"Wieder geplant"),c()}catch{v("Das hat nicht geklappt.",!0)}}),K("#eDel")?.addEventListener("click",async g=>{let p=g.currentTarget;if(!p.dataset.sure){p.dataset.sure="1",p.innerHTML=`${Pe("trash")}Wirklich l\xF6schen?`,setTimeout(()=>{p.isConnected&&(delete p.dataset.sure,p.innerHTML=`${Pe("trash")}L\xF6schen`)},4e3);return}try{await et("delete_post",{id:t.id}),Ft("Gel\xF6scht"),location.hash="website/blog"}catch{v("L\xF6schen hat nicht geklappt.",!0)}}),addEventListener("beforeunload",g=>{s&&zt.startsWith("website/blog/")&&g.preventDefault()}),c()}async function OE(){Ce.innerHTML=yn("Schnell-Checks auf noxsecure.com","Checks & Leads")+'<div class="ld">Checks werden geladen \u2026</div>';let n;try{n=await et("checks")}catch(l){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(l)}</section>`;return}if(zt!=="kunden/checks")return;let e=[...n.checks||[]].sort((l,c)=>Date.parse(c.created_at)-Date.parse(l.created_at)),t=Date.now(),i=e.filter(l=>t-Date.parse(l.created_at)<30*864e5),s=e.filter(l=>l.lead_email),r=new Map;for(let l=29;l>=0;l--){let c=new Date;c.setDate(c.getDate()-l),r.set(wa(c),{day:wa(c),checks:0,leads:0})}for(let l of i){let c=r.get(wa(new Date(l.created_at)));c&&(c.checks++,l.lead_email&&c.leads++)}let a=e.length?e.reduce((l,c)=>l+(c.score||0),0)/e.length:0,o=i.filter(l=>l.lead_email).length;Ce.innerHTML=yn("Schnell-Checks auf noxsecure.com","Checks & Leads",`<span class="chipd">${Pe("cal")}Letzte 30 Tage</span>`)+`<section class="t" style="padding:28px 26px 24px"><div class="chead"><div class="legend"><span><i></i>Checks</span><span><i class="o"></i>Leads (Linie)</span></div><div class="seg sm"><button class="on">30 Tage</button></div></div><div class="hero-n" style="margin-top:6px">${Fe(i.length)}</div><div class="hero-l">Schnell-Checks \xB7 davon ${Fe(o)} mit E-Mail (${i.length?qi(o/i.length*100):"0,0"} %)</div><div id="cChart" style="margin-top:24px"></div></section><div class="g" style="margin-top:var(--gap)">${Rn("Leads insgesamt","bolt",`<div class="big">${Fe(s.length)}</div><div style="margin-top:auto;padding-top:22px">${es(e.length?s.length/e.length:0)}</div><div class="pair" style="padding-top:8px"><div><span>Anteil aller Checks</span></div><div><b>${e.length?qi(s.length/e.length*100):"0.0"} %</b></div></div>`,{cls:"c4"})}${Rn("Durchschnittliche Note","shield",e.length?`<div class="big" style="color:${Hp[zo(a)]}">${zo(a)}<sup>${Fe(a)}</sup></div><div style="margin-top:auto;padding-top:22px">${es(a/1e3)}</div><div class="pair" style="padding-top:8px"><div><span>Durchschnitt \xFCber ${Fe(e.length)} Checks</span></div><div><b>${Fe(a)} / 1000</b></div></div>`:Ut("Noch keine Checks."),{cls:"c4"})}${Rn("H\xE4ufigste Note","bars",e.length?(()=>{let l={};return e.forEach(c=>l[c.grade||zo(c.score)]=(l[c.grade||zo(c.score)]||0)+1),`<div class="rows">${"ABCDEF".split("").map(c=>`<div class="row"><span><span class="grade" style="color:${Hp[c]};width:20px;height:20px;font-size:10.5px;margin-right:8px">${c}</span></span><span>${Fe(l[c]||0)}</span><div class="bar"><i style="width:${(l[c]||0)/e.length*100}%"></i></div></div>`).join("")}</div>`})():Ut("Noch keine Checks."),{cls:"c4"})}<section class="t c12"><header class="t-h"><span class="t-l">${Ei("table")}Alle Checks</span><span class="sub">${Fe(e.length)} \xB7 neueste zuerst</span></header>${e.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Domain</th><th>Note</th><th class="r">Punkte</th><th>Lead</th><th>Zeitpunkt</th><th></th></tr></thead><tbody>${e.map(l=>{let c=l.grade||zo(l.score);return`<tr data-q="${J(l.domain+" "+(l.lead_email||""))}"><td class="w">${J(l.domain)}</td><td><span class="grade" style="color:${Hp[c]||"#666"}">${J(c)}</span></td><td class="r">${Fe(l.score)}</td><td>${l.lead_email?`<a href="mailto:${J(l.lead_email)}" style="text-decoration:underline">${J(l.lead_email)}</a>`:'<span class="sub">\u2013</span>'}</td><td style="white-space:nowrap">${ks(l.created_at)}</td><td class="r"><a class="t-go" style="display:inline-grid" href="../#ergebnis/${encodeURIComponent(l.id)}" target="_blank" rel="noopener" aria-label="Ergebnis \xF6ffnen">${Pe("arrow")}</a></td></tr>`}).join("")}</tbody></table></div>`:Ut("Noch keine Checks.","Sobald jemand auf noxsecure.com eine Domain pr\xFCft, steht sie hier.")}</section></div>`;let d=[...r.values()];i.length?fl(K("#cChart"),d,{hi:7,h:230,key:"checks",line:"leads",labels:{checks:"Checks",leads:"Leads"}}):K("#cChart").innerHTML=""}var Kp=[["neu","Neu"],["beantwortet","Beantwortet"],["erledigt","Erledigt"]],Lv=n=>(Kp.find(e=>e[0]===(n||"neu"))||Kp[0])[1],Xp="";async function $E(){Ce.innerHTML=yn("Kontaktformular und Anfragen","Nachrichten")+'<div class="ld">Nachrichten werden geladen \u2026</div>';let n;try{n=await et("messages")}catch(a){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(a)}</section>`;return}if(zt!=="kunden/nachrichten")return;let e=n.messages||[],t=e.filter(a=>(a.status||"neu")==="neu").length;if(Ce.innerHTML=yn("Kontaktformular und Anfragen","Nachrichten",`<span class="chipd">${Pe("mail")}${Fe(t)} offen \xB7 ${Fe(e.length)} insgesamt</span>`)+(e.length?`<div class="msg-g"><section class="t msg-list" aria-label="Nachrichten">${e.map(a=>`<button class="mi" data-m="${J(a.id)}"><span class="mi-top"><b>${J(a.topic||"Nachricht")}</b><time>${ks(a.created_at)}</time></span><span class="mi-from">${J(a.email)}</span><span class="mi-ex">${J(String(a.message||"").replace(/\s+/g," ").slice(0,90))}</span><span class="mi-ft"><span class="st st-${J(a.status||"neu")}">${Lv(a.status)}</span>${(a.replies||[]).length?`<span class="mi-n">${Pe("mail")}${a.replies.length}</span>`:""}</span></button>`).join("")}</section><section class="t msg-d" id="msgD" aria-live="polite"></section></div>`:`<section class="t">${Ut("Keine Nachrichten.","Nachrichten aus dem Kontaktformular erscheinen hier.")}</section>`),!e.length)return;let i=()=>Dt?.signature?.name||Dt?.name||"Nox Team",s=(a,o)=>{let d=e.find(m=>m.id===a)||e[0];Xp=d.id,pr(".mi",Ce).forEach(m=>m.classList.toggle("on",m.dataset.m===d.id));let l=`Re: Ihre Nachricht an Nox: ${d.topic||"Anfrage"}`,c=d.replies||[];K("#msgD").innerHTML=`<div class="md-h"><div><div class="ey"><i></i>${J(d.topic||"Nachricht")}</div><h2>${J(d.email)}</h2></div><label class="md-st">Status<select class="sel" id="mSt">${Kp.map(([m,v])=>`<option value="${m}" ${m===(d.status||"neu")?"selected":""}>${v}</option>`).join("")}</select></label></div><div class="kv md-kv"><span>Von</span><a href="mailto:${J(d.email)}">${J(d.email)}</a><span>Anliegen</span><b>${J(d.topic||"\u2013")}</b><span>Eingang</span><b>${Xi(d.created_at)}</b><span>Antworten</span><b>${c.length?`${c.length} gesendet`:"noch keine"}</b></div><div class="md-sec"><span class="md-lab">Nachricht</span><blockquote class="md-q">${J(d.message||"")}</blockquote></div><div class="md-sec"><span class="md-lab">Antworten-Verlauf</span>${c.length?`<ol class="thr">${c.map(m=>`<li><div class="thr-h">${fr({name:m.sent_by_name})}<div><b>${J(m.sent_by_name||"Nox Team")}</b><small>${J(m.sent_by_email||"")} \xB7 ${Xi(m.created_at)}</small></div></div><div class="thr-s">${J(m.subject||"")}</div><p>${J(m.body||"")}</p></li>`).join("")}</ol>`:'<p class="note">Noch keine Antwort gesendet.</p>'}</div><form class="form md-f" id="rf" novalidate><span class="md-lab">Antwort schreiben</span><label>Betreff<input name="subject" maxlength="160" value="${J(l)}" required></label><label>Text<textarea name="body" rows="8" maxlength="8000" required placeholder="Guten Tag

\u2026"></textarea></label><div class="md-from">${Pe("mail")}<span>Absender: <b>${J(i())}</b> \xB7 Nox Security &lt;team@noxsecure.com&gt; \xB7 Antworten gehen an <b>${J(Dt?.email||"Ihre Login-Adresse")}</b></span></div><p class="note">Ihre Signatur wird unten angeh\xE4ngt. \xC4ndern unter <a class="ul" href="#einstellungen">Einstellungen</a>.</p><p class="form-msg" hidden></p><div class="acts"><button class="btn btn--p" type="submit" data-metal>${Pe("mail")}Antwort senden</button></div></form>`;try{$p()}catch{}K("#mSt").onchange=async m=>{let v=m.target.value;try{await et("set_status",{table:"contact_messages",id:d.id,status:v}),d.status=v,r(d),Ft("Status gespeichert")}catch{m.target.value=d.status||"neu",Ft("Das hat nicht geklappt")}};let h=K("#rf"),u=(m,v)=>{let g=K(".form-msg",h);g.textContent=m,g.hidden=!m,g.classList.toggle("bad",!!v)};h.addEventListener("submit",async m=>{m.preventDefault();let v=h.subject.value.trim(),g=h.body.value.trim();if(!v){u("Bitte einen Betreff eingeben.",!0),h.subject.focus();return}if(g.length<2){u("Bitte einen Text schreiben.",!0),h.body.focus();return}let p=K("button[type=submit]",h);p.disabled=!0,u("Wird gesendet \u2026");try{let f=await et("reply",{id:d.id,subject:v,body:g});(d.replies||[]).some(x=>x.id===f.reply?.id)||(d.replies=[...d.replies||[],f.reply]),d.status="beantwortet",r(d),Ft(`Antwort an ${d.email} gesendet`),s(d.id)}catch(f){u(f.code==="mail"?"Die Mail konnte nicht gesendet werden. Bitte sp\xE4ter nochmals versuchen.":f.code==="invalid"?"Betreff und Text bitte pr\xFCfen.":"Senden hat nicht geklappt. Bitte nochmals versuchen.",!0),p.disabled=!1}}),o&&matchMedia("(max-width:1023px)").matches&&K("#msgD").scrollIntoView({behavior:"smooth",block:"start"})},r=a=>{let o=K(`.mi[data-m="${CSS.escape(a.id)}"]`,Ce);o&&(K(".mi-ft",o).innerHTML=`<span class="st st-${J(a.status||"neu")}">${Lv(a.status)}</span>${(a.replies||[]).length?`<span class="mi-n">${Pe("mail")}${a.replies.length}</span>`:""}`)};pr(".mi",Ce).forEach(a=>a.onclick=()=>s(a.dataset.m,!0)),s(e.some(a=>a.id===Xp)?Xp:e[0].id,!1)}async function HE(){Ce.innerHTML=yn("Karriere auf noxsecure.com","Bewerbungen")+'<div class="ld">Bewerbungen werden geladen \u2026</div>';let n;try{n=await et("applications")}catch(i){Ce.querySelector(".ld").outerHTML=`<section class="t">${Vn(i)}</section>`;return}if(zt!=="team/bewerbungen")return;let e=n.applications||[],t=i=>e.filter(s=>(s.status||"neu")===i).length;Ce.innerHTML=yn("Karriere auf noxsecure.com","Bewerbungen",`<span class="chipd">${Pe("cap")}${Fe(e.length)} insgesamt</span>`)+`<div class="g">${Av.map(i=>Rn(i[0].toUpperCase()+i.slice(1),i==="neu"?"bolt":i==="Zusage"?"check":i==="Absage"?"x":"user",`<div class="big">${Fe(t(i))}</div>`,{cls:"c2x"})).join("")}</div><section class="t" style="margin-top:var(--gap)">${e.length?e.map((i,s)=>`<details class="it" ${s===0?"open":""} data-q="${J(i.name+" "+i.email+" "+(Vp[i.job]||i.job))}"><summary><b>${J(i.name)}</b><span>${J(Vp[i.job]||i.job)}</span><time>${ks(i.created_at)}</time><span class="st-chip" style="background:var(--bg3);color:var(--ink)">${J(i.status||"neu")}</span></summary><div class="body"><div class="kv"><span>Stelle</span><b style="font-weight:500">${J(Vp[i.job]||i.job)}</b><span>E-Mail</span><a href="mailto:${J(i.email)}" style="text-decoration:underline">${J(i.email)}</a>${i.links?`<span>Links</span><span style="color:var(--ink)">${J(i.links)}</span>`:""}<span>Eingang</span><span style="color:var(--ink)">${Xi(i.created_at)}</span></div>${i.message?`<p>${J(i.message)}</p>`:""}${(i.files||[]).length?`<div class="files">${i.files.map(r=>`<a href="${J(r.url)}" target="_blank" rel="noopener">${Pe("file")}${J(r.name)}</a>`).join("")}</div>`:'<span class="note">Keine Dateien angeh\xE4ngt.</span>'}<div class="acts"><select class="sel" data-app="${J(i.id)}" aria-label="Status">${Av.map(r=>`<option ${r===(i.status||"neu")?"selected":""}>${r}</option>`).join("")}</select><a class="btn btn--p btn--s" href="mailto:${J(i.email)}?subject=${encodeURIComponent("Ihre Bewerbung bei Nox")}">${Pe("mail")}Antworten</a></div></div></details>`).join(""):Ut("Keine Bewerbungen.","Bewerbungen aus der Karriere-Seite erscheinen hier.")}</section>`,Ce.querySelector(".g").style.gridTemplateColumns="repeat(auto-fit,minmax(150px,1fr))",pr("[data-app]",Ce).forEach(i=>i.addEventListener("change",async()=>{try{await et("set_status",{table:"job_applications",id:i.dataset.app,status:i.value}),Ft("Status gespeichert"),i.closest("details").querySelector(".st-chip").textContent=i.value}catch{Ft("Das hat nicht geklappt")}}))}function Nv(){K("#meName").textContent=Dt?.name||Dt?.email||"",K("#meFn").textContent=Dt?.function||"";let n=K("#meAv");n.outerHTML=fr(Dt).replace('class="av','id="meAv" class="av'),Gd(zt||"uebersicht")}var zt="",VE={werbung:Nf,finanzen:Tf,dokumente:Kf},GE={finanzen:["eintrag"],dokumente:["doc"]},WE=(n="")=>({view:Ce,api:et,esc:J,glyph:ln,ic:Pe,toast:Ft,n0:Fe,dLong:qd,ME:Dt,DEMO:pl,go:e=>{location.hash=String(e).replace(/^#/,"")},head:yn,hubTitle:As,hubHead:As,hubTile:Ts,query:new URLSearchParams(n||""),current:()=>zt});async function Fv(){let n=decodeURIComponent(location.hash.slice(1))||"uebersicht",[e,t]=n.split("?");kv[e]?e=kv[e]:/^blog\//.test(e)&&(e="website/"+e),`${e}${t?"?"+t:""}`!==n&&history.replaceState(null,"",`#${e}${t?"?"+t:""}`);let[i,s]=e.split("/"),r=ya.find(o=>o.key===i),a=VE[i]||(i==="kunden"&&s==="firmen"?vf:null);if(a&&(!s||r.items.some(o=>o[0]===s)||GE[i]?.includes(s))){if(zt=e,Gd(e),!await Bp())return;Op(),scrollTo(0,0);try{await a(e,WE(t))}catch(o){console.error(o),Ce.innerHTML=`<section class="t">${Vn(o)}</section>`}return}if(!r||s&&!r.items.some(o=>o[0]===s)){location.hash="uebersicht";return}zt=e,Gd(e),await Bp()&&(Op(),scrollTo(0,0),e==="uebersicht"?await Dv():e==="website"?await CE():e==="website/besucher"?await IE():e==="website/blog"?await zE():e.startsWith("website/blog/")?await BE(e.slice(13),new URLSearchParams(t||"").get("d")):e==="kunden"?await RE():e==="kunden/checks"?await OE():e==="kunden/nachrichten"?await $E():e==="team"?await PE():e==="team/mitglieder"?await Vd():e==="team/bewerbungen"?await HE():e==="einstellungen"&&await DE())}addEventListener("hashchange",Fv);(pl||Cr())&&(async()=>{try{Dt=await et("whoami")}catch{Dt=null}Nv(),await Fv(),zt!=="uebersicht"&&et("overview").then(n=>Oo(n.kpi)).catch(()=>{}),setInterval(()=>{if(zt==="uebersicht"&&!document.hidden){let n=Fp(Ce);Dv().then(()=>Up(Ce,n))}},12e4)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
