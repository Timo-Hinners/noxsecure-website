(()=>{var xf="nox-accent",bf=[["pastell","Pastell"],["signal","Signal"],["blau","Nox Blau"]],Md=n=>bf.some(([e])=>e===n),pf=()=>document.documentElement.dataset.accent||"pastell";function mf(n){let e=2166136261;for(let t of String(n||"").toLowerCase().trim())e=Math.imul(e^t.codePointAt(0),16777619);return(e>>>0)%6+1}var k0={neu:"new",new:"new",offen:"warn",in_pruefung:"info","in pr\xFCfung":"info",gespraech:"info",gespr\u00E4ch:"info",angenommen:"ok",zusage:"ok",bezahlt:"ok",beantwortet:"ok",erledigt:"ok",abgesagt:"bad",absage:"bad",\u00FCberf\u00E4llig:"bad",ueberfaellig:"bad",entwurf:"info",versendet:"info"};function gf(n){!n||!n.querySelectorAll||(n.querySelectorAll(".tag:not([data-c]),.av-mono:not([data-c]),[data-cat]:not([data-c])").forEach(e=>{e.dataset.c=mf(e.dataset.cat||e.textContent)}),n.querySelectorAll(".tl-bar:not(.gap):not([data-c])").forEach(e=>{e.dataset.c=mf(e.dataset.id||e.textContent)}),n.querySelectorAll(".st-chip").forEach(e=>{let t=k0[e.textContent.trim().toLowerCase()];t?e.dataset.s=t:delete e.dataset.s}))}function P0(n){Md(n)||(n="pastell"),document.documentElement.dataset.accent=n;try{localStorage.setItem(xf,n)}catch{}document.querySelectorAll("[data-acc-seg] [data-acc]").forEach(e=>{e.classList.toggle("on",e.dataset.acc===n),e.setAttribute("aria-pressed",e.dataset.acc===n)}),dispatchEvent(new CustomEvent("nox-accent",{detail:n}))}var vf=!1;function L0(){if(vf)return;vf=!0;let n=new URLSearchParams(location.search).get("accent");if(!Md(n))try{n=localStorage.getItem(xf)}catch{n=null}document.documentElement.dataset.accent=Md(n)?n:"pastell",new MutationObserver(e=>{let t=new Set;for(let i of e)if(i.addedNodes.length){let s=i.target.parentElement||i.target;t.has(s)||(t.add(s),gf(s))}}).observe(document.documentElement,{childList:!0,subtree:!0}),document.body&&gf(document.body)}var _f=()=>`<div class="seg acc-seg" data-acc-seg role="group" aria-label="Farbvariante">${bf.map(([n,e])=>`<button type="button" data-acc="${n}" class="${pf()===n?"on":""}" aria-pressed="${pf()===n}"><i class="acc-sw acc-sw-${n}"></i>${e}</button>`).join("")}</div>`;function yf(n=document){n.querySelectorAll("[data-acc-seg]").forEach(e=>{e.dataset.bound||(e.dataset.bound="1",e.addEventListener("click",t=>{let i=t.target.closest("[data-acc]");i&&P0(i.dataset.acc)}))})}L0();var Mf=[["firmen","Firmen","factory"]],Td={A:"#1d8a4e",B:"#4f8a1c",C:"#a87700",D:"#cc6116",E:"#c4461b",F:"#b8261b"},ha=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",Eo=[["lead","Lead","st-info"],["kunde","Kunde","st-ok"],["inaktiv","Inaktiv","st-off"]];var Sf=n=>{let e=Eo.find(t=>t[0]===n)||Eo[0];return`<span class="crm-st ${e[2]}" data-s="${e[0]}">${e[1]}</span>`},I0={rechnung:"Rechnung",offerte:"Offerte",vertrag:"Vertrag",bericht:"Bericht",mahnung:"Mahnung"},D0={entwurf:"Entwurf",versendet:"Versendet",bezahlt:"Bezahlt",offen:"Offen",angenommen:"Angenommen",abgelehnt:"Abgelehnt"},or=n=>(+n||0).toLocaleString("de-CH",{minimumFractionDigits:2,maximumFractionDigits:2}),To=n=>Math.round(+n||0).toLocaleString("de-CH"),Ao=n=>String(n||"").trim().toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/.*$/,""),Ms=n=>{if(!n||n.ok===!1){let e=new Error(n?.error||"server");throw e.code=n?.error||"server",e}return n},Sd=(n,e)=>n?`<span class="grade crm-g" style="color:${Td[n]||"#666"}" title="${e?`Letzte Note ${n} \xB7 ${e} Punkte`:`Letzte Note ${n}`}">${n}</span>`:"",Mi={q:"",st:"",list:null};async function Ef(n,e){let t=n.split("/");return t.length<=2?N0(e):Ed(decodeURIComponent(t[2]),e)}async function N0(n){let{view:e,api:t,esc:i,glyph:s,ic:r,n0:a,head:o}=n;e.innerHTML=o("Kunden \xB7 Firmen und Kontakte","Firmen")+'<div class="ld">Firmen werden geladen \u2026</div>';let d,l=[];try{d=Ms(await t("crm_list")).customers||[]}catch(u){e.innerHTML=o("Kunden \xB7 Firmen und Kontakte","Firmen")+Tf(u);return}try{l=Ms(await t("checks")).checks||[]}catch{}Mi.list=d;let c=u=>d.filter(p=>p.status===u).length,h=d.reduce((u,p)=>u+(+p.stats?.revenue_chf||0),0),f=new Set(d.map(u=>Ao(u.domain)).filter(Boolean)),m=[];for(let u of l){let p=Ao(u.domain);!p||f.has(p)||m.some(_=>_.domain===p)||m.push({domain:p,email:u.lead_email||"",score:u.score,grade:u.grade||ha(u.score),at:u.created_at,lead:!!u.lead_email})}m.sort((u,p)=>p.lead-u.lead),e.innerHTML=o("Kunden \xB7 Firmen und Kontakte","Firmen",`<span class="chipd">${s("factory","gi")}${a(d.length)} ${d.length===1?"Firma":"Firmen"}</span><a class="btn btn--p" href="#kunden/firmen/neu">${r("plus")}Firma erfassen</a>`)+`<div class="crm-kpis">
        ${Vi("Kunden",a(c("kunde")),"mit Auftrag","ok")}
        ${Vi("Leads",a(c("lead")),"im Gespr\xE4ch","info")}
        ${Vi("Inaktiv",a(c("inaktiv")),"ruhend","off")}
        ${Vi("Umsatz",To(h),"CHF, alle Firmen","")}
      </div>
      <section class="t crm-list">
        <div class="crm-bar">
          <label class="crm-search">${r("search")}<input id="crmQ" type="search" placeholder="Firma, Domain oder Kontakt suchen" value="${i(Mi.q)}" autocomplete="off" aria-label="Firmen durchsuchen"></label>
          <div class="crm-chips" role="group" aria-label="Nach Status filtern">
            ${[["","Alle",d.length],...Eo.map(([u,p])=>[u,p,c(u)])].map(([u,p,_])=>`<button type="button" class="crm-chip${Mi.st===u?" on":""}" data-st="${u}" aria-pressed="${Mi.st===u}">${u?`<i class="crm-dot" data-s="${u}"></i>`:""}${p}<em>${_}</em></button>`).join("")}
          </div>
        </div>
        <div id="crmRows"></div>
      </section>
      ${m.length?`<section class="t crm-sugg"><header class="t-h"><span class="t-l">${s("flag","gi")}Aus Lead \xFCbernehmen</span><span class="sub">Domains aus den Schnell-Checks, die noch keine Firma sind</span></header>
        <div class="crm-sg">${m.slice(0,8).map(u=>`<div class="crm-sgi"><div class="crm-sgd">${Sd(u.grade,u.score)}<div><b>${i(u.domain)}</b><span>${u.email?i(u.email):"ohne E-Mail"} \xB7 ${n.dLong(u.at)}</span></div></div><button type="button" class="btn btn--w btn--s" data-take="${i(u.domain)}" data-mail="${i(u.email)}">${r("plus")}\xDCbernehmen</button></div>`).join("")}</div></section>`:""}`;let v=()=>{let u=Mi.q.trim().toLowerCase(),p=d.filter(b=>(!Mi.st||b.status===Mi.st)&&(!u||[b.name,b.domain,b.contact_name,b.email].join(" ").toLowerCase().includes(u))).sort((b,x)=>Date.parse(x.stats?.last_activity||x.created_at||0)-Date.parse(b.stats?.last_activity||b.created_at||0)),_=e.querySelector("#crmRows");if(!d.length){_.innerHTML=Hi("Noch keine Firmen erfasst.","Erfassen Sie die erste Firma oder \xFCbernehmen Sie einen Lead aus den Schnell-Checks.");return}if(!p.length){_.innerHTML=Hi("Keine Firma passt zur Suche.","Suche oder Filter anpassen.");return}_.innerHTML=`<div class="scroll"><table class="tbl crm-tbl"><thead><tr><th>Firma</th><th>Domain</th><th>Kontakt</th><th>Status</th><th class="r">Checks</th><th class="r">Offene Nachr.</th><th class="r">Umsatz CHF</th><th>Letzte Aktivit\xE4t</th><th></th></tr></thead><tbody>${p.map(b=>{let x=b.stats||{};return`<tr class="cl" data-id="${i(b.id)}"><td class="w"><span class="crm-nm"><span class="crm-mono">${i(F0(b.name))}</span>${i(b.name)}</span></td>
        <td data-l="Domain">${b.domain?`<span class="crm-dom">${Sd(x.last_grade,x.last_score)}${i(b.domain)}</span>`:'<span class="sub">\u2013</span>'}</td>
        <td data-l="Kontakt">${b.contact_name?i(b.contact_name):'<span class="sub">\u2013</span>'}</td>
        <td data-l="Status">${Sf(b.status)}</td>
        <td data-l="Checks" class="r">${a(x.checks||0)}</td>
        <td data-l="Offene Nachr." class="r">${x.messages_open?`<span class="crm-open">${a(x.messages_open)}</span>`:"0"}</td>
        <td data-l="Umsatz CHF" class="r">${x.revenue_chf?To(x.revenue_chf):"\u2013"}</td>
        <td data-l="Aktivit\xE4t" style="white-space:nowrap">${x.last_activity?U0(x.last_activity,n):'<span class="sub">\u2013</span>'}</td>
        <td class="r crm-go">${r("arrow")}</td></tr>`}).join("")}</tbody></table></div>`};v();let g=e.querySelector("#crmQ");g.addEventListener("input",()=>{Mi.q=g.value,v()}),e.querySelectorAll(".crm-chip").forEach(u=>u.addEventListener("click",()=>{Mi.st=u.dataset.st,e.querySelectorAll(".crm-chip").forEach(p=>{p.classList.toggle("on",p===u),p.setAttribute("aria-pressed",p===u)}),v()})),e.querySelector("#crmRows").addEventListener("click",u=>{let p=u.target.closest("tr[data-id]");p&&n.go(`kunden/firmen/${encodeURIComponent(p.dataset.id)}`)}),e.querySelectorAll("[data-take]").forEach(u=>u.addEventListener("click",async()=>{u.disabled=!0;let p=u.dataset.take;try{let _=Ms(await t("crm_save",{customer:{name:p,domain:p,email:u.dataset.mail||"",status:"lead",contact_name:"",phone:"",address:"",notes:""}}));n.toast(`${p} als Lead \xFCbernommen`),n.go(`kunden/firmen/${encodeURIComponent(_.customer.id)}`)}catch{u.disabled=!1,n.toast("Das hat nicht geklappt")}}))}async function Ed(n,e){let{view:t,api:i,esc:s,ic:r,glyph:a,n0:o,head:d,dLong:l}=e;if(n==="neu")return wf(e,{status:"lead"},!0);t.innerHTML=d("Kunden \xB7 Firma","\u2026")+'<div class="ld">Firma wird geladen \u2026</div>';let c;try{c=Ms(await i("crm_get",{id:n}))}catch(P){t.innerHTML=d("Kunden \xB7 Firma","Nicht gefunden")+(P.code==="invalid"?Hi("Diese Firma gibt es nicht (mehr).",'<a class="ulink" href="#kunden/firmen">Zur Liste</a>'):Tf(P));return}let h=c.customer,f=(c.checks||[]).slice().sort((P,k)=>Date.parse(P.created_at)-Date.parse(k.created_at)),m=c.messages||[],v=c.documents||[],g=c.finance||[],u=f[f.length-1],p=u?u.grade||ha(u.score):"",_=g.filter(P=>P.kind!=="ausgabe"&&P.kind!=="expense").reduce((P,k)=>P+(+k.amount_chf||0),0),b=g.filter(P=>P.kind==="ausgabe"||P.kind==="expense").reduce((P,k)=>P+(+k.amount_chf||0),0),x=g.filter(P=>P.status==="offen"&&P.kind!=="ausgabe"&&P.kind!=="expense").reduce((P,k)=>P+(+k.amount_chf||0),0),T=m.filter(P=>(P.status||"neu")==="neu").length,S=h.email?`mailto:${encodeURIComponent(h.email)}`:"#kunden/nachrichten",R=`#dokumente/doc/neu?kind=offerte&customer=${encodeURIComponent(h.id)}`;t.innerHTML=`<div class="phead crm-head"><div><div class="ey"><i></i><a href="#kunden/firmen" class="crm-back">Firmen</a> \xB7 ${h.domain?s(h.domain):"ohne Domain"}</div><h1>${s(h.name)}</h1><div class="crm-meta">${Sf(h.status)}${p?`<span class="crm-mchip">${Sd(p,u.score)}Letzte Note ${p} \xB7 ${o(u.score)} Punkte</span>`:""}<span class="crm-mchip">${a("cal","gi")}Seit ${h.created_at?l(h.created_at):"\u2013"}</span></div></div>
      <div class="ctrl"><button type="button" class="btn btn--w" id="crmEdit">${r("pen")}Bearbeiten</button><a class="btn btn--w" href="${R}">${r("doc")}Dokument erstellen</a><a class="btn btn--p" href="${S}">${r("mail")}Nachricht</a><button type="button" class="ib ib-d" id="crmDel" title="Firma l\xF6schen" aria-label="Firma l\xF6schen">${r("trash")}</button></div></div>
    <div class="crm-top">
      <section class="t crm-facts"><header class="t-h"><span class="t-l">${a("users","gi")}Kontakt</span></header>
        <dl class="crm-dl">
          ${lr("Kontaktperson",h.contact_name?s(h.contact_name):"")}
          ${lr("E-Mail",h.email?`<a href="mailto:${s(h.email)}">${s(h.email)}</a>`:"")}
          ${lr("Telefon",h.phone?`<a href="tel:${s(h.phone.replace(/\s+/g,""))}">${s(h.phone)}</a>`:"")}
          ${lr("Adresse",h.address?s(h.address).replace(/\n/g,"<br>"):"")}
          ${lr("Domain",h.domain?`<a href="https://${s(Ao(h.domain))}" target="_blank" rel="noopener">${s(h.domain)}</a>`:"")}
          ${lr("Erfasst",h.created_at?l(h.created_at):"")}
        </dl></section>
      <div class="crm-nums">
        ${Vi("Checks",o(f.length),p?`letzte Note ${p}`:"noch keine","info")}
        ${Vi("Nachrichten",o(m.length),T?`${o(T)} offen`:"alles beantwortet",T?"warn":"")}
        ${Vi("Dokumente",o(v.length),v.length?`${o(v.filter(P=>P.status==="entwurf").length)} Entw\xFCrfe`:"noch keine","")}
        ${Vi("Umsatz",To(_),x?`CHF \xB7 ${To(x)} offen`:"CHF","ok")}
      </div>
    </div>
    <section class="t crm-tabs">
      <div class="crm-tabbar" role="tablist">${[["checks","Checks",f.length],["nachrichten","Nachrichten",m.length],["dokumente","Dokumente",v.length],["finanzen","Finanzen",g.length],["notizen","Notizen",h.notes?1:0]].map(([P,k,U],X)=>`<button type="button" role="tab" class="crm-tab${X?"":" on"}" data-tab="${P}" aria-selected="${!X}">${k}${P!=="notizen"?`<em>${U}</em>`:""}</button>`).join("")}</div>
      <div class="crm-pane" data-pane="checks">${f.length?`<div class="crm-chart" id="crmChart"></div><div class="scroll"><table class="tbl"><thead><tr><th>Zeitpunkt</th><th>Domain</th><th>Note</th><th class="r">Punkte</th><th></th></tr></thead><tbody>${f.slice().reverse().map(P=>{let k=P.grade||ha(P.score);return`<tr><td style="white-space:nowrap">${l(P.created_at)}</td><td class="w">${s(P.domain)}</td><td><span class="grade" style="color:${Td[k]||"#666"}">${k}</span></td><td class="r">${o(P.score)}</td><td class="r"><a class="t-go" style="display:inline-grid" href="../#ergebnis/${encodeURIComponent(P.id)}" target="_blank" rel="noopener" aria-label="Ergebnis \xF6ffnen">${r("arrow")}</a></td></tr>`}).join("")}</tbody></table></div>`:Hi("Noch keine Checks f\xFCr diese Domain.",h.domain?`Sobald jemand ${s(h.domain)} auf noxsecure.com pr\xFCft, erscheint es hier.`:"Hinterlegen Sie eine Domain, dann erscheinen hier die Schnell-Checks.")}</div>
      <div class="crm-pane" data-pane="nachrichten" hidden>${m.length?`<div class="crm-rows">${m.map(P=>`<a class="crm-row" href="#kunden/nachrichten"><span class="crm-ri">${r("mail")}</span><span><b>${s(P.topic||"Nachricht")}</b><span>${l(P.created_at)}</span></span><span class="crm-msg-st" data-s="${s(P.status||"neu")}">${s(O0(P.status))}</span></a>`).join("")}</div>`:Hi("Keine Nachrichten von dieser Firma.",h.email?`Nachrichten von ${s(h.email)} \xFCber das Kontaktformular erscheinen hier.`:"")}</div>
      <div class="crm-pane" data-pane="dokumente" hidden>${v.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Dokument</th><th>Nummer</th><th>Status</th><th>Datum</th><th class="r">Betrag CHF</th><th></th></tr></thead><tbody>${v.map(P=>`<tr class="cl" data-doc="${s(P.id)}"><td class="w">${s(I0[P.kind]||P.kind)}</td><td>${s(P.number||"\u2013")}</td><td><span class="crm-doc-st" data-s="${s(P.status)}">${s(D0[P.status]||P.status)}</span></td><td style="white-space:nowrap">${l(P.created_at)}</td><td class="r">${P.total_chf!=null?or(P.total_chf):"\u2013"}</td><td class="r crm-go">${r("arrow")}</td></tr>`).join("")}</tbody></table></div>`:Hi("Noch keine Dokumente.",`<a class="ulink" href="${R}">Offerte erstellen</a>`)}<div class="crm-pane-acts"><a class="btn btn--w btn--s" href="${R}">${r("plus")}Offerte</a><a class="btn btn--w btn--s" href="#dokumente/doc/neu?kind=rechnung&customer=${encodeURIComponent(h.id)}">${r("plus")}Rechnung</a><a class="btn btn--w btn--s" href="#dokumente/doc/neu?kind=vertrag&customer=${encodeURIComponent(h.id)}">${r("plus")}Vertrag</a></div></div>
      <div class="crm-pane" data-pane="finanzen" hidden>${g.length?`<div class="crm-finsum"><div><span>Einnahmen</span><b class="pos">${or(_)}</b></div><div><span>Ausgaben</span><b>${or(b)}</b></div><div><span>Offen</span><b class="${x?"warn":""}">${or(x)}</b></div><div><span>Saldo</span><b>${or(_-b)}</b></div></div><div class="scroll"><table class="tbl"><thead><tr><th>Datum</th><th>Beschreibung</th><th>Art</th><th>Status</th><th class="r">CHF</th></tr></thead><tbody>${g.slice().sort((P,k)=>String(k.date).localeCompare(String(P.date))).map(P=>{let k=P.kind==="ausgabe"||P.kind==="expense";return`<tr><td style="white-space:nowrap">${P.date?l(P.date):"\u2013"}</td><td class="w">${s(P.description||"\u2013")}</td><td>${k?"Ausgabe":"Einnahme"}</td><td><span class="crm-doc-st" data-s="${s(P.status||"")}">${s(P.status==="offen"?"Offen":P.status==="bezahlt"?"Bezahlt":P.status||"\u2013")}</span></td><td class="r ${k?"":"pos"}">${k?"\u2212":""}${or(P.amount_chf)}</td></tr>`}).join("")}</tbody></table></div>`:Hi("Noch keine Buchungen mit dieser Firma.","Einnahmen und Ausgaben aus Finanzen, die dieser Firma zugeordnet sind, erscheinen hier.")}</div>
      <div class="crm-pane" data-pane="notizen" hidden><form class="form crm-notes" id="crmNotes"><label><span class="lbl"><span>Notizen</span><span class="cnt" id="crmNc"></span></span><textarea name="notes" rows="9" maxlength="5000" placeholder="Gespr\xE4chsnotizen, n\xE4chste Schritte, Besonderheiten \u2026">${s(h.notes||"")}</textarea></label><div class="acts"><button class="btn btn--p" type="submit">Notizen speichern</button><span class="form-msg" id="crmNm" hidden></span></div></form></div>
    </section>`;let L=t.querySelector("#crmChart");if(L){let P=()=>{L.isConnected&&L.clientWidth&&(L.innerHTML=B0(f,L.clientWidth))};P();let k,U=()=>{if(!L.isConnected){removeEventListener("resize",U);return}clearTimeout(k),k=setTimeout(P,120)};addEventListener("resize",U)}t.querySelectorAll(".crm-tab").forEach(P=>P.addEventListener("click",()=>{t.querySelectorAll(".crm-tab").forEach(k=>{k.classList.toggle("on",k===P),k.setAttribute("aria-selected",k===P)}),t.querySelectorAll(".crm-pane").forEach(k=>k.hidden=k.dataset.pane!==P.dataset.tab)})),t.querySelectorAll("[data-doc]").forEach(P=>P.addEventListener("click",()=>e.go(`dokumente/doc/${encodeURIComponent(P.dataset.doc)}`))),t.querySelector("#crmEdit").addEventListener("click",()=>wf(e,h,!1));let y=t.querySelector("#crmDel");y.addEventListener("click",async()=>{if(!y.classList.contains("sure")){y.classList.add("sure"),y.title="Nochmals klicken zum L\xF6schen",e.toast("Nochmals klicken, um die Firma zu l\xF6schen"),setTimeout(()=>y.classList.remove("sure"),4e3);return}try{Ms(await i("crm_delete",{id:h.id})),e.toast(`${h.name} gel\xF6scht`),e.go("kunden/firmen")}catch{e.toast("L\xF6schen hat nicht geklappt")}});let w=t.querySelector("#crmNotes"),A=t.querySelector("#crmNc"),D=w.notes,N=()=>A.textContent=`${D.value.length} / 5000`;N(),D.addEventListener("input",N),w.addEventListener("submit",async P=>{P.preventDefault(),P.stopPropagation();let k=t.querySelector("#crmNm"),U=w.querySelector("button");U.disabled=!0;try{Ms(await i("crm_save",{customer:{...h,notes:D.value}})),h.notes=D.value,k.textContent="Gespeichert.",k.classList.remove("bad"),e.toast("Notizen gespeichert")}catch{k.textContent="Speichern hat nicht geklappt.",k.classList.add("bad")}k.hidden=!1,U.disabled=!1},!0)}function wf(n,e,t){let{view:i,api:s,esc:r,ic:a,head:o}=n;i.innerHTML=o(t?"Kunden \xB7 neue Firma":`Kunden \xB7 ${r(e.name)}`,t?"Firma erfassen":"Bearbeiten")+`<section class="t crm-edit"><form class="form" id="crmF" novalidate>
      <div class="crm-fg">
        <label class="crm-span">Firma *<input name="name" required maxlength="160" value="${r(e.name||"")}" placeholder="z. B. Beispiel Treuhand AG" autocomplete="organization"></label>
        <label>Domain<input name="domain" maxlength="200" value="${r(e.domain||"")}" placeholder="beispiel.ch" inputmode="url" autocomplete="off"></label>
        <label>Status<select name="status">${Eo.map(([l,c])=>`<option value="${l}" ${e.status===l?"selected":""}>${c}</option>`).join("")}</select></label>
        <label>Kontaktperson<input name="contact_name" maxlength="120" value="${r(e.contact_name||"")}" placeholder="Vorname Nachname" autocomplete="off"></label>
        <label>E-Mail<input name="email" type="email" maxlength="254" value="${r(e.email||"")}" placeholder="name@firma.ch" autocomplete="off"></label>
        <label>Telefon<input name="phone" type="tel" maxlength="40" value="${r(e.phone||"")}" placeholder="+41 \u2026" autocomplete="off"></label>
        <label class="crm-span">Adresse<textarea name="address" rows="3" maxlength="400" placeholder="Strasse Nr.&#10;PLZ Ort">${r(e.address||"")}</textarea></label>
        <label class="crm-span">Notizen<textarea name="notes" rows="5" maxlength="5000" placeholder="Gespr\xE4chsnotizen, n\xE4chste Schritte \u2026">${r(e.notes||"")}</textarea></label>
      </div>
      <div class="acts"><button class="btn btn--p" type="submit">${a("check")}${t?"Firma erfassen":"Speichern"}</button><a class="btn btn--g" href="#kunden/firmen${t?"":"/"+encodeURIComponent(e.id)}" id="crmCancel">Abbrechen</a><span class="form-msg" id="crmFm" hidden></span></div>
    </form></section>`;let d=i.querySelector("#crmF");t||i.querySelector("#crmCancel").addEventListener("click",l=>{l.preventDefault(),Ed(e.id,n)}),setTimeout(()=>d.name.focus({preventScroll:!0}),30),d.addEventListener("submit",async l=>{l.preventDefault(),l.stopPropagation();let c=i.querySelector("#crmFm"),h=(g,u=!0)=>{c.textContent=g,c.classList.toggle("bad",u),c.hidden=!1},f=g=>d[g].value.trim();if(!f("name")){h("Bitte einen Firmennamen eingeben."),d.name.focus();return}if(f("email")&&!/^\S+@\S+\.\S+$/.test(f("email"))){h("Die E-Mail-Adresse sieht nicht g\xFCltig aus."),d.email.focus();return}let m=d.querySelector("button[type=submit]");m.disabled=!0;let v={...t?{}:{id:e.id},name:f("name"),domain:Ao(f("domain")),status:d.status.value,contact_name:f("contact_name"),email:f("email").toLowerCase(),phone:f("phone"),address:d.address.value.trim(),notes:d.notes.value.trim()};try{let g=Ms(await s("crm_save",{customer:v}));n.toast(t?"Firma erfasst":"Gespeichert"),n.go(`kunden/firmen/${encodeURIComponent(g.customer.id)}`),t||Ed(g.customer.id,n)}catch(g){h(g.code==="invalid"?"Bitte die Angaben pr\xFCfen.":"Speichern hat nicht geklappt."),m.disabled=!1}},!0)}function F0(n){return String(n||"").replace(/\b(AG|GmbH|SA|Sàrl|KG)\b/g,"").trim().split(/[\s.-]+/).filter(Boolean).map(e=>e[0]).slice(0,2).join("").toUpperCase()||"\u2013"}function U0(n,e){let t=(Date.now()-Date.parse(n))/6e4;return isFinite(t)?t<1?"gerade eben":t<60?`vor ${Math.round(t)} Min.`:t<1440?`vor ${Math.round(t/60)} Std.`:t<2880?"gestern":e.dLong(n):"\u2013"}var O0=n=>({neu:"Neu",beantwortet:"Beantwortet",erledigt:"Erledigt"})[n||"neu"]||n,Vi=(n,e,t,i)=>`<div class="crm-kpi" data-tone="${i}"><span>${n}</span><b>${e}</b><em>${t}</em></div>`,lr=(n,e)=>`<dt>${n}</dt><dd>${e||'<span class="sub">\u2013</span>'}</dd>`,Hi=(n,e="")=>`<div class="empty"><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,Tf=n=>Hi("Das hat nicht geklappt.",n&&n.code==="invalid"?"Die Anfrage war ung\xFCltig.":"Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden.");function B0(n,e=640){let t=Math.max(260,Math.round(e)),i=150,s={l:34,r:12,t:10,b:22},r=n.map(g=>Date.parse(g.created_at)),a=Math.min(...r),o=Math.max(...r),d=Math.max(o-a,864e5),l=g=>s.l+(g-a)/d*(t-s.l-s.r)+(n.length===1?(t-s.l-s.r)/2:0),c=g=>s.t+(1-Math.max(0,Math.min(1e3,g))/1e3)*(i-s.t-s.b),h=n.map(g=>[l(Date.parse(g.created_at)),c(g.score),g]),f=h.map(([g,u],p)=>`${p?"L":"M"}${g.toFixed(1)} ${u.toFixed(1)}`).join(""),m=[0,500,700,900,1e3].map(g=>`<line x1="${s.l}" x2="${t-s.r}" y1="${c(g)}" y2="${c(g)}" class="gl${g===900?" a":""}"/><text x="${s.l-6}" y="${c(g)+3.5}" text-anchor="end">${g}</text>`).join(""),v=g=>new Date(g).toLocaleDateString("de-CH",{day:"numeric",month:"short"});return`<svg viewBox="0 0 ${t} ${i}" width="${t}" height="${i}" role="img" aria-label="Verlauf der Punkte">${m}<path d="${f}" class="ln"/>${h.map(([g,u,p])=>{let _=p.grade||ha(p.score);return`<rect x="${(g-3.5).toFixed(1)}" y="${(u-3.5).toFixed(1)}" width="7" height="7" fill="${Td[_]||"#666"}"><title>${v(Date.parse(p.created_at))}: ${_} \xB7 ${p.score}</title></rect>`}).join("")}<text x="${s.l}" y="${i-5}">${v(a)}</text><text x="${t-s.r}" y="${i-5}" text-anchor="end">${v(o)}</text></svg>`}var z0=864e5,$0=Date.now(),ci=(n,e=0)=>new Date($0-n*z0-e*36e5).toISOString(),H0=n=>ci(n).slice(0,10),$n=[{id:"c1",name:"Beispiel Treuhand AG",domain:"beispiel-treuhand.ch",contact_name:"Anna Muster",email:"anna.muster@beispiel-treuhand.ch",phone:"+41 44 000 00 01",address:`Beispielstrasse 1
8000 Z\xFCrich`,status:"kunde",notes:"Monitor-Abo seit November. W\xFCnscht quartalsweise einen kurzen Bericht f\xFCr die Gesch\xE4ftsleitung.",created_at:ci(48)},{id:"c2",name:"Muster Bau GmbH",domain:"muster-bau.ch",contact_name:"Marco Beispiel",email:"it@muster-bau.ch",phone:"+41 41 000 00 02",address:`Werkhofweg 4
6300 Zug`,status:"kunde",notes:"HSTS-Befund beanstandet, nach R\xFCckfrage korrigiert.",created_at:ci(31)},{id:"c3",name:"Demo Praxis",domain:"demo-praxis.ch",contact_name:"Dr. Lea Demo",email:"info@demo-praxis.ch",phone:"",address:"",status:"lead",notes:"Hat den Vollbericht angefragt. Offerte geschickt, wartet auf Antwort.",created_at:ci(6)},{id:"c4",name:"Alpen Beispiel Hotel",domain:"alpen-beispiel.ch",contact_name:"",email:"",phone:"",address:"",status:"lead",notes:"",created_at:ci(3)},{id:"c5",name:"Muster Kanzlei",domain:"muster-kanzlei.at",contact_name:"Mag. Paul Muster",email:"office@muster-kanzlei.at",phone:"+43 1 000 00 05",address:`Musterplatz 5
1010 Wien`,status:"inaktiv",notes:"Projekt abgeschlossen, Kontakt im Fr\xFChling wieder aufnehmen.",created_at:ci(120)},{id:"c6",name:"Demo Schreinerei",domain:"demo-schreinerei.ch",contact_name:"Urs Demo",email:"urs@demo-schreinerei.ch",phone:"+41 31 000 00 06",address:`Holzgasse 6
3000 Bern`,status:"kunde",notes:"",created_at:ci(70)}],V0={c1:{checks:[[44,712],[30,781],[15,836],[2,884]],messages:[[20,"Frage zum Angebot","beantwortet"],[1,"Bericht f\xFCr die GL","neu"]],documents:[["offerte","OF-2026-004","angenommen",1200,46],["rechnung","RE-2026-007","bezahlt",1200,40],["rechnung","RE-2026-011","offen",290,5]],finance:[[40,"einnahme",1200,"Vollbericht und Monitor (Jahr)","bezahlt"],[5,"einnahme",290,"Begleitete Pr\xFCfung","offen"]]},c2:{checks:[[30,640],[20,702],[7,760]],messages:[[7,"Befund beanstanden","beantwortet"]],documents:[["rechnung","RE-2026-009","bezahlt",690,18]],finance:[[18,"einnahme",690,"Vollbericht","bezahlt"],[18,"ausgabe",40,"Zusatzpr\xFCfung Fremdanbieter","bezahlt"]]},c3:{checks:[[6,590]],messages:[[6,"Anfrage","neu"]],documents:[["offerte","OF-2026-012","versendet",690,4]],finance:[]},c4:{checks:[[3,815]],messages:[],documents:[],finance:[]},c5:{checks:[[118,655],[90,744]],messages:[[100,"Lieferanten-Programm","erledigt"]],documents:[["vertrag","VE-2026-001","abgelaufen",2400,110]],finance:[[105,"einnahme",2400,"Lieferanten-Programm (Pilot)","bezahlt"]]},c6:{checks:[[68,802],[40,845],[9,912]],messages:[],documents:[["rechnung","RE-2026-010","bezahlt",890,9]],finance:[[9,"einnahme",890,"Monitor (Jahr)","bezahlt"]]}};function Af(n){let e=V0[n.id]||{checks:[],messages:[],documents:[],finance:[]};return{checks:e.checks.map(([t,i],s)=>({id:`demo-${n.id}-${s}`,domain:n.domain,score:i,grade:ha(i),created_at:ci(t,3)})),messages:e.messages.map(([t,i,s],r)=>({id:`m-${n.id}-${r}`,created_at:ci(t,2),topic:i,status:s})),documents:e.documents.map(([t,i,s,r,a],o)=>({id:`d-${n.id}-${o}`,kind:t,number:i,status:s,total_chf:r,created_at:ci(a)})),finance:e.finance.map(([t,i,s,r,a],o)=>({id:`f-${n.id}-${o}`,date:H0(t),kind:i,amount_chf:s,description:r,status:a,customer_id:n.id}))}}function G0(n){let e=Af(n),t=e.checks[e.checks.length-1],i=[n.created_at,...e.checks.map(s=>s.created_at),...e.messages.map(s=>s.created_at),...e.documents.map(s=>s.created_at)].filter(Boolean).sort();return{checks:e.checks.length,last_grade:t?t.grade:null,last_score:t?t.score:null,messages_open:e.messages.filter(s=>s.status==="neu").length,documents:e.documents.length,revenue_chf:e.finance.filter(s=>s.kind==="einnahme").reduce((s,r)=>s+r.amount_chf,0),last_activity:i[i.length-1]||null}}var Cf={async crm_list(){return{ok:!0,customers:$n.map(n=>({...n,stats:G0(n)}))}},async crm_get(n){let e=$n.find(t=>t.id===n.id);return e?{ok:!0,customer:e,...Af(e)}:{ok:!1,error:"invalid"}},async crm_save(n){let e=n.customer||{};if(!String(e.name||"").trim())return{ok:!1,error:"invalid"};if(e.id&&$n.some(i=>i.id===e.id))return $n=$n.map(i=>i.id===e.id?{...i,...e}:i),{ok:!0,customer:$n.find(i=>i.id===e.id)};let t={contact_name:"",email:"",phone:"",address:"",notes:"",status:"lead",...e,id:`c${Date.now().toString(36)}`,created_at:new Date().toISOString()};return $n=[t,...$n],{ok:!0,customer:t}},async crm_delete(n){let e=$n.length;return $n=$n.filter(t=>t.id!==n.id),$n.length<e?{ok:!0}:{ok:!1,error:"invalid"}}};var Pf={key:"finanzen",label:"Finanzen",icon:"bank",items:[["einnahmen","Einnahmen","rating"],["ausgaben","Ausgaben","box"],["rechnungen","Rechnungen","report"]]},Lf={einnahme:["Bericht","Monitor-Abo","Lieferanten-Programm","Begleitete Pr\xFCfung","Beratung","Anderes"],ausgabe:["Software und Dienste","Domain und E-Mail","Bilder und Medien","Werbung","Weiterbildung","Hardware","Geb\xFChren","Anderes"]},Co=["Jan","Feb","M\xE4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],q0=["#dbe8fb","#fbe0dc","#fdf0c8","#d6f1e3","#f6dcf1","#e6e0f8"],X0=["#3b6fd4","#d0473b","#b98a00","#1d8a4e","#b0459c","#6a55c9"],wn=(n,e=document)=>e.querySelector(n),pa=(n,e=document)=>[...e.querySelectorAll(n)],$t=(n,e=2)=>(+n||0).toLocaleString("de-CH",{minimumFractionDigits:e,maximumFractionDigits:e}),Cd=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Es=864e5,di=n=>{let[e,t,i]=String(n||"").slice(0,10).split("-").map(Number);return new Date(e,(t||1)-1,i||1)},hi=()=>{let n=new Date;return n.setHours(0,0,0,0),n},fa=n=>`var(--c${n%6+1}, ${X0[n%6]})`,Y0=n=>`var(--c${n%6+1}s, ${q0[n%6]})`;function Po(n){let{esc:e,glyph:t,ic:i}=n,s=n.head||((c,h,f="")=>`<div class="phead"><div><div class="ey"><i></i>${c}</div><h1>${h}</h1></div><div class="ctrl">${f}</div></div>`),r=n.hubTitle||((c,h,f,m="")=>`<div class="phead hubh"><div><div class="ey"><i></i>${c}</div><h1>${h} <span>${f}</span></h1></div><div class="ctrl">${m}</div></div>`),a=n.hubTile||(({href:c,icon:h,title:f,desc:m,value:v="",unit:g="",viz:u="",foot:p=""})=>`<a class="hub" href="${c}"><div class="hub-top"><span class="hub-ic">${t(h,"gi")}</span><span class="hub-go">${i("arrow")}</span></div><h3>${f}</h3><p>${m}</p><div class="hub-v">${v!==""?`<b>${v}</b><span>${g}</span>`:""}</div><div class="hub-viz">${u}</div><div class="hub-f">${p}</div></a>`);return{esc:e,glyph:t,ic:i,head:s,hubTitle:r,hubTile:a,tile:(c,h,f,{cls:m="",go:v="",right:g=""}={})=>`<section class="t ${m}"><header class="t-h"><span class="t-l">${t(h,"gi")}${c}</span>${g}${v?`<a class="t-go" href="#${v}" aria-label="${c} \xF6ffnen">${i("arrow")}</a>`:""}</header>${f}</section>`,empty:(c,h="")=>`<div class="empty"><b>${c}</b>${h?`<span>${h}</span>`:""}</div>`,fail:c=>`<div class="empty"><b>Das hat nicht geklappt.</b><span>${c&&c.code==="forbidden"?"Daf\xFCr fehlt die Berechtigung.":"Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden."}</span></div>`}}var Tt=hi().getFullYear(),Ss={year:0,entries:null},yn={period:"jahr",cat:"",status:""};async function Lo(n,e=!1){if(!e&&Ss.entries&&Ss.year===Tt)return Ss.entries;let t=await n.api("fin_list",{year:Tt});return Ss={year:Tt,entries:(t.entries||[]).map(kd)},Ss.entries}var kd=n=>({...n,amount_chf:+n.amount_chf||0}),Io=n=>n.kind==="einnahme"&&(n.document_id||n.due_date);function ma(n){return n.status==="bezahlt"?["bezahlt","Bezahlt","st-ok"]:n.due_date&&di(n.due_date)<hi()?["ueberfaellig","\xDCberf\xE4llig","st-bad"]:["offen","Offen","st-warn"]}var Rd=(n,e)=>`<span class="fin-st ${n}">${e}</span>`,Ro=n=>Io(n)?ma(n):n.status==="bezahlt"?["bezahlt","Bezahlt","st-ok"]:["offen","Offen","st-warn"];function Z0(n,e){let t=di(n.date),i=hi();return e==="monat"?t.getFullYear()===i.getFullYear()&&t.getMonth()===i.getMonth():e==="quartal"?t.getFullYear()===i.getFullYear()&&Math.floor(t.getMonth()/3)===Math.floor(i.getMonth()/3):t.getFullYear()===Tt}var Si=n=>n.reduce((e,t)=>e+t.amount_chf,0);async function If(n,e){let t=n.split("/");return t[1]==="eintrag"?tv(t.slice(2).join("/")||"neu",e):t[1]==="einnahmen"?Rf("einnahme",e):t[1]==="ausgaben"?Rf("ausgabe",e):t[1]==="rechnungen"?ev(e):Df(e)}function K0(n,e=720,t=220){let i=Array(12).fill(0),s=Array(12).fill(0);n.forEach(u=>{let p=di(u.date).getMonth();(u.kind==="einnahme"?i:s)[p]+=u.amount_chf});let r=Math.max(100,...i,...s),a=j0(r/4),o=Math.ceil(r/a)*a,d=44,l=24,c=8,h=(e-d)/12,f=Math.min(16,h/3.2),m=hi(),v=u=>c+(t-c-l)*(1-u/o),g=`<svg class="fin-chart" viewBox="0 0 ${e} ${t}" width="${e}" height="${t}" role="img" aria-label="Einnahmen und Ausgaben pro Monat">`;for(let u=0;u<=o+.1;u+=a)g+=`<line x1="${d}" x2="${e}" y1="${v(u)}" y2="${v(u)}" class="gl"/><text x="${d-8}" y="${v(u)+4}" text-anchor="end" class="ax">${$t(u,0)}</text>`;for(let u=0;u<12;u++){let p=d+u*h+h/2,_=Tt===m.getFullYear()&&u>m.getMonth(),b=Tt===m.getFullYear()&&u===m.getMonth();b&&(g+=`<rect x="${d+u*h+2}" y="${c}" width="${h-4}" height="${t-c-l}" class="curm"/>`),g+=`<rect x="${p-f-1}" y="${v(i[u])}" width="${f}" height="${Math.max(0,v(0)-v(i[u]))}" fill="${fa(3)}" opacity="${_?.25:1}"><title>${Co[u]}: Einnahmen CHF ${$t(i[u])}</title></rect>`,g+=`<rect x="${p+1}" y="${v(s[u])}" width="${f}" height="${Math.max(0,v(0)-v(s[u]))}" fill="var(--ink)" opacity="${_?.15:.82}"><title>${Co[u]}: Ausgaben CHF ${$t(s[u])}</title></rect>`,g+=`<text x="${p}" y="${t-6}" text-anchor="middle" class="ax${b?" on":""}">${Co[u]}</text>`}return g+"</svg>"}function j0(n){let e=Math.pow(10,Math.floor(Math.log10(Math.max(1,n)))),t=n/e;return(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*e}function J0(n,e){let t=hi(),i=new Date(t.getTime()-35*Es),s=new Date(t.getTime()+49*Es),r=s-i,a=l=>Math.max(0,Math.min(100,(l-i)/r*100)),o=[];for(let l=new Date(i);l<=s;l=new Date(l.getTime()+14*Es))o.push(new Date(l));let d=n.map((l,c)=>{let h=di(l.date),f=l.due_date?di(l.due_date):new Date(h.getTime()+30*Es),[m]=ma(l),v=a(h),g=Math.max(9,a(f)-v);return`<a class="ftl-bar${m==="ueberfaellig"?" late":""}" href="#finanzen/eintrag/${encodeURIComponent(l.id)}" style="left:${Math.min(v,100-g)}%;width:${g}%;--fb:${Y0(c)};--fg:${fa(c)};top:${8+c*40}px" title="${e.esc(l.description)} \xB7 CHF ${$t(l.amount_chf)} \xB7 f\xE4llig ${l.due_date?di(l.due_date).toLocaleDateString("de-CH"):"\u2013"}"><b>${e.esc(l.customer_name||l.description)}</b><span>CHF ${$t(l.amount_chf,0)}</span></a>`}).join("");return`<div class="ftl"><div class="ftl-body" style="height:${Math.max(1,n.length)*40+12}px">${o.map(l=>`<i class="ftl-g" style="left:${a(l)}%"></i>`).join("")}${d}<div class="ftl-now" style="left:${a(t)}%"><span>Heute</span></div></div><div class="ftl-axis">${o.map(l=>`<span style="left:${a(l)}%">${l.toLocaleDateString("de-CH",{day:"numeric",month:"short"})}</span>`).join("")}</div></div>`}async function Df(n){let e=Po(n),{view:t}=n,s=`${`<div class="seg" id="finY">${[Tt-1,Tt].map(b=>`<button data-y="${b}" class="${b===Tt?"on":""}">${b}</button>`).join("")}</div>`}<a class="btn btn--w" href="#finanzen/eintrag/neu-ausgabe">${e.ic("plus")}Ausgabe</a><a class="btn btn--p" href="#finanzen/eintrag/neu-einnahme" data-metal>${e.ic("plus")}Einnahme</a>`;t.innerHTML=e.hubTitle(`Finanzen \xB7 ${Tt}`,"Finanzen","Einnahmen und Ausgaben",s)+'<div class="ld">Daten werden geladen \u2026</div>';let r;try{r=await Lo(n,!0)}catch(b){t.querySelector(".ld").outerHTML=`<section class="t">${e.fail(b)}</section>`;return}let a=r.filter(b=>di(b.date).getFullYear()===Tt),o=a.filter(b=>b.kind==="einnahme"),d=a.filter(b=>b.kind==="ausgabe"),l=Si(o),c=Si(d),h=l-c,f=r.filter(b=>Io(b)&&b.status!=="bezahlt").sort((b,x)=>(b.due_date||"").localeCompare(x.due_date||"")),m=f.filter(b=>ma(b)[0]==="ueberfaellig"),v={};d.forEach(b=>v[b.category||"Anderes"]=(v[b.category||"Anderes"]||0)+b.amount_chf);let g=Object.entries(v).sort((b,x)=>x[1]-b[1]),u=(b,x,T,S,R="")=>e.tile(b,x,`<div class="big fin-big ${R}"><span class="cur">CHF</span>${T}</div><div class="sub" style="margin-top:10px">${S}</div>`,{cls:"c3 fin-kpi"}),p='<div class="g">'+u(`Einnahmen \xB7 ${Tt}`,"rating",$t(l,0),`${o.length} ${o.length===1?"Eintrag":"Eintr\xE4ge"}`,"pos")+u(`Ausgaben \xB7 ${Tt}`,"box",$t(c,0),`${d.length} ${d.length===1?"Eintrag":"Eintr\xE4ge"}`)+u("Ergebnis","bank",`${h<0?"\u2212":""}${$t(Math.abs(h),0)}`,h>=0?"Einnahmen minus Ausgaben":"Mehr ausgegeben als eingenommen",h>=0?"pos":"neg")+u("Offene Rechnungen","report",$t(Si(f),0),f.length?`${f.length} offen${m.length?` \xB7 <b class="fin-late">${m.length} \xFCberf\xE4llig</b>`:""}`:"Alles bezahlt",m.length?"neg":"")+"</div>";r.length?p+='<div class="g" style="margin-top:var(--gap)">'+e.tile(`Einnahmen und Ausgaben pro Monat \xB7 ${Tt}`,"rating",`<div class="legend fin-leg"><span><i style="background:${fa(3)}"></i>Einnahmen</span><span><i style="background:var(--ink)"></i>Ausgaben</span></div><div class="fin-chart-w" id="finChart"></div>`,{cls:"c8"})+e.tile("Ausgaben nach Kategorie","layers",g.length?`<div class="rows">${g.map(([b,x],T)=>`<div class="row"><span><i class="fin-sw" style="background:${fa(T)}"></i>${e.esc(b)}</span><span>CHF ${$t(x,0)}<em>${c?Math.round(x/c*100):0} %</em></span><div class="bar"><i style="width:${c?x/c*100:0}%;background:${fa(T)}"></i></div></div>`).join("")}</div>`:e.empty("Noch keine Ausgaben."),{cls:"c4 fin-cat",go:"finanzen/ausgaben"})+e.tile("Offene Rechnungen \xB7 Zeitachse","cal",f.length?J0(f.slice(0,8),e)+'<div class="legend" style="margin-top:12px"><span><i class="fin-pas"></i>Rechnungsdatum bis F\xE4lligkeit</span><span><i class="fin-now"></i>Heute</span><span><i class="fin-late-i"></i>\xFCberf\xE4llig</span></div>':e.empty("Keine offenen Rechnungen.","Alles bezahlt."),{cls:"c12",go:"finanzen/rechnungen"})+"</div>":p+=`<section class="t" style="margin-top:var(--gap)">${e.empty("Noch keine Eintr\xE4ge.",'Erfassen Sie die erste <a class="ul" href="#finanzen/eintrag/neu-einnahme">Einnahme</a> oder <a class="ul" href="#finanzen/eintrag/neu-ausgabe">Ausgabe</a>. Rechnungen aus \xABDokumente\xBB erscheinen hier automatisch.')}</section>`,p+='<div class="hubs" style="margin-top:var(--gap)">'+e.hubTile({href:"#finanzen/einnahmen",icon:"rating",title:"Einnahmen",desc:"Verkaufte Berichte, Abos und Pr\xFCfungen, mit Kunde und Status.",value:$t(l,0),unit:`CHF \xB7 ${Tt}`,foot:`${o.length} Eintr\xE4ge`})+e.hubTile({href:"#finanzen/ausgaben",icon:"box",title:"Ausgaben",desc:"Software, Domain, Bilder, Werbung: alles, was Nox kostet.",value:$t(c,0),unit:`CHF \xB7 ${Tt}`,foot:g[0]?`Gr\xF6sster Posten: ${e.esc(g[0][0])}`:"Noch keine Ausgaben"})+e.hubTile({href:"#finanzen/rechnungen",icon:"report",title:"Rechnungen",desc:"Gestellte Rechnungen mit F\xE4lligkeit. Bezahlte mit einem Klick abhaken.",value:String(f.length),unit:"offen",foot:m.length?`<span class="fin-st st-bad">${m.length} \xFCberf\xE4llig</span>`:"Nichts \xFCberf\xE4llig"})+"</div>",t.innerHTML=e.hubTitle(`Finanzen \xB7 ${Tt}`,"Finanzen","Einnahmen und Ausgaben",s)+p,Q0(n,()=>Df(n));let _=wn("#finChart",t);if(_){let b=()=>{if(!_.isConnected){removeEventListener("resize",T);return}let S=Math.max(280,_.clientWidth);_.innerHTML=K0(a,S,S<520?200:240)},x,T=()=>{clearTimeout(x),x=setTimeout(b,120)};b(),addEventListener("resize",T)}}function Q0(n,e){pa("#finY button",n.view).forEach(t=>t.addEventListener("click",()=>{Tt=+t.dataset.y,Ss.entries=null,e()}))}async function Rf(n,e){let t=Po(e),{view:i}=e,s=n==="einnahme"?"Einnahmen":"Ausgaben",r=`<button class="btn btn--w" id="finCsv">${t.ic("file")}CSV</button><a class="btn btn--p" href="#finanzen/eintrag/neu-${n}" data-metal>${t.ic("plus")}${n==="einnahme"?"Einnahme":"Ausgabe"}</a>`;i.innerHTML=t.head(`Finanzen \xB7 ${Tt}`,s,r)+'<div class="ld">Daten werden geladen \u2026</div>';let a;try{a=await Lo(e)}catch(d){i.querySelector(".ld").outerHTML=`<section class="t">${t.fail(d)}</section>`;return}let o=()=>{let d=a.filter(g=>g.kind===n&&Z0(g,yn.period)&&(!yn.cat||(g.category||"Anderes")===yn.cat)&&(!yn.status||Ro(g)[0]===yn.status||yn.status==="offen"&&Ro(g)[0]==="ueberfaellig")).sort((g,u)=>u.date.localeCompare(g.date)),l=[...new Set(a.filter(g=>g.kind===n).map(g=>g.category||"Anderes"))],c=Si(d),h=Si(d.filter(g=>g.status==="bezahlt")),f=`<div class="fin-filt"><div class="seg" id="finP">${[["monat","Monat"],["quartal","Quartal"],["jahr",`Jahr ${Tt}`]].map(([g,u])=>`<button data-p="${g}" class="${yn.period===g?"on":""}">${u}</button>`).join("")}</div><select class="sel" id="finC" aria-label="Kategorie"><option value="">Alle Kategorien</option>${[...new Set([...Lf[n],...l])].map(g=>`<option ${yn.cat===g?"selected":""}>${t.esc(g)}</option>`).join("")}</select><select class="sel" id="finS" aria-label="Status"><option value="">Alle Status</option><option value="offen" ${yn.status==="offen"?"selected":""}>Offen</option><option value="bezahlt" ${yn.status==="bezahlt"?"selected":""}>Bezahlt</option></select></div>`,m=`<div class="fin-sum"><div><span>Total</span><b>CHF ${$t(c)}</b></div><div><span>${n==="einnahme"?"Eingegangen":"Bezahlt"}</span><b>CHF ${$t(h)}</b></div><div><span>Offen</span><b>CHF ${$t(c-h)}</b></div><div><span>Eintr\xE4ge</span><b>${d.length}</b></div></div>`,v=d.length?`<div class="scroll"><table class="tbl mtbl ftbl"><thead><tr><th>Datum</th><th>Beschreibung</th><th>Kategorie</th><th>${n==="einnahme"?"Kunde":"Lieferant / Notiz"}</th><th>Status</th><th class="r">Betrag CHF</th></tr></thead><tbody>${d.map(g=>{let[,u,p]=Ro(g);return`<tr class="cl" data-id="${t.esc(g.id)}"><td data-l="Datum" style="white-space:nowrap">${di(g.date).toLocaleDateString("de-CH")}</td><td class="w">${t.esc(g.description||"\u2013")}</td><td data-l="Kategorie">${t.esc(g.category||"Anderes")}</td><td data-l="${n==="einnahme"?"Kunde":"Notiz"}">${t.esc((n==="einnahme"?g.customer_name:g.note)||"\u2013")}</td><td data-l="Status">${Rd(p,u)}</td><td class="r fin-amt">${$t(g.amount_chf)}</td></tr>`}).join("")}</tbody><tfoot><tr><td colspan="5">Summe \xB7 ${d.length} ${d.length===1?"Eintrag":"Eintr\xE4ge"}</td><td class="r">${$t(c)}</td></tr></tfoot></table></div>`:t.empty(a.some(g=>g.kind===n)?"Keine Eintr\xE4ge f\xFCr diesen Filter.":"Noch keine Eintr\xE4ge.",a.some(g=>g.kind===n)?"Zeitraum, Kategorie oder Status \xE4ndern.":`<a class="ul" href="#finanzen/eintrag/neu-${n}">Ersten Eintrag erfassen</a>`);wn(".fin-list",i).innerHTML=`<section class="t"><header class="t-h fin-th">${f}</header>${m}${v}</section>`,wn("#finP",i).addEventListener("click",g=>{let u=g.target.closest("button");u&&(yn.period=u.dataset.p,o())}),wn("#finC",i).addEventListener("change",g=>{yn.cat=g.target.value,o()}),wn("#finS",i).addEventListener("change",g=>{yn.status=g.target.value,o()}),pa("tr.cl",i).forEach(g=>g.addEventListener("click",()=>e.go(`finanzen/eintrag/${encodeURIComponent(g.dataset.id)}`))),wn("#finCsv",i).onclick=()=>Nf(d,`nox-${n==="einnahme"?"einnahmen":"ausgaben"}-${Tt}-${yn.period}.csv`)};i.querySelector(".ld").outerHTML='<div class="fin-list"></div>',o()}function Nf(n,e){let t=r=>`"${String(r??"").replace(/"/g,'""')}"`,i=[["Datum","Art","Beschreibung","Kategorie","Kunde","Status","F\xE4llig","Betrag CHF"].map(t).join(";")].concat(n.map(r=>[r.date,r.kind==="einnahme"?"Einnahme":"Ausgabe",r.description,r.category,r.customer_name||"",Ro(r)[1],r.due_date||"",(+r.amount_chf).toFixed(2)].map(t).join(";"))),s=document.createElement("a");s.href=URL.createObjectURL(new Blob(["\uFEFF"+i.join(`\r
`)],{type:"text/csv;charset=utf-8"})),s.download=e,document.body.appendChild(s),s.click(),setTimeout(()=>{URL.revokeObjectURL(s.href),s.remove()},500)}async function ev(n){let e=Po(n),{view:t}=n,i=`<button class="btn btn--w" id="finCsv">${e.ic("file")}CSV</button><a class="btn btn--p" href="#finanzen/eintrag/neu-einnahme" data-metal>${e.ic("plus")}Rechnung erfassen</a>`;t.innerHTML=e.head(`Finanzen \xB7 ${Tt}`,"Rechnungen",i)+'<div class="ld">Daten werden geladen \u2026</div>';let s;try{s=await Lo(n)}catch(o){t.querySelector(".ld").outerHTML=`<section class="t">${e.fail(o)}</section>`;return}let r="offen",a=()=>{let o=s.filter(Io),d=g=>o.filter(u=>ma(u)[0]===g),l=(r==="alle"?o:r==="offen"?o.filter(g=>g.status!=="bezahlt"):d(r)).sort((g,u)=>(g.status==="bezahlt")-(u.status==="bezahlt")||(g.due_date||g.date).localeCompare(u.due_date||u.date)),c=(g,u,p,_,b)=>`<button class="fin-k${r===u?" on":""}" data-f="${u}"><span>${Rd(b,g)}</span><b>${p}</b><em>CHF ${$t(_,0)}</em></button>`,h=o.filter(g=>g.status!=="bezahlt"),f=`<div class="fin-ks">${c("Offen","offen",h.length,Si(h),"st-warn")}${c("\xDCberf\xE4llig","ueberfaellig",d("ueberfaellig").length,Si(d("ueberfaellig")),"st-bad")}${c("Bezahlt","bezahlt",d("bezahlt").length,Si(d("bezahlt")),"st-ok")}${c("Alle","alle",o.length,Si(o),"st-info")}</div>`,m=hi(),v=l.length?`<div class="scroll"><table class="tbl mtbl ftbl"><thead><tr><th>Rechnung</th><th>Kunde</th><th>Datum</th><th>F\xE4llig</th><th>Status</th><th class="r">Betrag CHF</th><th></th></tr></thead><tbody>${l.map(g=>{let[u,p,_]=ma(g),b=g.due_date?di(g.due_date):null,x=b?Math.round((b-m)/Es):null;return`<tr data-id="${e.esc(g.id)}"><td class="w"><a class="fin-a" href="#finanzen/eintrag/${encodeURIComponent(g.id)}">${e.esc(g.description||"Rechnung")}</a></td><td data-l="Kunde">${e.esc(g.customer_name||"\u2013")}</td><td data-l="Datum" style="white-space:nowrap">${di(g.date).toLocaleDateString("de-CH")}</td><td data-l="F\xE4llig" style="white-space:nowrap">${b?b.toLocaleDateString("de-CH"):"\u2013"}${b&&u!=="bezahlt"?`<small class="fin-dd ${x<0?"neg":""}">${x<0?`${-x} T. \xFCberf\xE4llig`:x===0?"heute":`in ${x} T.`}</small>`:""}</td><td data-l="Status">${Rd(_,p)}</td><td class="r fin-amt" data-l="Betrag">${$t(g.amount_chf)}</td><td class="r">${u!=="bezahlt"?`<button class="btn btn--w btn--s" data-paid="${e.esc(g.id)}">${e.ic("check")}Bezahlt</button>`:""}</td></tr>`}).join("")}</tbody></table></div>`:e.empty(o.length?"Keine Rechnungen in dieser Ansicht.":"Noch keine Rechnungen.",o.length?"":"Rechnungen aus \xABDokumente\xBB erscheinen hier automatisch, oder Sie erfassen eine Einnahme mit F\xE4lligkeit.");wn(".fin-list",t).innerHTML=f+`<section class="t" style="margin-top:var(--gap)">${v}</section>`,pa(".fin-k",t).forEach(g=>g.addEventListener("click",()=>{r=g.dataset.f,a()})),pa("[data-paid]",t).forEach(g=>g.addEventListener("click",async()=>{let u=s.find(p=>p.id===g.dataset.paid);if(u){g.disabled=!0;try{let p=await n.api("fin_save",{entry:{...u,status:"bezahlt"}});Object.assign(u,kd(p.entry||{...u,status:"bezahlt"})),n.toast("Als bezahlt markiert"),a()}catch{g.disabled=!1,n.toast("Speichern hat nicht geklappt")}}})),wn("#finCsv",t).onclick=()=>Nf(l,`nox-rechnungen-${Tt}.csv`)};t.querySelector(".ld").outerHTML='<div class="fin-list"></div>',a()}async function tv(n,e){let t=Po(e),{view:i}=e,s=n.startsWith("neu");i.innerHTML=t.head("Finanzen",s?"Neuer Eintrag":"Eintrag","")+'<div class="ld">Wird geladen \u2026</div>';let r=[],a=[];try{[r,a]=await Promise.all([Lo(e),e.api("crm_list").then(g=>g.customers||[]).catch(()=>[])])}catch(g){i.querySelector(".ld").outerHTML=`<section class="t">${t.fail(g)}</section>`;return}let o=s?{id:"",date:Cd(hi()),kind:n==="neu-ausgabe"?"ausgabe":"einnahme",amount_chf:"",category:"",description:"",customer_id:"",status:n==="neu-ausgabe"?"bezahlt":"offen",due_date:"",note:""}:r.find(g=>String(g.id)===decodeURIComponent(n));if(!o){i.innerHTML=t.head("Finanzen","Eintrag")+`<section class="t">${t.empty("Diesen Eintrag gibt es nicht mehr.",'<a class="ul" href="#finanzen">Zur\xFCck zu Finanzen</a>')}</section>`;return}let d=o.kind==="ausgabe"?"finanzen/ausgaben":Io(o)?"finanzen/rechnungen":"finanzen/einnahmen",l=(g,u)=>`<option value="" ${u?"":"selected"} disabled>Kategorie w\xE4hlen</option>${[...new Set([...Lf[g],...u?[u]:[]])].map(p=>`<option ${p===u?"selected":""}>${t.esc(p)}</option>`).join("")}`,c=`<a class="btn btn--w" href="#${d}">${t.ic("left")}Zur\xFCck</a>`;i.innerHTML=t.head(`Finanzen \xB7 ${o.kind==="einnahme"?"Einnahme":"Ausgabe"}`,s?"Neuer Eintrag":t.esc(o.description||"Eintrag"),c)+`<div class="fin-ed"><form class="t form" id="finF" novalidate>
      <div class="seg fin-kind" id="finK" role="radiogroup" aria-label="Art">${[["einnahme","Einnahme"],["ausgabe","Ausgabe"]].map(([g,u])=>`<button type="button" role="radio" data-k="${g}" class="${o.kind===g?"on":""}" aria-checked="${o.kind===g}">${u}</button>`).join("")}</div>
      <div class="two"><label>Datum<input type="date" name="date" value="${t.esc(String(o.date).slice(0,10))}" required></label><label>Betrag CHF<input name="amount" inputmode="decimal" placeholder="0.00" value="${o.amount_chf!==""?(+o.amount_chf).toFixed(2):""}" required></label></div>
      <label>Beschreibung<input name="description" maxlength="140" value="${t.esc(o.description)}" placeholder="${o.kind==="einnahme"?"z. B. Vollbericht f\xFCr beispiel.ch":"z. B. Domain noxsecure.com, 1 Jahr"}" required></label>
      <div class="two"><label>Kategorie<select name="category" required>${l(o.kind,o.category)}</select></label><label>Status<select name="status"><option value="offen" ${o.status!=="bezahlt"?"selected":""}>Offen</option><option value="bezahlt" ${o.status==="bezahlt"?"selected":""}>Bezahlt</option></select></label></div>
      <div class="two fin-inc" ${o.kind==="einnahme"?"":"hidden"}><label>Kunde<select name="customer_id"><option value="">${a.length?"Kein Kunde":"Noch keine Kunden erfasst"}</option>${a.map(g=>`<option value="${t.esc(g.id)}" ${String(g.id)===String(o.customer_id)?"selected":""}>${t.esc(g.name)}</option>`).join("")}</select></label><label>F\xE4llig am<input type="date" name="due_date" value="${t.esc(String(o.due_date||"").slice(0,10))}"></label></div>
      <label>Beleg-Notiz<textarea name="note" rows="3" maxlength="600" placeholder="Belegnummer, Lieferant, wo der Beleg abgelegt ist \u2026">${t.esc(o.note||"")}</textarea></label>
      <p class="form-msg" hidden></p>
      <div class="acts"><button class="btn btn--p" type="submit" data-metal>${t.ic("check")}${s?"Eintrag speichern":"\xC4nderungen speichern"}</button>${s?"":`<button class="btn btn--g btn--d" type="button" id="finDel">${t.ic("trash")}L\xF6schen</button>`}</div>
    </form>
    <aside class="side-col">${t.tile("Hinweis","flag",`<p class="note">${o.document_id?"Dieser Eintrag geh\xF6rt zu einer Rechnung aus \xABDokumente\xBB.":"Rechnungen mit F\xE4lligkeit erscheinen unter \xABRechnungen\xBB und auf der Zeitachse."}</p><p class="note" style="margin-top:8px">Betr\xE4ge in CHF. Die Mehrwertsteuer wird hier nicht separat gef\xFChrt.</p>`)}</aside></div>`;let h=wn("#finF",i),f=(g,u=!0)=>{let p=wn(".form-msg",h);p.textContent=g,p.hidden=!g,p.classList.toggle("bad",u)},m=o.kind;wn("#finK",i).addEventListener("click",g=>{let u=g.target.closest("button");!u||u.dataset.k===m||(m=u.dataset.k,pa("#finK button",i).forEach(p=>{p.classList.toggle("on",p===u),p.setAttribute("aria-checked",p===u)}),h.category.innerHTML=l(m,""),wn(".fin-inc",h).hidden=m!=="einnahme")}),h.addEventListener("submit",async g=>{g.preventDefault(),g.stopPropagation();let u=parseFloat(String(h.amount.value).replace(/['’\s]/g,"").replace(",","."));if(!h.date.value)return f("Bitte ein Datum w\xE4hlen.");if(!(u>0))return f("Bitte einen Betrag gr\xF6sser als 0 eingeben.");if(!h.description.value.trim())return f("Bitte eine Beschreibung eingeben.");if(!h.category.value)return f("Bitte eine Kategorie w\xE4hlen.");let p=a.find(x=>String(x.id)===h.customer_id.value),_={...s?{}:{id:o.id},date:h.date.value,kind:m,amount_chf:Math.round(u*100)/100,category:h.category.value,description:h.description.value.trim(),status:h.status.value,note:h.note.value.trim(),customer_id:m==="einnahme"&&h.customer_id.value||null,customer_name:m==="einnahme"&&(p?.name||(s?null:o.customer_name))||null,due_date:m==="einnahme"&&h.due_date.value||null,document_id:o.document_id||null},b=wn("button[type=submit]",h);b.disabled=!0,f("");try{let x=await e.api("fin_save",{entry:_}),T=kd(x.entry||_);s?r.push(T):Object.assign(o,T),e.toast(s?"Eintrag gespeichert":"\xC4nderungen gespeichert"),e.go(m==="ausgabe"?"finanzen/ausgaben":T.due_date||T.document_id?"finanzen/rechnungen":"finanzen/einnahmen")}catch(x){b.disabled=!1,f(x&&x.code==="forbidden"?"Daf\xFCr fehlt die Berechtigung.":x&&x.code==="invalid"?"Bitte die Angaben pr\xFCfen.":"Speichern hat nicht geklappt. Bitte nochmals versuchen.")}},!0);let v=wn("#finDel",i);v&&v.addEventListener("click",async()=>{if(!v.dataset.sure){v.dataset.sure="1",v.innerHTML=`${t.ic("trash")}Wirklich l\xF6schen?`,setTimeout(()=>{v.isConnected&&(delete v.dataset.sure,v.innerHTML=`${t.ic("trash")}L\xF6schen`)},4e3);return}v.disabled=!0;try{await e.api("fin_delete",{id:o.id}),Ss.entries=r.filter(g=>g!==o),e.toast("Eintrag gel\xF6scht"),e.go(d)}catch{v.disabled=!1,f("L\xF6schen hat nicht geklappt.")}})}var ko=[{id:"k1",name:"Beispiel Treuhand AG"},{id:"k2",name:"Muster Bau GmbH"},{id:"k3",name:"Demo Praxis Z\xFCrich"},{id:"k4",name:"Alpen Beispiel AG"},{id:"k5",name:"Muster Logistik AG"}],kf=null;function nv(){let n=hi().getFullYear(),e=(c,h)=>`${n}-${String(c).padStart(2,"0")}-${String(h).padStart(2,"0")}`,t=[],i=0,s=c=>t.push({id:`f${++i}`,document_id:null,due_date:null,customer_id:null,customer_name:null,note:"",...c}),r=c=>({customer_id:ko[c].id,customer_name:ko[c].name}),a=hi().getMonth()+1;for(let c=1;c<=a;c++)s({date:e(c,3),kind:"ausgabe",amount_chf:9,category:"Bilder und Medien",description:"Bild-Credits (Beispiel)",status:"bezahlt",note:"Monatsabo, Kreditkarte"}),c>=6&&s({date:e(c,12),kind:"ausgabe",amount_chf:18.5,category:"Software und Dienste",description:"Datenbank und Hosting (Beispiel)",status:"bezahlt"});s({date:e(2,8),kind:"ausgabe",amount_chf:24.9,category:"Domain und E-Mail",description:"Domain noxsecure.com, 1 Jahr (Beispiel)",status:"bezahlt"}),s({date:e(2,8),kind:"ausgabe",amount_chf:59,category:"Domain und E-Mail",description:"E-Mail-Paket, 1 Jahr (Beispiel)",status:"bezahlt"}),s({date:e(4,19),kind:"ausgabe",amount_chf:129,category:"Weiterbildung",description:"Fachbuch Websicherheit (Beispiel)",status:"bezahlt"}),s({date:e(9,2),kind:"ausgabe",amount_chf:150,category:"Werbung",description:"Anzeigen-Test LinkedIn (Beispiel)",status:"bezahlt"}),s({date:e(11,21),kind:"ausgabe",amount_chf:89,category:"Hardware",description:"USB-Sicherheitsschl\xFCssel, 2 St\xFCck (Beispiel)",status:"bezahlt"}),s({date:e(Math.max(1,a),10),kind:"ausgabe",amount_chf:45,category:"Software und Dienste",description:"Schriftlizenz (Beispiel)",status:"offen",note:"Rechnung kommt per Post"}),s({date:e(8,14),kind:"einnahme",amount_chf:290,category:"Bericht",description:"Vollbericht beispiel-treuhand.ch",status:"bezahlt",document_id:"R-2026-001",due_date:e(9,13),...r(0)}),s({date:e(9,20),kind:"einnahme",amount_chf:290,category:"Bericht",description:"Vollbericht muster-bau.ch",status:"bezahlt",document_id:"R-2026-002",due_date:e(10,20),...r(1)});for(let c=10;c<=a;c++)s({date:e(c,1),kind:"einnahme",amount_chf:49,category:"Monitor-Abo",description:`Monitor Basis, ${Co[c-1]}`,status:c<a?"bezahlt":"offen",document_id:`R-2026-0${c}0`,due_date:e(c,c===2?28:30),...r(0)});s({date:e(10,28),kind:"einnahme",amount_chf:480,category:"Begleitete Pr\xFCfung",description:"Begleitete Pr\xFCfung demo-praxis.ch",status:"bezahlt",document_id:"R-2026-004",due_date:e(11,27),...r(2)});let o=hi(),d=c=>Cd(new Date(o.getTime()-c*Es)),l=c=>Cd(new Date(o.getTime()+c*Es));return s({date:d(40),kind:"einnahme",amount_chf:290,category:"Bericht",description:"Vollbericht alpen-beispiel.ch",status:"offen",document_id:"R-2026-005",due_date:d(10),...r(3)}),s({date:d(18),kind:"einnahme",amount_chf:640,category:"Lieferanten-Programm",description:"Lieferanten-Programm, 8 Lieferanten",status:"offen",document_id:"R-2026-006",due_date:l(12),...r(4)}),s({date:d(6),kind:"einnahme",amount_chf:290,category:"Bericht",description:"Vollbericht muster-logistik.ch",status:"offen",document_id:"R-2026-007",due_date:l(24),...r(4)}),s({date:d(2),kind:"einnahme",amount_chf:180,category:"Beratung",description:"Workshop E-Mail-Schutz, 2 Std.",status:"offen",document_id:"R-2026-008",due_date:l(28),...r(1)}),s({date:`${n-1}-11-20`,kind:"ausgabe",amount_chf:24.9,category:"Domain und E-Mail",description:"Domain-Reservation (Beispiel)",status:"bezahlt"}),t}var Ad=()=>kf||(kf=nv()),ua=n=>new Promise(e=>setTimeout(()=>e(n),140)),Ff={fin_list:({year:n}={})=>ua({ok:!0,entries:Ad().filter(e=>!n||String(e.date).startsWith(String(n))).map(e=>({...e}))}),fin_save:({entry:n}={})=>{if(!n||!(+n.amount_chf>0)||!n.date||!["einnahme","ausgabe"].includes(n.kind))return Promise.reject(Object.assign(new Error("invalid"),{code:"invalid"}));let e=Ad(),t=ko.find(s=>s.id===n.customer_id),i={note:"",document_id:null,...n,customer_name:n.kind==="einnahme"&&(t?.name||n.customer_name)||null};if(n.id){let s=e.findIndex(r=>r.id===n.id);return s>=0&&(e[s]={...e[s],...i}),ua({ok:!0,entry:{...e[s]}})}return i.id=`f${Date.now().toString(36)}`,e.push(i),ua({ok:!0,entry:{...i}})},fin_delete:({id:n}={})=>{let e=Ad(),t=e.findIndex(i=>i.id===n);return t>=0&&e.splice(t,1),ua({ok:!0})},crm_list:()=>ua({ok:!0,customers:ko.map(n=>({...n}))})};var $f={key:"dokumente",label:"Dokumente",icon:"report",items:[["neu","Neu erstellen","abc"],["archiv","Archiv","layers"],["absender","Absender","bank"]]},sv=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Mt={},we=n=>(Mt.esc||sv)(n),Pt=n=>Mt.ic?Mt.ic(n):"",Hn=n=>Mt.glyph?Mt.glyph(n,"gi"):Pt(n),Ts=n=>Mt.toast?Mt.toast(n):console.log(n),Bo=n=>Mt.go?Mt.go(n):location.hash=n.replace(/^#/,""),mt=(n,e=document)=>e.querySelector(n),ur=(n,e=document)=>[...e.querySelectorAll(n)],Cs=(n,e,t="")=>Mt.head?Mt.head(n,e,t):`<div class="phead"><div><div class="ey"><i></i>${n}</div><h1>${e}</h1></div><div class="ctrl">${t}</div></div>`,Uf=(n,e,t,i="")=>`<div class="phead hubh"><div><div class="ey"><i></i>${n}</div><h1>${e} <span>${t}</span></h1></div><div class="ctrl">${i}</div></div>`,Pd=({href:n,icon:e,title:t,desc:i,value:s="",unit:r="",viz:a="",foot:o=""})=>`<a class="hub" href="${n}"><div class="hub-top"><span class="hub-ic">${Hn(e)}</span><span class="hub-go">${Pt("arrow")}</span></div><h3>${t}</h3><p>${i}</p><div class="hub-v">${s!==""?`<b>${s}</b><span>${r}</span>`:""}</div><div class="hub-viz">${a}</div><div class="hub-f">${o}</div></a>`,Ud=(n,e="")=>`<div class="empty"><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,Vo=()=>`<section class="t">${Ud("Das hat nicht geklappt.","Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden.")}</section>`,Kt=n=>{let e=Math.round((+n||0)*100)/100,t=e<0,[i,s]=Math.abs(e).toFixed(2).split(".");return`${t?"\u2212":""}${i.replace(/\B(?=(\d{3})+(?!\d))/g,"'")}.${s}`},Dt=n=>{let e=parseFloat(String(n??"").replace(/['’\s]/g,"").replace(",","."));return isFinite(e)?e:0},Wi=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,qi=(n,e)=>{let t=n?new Date(n+"T12:00:00"):new Date;return t.setDate(t.getDate()+e),Wi(t)},Ei=n=>{if(!n)return"";let e=new Date(String(n).length<=10?n+"T12:00:00":n);return isNaN(e)?we(n):e.toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"})},rv=n=>n?new Date(n).toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"}):"\u2013",At={rechnung:{label:"Rechnung",word:"Rechnung",prefix:"R",icon:"report",desc:"Leistungen verrechnen, mit Zahlungsangaben und F\xE4lligkeit.",money:!0},offerte:{label:"Offerte",word:"Offerte",prefix:"O",icon:"abc",desc:"Projekt, Umfang und Preis anbieten, mit Zeitplan und Annahme.",money:!0},vertrag:{label:"Vertrag",word:"Vertrag",prefix:"V",icon:"lock",desc:"Parteien, Gegenstand, Laufzeit und Bestimmungen, zum Unterschreiben.",money:!1},bericht:{label:"Bericht",word:"Bericht",prefix:"B",icon:"rating",desc:"Ergebnis einer Pr\xFCfung: Note, Befunde, n\xE4chste Schritte.",money:!1},mahnung:{label:"Mahnung",word:"Mahnung",prefix:"M",icon:"bell",desc:"An eine offene Rechnung erinnern, mit neuer Frist.",money:!0}},zo=[["entwurf","Entwurf"],["versendet","Versendet"],["bezahlt","Bezahlt"],["abgelehnt","Abgelehnt"]],av=n=>(zo.find(e=>e[0]===n)||zo[0])[1],Fd={entwurf:"c-grey",versendet:"c-blue",bezahlt:"c-green",abgelehnt:"c-red"},Hf=n=>`<span class="dk-st ${Fd[n]||"c-grey"}"><i></i>${av(n)}</span>`,$o={name:"Nox Security",person:"Timo Hinners",street:"H\xF6libachstrasse 122b",zip_city:"8912 Obfelden",email:"info@noxsecure.com",web:"noxsecure.com",uid:"",bank:"",iban:"",vat:!1,vat_rate:8.1};function Ai(n){let e=Wi(new Date),t={recipient:{name:"",contact:"",street:"",zip_city:"",email:""},date:e,title:"",notes:""};return n==="rechnung"?{...t,due:qi(e,30),period:"",positions:[{text:"",qty:1,price:0}],terms:"Zahlbar innert 30 Tagen netto."}:n==="mahnung"?{...t,due:qi(e,10),stage:"1",ref:"",ref_date:"",positions:[{text:"Offener Betrag aus Rechnung",qty:1,price:0}],terms:"Bitte begleichen Sie den offenen Betrag bis zum genannten Datum. Hat sich Ihre Zahlung mit diesem Schreiben gekreuzt, betrachten Sie es als gegenstandslos."}:n==="offerte"?{...t,valid:qi(e,30),rows:[["Projekt",""],["Umfang",""],["Start",""]],positions:[{text:"",qty:1,price:0}],schedule:[["",""]]}:n==="vertrag"?{...t,rows:[["Parteien",""],["Gegenstand",""],["Laufzeit",""],["Verg\xFCtung",""],["K\xFCndigung",""]],clauses:[["Leistung",""],["Mitwirkung",""],["Vertraulichkeit",""],["Haftung",""],["Recht und Gerichtsstand",""]]}:n==="bericht"?{...t,checked:"",rows:[["Gesamtnote",""],["Gepr\xFCft",""],["Befunde",""],["Wichtigster Schritt",""]],findings:[["","","Hinweis"]],areas:[["E-Mail-Schutz",""],["Verschl\xFCsselung",""],["Website",""]],steps:[""]}:t}var ov=n=>(n.positions||[]).reduce((e,t)=>e+Dt(t.qty)*Dt(t.price),0);function xa(n,e,t){let i=ov(e),s=t.vat?Math.round(i*Dt(t.vat_rate))/100:0;return{sub:i,vat:s,total:Math.round((i+s)*100)/100,show:!!At[n]?.money}}var lv='<svg aria-hidden="true" viewBox="0 0 97.7 100" style="width:18px;height:18px;flex:none"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>',ht=(n,e)=>String(n??"").trim()?we(n):`<span class="ph">${e}</span>`,hr=(...n)=>n.filter(e=>e!=null&&e!=="").map(e=>`<div>${e}</div>`).join("");function Vf(n){return`<div class="dp-brand"><div class="dp-logo">${lv}<span>nox</span></div><div class="dp-sub">${n}</div></div>`}function cv(n,e,t,i=""){let s=(n.zip_city||"").replace(/^\d{4,5}\s*/,"").trim();return`<div class="dp-foot">${i}<div class="dp-fl"><span>${we(n.name||"Nox Security")}${s?", "+we(s):""}</span><span>Seite ${e} von ${t}</span></div></div>`}function dr(n){return hr(ht(n.name,"[Firma]"),n.person?we(n.person):"",ht(n.street,"[Strasse Nr.]"),ht(n.zip_city,"[PLZ Ort]"),n.email?we(n.email):"",n.web?we(n.web):"")}function ga(n){return hr(ht(n.name,"[Empf\xE4nger]"),n.contact?we(n.contact):"",n.street?we(n.street):"",ht(n.zip_city,"[PLZ Ort]"))}function Do(n,e,t){return`<div class="dp-head">${Vf(n)}<div class="dp-meta">${e.map(([i,s])=>`<div class="dp-ml">${i}</div><div class="dp-mv">${s}</div>`).join("")}</div></div><h1 class="dp-word">${we(t)}</h1><div class="dp-rule"></div>`}function No(n,e){return`<div class="dp-fhead">${Vf(n)}</div><h1 class="dp-fword">${we(e)}</h1><div class="dp-rule"></div>`}var Fo=(n,e=!1)=>`<div class="dp-rows">${n.filter(t=>(t[0]||"").trim()||(t[1]||"").trim()).map((t,i)=>`<div class="dp-rl">${e?`<span class="dp-n">${i+1}</span>`:""}${we(t[0])}</div><div class="dp-rv">${ht(t[1],"[\u2026]")}</div>`).join("")}</div>`;function Ld(n){return`<table class="dp-tbl"><thead><tr><th>Leistung</th><th>Menge \xD7 Ansatz</th><th>Betrag CHF</th></tr></thead><tbody>${n.map(e=>`<tr><td>${ht(e.text,"[Leistung]")}</td><td>${we(String(Dt(e.qty)).replace(".","."))} \xD7 ${Kt(e.price)}</td><td>${Kt(Dt(e.qty)*Dt(e.price))}</td></tr>`).join("")}</tbody></table>`}function Of(n,e){return`<div class="dp-sums">${n.vat||e.vat?`<span>Zwischensumme</span><span>${Kt(n.sub)}</span><span>MWST ${String(Dt(e.vat_rate)).replace(".",".")} %</span><span>${Kt(n.vat)}</span>`:""}<span class="dp-tot">Total CHF</span><span class="dp-tot">${Kt(n.total)}</span></div>`}function Uo(n,e){return`<div class="dp-block"><div class="dp-bt">${n}</div><div class="dp-bg">${e.map(([t,i])=>`<span>${t}</span><span>${i}</span>`).join("")}</div></div>`}var Bf=(n,e)=>`<div class="dp-sign">${[n,e].map(t=>`<div><div class="dp-sn">${ht(t,"[Name]")}</div><div class="dp-sl"></div><div class="dp-sc">Ort, Datum, Unterschrift</div></div>`).join("")}</div>`,Id=(n,e)=>{let t=[];for(let i=0;i<n.length;i+=e)t.push(n.slice(i,i+e));return t.length?t:[[]]};function dv(n,e){let t=n.kind,i=At[t]||At.rechnung,s=n.data||Ai(t),r=s.recipient||{},a=n.number||`${i.prefix}-${new Date().getFullYear()}-\u2026`,o=`${we(i.word)} ${we(a)}`,d=xa(t,s,e),l=(s.positions||[]).filter(m=>(m.text||"").trim()||Dt(m.price)),c=Uo("Zahlung",[["Kontoinhaber",ht(e.name,"[Kontoinhaber]")],["Bank",ht(e.bank,"[Bank]")],["IBAN",ht(e.iban,"[IBAN]")],["Referenz",we(a)]].concat(e.uid||e.vat?[["UID",ht(e.uid,"[UID]")+(e.vat?" MWST":"")]]:[])),h=[];if(t==="rechnung"||t==="mahnung"){let m=t==="rechnung"?[["Von",dr(e)],["An",ga(r)],[`<div>Rechnungsdatum</div><div>F\xE4llig am</div>${s.period?"<div>Zeitraum</div>":""}`,hr(ht(Ei(s.date),"[Datum]"),ht(Ei(s.due),"[Datum]"),s.period?we(s.period):"")]]:[["Von",dr(e)],["An",ga(r)],["<div>Mahndatum</div><div>Zahlbar bis</div>",hr(ht(Ei(s.date),"[Datum]"),ht(Ei(s.due),"[Datum]"))]],v=t==="mahnung"?Fo([["Mahnstufe",`${we(s.stage||"1")}. Mahnung`],["Rechnung",s.ref||""],["Rechnungsdatum",s.ref_date?Ei(s.ref_date):""]]):s.title?`<div class="dp-subj">${we(s.title)}</div>`:"",g=l.slice(0,t==="mahnung"?6:8),u=Id(l.slice(g.length),20),p=l.length>g.length,_=Of(d,e)+'<div class="dp-sep"></div>'+c+(s.notes?`<div class="dp-note">${we(s.notes)}</div>`:""),b=`<div class="dp-terms"><b>Konditionen.</b> ${we(s.terms||"")}</div>`;h.push(Do(o,m,i.word)+v+Ld(g)+(p?'<div class="dp-cont">Fortsetzung auf der n\xE4chsten Seite</div>':_)+`__FOOT__${p?"":b}`),p&&u.forEach((x,T)=>h.push(No(o,"Positionen")+Ld(x)+(T===u.length-1?_:"")+`__FOOT__${T===u.length-1?b:""}`))}else if(t==="offerte"){let m=[["Erstellt von",dr(e)],["F\xFCr",ga(r)],["<div>Datum</div><div>G\xFCltig bis</div>",hr(ht(Ei(s.date),"[Datum]"),ht(Ei(s.valid),"[Datum]"))]],v=(s.rows||[]).slice();v.splice(Math.min(2,v.length),0,["Investition",`CHF ${Kt(d.total)}${e.vat?" inkl. MWST":""}`]),h.push(Do(o,m,i.word)+(s.title?`<div class="dp-subj">${we(s.title)}</div>`:"")+Fo(v)+"__FOOT__");let g=Id(l,14);g.forEach((u,p)=>{let _=p===g.length-1,b=(s.schedule||[]).filter(x=>(x[0]||"").trim()||(x[1]||"").trim());h.push(No(o,"Leistungen und Preise")+Ld(u)+(_?Of(d,e)+(b.length?'<div class="dp-sep"></div>'+Uo("Zeitplan",b.map(x=>[we(x[0]),we(x[1])])):"")+(s.notes?`<div class="dp-note">${we(s.notes)}</div>`:"")+'<div class="dp-accept">Annahme der Offerte</div>'+Bf(e.person||e.name,r.contact||r.name):"")+"__FOOT__")})}else if(t==="vertrag"){let m=[["Anbieter",dr(e)],["Kunde",ga(r)],["Datum",ht(Ei(s.date),"[Datum]")]];h.push(Do(o,m,i.word)+(s.title?`<div class="dp-subj">${we(s.title)}</div>`:"")+Fo(s.rows||[])+"__FOOT__");let v=(s.clauses||[]).filter(u=>(u[0]||"").trim()||(u[1]||"").trim()),g=Id(v,12);g.forEach((u,p)=>{let _=p===g.length-1,b=p*12;h.push(No(o,"Bestimmungen")+`<div class="dp-rows">${u.map((x,T)=>`<div class="dp-rl"><span class="dp-n">${b+T+1}</span>${we(x[0])}</div><div class="dp-rv">${ht(x[1],"[\u2026]")}</div>`).join("")}</div>`+(_?(s.notes?`<div class="dp-note">${we(s.notes)}</div>`:"")+Bf(e.person||e.name,r.contact||r.name):"")+"__FOOT__")})}else if(t==="bericht"){let m=[["Erstellt von",dr(e)],["F\xFCr",ga(r)],["<div>Stand</div><div>Gepr\xFCft</div>",hr(ht(Ei(s.date),"[Datum]"),ht(s.checked,"[Domain]"))]];h.push(Do(o,m,i.word)+(s.title?`<div class="dp-subj">${we(s.title)}</div>`:"")+Fo(s.rows||[])+"__FOOT__");let v=(s.findings||[]).filter(p=>(p[0]||"").trim()),g=(s.areas||[]).filter(p=>(p[0]||"").trim()),u=(s.steps||[]).filter(p=>(p||"").trim());h.push(No(o,"Befunde")+`<table class="dp-tbl dp-tbl3"><thead><tr><th>Befund</th><th>Host</th><th>Stufe</th></tr></thead><tbody>${(v.length?v:[["","",""]]).slice(0,16).map(p=>`<tr><td>${ht(p[0],"[Befund]")}</td><td>${ht(p[1],"[Host]")}</td><td>${we(p[2]||"")}</td></tr>`).join("")}</tbody></table>`+(g.length?'<div class="dp-sep"></div>'+Uo("Noten nach Bereich",g.map(p=>[we(p[0]),ht(p[1],"[Note]")])):"")+(u.length?'<div class="dp-sep"></div>'+Uo("N\xE4chste Schritte",u.map((p,_)=>[String(_+1),we(p)])):"")+"__FOOT__")}let f=h.length;return h.map((m,v)=>{let[g,u=""]=m.split("__FOOT__");return g+cv(e,v+1,f,u)})}var Gf=(n,e)=>dv(n,e).map(t=>`<div class="dpage">${t}</div>`).join(""),Oo={...$o},Gi=[],cr=(n,e,t,i,s,r,a)=>{let o=new Date(Date.now()-i*864e5).toISOString(),d={id:`dd-${e}`,kind:n,number:e,customer_id:null,customer_name:r,title:s,status:t,created_at:o,updated_at:o,data:a};d.total_chf=xa(n,a,Oo).total,Gi.push(d)};(()=>{let n=(e,t,i,s)=>({name:e,contact:t,street:i,zip_city:s,email:""});cr("rechnung","R-2026-003","versendet",2,"Schnell-Check mit Bericht","Beispiel Treuhand AG",{...Ai("rechnung"),recipient:n("Beispiel Treuhand AG","Anna Muster","Musterweg 4","8000 Z\xFCrich"),date:qi(Wi(new Date),-2),due:qi(Wi(new Date),28),period:"Dezember 2026",title:"Sicherheitsbericht beispiel-treuhand.ch",positions:[{text:"Vollbericht Sicherheitspr\xFCfung, eine Domain",qty:1,price:490},{text:"Besprechung der Befunde (Stunden)",qty:1.5,price:140}]}),cr("rechnung","R-2026-002","bezahlt",21,"Monitor Basis, Quartal","Muster Bau GmbH",{...Ai("rechnung"),recipient:n("Muster Bau GmbH","","Baustrasse 12","6000 Luzern"),date:qi(Wi(new Date),-21),due:qi(Wi(new Date),9),positions:[{text:"Nox Monitor Basis, 3 Monate",qty:3,price:89}]}),cr("offerte","O-2026-002","versendet",5,"Begleitete Pr\xFCfung","Demo Praxis AG",{...Ai("offerte"),recipient:n("Demo Praxis AG","Dr. Beispiel","Praxisgasse 1","3000 Bern"),rows:[["Projekt","Begleitete Pr\xFCfung demo-praxis.ch"],["Umfang","Website, E-Mail-Schutz, DNS, zwei Termine"],["Start","Januar 2027"]],positions:[{text:"Aktive Pr\xFCfung nach Freigabe",qty:1,price:1200},{text:"Workshop mit dem IT-Partner (Stunden)",qty:3,price:140}],schedule:[["Woche 1","Freigabe und Pr\xFCfung"],["Woche 2","Bericht und Besprechung"]]}),cr("vertrag","V-2026-001","entwurf",1,"Monitor-Abo","Beispiel Treuhand AG",{...Ai("vertrag"),recipient:n("Beispiel Treuhand AG","Anna Muster","Musterweg 4","8000 Z\xFCrich"),rows:[["Parteien","Nox Security und Beispiel Treuhand AG"],["Gegenstand","Laufende Pr\xFCfung von beispiel-treuhand.ch"],["Laufzeit","12 Monate ab 1. Januar 2027"],["Verg\xFCtung","CHF 89 pro Monat"],["K\xFCndigung","Mit 30 Tagen auf Ende der Laufzeit"]],clauses:[["Leistung","Nox pr\xFCft die vereinbarten Domains w\xF6chentlich von aussen."],["Mitwirkung","Der Kunde nennt eine Ansprechperson f\xFCr Befunde."],["Vertraulichkeit","Beide Seiten behandeln Befunde vertraulich."],["Haftung","Nox haftet nur f\xFCr grobe Fahrl\xE4ssigkeit und Absicht."],["Recht und Gerichtsstand","Schweizer Recht, Gerichtsstand Affoltern am Albis."]]}),cr("bericht","B-2026-004","versendet",3,"Schnell-Check","Demo Praxis AG",{...Ai("bericht"),recipient:n("Demo Praxis AG","Dr. Beispiel","Praxisgasse 1","3000 Bern"),checked:"demo-praxis.ch",rows:[["Gesamtnote","C \xB7 712 von 950"],["Gepr\xFCft","demo-praxis.ch und 3 Subdomains"],["Befunde","2 Handeln \xB7 4 Verbessern \xB7 6 In Ordnung"],["Wichtigster Schritt","DMARC auf p=quarantine setzen"]],findings:[["DMARC fehlt","demo-praxis.ch","Handeln"],["Kein HSTS","www.demo-praxis.ch","Verbessern"],["TLS 1.0 aktiv","mail.demo-praxis.ch","Handeln"]],areas:[["E-Mail-Schutz","D"],["Verschl\xFCsselung","C"],["Website","B"]],steps:["DMARC-Eintrag setzen und Berichte auswerten","TLS 1.0 und 1.1 auf dem Mailserver abschalten","HSTS mit einem Jahr Laufzeit aktivieren"]}),cr("mahnung","M-2026-001","entwurf",0,"Zahlungserinnerung R-2026-001","Beispiel Hotel AG",{...Ai("mahnung"),recipient:n("Beispiel Hotel AG","","Seestrasse 8","6340 Baar"),ref:"R-2026-001",ref_date:qi(Wi(new Date),-45),positions:[{text:"Offener Betrag aus Rechnung R-2026-001",qty:1,price:490}]})})();var Dd=n=>JSON.parse(JSON.stringify(n)),hv=({data:n,...e})=>e,Wf={doc_list:async()=>({ok:!0,documents:Gi.map(hv).sort((n,e)=>e.updated_at.localeCompare(n.updated_at))}),doc_get:async({id:n})=>{let e=Gi.find(t=>t.id===n);if(!e)throw Object.assign(new Error("invalid"),{code:"invalid"});return{ok:!0,document:Dd(e)}},doc_save:async({document:n})=>{let e=new Date().toISOString(),t=n.id&&Gi.find(i=>i.id===n.id);if(!t){let i=At[n.kind]||At.rechnung,s=new Date().getFullYear(),r=`${i.prefix}-${s}-`,a=Math.max(0,...Gi.filter(o=>o.number?.startsWith(r)).map(o=>+o.number.slice(r.length)||0))+1;t={id:`dd-${Date.now().toString(36)}`,created_at:e,number:n.number||r+String(a).padStart(3,"0")},Gi.push(t)}return Object.assign(t,Dd(n),{id:t.id,number:n.number||t.number,updated_at:e,created_at:t.created_at}),{ok:!0,document:Dd(t)}},doc_delete:async({id:n})=>{let e=Gi.findIndex(t=>t.id===n);return e>=0&&Gi.splice(e,1),{ok:!0}},settings_get:async()=>({ok:!0,sender:{...Oo}}),settings_save:async({sender:n})=>(Oo={...Oo,...n},{ok:!0})},As=null;async function Od(){if(As)return As;try{let n=await Mt.api("settings_get");As={...$o,...n.sender||{}}}catch{As={...$o}}return As}var Ho=n=>["street","zip_city","bank","iban"].filter(e=>!String(n[e]||"").trim()).concat(n.vat&&!n.uid?["uid"]:[]),qf={street:"Strasse",zip_city:"PLZ Ort",bank:"Bank",iban:"IBAN",uid:"UID"},va=null;async function uv(){if(va)return va;try{va=(await Mt.api("crm_list")).customers||[]}catch{va=[]}return va}var zf=0;async function Xf(n,e){Mt=e||{};let t=++zf,i=Mt.view,s=n.split("/"),r=s[1]||"",a=()=>t===zf;try{if(!r)return await fv(i,a);if(r==="neu")return mv(i);if(r==="archiv")return await gv(i,a);if(r==="absender")return await vv(i,a);if(r==="doc"){let o=s.slice(2).join("/")||"neu";return await xv(i,o,a)}Bo("#dokumente")}catch(o){console.error(o),a()&&(i.innerHTML=Cs("Dokumente","Dokumente")+Vo())}}async function fv(n,e){n.innerHTML=Uf("Dokumente \xB7 Nox-Vorlage","Dokumente","Rechnungen und Vertr\xE4ge",`<a class="btn btn--p" href="#dokumente/neu" data-metal>${Pt("plus")}Neues Dokument</a>`)+'<div class="ld">Dokumente werden geladen \u2026</div>';let t=[],i;try{[t,i]=await Promise.all([Mt.api("doc_list").then(c=>c.documents||[]),Od()])}catch{e()&&(n.querySelector(".ld").outerHTML=Vo());return}if(!e())return;let s=t.filter(c=>(c.kind==="rechnung"||c.kind==="mahnung")&&c.status==="versendet"),r=s.reduce((c,h)=>c+Dt(h.total_chf),0),a=t.filter(c=>c.kind==="rechnung"&&c.status==="bezahlt").reduce((c,h)=>c+Dt(h.total_chf),0),o=Ho(i),d=Object.keys(At).map((c,h)=>[c,t.filter(f=>f.kind===c).length,h]),l=t.length?`<div class="dk-mix">${d.filter(c=>c[1]).map(([c,h,f])=>`<i class="dkc${f+1}" style="flex:${h}" title="${At[c].label}: ${h}"></i>`).join("")}</div>`:"";n.innerHTML=Uf("Dokumente \xB7 Nox-Vorlage","Dokumente","Rechnungen und Vertr\xE4ge",`<a class="btn btn--w" href="#dokumente/archiv">${Pt("table")}Archiv</a><a class="btn btn--p" href="#dokumente/neu" data-metal>${Pt("plus")}Neues Dokument</a>`)+(o.length?`<div class="dk-hint">${Hn("bank")}<span><b>Absender unvollst\xE4ndig.</b> Es fehlen ${o.map(c=>qf[c]).join(", ")}. Bis dahin stehen Platzhalter in eckigen Klammern auf den Dokumenten.</span><a class="btn btn--w btn--s" href="#dokumente/absender">Erg\xE4nzen</a></div>`:"")+'<div class="hubs">'+Pd({href:"#dokumente/neu",icon:"abc",title:"Neu erstellen",desc:"Rechnung, Offerte, Vertrag, Bericht oder Mahnung in der festen Nox-Vorlage, mit Live-Vorschau.",value:"5",unit:"Vorlagen",viz:`<div class="dk-kinds">${Object.entries(At).map(([c,h],f)=>`<span class="dk-k dkc${f+1}">${h.label}</span>`).join("")}</div>`,foot:"Als PDF speichern oder drucken"})+Pd({href:"#dokumente/archiv",icon:"layers",title:"Archiv",desc:"Alle Dokumente mit Nummer, Kunde, Status und Betrag.",value:String(t.length),unit:t.length===1?"Dokument":"Dokumente",viz:l,foot:s.length?`<span class="dk-dot c-blue"></span>CHF ${Kt(r)} offen in ${s.length} ${s.length===1?"Rechnung":"Rechnungen"}`:"Nichts offen"})+Pd({href:"#dokumente/absender",icon:"bank",title:"Absender",desc:"Adresse, Bank, IBAN und MWST, die auf jedem Dokument stehen.",value:o.length?String(o.length):"\u2713",unit:o.length?"Angaben fehlen":"vollst\xE4ndig",foot:i.vat?`MWST-pflichtig, ${Dt(i.vat_rate)} %`:"Ohne MWST (nicht MWST-pflichtig)"})+`</div><div class="hub-more"><section class="t"><header class="t-h"><span class="t-l">${Hn("clock")}Zuletzt bearbeitet</span><a class="t-go" href="#dokumente/archiv" aria-label="Archiv \xF6ffnen">${Pt("arrow")}</a></header>${t.length?`<div class="dk-list">${t.slice(0,6).map(pv).join("")}</div>`:Ud("Noch keine Dokumente.","Erstelle das erste \xFCber \xABNeues Dokument\xBB.")}</section><section class="t"><header class="t-h"><span class="t-l">${Hn("report")}Betrag nach Status</span></header><div class="dk-money"><div><span class="dk-ml c-blue">Offen</span><b>${Kt(r)}</b><small>CHF \xB7 ${s.length} offen</small></div><div><span class="dk-ml c-green">Bezahlt</span><b>${Kt(a)}</b><small>CHF \xB7 Rechnungen</small></div><div><span class="dk-ml c-amber">Offerten</span><b>${Kt(t.filter(c=>c.kind==="offerte"&&c.status==="versendet").reduce((c,h)=>c+Dt(h.total_chf),0))}</b><small>CHF \xB7 versendet</small></div></div></section></div>`}var Go=n=>Object.keys(At).indexOf(n)+1,pv=n=>`<a class="dk-row" href="#dokumente/doc/${encodeURIComponent(n.id)}"><span class="dk-kb dkc${Go(n.kind)}">${we((At[n.kind]||{}).prefix||"?")}</span><span class="dk-rt"><b>${we(n.title||At[n.kind]?.label||"Dokument")}</b><small>${we(n.number||"ohne Nummer")} \xB7 ${we(n.customer_name||"ohne Kunde")}</small></span>${Hf(n.status)}<span class="dk-ra">${At[n.kind]?.money?"CHF "+Kt(n.total_chf):""}</span></a>`;function mv(n){n.innerHTML=Cs("Dokumente \xB7 Vorlage w\xE4hlen","Neu erstellen")+`<p class="lead-t">Alle Dokumente folgen derselben Nox-Vorlage: A4, Logo oben links, grosses Titelwort, kurze Werte. W\xE4hle die Art, den Rest f\xFCllst du links aus und siehst rechts sofort das Ergebnis.</p><div class="hubs dk-choose">${Object.entries(At).map(([e,t])=>`<a class="hub" href="#dokumente/doc/neu?kind=${e}"><div class="hub-top"><span class="hub-ic dkc${Go(e)}s">${Hn(t.icon)}</span><span class="hub-go">${Pt("arrow")}</span></div><h3>${t.label}</h3><p>${t.desc}</p><div class="dk-thumb"><div class="dk-tw" style="--w:${t.word.length}">${t.word}</div><i></i><i></i><i style="width:60%"></i></div></a>`).join("")}</div>`}var Ti={kind:"",status:"",q:""};async function gv(n,e){n.innerHTML=Cs("Dokumente \xB7 alle","Archiv")+'<div class="ld">Dokumente werden geladen \u2026</div>';let t;try{t=(await Mt.api("doc_list")).documents||[]}catch{e()&&(n.querySelector(".ld").outerHTML=Vo());return}if(!e())return;n.innerHTML=Cs("Dokumente \xB7 alle","Archiv",`<span class="chipd">${Hn("layers")}${t.length} ${t.length===1?"Dokument":"Dokumente"}</span><a class="btn btn--p" href="#dokumente/neu" data-metal>${Pt("plus")}Neu</a>`)+`<section class="t"><div class="dk-flt"><div class="seg" id="dkK"><button data-v="" class="on">Alle</button>${Object.entries(At).map(([a,o])=>`<button data-v="${a}">${o.label}</button>`).join("")}</div><div class="seg" id="dkS"><button data-v="" class="on">Jeder Status</button>${zo.map(([a,o])=>`<button data-v="${a}">${o}</button>`).join("")}</div><label class="dk-q">${Pt("search")}<input id="dkQ" type="search" placeholder="Nummer, Kunde, Titel" autocomplete="off"></label></div><div id="dkT"></div></section>`;let i=()=>{let a=Ti.q.toLowerCase(),o=t.filter(l=>(!Ti.kind||l.kind===Ti.kind)&&(!Ti.status||l.status===Ti.status)&&(!a||`${l.number} ${l.customer_name} ${l.title}`.toLowerCase().includes(a))),d=o.filter(l=>At[l.kind]?.money).reduce((l,c)=>l+Dt(c.total_chf),0);mt("#dkT").innerHTML=o.length?`<div class="scroll"><table class="tbl dk-tbl"><thead><tr><th>Art</th><th>Nummer</th><th>Kunde</th><th>Titel</th><th>Status</th><th class="r">Betrag CHF</th><th>Datum</th><th></th></tr></thead><tbody>${o.map(l=>`<tr class="cl" data-id="${we(l.id)}"><td><span class="dk-kb dkc${Go(l.kind)}">${we(At[l.kind]?.prefix||"?")}</span> ${we(At[l.kind]?.label||l.kind)}</td><td class="w" style="white-space:nowrap">${we(l.number||"\u2013")}</td><td>${we(l.customer_name||"\u2013")}</td><td>${we(l.title||"\u2013")}</td><td>${Hf(l.status)}</td><td class="r">${At[l.kind]?.money?Kt(l.total_chf):"\u2013"}</td><td style="white-space:nowrap">${rv(l.created_at)}</td><td class="r">${Pt("arrow")}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="5">${o.length} ${o.length===1?"Dokument":"Dokumente"}</td><td class="r">${Kt(d)}</td><td colspan="2"></td></tr></tfoot></table></div>`:Ud("Keine Dokumente in dieser Auswahl.",t.length?"Filter \xE4ndern oder ein neues Dokument erstellen.":"Erstelle das erste \xFCber \xABNeu\xBB."),ur("#dkT tr.cl").forEach(l=>l.onclick=()=>Bo(`#dokumente/doc/${encodeURIComponent(l.dataset.id)}`))},s=(a,o)=>ur(`#${a} button`).forEach(d=>{d.classList.toggle("on",d.dataset.v===Ti[o]),d.onclick=()=>{Ti[o]=d.dataset.v,ur(`#${a} button`).forEach(l=>l.classList.toggle("on",l===d)),i()}});s("dkK","kind"),s("dkS","status");let r=mt("#dkQ");r.value=Ti.q,r.oninput=()=>{Ti.q=r.value.trim(),i()},i()}async function vv(n,e){n.innerHTML=Cs("Dokumente \xB7 Absender","Absender")+'<div class="ld">Wird geladen \u2026</div>',As=null;let t=await Od();if(!e())return;let i=Mt.DEMO||!!Mt.ME?.owner,s=i?"":"readonly",r=(l,c,h,f="")=>`<label>${c}<input name="${l}" value="${we(t[l]??"")}" placeholder="${h}" ${s} ${f}></label>`;n.innerHTML=Cs("Dokumente \xB7 Absender","Absender",`<span class="chipd">${Hn("bank")}${Ho(t).length?`${Ho(t).length} Angaben fehlen`:"vollst\xE4ndig"}</span>`)+`<p class="lead-t">Diese Angaben stehen auf jedem Dokument, oben bei \xABVon\xBB und im Block \xABZahlung\xBB. Leere Felder erscheinen als Platzhalter in eckigen Klammern, nichts wird geraten.${i?"":" \xC4ndern kann nur der Gr\xFCnder."}</p><div class="dk-two"><section class="t"><header class="t-h"><span class="t-l">${Hn("bank")}Angaben</span></header><form class="form" id="dkF" novalidate>
      <div class="dk-g2">${r("name","Firma","Nox Security")}${r("person","Person","Vorname Nachname")}</div>
      <div class="dk-g2">${r("street","Strasse Nr.","[Strasse Nr.]")}${r("zip_city","PLZ Ort","[PLZ Ort]")}</div>
      <div class="dk-g2">${r("email","E-Mail","info@\u2026")}${r("web","Website","noxsecure.com")}</div>
      <div class="dk-g2">${r("bank","Bank","[Bank]")}${r("iban","IBAN","CH.. .... .... .... .... .",'autocomplete="off" spellcheck="false"')}</div>
      <div class="dk-g2">${r("uid","UID","CHE-\u2026")}<label>MWST-Satz in %<input name="vat_rate" inputmode="decimal" value="${we(t.vat_rate??8.1)}" ${s}></label></div>
      <label class="dk-chk"><input type="checkbox" name="vat" ${t.vat?"checked":""} ${i?"":"disabled"}><span><b>MWST-pflichtig</b><small>Nur einschalten, wenn Nox im MWST-Register eingetragen ist. Dann erscheinen Zwischensumme, MWST und UID auf Rechnungen und Offerten.</small></span></label>
      ${i?'<div class="acts"><button class="btn btn--p" type="submit" data-metal>Speichern</button></div>':""}<p class="form-msg" hidden></p></form></section>
      <section class="t"><header class="t-h"><span class="t-l">${Hn("eye")}So erscheint es</span></header><div class="dk-sprev" id="dkSP"></div></section></div>`;let a=mt("#dkF"),o=()=>({name:a.name.value.trim(),person:a.person.value.trim(),street:a.street.value.trim(),zip_city:a.zip_city.value.trim(),email:a.email.value.trim(),web:a.web.value.trim(),bank:a.bank.value.trim(),iban:a.iban.value.replace(/\s+/g," ").trim().toUpperCase(),uid:a.uid.value.trim(),vat:a.vat.checked,vat_rate:Dt(a.vat_rate.value)||8.1}),d=()=>{let l=o();mt("#dkSP").innerHTML=`<div class="dk-sp"><div class="dk-spl">Von</div><div>${dr(l)}</div><div class="dk-spl">Zahlung</div><div class="dk-spg">${[["Kontoinhaber",ht(l.name,"[Kontoinhaber]")],["Bank",ht(l.bank,"[Bank]")],["IBAN",ht(l.iban,"[IBAN]")]].concat(l.vat||l.uid?[["UID",ht(l.uid,"[UID]")+(l.vat?" MWST":"")]]:[]).map(([c,h])=>`<span>${c}</span><span>${h}</span>`).join("")}</div><div class="dk-spl">MWST</div><div>${l.vat?`${Dt(l.vat_rate)} % auf Rechnungen und Offerten`:"Keine MWST-Zeile"}</div></div>`};a.addEventListener("input",d),d(),a.addEventListener("submit",async l=>{l.preventDefault();let c=mt(".form-msg",a),h=o();if(h.iban&&!/^[A-Z]{2}\d{2}[A-Z0-9 ]{10,40}$/.test(h.iban)){c.textContent="Die IBAN sieht nicht vollst\xE4ndig aus. Bitte pr\xFCfen.",c.hidden=!1,c.classList.add("bad");return}try{await Mt.api("settings_save",{sender:h}),As={...$o,...h},Ts("Absender gespeichert"),c.hidden=!0}catch(f){c.textContent=f.code==="forbidden"?"Nur der Gr\xFCnder darf den Absender \xE4ndern.":"Speichern hat nicht geklappt.",c.hidden=!1,c.classList.add("bad")}})}async function xv(n,e,t){let i=new URLSearchParams(location.hash.split("?")[1]||"");n.innerHTML=Cs("Dokumente","Dokument")+'<div class="ld">Wird geladen \u2026</div>';let s=await Od(),r=await uv(),a;if(e==="neu"){let b=At[i.get("kind")]?i.get("kind"):"rechnung";a={kind:b,status:"entwurf",title:"",number:"",customer_id:null,data:Ai(b)}}else{try{a=(await Mt.api("doc_get",{id:e})).document}catch{t()&&(n.querySelector(".ld").outerHTML=Vo());return}a.data={...Ai(a.kind),...a.data||{}}}if(!t())return;let o=At[a.kind]||At.rechnung,d=a.data,l=Go(a.kind),c=Ho(s);n.innerHTML=`<div class="phead dk-ehead"><div><a class="back" href="#dokumente/archiv">${Pt("left")}Archiv</a><h1><span class="dk-kb dk-kbl dkc${l}">${o.prefix}</span><span id="dkTi">${we(a.number||"Neue "+o.label)}</span></h1></div><div class="ctrl">
      <label class="dk-stsel ${Fd[a.status]||"c-grey"}"><i></i><select class="sel" id="dkSt" aria-label="Status">${zo.map(([b,x])=>`<option value="${b}" ${b===a.status?"selected":""}>${x}</option>`).join("")}</select></label>
      ${a.id?`<button class="btn btn--w btn--s" id="dkDup">${Pt("file")}Duplizieren</button><button class="btn btn--w btn--s btn--d" id="dkDel">${Pt("trash")}L\xF6schen</button>`:""}
      <button class="btn btn--w" id="dkPdf">${Pt("doc")}Als PDF</button><button class="btn btn--p" id="dkSave" data-metal>Speichern</button></div></div>`+(c.length?`<div class="dk-hint">${Hn("bank")}<span><b>Absender unvollst\xE4ndig:</b> ${c.map(b=>qf[b]).join(", ")} fehlen und stehen als Platzhalter auf dem Dokument.</span><a class="btn btn--w btn--s" href="#dokumente/absender">Erg\xE4nzen</a></div>`:"")+(a.kind==="vertrag"?`<div class="dk-hint dk-legal">${Hn("lock")}<span>Vorlage, keine Rechtsberatung. Vertragstexte vor dem Versand pr\xFCfen lassen.</span></div>`:"")+`<div class="dk-ed"><form class="form dk-form" id="dkE" novalidate autocomplete="off">${bv(a,r)}</form><div class="dk-pv"><div class="dk-pvh"><span>${Hn("eye")}Vorschau \xB7 A4</span><span class="sub" id="dkPg"></span></div><div class="dk-stage" id="dkStage"><div class="dk-pages" id="dkPages"></div></div></div></div>`;let h=mt("#dkE"),f=!1,m=0,v=()=>{Nd(h,a);let b=Gf(a,s);mt("#dkPages").innerHTML=b;let x=(b.match(/class="dpage"/g)||[]).length;if(mt("#dkPg").textContent=`${x} ${x===1?"Seite":"Seiten"}`,g(),o.money){let T=xa(a.kind,a.data,s);mt("#dkSum")&&(mt("#dkSum").textContent=`CHF ${Kt(T.total)}`)}},g=()=>{let b=mt("#dkStage"),x=mt("#dkPages");if(!b||!x)return;let T=b.clientWidth,S=Math.min(1,T/794);x.style.transform=`scale(${S})`;let R=x.children.length;b.style.height=`${(R*1123+(R-1)*24)*S}px`};new ResizeObserver(g).observe(mt("#dkStage"));let p=()=>{f=!0,clearTimeout(m),m=setTimeout(v,60)};h.addEventListener("input",p),h.addEventListener("change",p),_v(h,a,p,r),v(),mt("#dkSt").onchange=()=>{a.status=mt("#dkSt").value;let b=mt(".dk-stsel");b.className=`dk-stsel ${Fd[a.status]||"c-grey"}`,f=!0};let _=async b=>{Nd(h,a);let x=xa(a.kind,a.data,s),T=a.data.recipient||{},S={id:a.id,kind:a.kind,number:a.number||void 0,customer_id:a.customer_id||null,title:a.data.title||`${o.label}${T.name?" "+T.name:""}`,status:a.status,total_chf:o.money?x.total:0,data:a.data},R=mt("#dkSave");R.disabled=!0;try{let L=await Mt.api("doc_save",{document:S}),y=a.id;return Object.assign(a,L.document,{data:a.data}),f=!1,mt("#dkTi").textContent=a.number,b||Ts(`${a.number} gespeichert`),y||history.replaceState(null,"",`#dokumente/doc/${encodeURIComponent(a.id)}`),v(),!0}catch(L){return Ts(L.code==="forbidden"?"Keine Berechtigung":"Speichern hat nicht geklappt"),!1}finally{R.disabled=!1}};mt("#dkSave").onclick=()=>_(),mt("#dkPdf").onclick=async()=>{(f||!a.id)&&await _(!0),yv(a,s)},mt("#dkDup")&&(mt("#dkDup").onclick=async()=>{Nd(h,a);let b={kind:a.kind,status:"entwurf",title:(a.data.title||o.label)+" (Kopie)",customer_id:a.customer_id||null,total_chf:xa(a.kind,a.data,s).total,data:{...JSON.parse(JSON.stringify(a.data)),title:(a.data.title||"")+(a.data.title?" (Kopie)":""),date:Wi(new Date)}};try{let x=await Mt.api("doc_save",{document:b});Ts(`Kopie ${x.document.number} angelegt`),Bo(`#dokumente/doc/${encodeURIComponent(x.document.id)}`)}catch{Ts("Duplizieren hat nicht geklappt")}}),mt("#dkDel")&&(mt("#dkDel").onclick=async b=>{let x=b.currentTarget;if(!x.dataset.sure){x.dataset.sure="1",x.classList.add("sure"),x.innerHTML=`${Pt("trash")}Wirklich l\xF6schen?`,setTimeout(()=>{x.isConnected&&(delete x.dataset.sure,x.classList.remove("sure"),x.innerHTML=`${Pt("trash")}L\xF6schen`)},4e3);return}try{await Mt.api("doc_delete",{id:a.id}),Ts(`${a.number} gel\xF6scht`),Bo("#dokumente/archiv")}catch{Ts("L\xF6schen hat nicht geklappt")}})}function bv(n,e){let t=n.data,i=t.recipient||{},s=n.kind,r=At[s],a=(v,g,u,p="")=>`<label>${g}<input name="${v}" value="${we(u??"")}" ${p}></label>`,o=(v,g,u)=>`<label>${g}<input type="date" name="${v}" value="${we(u||"")}"></label>`,d=`<fieldset class="dk-fs"><legend>${s==="vertrag"?"Kunde":s==="offerte"||s==="bericht"?"F\xFCr":"An"}</legend>
    ${e.length?`<label>Aus Kunden w\xE4hlen<select name="cust"><option value="">Frei eingeben</option>${e.map(v=>`<option value="${we(v.id)}" ${v.id===n.customer_id?"selected":""}>${we(v.name)}</option>`).join("")}</select></label>`:""}
    <div class="dk-g2">${a("r_name","Firma / Name",i.name,'placeholder="Muster AG"')}${a("r_contact","Kontaktperson",i.contact)}</div>
    <div class="dk-g2">${a("r_street","Strasse Nr.",i.street)}${a("r_zip_city","PLZ Ort",i.zip_city)}</div></fieldset>`,l=r.money?`<fieldset class="dk-fs"><legend>${s==="mahnung"?"Offene Betr\xE4ge":"Leistungen"}</legend><div class="dk-pos" id="dkPos">${(t.positions||[]).map(Yf).join("")}</div><div class="dk-posf"><button type="button" class="btn btn--w btn--s" id="dkAdd">${Pt("plus")}Position</button><b id="dkSum"></b></div></fieldset>`:"",c=(v,g,u,p,_="")=>`<fieldset class="dk-fs"><legend>${g}</legend>${_?`<p class="dk-fh">${_}</p>`:""}<div class="dk-pairs" data-pairs="${v}">${(t[v]||[]).map(b=>Zf(b,u,p)).join("")}</div><button type="button" class="btn btn--w btn--s" data-addpair="${v}">${Pt("plus")}Zeile</button></fieldset>`,h="";s==="rechnung"&&(h=`<div class="dk-g3">${o("date","Rechnungsdatum",t.date)}${o("due","F\xE4llig am",t.due)}${a("period","Zeitraum",t.period,'placeholder="z. B. Dezember 2026"')}</div>`),s==="mahnung"&&(h=`<div class="dk-g3">${o("date","Mahndatum",t.date)}${o("due","Zahlbar bis",t.due)}<label>Mahnstufe<select name="stage">${["1","2","3"].map(v=>`<option ${v===String(t.stage)?"selected":""}>${v}</option>`).join("")}</select></label></div><div class="dk-g2">${a("ref","Rechnung Nr.",t.ref,'placeholder="R-2026-001"')}${o("ref_date","Rechnungsdatum",t.ref_date)}</div>`),s==="offerte"&&(h=`<div class="dk-g2">${o("date","Datum",t.date)}${o("valid","G\xFCltig bis",t.valid)}</div>`),s==="vertrag"&&(h=`<div class="dk-g2">${o("date","Datum",t.date)}</div>`),s==="bericht"&&(h=`<div class="dk-g2">${o("date","Stand",t.date)}${a("checked","Gepr\xFCft (Domain)",t.checked,'placeholder="beispiel.ch"')}</div>`);let f=s==="offerte"?c("rows","Eckdaten (Seite 1)","Etikett","Kurzer Wert","\xABInvestition\xBB kommt automatisch aus den Leistungen.")+l+c("schedule","Zeitplan","Wann","Was"):s==="vertrag"?c("rows","Eckdaten (Seite 1)","Etikett","Kurzer Wert")+c("clauses","Bestimmungen (Seite 2)","Titel","Ein kurzer Satz"):s==="bericht"?c("rows","Zusammenfassung (Seite 1)","Etikett","Kurzer Wert")+`<fieldset class="dk-fs"><legend>Befunde</legend><div class="dk-pairs dk-tri" data-pairs="findings">${(t.findings||[]).map(Kf).join("")}</div><button type="button" class="btn btn--w btn--s" data-addpair="findings">${Pt("plus")}Befund</button></fieldset>`+c("areas","Noten nach Bereich","Bereich","Note")+`<fieldset class="dk-fs"><legend>N\xE4chste Schritte</legend><label>Ein Schritt pro Zeile<textarea name="steps" rows="4">${we((t.steps||[]).join(`
`))}</textarea></label></fieldset>`:l,m=s==="rechnung"||s==="mahnung"?`<label>Konditionen<input name="terms" value="${we(t.terms||"")}"></label>`:"";return`<fieldset class="dk-fs dk-top"><legend>${r.label}</legend>${a("title",s==="bericht"?"Titel (optional)":"Betreff (optional)",t.title,'placeholder="Kurz, eine Zeile"')}${h}</fieldset>${d}${f}<fieldset class="dk-fs"><legend>Weiteres</legend>${m}<label>Notiz auf dem Dokument (optional)<textarea name="notes" rows="2">${we(t.notes||"")}</textarea></label></fieldset>`}var Yf=n=>`<div class="dk-pr"><input name="p_text" value="${we(n.text||"")}" placeholder="Leistung" aria-label="Leistung"><input name="p_qty" inputmode="decimal" value="${we(n.qty??1)}" aria-label="Menge"><span>\xD7</span><input name="p_price" inputmode="decimal" value="${we(n.price??0)}" aria-label="Ansatz CHF"><output>${Kt(Dt(n.qty)*Dt(n.price))}</output><button type="button" class="ib ib-d" data-rmrow title="Entfernen" aria-label="Position entfernen">${Pt("x")}</button></div>`,Zf=(n,e="Etikett",t="Wert")=>`<div class="dk-pp"><input data-a value="${we(n[0]||"")}" placeholder="${e}" aria-label="${e}"><input data-b value="${we(n[1]||"")}" placeholder="${t}" aria-label="${t}"><button type="button" class="ib ib-d" data-rmrow title="Entfernen" aria-label="Zeile entfernen">${Pt("x")}</button></div>`,Kf=n=>`<div class="dk-pp dk-p3"><input data-a value="${we(n[0]||"")}" placeholder="Befund" aria-label="Befund"><input data-b value="${we(n[1]||"")}" placeholder="Host" aria-label="Host"><select data-c aria-label="Stufe">${["Handeln","Verbessern","Hinweis","In Ordnung"].map(e=>`<option ${e===n[2]?"selected":""}>${e}</option>`).join("")}</select><button type="button" class="ib ib-d" data-rmrow title="Entfernen" aria-label="Befund entfernen">${Pt("x")}</button></div>`;function _v(n,e,t,i){n.addEventListener("click",r=>{let a=r.target.closest("[data-rmrow]");if(a){a.parentElement.remove(),t();return}if(r.target.closest("#dkAdd")){mt("#dkPos").insertAdjacentHTML("beforeend",Yf({text:"",qty:1,price:0})),mt("#dkPos").lastElementChild.querySelector("input").focus(),t();return}let o=r.target.closest("[data-addpair]");if(o){let d=o.dataset.addpair,l=mt(`[data-pairs="${d}"]`,n);l.insertAdjacentHTML("beforeend",d==="findings"?Kf(["","","Hinweis"]):Zf(["",""])),l.lastElementChild.querySelector("input").focus(),t()}}),n.addEventListener("input",r=>{let a=r.target.closest(".dk-pr");a&&(a.querySelector("output").textContent=Kt(Dt(a.querySelector('[name="p_qty"]').value)*Dt(a.querySelector('[name="p_price"]').value)))});let s=n.cust;s&&(s.onchange=()=>{let r=i.find(o=>String(o.id)===s.value);if(e.customer_id=r?r.id:null,!r)return;let a=String(r.address||"").split(/\n|,\s*(?=\d{4})/);n.r_name.value=r.name||"",n.r_contact.value=r.contact_name||"",n.r_street.value=(a[0]||"").trim(),n.r_zip_city.value=(a[1]||"").trim(),t()})}function Nd(n,e){let t=e.data,i=s=>n[s]?n[s].value:void 0;t.title=(i("title")??t.title??"").trim();for(let s of["date","due","period","valid","stage","ref","ref_date","checked","terms","notes"])n[s]&&n[s].tagName&&(t[s]=n[s].value);t.recipient={...t.recipient||{},name:i("r_name")??"",contact:i("r_contact")??"",street:i("r_street")??"",zip_city:i("r_zip_city")??""},mt("#dkPos",n)&&(t.positions=ur(".dk-pr",n).map(s=>({text:s.querySelector('[name="p_text"]').value,qty:Dt(s.querySelector('[name="p_qty"]').value),price:Dt(s.querySelector('[name="p_price"]').value)}))),ur("[data-pairs]",n).forEach(s=>{t[s.dataset.pairs]=ur(".dk-pp",s).map(r=>{let a=r.querySelector("[data-a]").value,o=r.querySelector("[data-b]").value,d=r.querySelector("[data-c]");return d?[a,o,d.value]:[a,o]})}),n.steps&&(t.steps=n.steps.value.split(`
`).map(s=>s.trim()).filter(Boolean))}function yv(n,e){document.getElementById("dkPrint")?.remove();let t=document.createElement("div");t.id="dkPrint",t.innerHTML=Gf(n,e),document.body.appendChild(t),document.body.classList.add("dk-printing");let i=document.title;document.title=`${(At[n.kind]||{}).label||"Dokument"} ${n.number||""}`.trim();let s=()=>{document.body.classList.remove("dk-printing"),t.remove(),document.title=i,removeEventListener("afterprint",s)};addEventListener("afterprint",s),setTimeout(()=>{window.print(),setTimeout(()=>{document.body.classList.contains("dk-printing")&&!matchMedia("print").matches&&s()},1500)},50)}var jf=7,pr=()=>((jf=jf*16807%2147483647)-1)/2147483646,Jf=n=>n[Math.floor(pr()*n.length)],mr=n=>{let e=new Date;return e.setHours(0,0,0,0),e.setDate(e.getDate()+n),e},Mn=n=>n.toISOString(),Mv=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ba=Array.from({length:365},(n,e)=>{let t=mr(e-364),i=t.getDay(),s=40+e*.55,r=i===0||i===6?.55:1,a=Math.round((s+30*Math.sin(e/9)+pr()*40)*r+(e>340?60:0));return{day:Mv(t),views:a,visitors:Math.round(a*(.52+pr()*.12))}}),Qf=["beispiel-treuhand.ch","muster-bau.ch","demo-praxis.ch","alpen-beispiel.ch","test-garage.ch","beispiel-shop.de","muster-kanzlei.at","demo-schreinerei.ch","beispiel-hotel.ch","muster-logistik.ch","demo-verein.ch","beispiel-studio.ch"],Sv=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",Rs=Array.from({length:46},(n,e)=>{let t=Math.round(480+pr()*470),i=new Date(Date.now()-e*36e5*(5+pr()*9));return{id:`demo-${e}`,domain:Jf(Qf),score:t,grade:Sv(t),created_at:Mn(i),lead_email:pr()>.62?`kontakt@${Jf(Qf)}`:null}}),Ev=[["DMARC einfach erkl\xE4rt: So sch\xFCtzen KMU ihre Absenderadresse","E-Mail"],["HSTS: Warum HTTPS allein nicht reicht","Verschl\xFCsselung"],["Lieferanten-Risiko: Die f\xFCnf Fragen vor jedem neuen Partner","Lieferanten"],["Sicherheits-Header im \xDCberblick: Was jede Website setzen sollte","Website"],["Zertifikat abgelaufen: So verhindern Sie den Ausfall","Verschl\xFCsselung"],["Was das revDSG f\xFCr die Website eines KMU bedeutet","Recht"],["SPF, DKIM, DMARC: Die Reihenfolge, die funktioniert","E-Mail"],["Offene Ports finden, bevor es andere tun","Angriffsfl\xE4che"],["Schatten-IT im KMU: Erkennen statt verbieten","Angriffsfl\xE4che"],["Phishing-Abwehr beginnt beim DNS","DNS"],["Software-Versionen verraten mehr, als Ihnen lieb ist","Website"],["Die Sicherheitsnote lesen: Was A bis F bedeutet","Nox"],["DNSSEC in f\xFCnf Minuten erkl\xE4rt","DNS"],["Cookies und Sicherheit: Die drei Attribute, die z\xE4hlen","Website"],["KI-Tools im Team: Eine Richtlinie auf einer Seite","KI"],["Vom Befund zur Massnahme: Ein Bericht in der Praxis","Nox"]],Tv=n=>n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70),Av=n=>`## Worum es geht

Viele kleine und mittlere Unternehmen in der Schweiz untersch\xE4tzen, wie viel von aussen sichtbar ist. ${n} zeigt, worauf es ankommt.

## Was Sie pr\xFCfen sollten

- Ist der Eintrag gesetzt?
- Stimmt die Konfiguration mit Ihrem Mailanbieter \xFCberein?
- Wer ist intern zust\xE4ndig?

## So gehen Sie vor

Beginnen Sie mit einem **kostenlosen Schnell-Check** auf [noxsecure.com](/#check). Er zeigt in einer Minute, wo Ihre Domain steht.

## Fazit

Wer die Grundlagen sauber setzt, schliesst die h\xE4ufigsten L\xFCcken mit wenig Aufwand.`,Rn=Ev.map(([n,e],t)=>{let i=mr(t-6);return i.setHours(7,30,0,0),{id:`p${t}`,slug:Tv(n),title:n,category:e,topic:e,description:`${n.split(":")[0]}: kurz erkl\xE4rt f\xFCr KMU in der Schweiz, mit konkreten Schritten und einem kostenlosen Check.`.slice(0,158),keywords:[e,"KMU","Cybersicherheit"],image_url:"",image_alt:n,reading_min:5,publish_at:Mn(i),status:t===9?"paused":"scheduled",created_at:Mn(mr(-8)),updated_at:Mn(mr(-1)),body_md:Av(n)}}),ks=[{id:"m1",created_at:Mn(new Date(Date.now()-24e5)),email:"anna.muster@beispiel-treuhand.ch",topic:"Frage zum Angebot",message:`Guten Tag

Wir sind ein Treuhandb\xFCro mit 12 Mitarbeitenden. Was kostet der Vollbericht f\xFCr unsere Domain?

Freundliche Gr\xFCsse
Anna Muster (Beispiel)`},{id:"m2",created_at:Mn(new Date(Date.now()-26e6)),email:"it@muster-bau.ch",topic:"Befund beanstanden",message:"Der Befund zu HSTS stimmt aus unserer Sicht nicht, wir haben den Header seit letzter Woche gesetzt."},{id:"m3",created_at:Mn(new Date(Date.now()-19e7)),email:"info@demo-praxis.ch",topic:"Anfrage",message:`plan: report
domain: demo-praxis.ch`}],_a=[{id:"a1",created_at:Mn(new Date(Date.now()-52e5)),job:"security-engineer",name:"Lukas Beispiel",email:"lukas@example.com",message:"Ich arbeite seit vier Jahren im Pentesting und w\xFCrde gerne an den Pr\xFCfregeln mitarbeiten.",links:"github.com/beispiel",status:"neu",files:[{name:"Lebenslauf.pdf",url:"#"},{name:"Zeugnisse.pdf",url:"#"}]},{id:"a2",created_at:Mn(new Date(Date.now()-96e6)),job:"frontend",name:"Mara Muster",email:"mara@example.com",message:"Frontend mit Fokus auf Barrierefreiheit, Portfolio im Link.",links:"mara-muster.example",status:"in Pr\xFCfung",files:[{name:"CV_Mara.pdf",url:"#"}]}],Cv=()=>{let n=[];return Rs.slice(0,10).forEach(e=>n.push({type:"check",at:e.created_at,title:e.domain,sub:`Schnell-Check \xB7 Note ${e.grade} \xB7 ${e.score}`})),Rs.filter(e=>e.lead_email).slice(0,5).forEach(e=>n.push({type:"lead",at:new Date(Date.parse(e.created_at)-6e4).toISOString(),title:e.lead_email,sub:`Lead \xB7 ${e.domain}`})),ks.forEach(e=>n.push({type:"message",at:e.created_at,title:e.topic,sub:e.email})),_a.forEach(e=>n.push({type:"application",at:e.created_at,title:e.name,sub:`Bewerbung \xB7 ${e.job}`})),Rn.filter(e=>Date.parse(e.publish_at)<Date.now()).forEach(e=>n.push({type:"post",at:e.publish_at,title:e.title,sub:"Blog \xB7 ver\xF6ffentlicht"})),n.sort((e,t)=>Date.parse(t.at)-Date.parse(e.at)).slice(0,30)},Xi=(n,e)=>n.reduce((t,i)=>t+i[e],0),Bd={notify_messages:!0,notify_applications:!0},zd={name:"Timo Hinners",function:"Gr\xFCnder"};ks.forEach((n,e)=>{n.status=e===1?"beantwortet":"neu",n.replies=[]});ks[1].replies=[{id:"r0",created_at:Mn(new Date(Date.now()-2e7)),subject:"Re: Ihre Nachricht an Nox: Befund beanstanden",body:`Guten Tag

Danke f\xFCr den Hinweis. Wir pr\xFCfen die Domain heute nochmals und melden uns mit dem Ergebnis.`,sent_by_name:"Timo Hinners",sent_by_email:"team@noxsecure.com"}];var ln=[{email:"timo@hinners.ch",name:"Timo Hinners",function:"Gr\xFCnder",owner:!0,created_at:Mn(mr(-10)),last_login:Mn(new Date(Date.now()-4*6e4))}],fr=null;async function Rv(){if(!fr){fr=[];try{let n=await fetch("img/team-demo/team.json",{cache:"no-store"});n.ok&&(fr=await n.json())}catch{}Array.isArray(fr)||(fr=[]);for(let n of fr){if(!n||!n.file)continue;let e=`img/team-demo/${n.file}`,t=String(n.email||"").toLowerCase(),i=ln.find(s=>t&&s.email===t||n.name&&s.name===n.name);i?i.photo_url=e:t&&n.name&&ln.push({email:t,name:n.name,function:n.function||"Team",owner:!1,created_at:Mn(mr(-3-ln.length)),last_login:ln.length%2?Mn(new Date(Date.now()-ln.length*31e5)):null,photo_url:e})}}}var kv=[Cf,Ff,Wf];async function ep(n,e){let t=kv.find(a=>a&&a[n]);if(t)return t[n](e||{});await new Promise(a=>setTimeout(a,120)),await Rv();let i=Date.now(),s=a=>i-Date.parse(a.created_at)<7*864e5,r=a=>!s(a)&&i-Date.parse(a.created_at)<14*864e5;if(n==="overview"){let a=ba.slice(-7),o=ba.slice(-14,-7),d=Rn.filter(l=>l.status==="scheduled"&&Date.parse(l.publish_at)>i).sort((l,c)=>Date.parse(l.publish_at)-Date.parse(c.publish_at))[0];return{ok:!0,kpi:{visitors_today:ba.at(-1).visitors,views_today:ba.at(-1).views,views_7d:Xi(a,"views"),views_prev_7d:Xi(o,"views"),visitors_7d:Xi(a,"visitors"),visitors_prev_7d:Xi(o,"visitors"),checks_7d:Rs.filter(s).length,checks_prev_7d:Rs.filter(r).length,leads_7d:Rs.filter(l=>s(l)&&l.lead_email).length,leads_prev_7d:Rs.filter(l=>r(l)&&l.lead_email).length,messages_open:ks.filter(l=>(l.status||"neu")==="neu").length,applications_new:_a.filter(l=>l.status==="neu").length,posts_scheduled:Rn.filter(l=>l.status==="scheduled"&&Date.parse(l.publish_at)>i).length,next_post:d?{title:d.title,publish_at:d.publish_at}:null},activity:Cv(),countries:[["CH",1840],["DE",612],["AT",244],["US",120],["FR",76],["IT",58],["LI",31],["NL",22],["GB",19]].map(([l,c])=>({country:l,views:c}))}}if(n==="traffic"){let a=e.days==="all"?365:+e.days||30,o=ba.slice(-a),d=Xi(o,"visitors");return{ok:!0,series:o,pages:[["/",.38],["/#check",.17],["/#preise",.11],["/blog/dmarc-einfach-erklaert",.08],["/#beispielbericht",.07],["/#methodik",.05],["/#karriere",.04],["/#kontakt",.03]].map(([l,c])=>({path:l,views:Math.round(Xi(o,"views")*c)})),refs:[["Direkt",.46],["google.com",.31],["linkedin.com",.11],["bing.com",.05],["duckduckgo.com",.04]].map(([l,c])=>({host:l,views:Math.round(Xi(o,"views")*c)})),devices:[["desktop",.58],["mobile",.37],["tablet",.05]].map(([l,c])=>({device:l,views:Math.round(Xi(o,"views")*c)})),funnel:{visitors:d,checks:Math.round(d*.064),leads:Math.round(d*.021)}}}if(n==="whoami")return{ok:!0,email:"timo@hinners.ch",name:"Timo Hinners",function:"Gr\xFCnder",owner:!0,photo_url:(ln.find(o=>o.owner)||{}).photo_url||null,prefs:{...Bd},signature:{...zd}};if(n==="me_save"){if(e.prefs&&(Bd={...Bd,...e.prefs}),e.signature){if(!String(e.signature.name||"").trim()||!String(e.signature.function||"").trim())return{ok:!1,error:"invalid"};zd={name:String(e.signature.name).trim(),function:String(e.signature.function).trim()}}return{ok:!0}}if(n==="logout_all")return{ok:!0};if(n==="team_photo"){if(!/^image\/(jpeg|png|webp)$/.test(e.content_type||"")||!e.base64)return{ok:!1,error:"invalid"};let a=ln.find(o=>o.email===e.email);return a?(a.photo_url=`data:${e.content_type};base64,${e.base64}`,{ok:!0,url:a.photo_url}):{ok:!1,error:"invalid"}}if(n==="reply"){let a=ks.find(c=>c.id===e.id),o=String(e.subject||"").trim(),d=String(e.body||"").trim();if(!a||!o||d.length<2)return{ok:!1,error:"invalid"};let l={id:`r${Date.now()}`,created_at:new Date().toISOString(),subject:o,body:d,sent_by_name:zd.name,sent_by_email:"team@noxsecure.com"};return a.replies=[...a.replies||[],l],a.status="beantwortet",{ok:!0,reply:l}}if(n==="team")return{ok:!0,members:ln};if(n==="team_save"){let a=String(e.email||"").trim().toLowerCase(),o=String(e.name||"").trim(),d=String(e.function||"").trim();if(!/^\S+@\S+\.\S+$/.test(a)||o.length<2||!d)return{ok:!1,error:"invalid"};let l=ln.find(h=>h.email===a),c={...l||{owner:!1,created_at:new Date().toISOString(),last_login:null},email:a,name:o,function:d};return ln=l?ln.map(h=>h.email===a?c:h):[...ln,c],{ok:!0,member:c}}if(n==="team_remove"){let a=ln.find(o=>o.email===e.email);return!a||a.owner?{ok:!1,error:"invalid"}:(ln=ln.filter(o=>o.email!==e.email),{ok:!0})}if(n==="checks")return{ok:!0,checks:Rs};if(n==="messages")return{ok:!0,messages:ks};if(n==="applications")return{ok:!0,applications:_a};if(n==="set_status"){if(e.table==="contact_messages"){let a=ks.find(o=>o.id===e.id);a&&(a.status=e.status)}else _a=_a.map(a=>a.id===e.id?{...a,status:e.status}:a);return{ok:!0}}if(n==="posts")return{ok:!0,posts:Rn.map(({body_md:a,...o})=>o)};if(n==="post")return{ok:!0,post:Rn.find(a=>a.id===e.id)};if(n==="save_post"){let a={...e.post,updated_at:new Date().toISOString()};return a.id?Rn=Rn.map(o=>o.id===a.id?{...o,...a}:o):(a.id=`p${Date.now()}`,a.created_at=a.updated_at,Rn.push(a)),{ok:!0,post:Rn.find(o=>o.id===a.id)}}return n==="set_post_status"?(Rn=Rn.map(a=>a.id===e.id?{...a,status:e.status}:a),{ok:!0}):n==="delete_post"?(Rn=Rn.filter(a=>a.id!==e.id),{ok:!0}):n==="upload_image"?{ok:!0,url:`data:${e.content_type};base64,${e.base64}`}:{ok:!1,error:"invalid"}}var Pv="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-admin",gr=()=>{try{return localStorage.getItem("nox-session")||""}catch{return""}},Yi=new URLSearchParams(location.search).has("demo"),Lv=()=>{try{return localStorage.getItem("nox-demo")==="1"}catch{return!1}},vr=!Yi&&Lv()&&!!gr(),qo=Yi||vr;function $d(n){try{n?localStorage.setItem("nox-demo","1"):localStorage.removeItem("nox-demo")}catch{}}var Iv=new Set(["whoami","me_save","logout_all"]),Wo=()=>{location.href="../#login"},ya=class extends Error{constructor(e){super(e),this.code=e}};async function tt(n,e={}){if(Yi||vr&&!Iv.has(n))return ep(n,e);let t=gr();if(!t)throw Wo(),new ya("auth");let i,s={};try{i=await fetch(Pv,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:n,session:t,...e})}),s=await i.json()}catch{throw new ya("server")}if(!s.ok)throw s.error==="auth"&&Wo(),new ya(s.error||"server");return s}var tp=n=>Math.round(n).toLocaleString("de-CH"),Dv=n=>new Date(n+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"}),Nv=n=>{if(n<=5)return 5;let e=10**Math.floor(Math.log10(n)),t=n/e;return(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*e};function Xo(n,e,{hi:t=7,h:i=300,type:s="bars",key:r="views",line:a="visitors",labels:o={views:"Seitenaufrufe",visitors:"Besucher"}}={}){n.classList.add("chart"),n.innerHTML=`<svg role="img" aria-label="Verlauf ${o[r]}"></svg><div class="tt"></div>`;let d=n.querySelector("svg"),l=n.querySelector(".tt"),c=()=>{let f=n.clientWidth;if(!f)return;let m=40,v=26,g=8,u=e.length,p=f-m,_=i-v-g,b=Nv(Math.max(1,...e.map(w=>Math.max(w[r],w[a]||0)))*1.1),x=w=>m+(w+.5)*(p/u),T=w=>g+_-w/b*_,S=Math.max(1,Math.min(10,p/u*(u>120?.55:.34))),R="";for(let w=0;w<=4;w++){let A=b/4*w,D=T(A);R+=`<line x1="${m}" x2="${f}" y1="${D}" y2="${D}" stroke="${w?"#eeeeec":"#d9dadb"}"/><text x="${m-10}" y="${D+4}" text-anchor="end" font-size="11" fill="#9aa0a8">${A>=1e3?(A/1e3).toLocaleString("de-CH")+"k":A}</text>`}t&&u>t&&(R+=`<rect x="${m+(u-t)*(p/u)}" y="${g}" width="${t*(p/u)}" height="${_}" style="fill:var(--ch-zone,#0b0d0e);fill-opacity:var(--ch-zone-op,.035)"/>`);for(let w=0;w<u*3;w++){let A=m+w/(u*3)*p;R+=`<line x1="${A}" x2="${A}" y1="${g+_+4}" y2="${g+_+8}" stroke="#e3e3e1"/>`}if(s==="bars")e.forEach((w,A)=>{let D=A===u-1?"var(--ch-last,#0b0d0e)":A>=u-t?"var(--ch-hi,#0b0d0e)":"var(--ch-lo,#cfd2d5)";R+=`<rect x="${x(A)-S/2}" y="${T(w[r])}" width="${S}" height="${Math.max(0,g+_-T(w[r]))}" style="fill:${D}"/>`});else{let w=e.map((A,D)=>`${D?"L":"M"}${x(D).toFixed(1)},${T(A[r]).toFixed(1)}`).join("");R+=`<path d="${w}L${x(u-1)},${g+_}L${x(0)},${g+_}Z" style="fill:var(--ch-area,#0b0d0e);fill-opacity:var(--ch-area-op,.06)"/><path d="${w}" fill="none" style="stroke:var(--ch-hi,#0b0d0e)" stroke-width="1.6"/>`}if(a&&e[0]&&a in e[0]){let w=e.map((D,N)=>[x(N),T(D[a])]),A=`M${w[0][0]},${w[0][1]}`;for(let D=1;D<w.length;D++){let[N,P]=w[D-1],[k,U]=w[D],X=(N+k)/2;A+=`C${X},${P} ${X},${U} ${k},${U}`}R+=`<path d="${A}" fill="none" style="stroke:var(--ch-line,#0b0d0e)" stroke-width="${s==="bars"?1.5:1.2}" ${s==="bars"?"":'stroke-dasharray="3 3"'}/>`}let L=Math.ceil(u/Math.max(2,Math.floor(p/78)));e.forEach((w,A)=>{(A%L===0&&u-1-A>=L||A===u-1)&&(R+=`<text x="${x(A)}" y="${i-6}" text-anchor="${A===u-1?"end":"middle"}" font-size="11" fill="#9aa0a8">${Dv(w.day)}</text>`)}),R+=`<line class="cur" x1="0" x2="0" y1="${g}" y2="${g+_}" stroke="#0b0d0e" stroke-width="1" opacity="0"/>`,d.setAttribute("viewBox",`0 0 ${f} ${i}`),d.setAttribute("height",i),d.innerHTML=R;let y=d.querySelector(".cur");d.onpointermove=w=>{let A=d.getBoundingClientRect(),D=Math.max(0,Math.min(u-1,Math.floor((w.clientX-A.left-m)/p*u))),N=e[D];N&&(y.setAttribute("x1",x(D)),y.setAttribute("x2",x(D)),y.setAttribute("opacity",".35"),l.innerHTML=`${new Date(N.day+"T00:00:00").toLocaleDateString("de-CH",{weekday:"short",day:"numeric",month:"long"})}<br><b>${tp(N[r])}</b> ${o[r]}${a&&N[a]!=null?`<br><b>${tp(N[a])}</b> ${o[a]}`:""}`,l.style.left=Math.min(Math.max(x(D),70),f-70)+"px",l.style.top=Math.max(0,T(N[r])-8)+"px",l.style.opacity=1)},d.onpointerleave=()=>{l.style.opacity=0,y.setAttribute("opacity",0)}};new ResizeObserver(c).observe(n),c()}function Yo(n,e,t=7){let i=()=>{let s=n.clientWidth,r=n.clientHeight||44;if(!s)return;let a=e.length,o=Math.max(1,...e),d=Math.max(1,s/a*.42);n.innerHTML=`<svg viewBox="0 0 ${s} ${r}" width="${s}" height="${r}" aria-hidden="true">${e.map((l,c)=>{let h=Math.max(1,l/o*(r-2));return`<rect x="${(c+.5)*(s/a)-d/2}" y="${r-h}" width="${d}" height="${h}" style="fill:${c===a-1?"var(--ch-last,#0b0d0e)":c>=a-t?"var(--ch-hi,#0b0d0e)":"var(--ch-lo,#d4d6d9)"}"/>`}).join("")}</svg>`};new ResizeObserver(i).observe(n),i()}function np(n){let s=Math.PI,r=s-Math.PI*Math.max(0,Math.min(1,n)),a=(v,g=100)=>[120+g*Math.cos(v),116-g*Math.sin(v)],[o,d]=a(s),[l,c]=a(r),[h,f]=a(0),m="";for(let v=0;v<=40;v++){let g=Math.PI-v/40*Math.PI,[u,p]=a(g,109),[_,b]=a(g,100+(v%10?13:16));m+=`<line x1="${u}" y1="${p}" x2="${_}" y2="${b}" stroke="#cfd2d5"/>`}return`<svg viewBox="0 0 240 128" aria-hidden="true">${m}<path d="M${o},${d}A100,100 0 0 1 ${h},${f}" fill="none" stroke="#ececea" stroke-width="12"/><path d="M${o},${d}A100,100 0 0 1 ${l},${c}" fill="none" style="stroke:var(--ch-gauge,#0b0d0e)" stroke-width="12"/><circle cx="${l}" cy="${c}" r="5" style="fill:var(--ch-dotfill,#fff);stroke:var(--ch-dot,#e5383b)" stroke-width="2.5"/></svg>`}var Zi=n=>`<div class="tick" aria-hidden="true"><span class="fill" style="width:${Math.max(2,Math.min(100,n*100)).toFixed(1)}%"></span><span class="cap"></span><span class="rest"></span></div>`;var Fv={arrow:'<path d="M7 17 17 7M9 7h8v8"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',out:'<path d="M14 4h6v16h-6M10 8l-4 4 4 4M6 12h10"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',user:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5"/>',shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',mail:'<rect x="3" y="5.5" width="18" height="13"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',doc:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',cap:'<path d="M2.5 9 12 4.5 21.5 9 12 13.5Z"/><path d="M6.5 11v5c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2v-5"/>',pen:'<path d="M4 20h4L19.5 8.5l-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z"/>',bars:'<path d="M5 20V11M10 20V5M15 20v-8M20 20V8"/>',line:'<path d="m3.5 17 5-6 4 3.5 7.5-9"/><path d="M3.5 20.5h17"/>',plus:'<path d="M12 5v14M5 12h14"/>',left:'<path d="M15 5 8 12l7 7"/>',pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M7 5v14l12-7Z"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',file:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',img:'<rect x="3.5" y="4.5" width="17" height="15"/><circle cx="9" cy="9.5" r="1.8"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',device:'<rect x="3" y="5" width="13" height="10"/><path d="M7 19h5M9.5 15v4"/><rect x="17.5" y="9" width="4" height="10"/>',bolt:'<path d="M13 2.5 5 13.5h6.5L10.5 21.5 19 10h-6.5Z"/>',table:'<rect x="3.5" y="4.5" width="17" height="15"/><path d="M3.5 9.5h17M3.5 14.5h17M10 9.5v10"/>'},ke=n=>`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Fv[n]||""}</svg>`,Hd='<svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>';var hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mp=0,bh=1,Sp=2;var _h=1,Ep=2,mi=3,Di=0,Yt=1,gi=2,Ni=0,Us=1,yh=2,wh=3,Mh=4,Tp=5,is=100,Ap=101,Cp=102,Rp=103,kp=104,Pp=200,Lp=201,Ip=202,Dp=203,pl=204,ml=205,Np=206,Fp=207,Up=208,Op=209,Bp=210,zp=211,$p=212,Hp=213,Vp=214,Fl=0,Ul=1,Ol=2,Os=3,Bl=4,zl=5,$l=6,Hl=7,Sh=0,Gp=1,Wp=2,Fi=0,qp=1,Xp=2,Yp=3,Zp=4,Kp=5,jp=6,Jp=7;var Eh=300,Hs=301,Vs=302,Vl=303,Gl=304,ja=306,ss=1e3,ti=1001,gl=1002,Wn=1003,Qp=1004;var Ja=1005;var Ln=1006,Wl=1007;var fs=1008;var si=1009,Th=1010,Ah=1011,$r=1012,ql=1013,ps=1014,vi=1015,Hr=1016,Xl=1017,Yl=1018,Vr=1020,Ch=35902,Rh=35899,kh=1021,Ph=1022,Xn=1023,Lr=1026,Gr=1027,Lh=1028,Zl=1029,Ih=1030,Kl=1031;var jl=1033,Qa=33776,eo=33777,to=33778,no=33779,Jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,dc=37813,hc=37814,uc=37815,fc=37816,pc=37817,mc=37818,gc=37819,vc=37820,xc=37821,bc=36492,_c=36494,yc=36495,wc=36283,Mc=36284,Sc=36285,Ec=36286;var Ca=2300,vl=2301,fl=2302,hh=2400,uh=2401,fh=2402;var em=3200,tm=3201;var Dh=0,nm=1,Yn="",dn="srgb",Bs="srgb-linear",Ra="linear",ut="srgb";var Ns=7680;var ph=519,im=512,sm=513,rm=514,Nh=515,am=516,om=517,lm=518,cm=519,mh=35044;var Fh="300 es",ni=2e3,ka=2001;var ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ip=1234567,Ta=Math.PI/180,Ir=180/Math.PI;function Wr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Uh(n,e){return(n%e+e)%e}function Uv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ov(n,e,t){return n!==e?(t-n)/(e-n):0}function Aa(n,e,t){return(1-t)*n+t*e}function Bv(n,e,t,i){return Aa(n,e,1-Math.exp(-t*i))}function zv(n,e=1){return e-Math.abs(Uh(n,e*2)-e)}function $v(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Vv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gv(n,e){return n+Math.random()*(e-n)}function Wv(n){return n*(.5-Math.random())}function qv(n){n!==void 0&&(ip=n);let e=ip+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xv(n){return n*Ta}function Yv(n){return n*Ir}function Zv(n){return(n&n-1)===0&&n!==0}function Kv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jv(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),d=a(t/2),l=r((e+i)/2),c=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),m=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*c,d*h,d*f,o*l);break;case"YZY":n.set(d*f,o*c,d*h,o*l);break;case"ZXZ":n.set(d*h,d*f,o*c,o*l);break;case"XZX":n.set(o*c,d*v,d*m,o*l);break;case"YXY":n.set(d*m,o*c,d*v,o*l);break;case"ZYZ":n.set(d*v,d*m,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Oh={DEG2RAD:Ta,RAD2DEG:Ir,generateUUID:Wr,clamp:et,euclideanModulo:Uh,mapLinear:Uv,inverseLerp:Ov,lerp:Aa,damp:Bv,pingpong:zv,smoothstep:$v,smootherstep:Hv,randInt:Vv,randFloat:Gv,randFloatSpread:Wv,seededRandom:qv,degToRad:Xv,radToDeg:Yv,isPowerOfTwo:Zv,ceilPowerOfTwo:Kv,floorPowerOfTwo:jv,setQuaternionFromProperEuler:Jv,normalize:cn,denormalize:kr},De=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let d=i[s+0],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a+0],m=r[a+1],v=r[a+2],g=r[a+3];if(o===0){e[t+0]=d,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=g;return}if(h!==g||d!==f||l!==m||c!==v){let u=1-o,p=d*f+l*m+c*v+h*g,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,p*_);u=Math.sin(u*S)/T,o=Math.sin(o*S)/T}let x=o*_;if(d=d*u+f*x,l=l*u+m*x,c=c*u+v*x,h=h*u+g*x,u===1-o){let T=1/Math.sqrt(d*d+l*l+c*c+h*h);d*=T,l*=T,c*=T,h*=T}}e[t]=d,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],d=i[s+1],l=i[s+2],c=i[s+3],h=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+c*h+d*m-l*f,e[t+1]=d*v+c*f+l*h-o*m,e[t+2]=l*v+c*m+o*f-d*h,e[t+3]=c*v-o*h-d*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,d=Math.sin,l=o(i/2),c=o(s/2),h=o(r/2),f=d(i/2),m=d(s/2),v=d(r/2);switch(a){case"XYZ":this._x=f*c*h+l*m*v,this._y=l*m*h-f*c*v,this._z=l*c*v+f*m*h,this._w=l*c*h-f*m*v;break;case"YXZ":this._x=f*c*h+l*m*v,this._y=l*m*h-f*c*v,this._z=l*c*v-f*m*h,this._w=l*c*h+f*m*v;break;case"ZXY":this._x=f*c*h-l*m*v,this._y=l*m*h+f*c*v,this._z=l*c*v+f*m*h,this._w=l*c*h-f*m*v;break;case"ZYX":this._x=f*c*h-l*m*v,this._y=l*m*h+f*c*v,this._z=l*c*v-f*m*h,this._w=l*c*h+f*m*v;break;case"YZX":this._x=f*c*h+l*m*v,this._y=l*m*h+f*c*v,this._z=l*c*v-f*m*h,this._w=l*c*h-f*m*v;break;case"XZY":this._x=f*c*h-l*m*v,this._y=l*m*h-f*c*v,this._z=l*c*v+f*m*h,this._w=l*c*h+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],d=t[9],l=t[2],c=t[6],h=t[10],f=i+o+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-d)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(c-d)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(d+c)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(d+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,d=t._y,l=t._z,c=t._w;return this._x=i*c+a*o+s*l-r*d,this._y=s*c+a*d+r*o-i*l,this._z=r*c+a*l+i*d-s*o,this._w=a*c-i*o-s*d-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let d=1-o*o;if(d<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(d),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,d=e.w,l=2*(a*s-o*i),c=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+d*l+a*h-o*c,this.y=i+d*c+o*l-r*h,this.z=s+d*h+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,d=t.z;return this.x=s*d-r*o,this.y=r*a-i*d,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vd.copy(this).projectOnVector(e),this.sub(Vd)}reflect(e){return this.sub(Vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vd=new B,sp=new qn,He=class n{constructor(e,t,i,s,r,a,o,d,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,d,l)}set(e,t,i,s,r,a,o,d,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=d,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],d=i[6],l=i[1],c=i[4],h=i[7],f=i[2],m=i[5],v=i[8],g=s[0],u=s[3],p=s[6],_=s[1],b=s[4],x=s[7],T=s[2],S=s[5],R=s[8];return r[0]=a*g+o*_+d*T,r[3]=a*u+o*b+d*S,r[6]=a*p+o*x+d*R,r[1]=l*g+c*_+h*T,r[4]=l*u+c*b+h*S,r[7]=l*p+c*x+h*R,r[2]=f*g+m*_+v*T,r[5]=f*u+m*b+v*S,r[8]=f*p+m*x+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],d=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-i*r*c+i*o*d+s*r*l-s*a*d}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],d=e[6],l=e[7],c=e[8],h=c*a-o*l,f=o*d-c*r,m=l*r-a*d,v=t*h+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=h*g,e[1]=(s*l-c*i)*g,e[2]=(o*i-s*a)*g,e[3]=f*g,e[4]=(c*t-s*d)*g,e[5]=(s*r-o*t)*g,e[6]=m*g,e[7]=(i*d-l*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let d=Math.cos(r),l=Math.sin(r);return this.set(i*d,i*l,-i*(d*a+l*o)+a+e,-s*l,s*d,-s*(-l*a+d*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gd.makeScale(e,t)),this}rotate(e){return this.premultiply(Gd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gd=new He;function Bh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dm(){let n=Pa("canvas");return n.style.display="block",n}var rp={};function Dr(n){n in rp||(rp[n]=!0,console.warn(n))}function hm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ap=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qv(){let n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bs]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:ap,fromXYZ:op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:ap,fromXYZ:op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var ot=Qv();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xr===void 0&&(xr=Pa("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ex=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wd(s[a].image)):r.push(Wd(s[a]))}else r=Wd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tx=0,qd=new B,tn=class n extends ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ti,s=ti,r=Ln,a=fs,o=Xn,d=si,l=n.DEFAULT_ANISOTROPY,c=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Wr(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=d,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qd).x}get height(){return this.source.getSize(qd).y}get depth(){return this.source.getSize(qd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Eh;tn.DEFAULT_ANISOTROPY=1;var Ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,d=e.elements,l=d[0],c=d[4],h=d[8],f=d[1],m=d[5],v=d[9],g=d[2],u=d[6],p=d[10];if(Math.abs(c-f)<.01&&Math.abs(h-g)<.01&&Math.abs(v-u)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+g)<.1&&Math.abs(v+u)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(m+1)/2,T=(p+1)/2,S=(c+f)/4,R=(h+g)/4,L=(v+u)/4;return b>x&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=R/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=L/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=L/r),this.set(i,s,r,t),this}let _=Math.sqrt((u-v)*(u-v)+(h-g)*(h-g)+(f-c)*(f-c));return Math.abs(_)<.001&&(_=1),this.x=(u-v)/_,this.y=(h-g)/_,this.z=(f-c)/_,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new tn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},La=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),Ko.subVectors(this.max,wa),br.subVectors(e.a,wa),_r.subVectors(e.b,wa),yr.subVectors(e.c,wa),Ki.subVectors(_r,br),ji.subVectors(yr,_r),Ps.subVectors(br,yr);let t=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-Ps.z,Ps.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,Ps.z,0,-Ps.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-Ps.y,Ps.x,0];return!Xd(t,br,_r,yr,Ko)||(t=[1,0,0,0,1,0,0,0,1],!Xd(t,br,_r,yr,Ko))?!1:(jo.crossVectors(Ki,ji),t=[jo.x,jo.y,jo.z],Xd(t,br,_r,yr,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new B,new B,new B,new B,new B,new B,new B,new B],Jn=new B,Zo=new rs,br=new B,_r=new B,yr=new B,Ki=new B,ji=new B,Ps=new B,wa=new B,Ko=new B,jo=new B,Ls=new B;function Xd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ls.fromArray(n,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),d=e.dot(Ls),l=t.dot(Ls),c=i.dot(Ls);if(Math.max(-Math.max(d,l,c),Math.min(d,l,c))>o)return!1}return!0}var nx=new rs,Ma=new B,Yd=new B,as=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):nx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Yd)),this.expandByPoint(Ma.copy(e.center).sub(Yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ri=new B,Zd=new B,Jo=new B,Ji=new B,Kd=new B,Qo=new B,jd=new B,os=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zd.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Zd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jo),o=Ji.dot(this.direction),d=-Ji.dot(Jo),l=Ji.lengthSq(),c=Math.abs(1-a*a),h,f,m,v;if(c>0)if(h=a*d-o,f=a*o-d,v=r*c,h>=0)if(f>=-v)if(f<=v){let g=1/c;h*=g,f*=g,m=h*(h+a*f+2*o)+f*(a*h+f+2*d)+l}else f=r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*d)+l;else f=-r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*d)+l;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-d),r),m=-h*h+f*(f+2*d)+l):f<=v?(h=0,f=Math.min(Math.max(-r,-d),r),m=f*(f+2*d)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-d),r),m=-h*h+f*(f+2*d)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*d)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zd).addScaledVector(Jo,f),m}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,d=i+a;return d<0?null:o<0?this.at(d,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,d,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,d=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,d=(e.min.z-f.z)*h),i>d||o>s)||((o>i||i!==i)&&(i=o),(d<s||s!==s)&&(s=d),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,r){Kd.subVectors(t,e),Qo.subVectors(i,e),jd.crossVectors(Kd,Qo);let a=this.direction.dot(jd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,e);let d=o*this.direction.dot(Qo.crossVectors(Ji,Qo));if(d<0)return null;let l=o*this.direction.dot(Kd.cross(Ji));if(l<0||d+l>a)return null;let c=-o*Ji.dot(jd);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class n{constructor(e,t,i,s,r,a,o,d,l,c,h,f,m,v,g,u){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,d,l,c,h,f,m,v,g,u)}set(e,t,i,s,r,a,o,d,l,c,h,f,m,v,g,u){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=d,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=m,p[7]=v,p[11]=g,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),d=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*c,m=a*h,v=o*c,g=o*h;t[0]=d*c,t[4]=-d*h,t[8]=l,t[1]=m+v*l,t[5]=f-g*l,t[9]=-o*d,t[2]=g-f*l,t[6]=v+m*l,t[10]=a*d}else if(e.order==="YXZ"){let f=d*c,m=d*h,v=l*c,g=l*h;t[0]=f+g*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=m*o-v,t[6]=g+f*o,t[10]=a*d}else if(e.order==="ZXY"){let f=d*c,m=d*h,v=l*c,g=l*h;t[0]=f-g*o,t[4]=-a*h,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*c,t[9]=g-f*o,t[2]=-a*l,t[6]=o,t[10]=a*d}else if(e.order==="ZYX"){let f=a*c,m=a*h,v=o*c,g=o*h;t[0]=d*c,t[4]=v*l-m,t[8]=f*l+g,t[1]=d*h,t[5]=g*l+f,t[9]=m*l-v,t[2]=-l,t[6]=o*d,t[10]=a*d}else if(e.order==="YZX"){let f=a*d,m=a*l,v=o*d,g=o*l;t[0]=d*c,t[4]=g-f*h,t[8]=v*h+m,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=m*h+v,t[10]=f-g*h}else if(e.order==="XZY"){let f=a*d,m=a*l,v=o*d,g=o*l;t[0]=d*c,t[4]=-h,t[8]=l*c,t[1]=f*h+g,t[5]=a*c,t[9]=m*h-v,t[2]=v*h-m,t[6]=o*c,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ix,e,sx)}lookAt(e,t,i){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Qi.crossVectors(i,kn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Qi.crossVectors(i,kn)),Qi.normalize(),el.crossVectors(kn,Qi),s[0]=Qi.x,s[4]=el.x,s[8]=kn.x,s[1]=Qi.y,s[5]=el.y,s[9]=kn.y,s[2]=Qi.z,s[6]=el.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],d=i[8],l=i[12],c=i[1],h=i[5],f=i[9],m=i[13],v=i[2],g=i[6],u=i[10],p=i[14],_=i[3],b=i[7],x=i[11],T=i[15],S=s[0],R=s[4],L=s[8],y=s[12],w=s[1],A=s[5],D=s[9],N=s[13],P=s[2],k=s[6],U=s[10],X=s[14],H=s[3],ee=s[7],le=s[11],he=s[15];return r[0]=a*S+o*w+d*P+l*H,r[4]=a*R+o*A+d*k+l*ee,r[8]=a*L+o*D+d*U+l*le,r[12]=a*y+o*N+d*X+l*he,r[1]=c*S+h*w+f*P+m*H,r[5]=c*R+h*A+f*k+m*ee,r[9]=c*L+h*D+f*U+m*le,r[13]=c*y+h*N+f*X+m*he,r[2]=v*S+g*w+u*P+p*H,r[6]=v*R+g*A+u*k+p*ee,r[10]=v*L+g*D+u*U+p*le,r[14]=v*y+g*N+u*X+p*he,r[3]=_*S+b*w+x*P+T*H,r[7]=_*R+b*A+x*k+T*ee,r[11]=_*L+b*D+x*U+T*le,r[15]=_*y+b*N+x*X+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],d=e[9],l=e[13],c=e[2],h=e[6],f=e[10],m=e[14],v=e[3],g=e[7],u=e[11],p=e[15];return v*(+r*d*h-s*l*h-r*o*f+i*l*f+s*o*m-i*d*m)+g*(+t*d*m-t*l*f+r*a*f-s*a*m+s*l*c-r*d*c)+u*(+t*l*h-t*o*m-r*a*h+i*a*m+r*o*c-i*l*c)+p*(-s*o*c-t*d*h+t*o*f+s*a*h-i*a*f+i*d*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],d=e[6],l=e[7],c=e[8],h=e[9],f=e[10],m=e[11],v=e[12],g=e[13],u=e[14],p=e[15],_=h*u*l-g*f*l+g*d*m-o*u*m-h*d*p+o*f*p,b=v*f*l-c*u*l-v*d*m+a*u*m+c*d*p-a*f*p,x=c*g*l-v*h*l+v*o*m-a*g*m-c*o*p+a*h*p,T=v*h*d-c*g*d-v*o*f+a*g*f+c*o*u-a*h*u,S=t*_+i*b+s*x+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=_*R,e[1]=(g*f*r-h*u*r-g*s*m+i*u*m+h*s*p-i*f*p)*R,e[2]=(o*u*r-g*d*r+g*s*l-i*u*l-o*s*p+i*d*p)*R,e[3]=(h*d*r-o*f*r-h*s*l+i*f*l+o*s*m-i*d*m)*R,e[4]=b*R,e[5]=(c*u*r-v*f*r+v*s*m-t*u*m-c*s*p+t*f*p)*R,e[6]=(v*d*r-a*u*r-v*s*l+t*u*l+a*s*p-t*d*p)*R,e[7]=(a*f*r-c*d*r+c*s*l-t*f*l-a*s*m+t*d*m)*R,e[8]=x*R,e[9]=(v*h*r-c*g*r-v*i*m+t*g*m+c*i*p-t*h*p)*R,e[10]=(a*g*r-v*o*r+v*i*l-t*g*l-a*i*p+t*o*p)*R,e[11]=(c*o*r-a*h*r-c*i*l+t*h*l+a*i*m-t*o*m)*R,e[12]=T*R,e[13]=(c*g*s-v*h*s+v*i*f-t*g*f-c*i*u+t*h*u)*R,e[14]=(v*o*s-a*g*s-v*i*d+t*g*d+a*i*u-t*o*u)*R,e[15]=(a*h*s-c*o*s+c*i*d-t*h*d-a*i*f+t*o*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,d=e.z,l=r*a,c=r*o;return this.set(l*a+i,l*o-s*d,l*d+s*o,0,l*o+s*d,c*o+i,c*d-s*a,0,l*d-s*o,c*d+s*a,r*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,d=t._w,l=r+r,c=a+a,h=o+o,f=r*l,m=r*c,v=r*h,g=a*c,u=a*h,p=o*h,_=d*l,b=d*c,x=d*h,T=i.x,S=i.y,R=i.z;return s[0]=(1-(g+p))*T,s[1]=(m+x)*T,s[2]=(v-b)*T,s[3]=0,s[4]=(m-x)*S,s[5]=(1-(f+p))*S,s[6]=(u+_)*S,s[7]=0,s[8]=(v+b)*R,s[9]=(u-_)*R,s[10]=(1-(f+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),a=wr.set(s[4],s[5],s[6]).length(),o=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let l=1/r,c=1/a,h=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=c,Qn.elements[5]*=c,Qn.elements[6]*=c,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ni,d=!1){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s),v,g;if(d)v=r/(a-r),g=a*r/(a-r);else if(o===ni)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ka)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ni,d=!1){let l=this.elements,c=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s),v,g;if(d)v=1/(a-r),g=a/(a-r);else if(o===ni)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===ka)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wr=new B,Qn=new Nt,ix=new B(0,0,0),sx=new B(1,1,1),Qi=new B,el=new B,kn=new B,lp=new Nt,cp=new qn,ii=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],d=s[1],l=s[5],c=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(d,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(d,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(d,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rx=0,dp=new B,Mr=new qn,ki=new Nt,tl=new B,Sa=new B,ax=new B,ox=new qn,hp=new B(1,0,0),up=new B(0,1,0),fp=new B(0,0,1),pp={type:"added"},lx={type:"removed"},Sr={type:"childadded",child:null},Jd={type:"childremoved",child:null},un=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new ii,i=new qn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new He}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,t){return dp.copy(e).applyQuaternion(this.quaternion),this.position.add(dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tl.copy(e):tl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Sa,tl,this.up):ki.lookAt(tl,Sa,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(ki),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pp),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lx),Jd.child=e,this.dispatchEvent(Jd),Jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pp),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let d=o.shapes;if(Array.isArray(d))for(let l=0,c=d.length;l<c;l++){let h=d[l];r(e.shapes,h)}else r(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let d=0,l=this.material.length;d<l;d++)o.push(r(e.materials,this.material[d]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let d=this.animations[o];s.animations.push(r(e.animations,d))}}if(t){let o=a(e.geometries),d=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),d.length>0&&(i.materials=d),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let d=[];for(let l in o){let c=o[l];delete c.metadata,d.push(c)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};un.DEFAULT_UP=new B(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new B,Pi=new B,Qd=new B,Li=new B,Er=new B,Tr=new B,mp=new B,eh=new B,th=new B,nh=new B,ih=new Ct,sh=new Ct,rh=new Ct,ns=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Pi.subVectors(i,t),Qd.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Pi),d=ei.dot(Qd),l=Pi.dot(Pi),c=Pi.dot(Qd),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(l*d-o*c)*f,v=(a*c-o*d)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,r,a,o,d){return this.getBarycoord(e,t,i,s,Li)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(r,Li.x),d.addScaledVector(a,Li.y),d.addScaledVector(o,Li.z),d)}static getInterpolatedAttribute(e,t,i,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,i),rh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Pi.subVectors(e,t),ei.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ei.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Er.subVectors(s,i),Tr.subVectors(r,i),eh.subVectors(e,i);let d=Er.dot(eh),l=Tr.dot(eh);if(d<=0&&l<=0)return t.copy(i);th.subVectors(e,s);let c=Er.dot(th),h=Tr.dot(th);if(c>=0&&h<=c)return t.copy(s);let f=d*h-c*l;if(f<=0&&d>=0&&c<=0)return a=d/(d-c),t.copy(i).addScaledVector(Er,a);nh.subVectors(e,r);let m=Er.dot(nh),v=Tr.dot(nh);if(v>=0&&m<=v)return t.copy(r);let g=m*l-d*v;if(g<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(Tr,o);let u=c*v-m*h;if(u<=0&&h-c>=0&&m-v>=0)return mp.subVectors(r,s),o=(h-c)/(h-c+(m-v)),t.copy(s).addScaledVector(mp,o);let p=1/(u+g+f);return a=g*p,o=f*p,t.copy(i).addScaledVector(Er,a).addScaledVector(Tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},nl={h:0,s:0,l:0};function ah(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=Uh(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ah(a,r,e+1/3),this.g=ah(a,r,e),this.b=ah(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let i=um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return ot.workingToColorSpace(Jt.copy(this),e),Math.round(et(Jt.r*255,0,255))*65536+Math.round(et(Jt.g*255,0,255))*256+Math.round(et(Jt.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),d,l,c=(o+a)/2;if(o===a)d=0,l=0;else{let h=a-o;switch(l=c<=.5?h/(a+o):h/(2-a-o),a){case i:d=(s-r)/h+(s<r?6:0);break;case s:d=(r-i)/h+2;break;case r:d=(i-s)/h+4;break}d/=6}return e.h=d,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=dn){ot.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(nl);let i=Aa(es.h,nl.h,t),s=Aa(es.s,nl.s,t),r=Aa(es.l,nl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new rt;rt.NAMES=um;var cx=0,ls=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Us,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pl&&(i.blendSrc=this.blendSrc),this.blendDst!==ml&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let d=r[o];delete d.metadata,a.push(d)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Da=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new B,il=new De,dx=0,hn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mh,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=kr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mh&&(e.usage=this.usage),e}};var Na=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fa=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var en=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},hx=0,Vn=new Nt,oh=new un,Ar=new B,Pn=new rs,Ea=new rs,Xt=new B,pi=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?Fa:Na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Pn.min,Ea.min),Pn.expandByPoint(Xt),Xt.addVectors(Pn.max,Ea.max),Pn.expandByPoint(Xt)):(Pn.expandByPoint(Ea.min),Pn.expandByPoint(Ea.max))}Pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],d=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Xt.fromBufferAttribute(o,l),d&&(Ar.fromBufferAttribute(e,l),Xt.add(Ar)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],d=[];for(let L=0;L<i.count;L++)o[L]=new B,d[L]=new B;let l=new B,c=new B,h=new B,f=new De,m=new De,v=new De,g=new B,u=new B;function p(L,y,w){l.fromBufferAttribute(i,L),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,w),f.fromBufferAttribute(r,L),m.fromBufferAttribute(r,y),v.fromBufferAttribute(r,w),c.sub(l),h.sub(l),m.sub(f),v.sub(f);let A=1/(m.x*v.y-v.x*m.y);isFinite(A)&&(g.copy(c).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(A),u.copy(h).multiplyScalar(m.x).addScaledVector(c,-v.x).multiplyScalar(A),o[L].add(g),o[y].add(g),o[w].add(g),d[L].add(u),d[y].add(u),d[w].add(u))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,y=_.length;L<y;++L){let w=_[L],A=w.start,D=w.count;for(let N=A,P=A+D;N<P;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new B,x=new B,T=new B,S=new B;function R(L){T.fromBufferAttribute(s,L),S.copy(T);let y=o[L];b.copy(y),b.sub(T.multiplyScalar(T.dot(y))).normalize(),x.crossVectors(S,y);let A=x.dot(d[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,A)}for(let L=0,y=_.length;L<y;++L){let w=_[L],A=w.start,D=w.count;for(let N=A,P=A+D;N<P;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,d=new B,l=new B,c=new B,h=new B;if(e)for(let f=0,m=e.count;f<m;f+=3){let v=e.getX(f+0),g=e.getX(f+1),u=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,u),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(i,v),d.fromBufferAttribute(i,g),l.fromBufferAttribute(i,u),o.add(c),d.add(c),l.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,d.x,d.y,d.z),i.setXYZ(u,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,d){let l=o.array,c=o.itemSize,h=o.normalized,f=new l.constructor(d.length*c),m=0,v=0;for(let g=0,u=d.length;g<u;g++){o.isInterleavedBufferAttribute?m=d[g]*o.data.stride+o.offset:m=d[g]*c;for(let p=0;p<c;p++)f[v++]=l[m++]}return new hn(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let d=s[o],l=e(d,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let d=[],l=r[o];for(let c=0,h=l.length;c<h;c++){let f=l[c],m=e(f,i);d.push(m)}t.morphAttributes[o]=d}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,d=a.length;o<d;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let l in d)d[l]!==void 0&&(e[l]=d[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let d in i){let l=i[d];e.data.attributes[d]=l.toJSON(e.data)}let s={},r=!1;for(let d in this.morphAttributes){let l=this.morphAttributes[d],c=[];for(let h=0,f=l.length;h<f;h++){let m=l[h];c.push(m.toJSON(e.data))}c.length>0&&(s[d]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let f=0,m=h.length;f<m;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gp=new Nt,Is=new os,sl=new as,vp=new B,rl=new B,al=new B,ol=new B,lh=new B,ll=new B,xp=new B,cl=new B,fn=class extends un{constructor(e=new pi,t=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ll.set(0,0,0);for(let d=0,l=r.length;d<l;d++){let c=o[d],h=r[d];c!==0&&(lh.fromBufferAttribute(h,e),a?ll.addScaledVector(lh,c):ll.addScaledVector(lh.sub(t),c))}t.add(ll)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(sl.containsPoint(Is.origin)===!1&&(Is.intersectSphere(sl,vp)===null||Is.origin.distanceToSquared(vp)>(e.far-e.near)**2))&&(gp.copy(r).invert(),Is.copy(e.ray).applyMatrix4(gp),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,d=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){let u=f[v],p=a[u.materialIndex],_=Math.max(u.start,m.start),b=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let x=_,T=b;x<T;x+=3){let S=o.getX(x),R=o.getX(x+1),L=o.getX(x+2);s=dl(this,p,e,i,l,c,h,S,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let u=v,p=g;u<p;u+=3){let _=o.getX(u),b=o.getX(u+1),x=o.getX(u+2);s=dl(this,a,e,i,l,c,h,_,b,x),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){let u=f[v],p=a[u.materialIndex],_=Math.max(u.start,m.start),b=Math.min(d.count,Math.min(u.start+u.count,m.start+m.count));for(let x=_,T=b;x<T;x+=3){let S=x,R=x+1,L=x+2;s=dl(this,p,e,i,l,c,h,S,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),g=Math.min(d.count,m.start+m.count);for(let u=v,p=g;u<p;u+=3){let _=u,b=u+1,x=u+2;s=dl(this,a,e,i,l,c,h,_,b,x),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function ux(n,e,t,i,s,r,a,o){let d;if(e.side===Yt?d=i.intersectTriangle(a,r,s,!0,o):d=i.intersectTriangle(s,r,a,e.side===Di,o),d===null)return null;cl.copy(o),cl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(cl);return l<t.near||l>t.far?null:{distance:l,point:cl.clone(),object:n}}function dl(n,e,t,i,s,r,a,o,d,l){n.getVertexPosition(o,rl),n.getVertexPosition(d,al),n.getVertexPosition(l,ol);let c=ux(n,e,t,i,rl,al,ol,xp);if(c){let h=new B;ns.getBarycoord(xp,rl,al,ol,h),s&&(c.uv=ns.getInterpolatedAttribute(s,o,d,l,h,new De)),r&&(c.uv1=ns.getInterpolatedAttribute(r,o,d,l,h,new De)),a&&(c.normal=ns.getInterpolatedAttribute(a,o,d,l,h,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:d,c:l,normal:new B,materialIndex:0};ns.getNormal(rl,al,ol,f.normal),c.face=f,c.barycoord=h}return c}var Fr=class n extends pi{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let d=[],l=[],c=[],h=[],f=0,m=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(d),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(c,3)),this.setAttribute("uv",new en(h,2));function v(g,u,p,_,b,x,T,S,R,L,y){let w=x/R,A=T/L,D=x/2,N=T/2,P=S/2,k=R+1,U=L+1,X=0,H=0,ee=new B;for(let le=0;le<U;le++){let he=le*A-N;for(let Pe=0;Pe<k;Pe++){let Xe=Pe*w-D;ee[g]=Xe*_,ee[u]=he*b,ee[p]=P,l.push(ee.x,ee.y,ee.z),ee[g]=0,ee[u]=0,ee[p]=S>0?1:-1,c.push(ee.x,ee.y,ee.z),h.push(Pe/R),h.push(1-le/L),X+=1}}for(let le=0;le<L;le++)for(let he=0;he<R;he++){let Pe=f+he+k*le,Xe=f+he+k*(le+1),at=f+(he+1)+k*(le+1),Ke=f+(he+1)+k*le;d.push(Pe,Xe,Ke),d.push(Xe,at,Ke),H+=6}o.addGroup(m,H,y),m+=H,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function fx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var fm={clone:Gs,merge:nn},px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=px,this.fragmentShader=mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ua=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new B,bp=new De,_p=new De,Qt=class extends Ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,bp,_p),t.subVectors(_p,bp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ta*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let d=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/d,t-=a.offsetY*i/l,s*=a.width/d,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=-90,Rr=1,yl=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Cr,Rr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Cr,Rr,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Cr,Rr,e,t);a.layers=this.layers,this.add(a);let o=new Qt(Cr,Rr,e,t);o.layers=this.layers,this.add(o);let d=new Qt(Cr,Rr,e,t);d.layers=this.layers,this.add(d);let l=new Qt(Cr,Rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,d]=t;for(let l of t)this.remove(l);if(e===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,d,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,d),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(h,f,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Oa=class extends tn{constructor(e=[],t=Hs,i,s,r,a,o,d,l,c){super(e,t,i,s,r,a,o,d,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fr(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Ni});r.uniforms.tEquirect.value=t;let a=new fn(s,r),o=t.minFilter;return t.minFilter===fs&&(t.minFilter=Ln),new yl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Fs=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,d=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let u=t.getJointPose(g,i),p=this._getHandJoint(l,g);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),m=.02,v=.005;l.inputState.pinching&&f>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(d.matrix.fromArray(r.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,r.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(r.linearVelocity)):d.hasLinearVelocity=!1,r.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(r.angularVelocity)):d.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return o!==null&&(o.visible=s!==null),d!==null&&(d.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Fs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ba=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ch=new B,vx=new B,xx=new He,Gn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ch.subVectors(i,t).cross(vx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xx.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new as,bx=new De(.5,.5),hl=new B,Or=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ni,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],d=r[2],l=r[3],c=r[4],h=r[5],f=r[6],m=r[7],v=r[8],g=r[9],u=r[10],p=r[11],_=r[12],b=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-a,m-c,p-v,T-_).normalize(),s[1].setComponents(l+a,m+c,p+v,T+_).normalize(),s[2].setComponents(l+o,m+h,p+g,T+b).normalize(),s[3].setComponents(l-o,m-h,p-g,T-b).normalize(),i)s[4].setComponents(d,f,u,x).normalize(),s[5].setComponents(l-d,m-f,p-u,T-x).normalize();else if(s[4].setComponents(l-d,m-f,p-u,T-x).normalize(),t===ni)s[5].setComponents(l+d,m+f,p+u,T+x).normalize();else if(t===ka)s[5].setComponents(d,f,u,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=bx.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(hl.x=s.normal.x>0?e.max.x:e.min.x,hl.y=s.normal.y>0?e.max.y:e.min.y,hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zs=class extends tn{constructor(e,t,i,s,r,a,o,d,l){super(e,t,i,s,r,a,o,d,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},za=class extends tn{constructor(e,t,i=ps,s,r,a,o=Wn,d=Wn,l,c=Lr,h=1){if(c!==Lr&&c!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,d,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$a=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ml=class n extends pi{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),c(),this.setAttribute("position",new en(r,3)),this.setAttribute("normal",new en(r.slice(),3)),this.setAttribute("uv",new en(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new B,x=new B,T=new B;for(let S=0;S<t.length;S+=3)m(t[S+0],b),m(t[S+1],x),m(t[S+2],T),d(b,x,T,_)}function d(_,b,x,T){let S=T+1,R=[];for(let L=0;L<=S;L++){R[L]=[];let y=_.clone().lerp(x,L/S),w=b.clone().lerp(x,L/S),A=S-L;for(let D=0;D<=A;D++)D===0&&L===S?R[L][D]=y:R[L][D]=y.clone().lerp(w,D/A)}for(let L=0;L<S;L++)for(let y=0;y<2*(S-L)-1;y++){let w=Math.floor(y/2);y%2===0?(f(R[L][w+1]),f(R[L+1][w]),f(R[L][w])):(f(R[L][w+1]),f(R[L+1][w+1]),f(R[L+1][w]))}}function l(_){let b=new B;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function c(){let _=new B;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let x=u(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;a.push(x,1-T)}v(),h()}function h(){for(let _=0;_<a.length;_+=6){let b=a[_+0],x=a[_+2],T=a[_+4],S=Math.max(b,x,T),R=Math.min(b,x,T);S>.9&&R<.1&&(b<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function m(_,b){let x=_*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function v(){let _=new B,b=new B,x=new B,T=new B,S=new De,R=new De,L=new De;for(let y=0,w=0;y<r.length;y+=9,w+=6){_.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),S.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),L.set(a[w+4],a[w+5]),T.copy(_).add(b).add(x).divideScalar(3);let A=u(T);g(S,w+0,_,A),g(R,w+2,b,A),g(L,w+4,x,A)}}function g(_,b,x,T){T<0&&_.x===1&&(a[b]=_.x-1),x.x===0&&x.z===0&&(a[b]=T/2/Math.PI+.5)}function u(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ha=class n extends Ml{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Va=class n extends pi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),d=Math.floor(s),l=o+1,c=d+1,h=e/o,f=t/d,m=[],v=[],g=[],u=[];for(let p=0;p<c;p++){let _=p*f-a;for(let b=0;b<l;b++){let x=b*h-r;v.push(x,-_,0),g.push(0,0,1),u.push(b/o),u.push(1-p/d)}}for(let p=0;p<d;p++)for(let _=0;_<o;_++){let b=_+l*p,x=_+l*(p+1),T=_+1+l*(p+1),S=_+1+l*p;m.push(b,x,S),m.push(x,T,S)}this.setIndex(m),this.setAttribute("position",new en(v,3)),this.setAttribute("normal",new en(g,3)),this.setAttribute("uv",new en(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ga=class n extends pi{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let d=Math.min(a+o,Math.PI),l=0,c=[],h=new B,f=new B,m=[],v=[],g=[],u=[];for(let p=0;p<=i;p++){let _=[],b=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&d===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let S=T/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+b*o),v.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),u.push(S+x,1-b),_.push(l++)}c.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let b=c[p][_+1],x=c[p][_],T=c[p+1][_],S=c[p+1][_+1];(p!==0||a>0)&&m.push(b,x,S),(p!==i-1||d<Math.PI)&&m.push(x,T,S)}this.setIndex(m),this.setAttribute("position",new en(v,3)),this.setAttribute("normal",new en(g,3)),this.setAttribute("uv",new en(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wa=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sl=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ul(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let d=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tl=class extends $s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],d=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uh:r=e,o=2*t-i;break;case fh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(d===void 0)switch(this.getSettings_().endingEnd){case uh:a=e,d=2*i-t;break;case fh:a=1,d=i+s[1]-s[0];break;default:a=e-1,d=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(d-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=e*o,l=d-o,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(i-t)/(s-t),g=v*v,u=g*v,p=-f*u+2*f*g-f*v,_=(1+f)*u+(-1.5-2*f)*g+(-.5+f)*v+1,b=(-1-m)*u+(1.5+m)*g+.5*v,x=m*u-m*g;for(let T=0;T!==o;++T)r[T]=p*a[c+T]+_*a[l+T]+b*a[d+T]+x*a[h+T];return r}},Al=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=e*o,l=d-o,c=(i-t)/(s-t),h=1-c;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[d+f]*c;return r}},Cl=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ul(t,this.TimeBufferType),this.values=ul(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ul(e.times,Array),values:ul(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case vl:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let d=i[o];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,d),e=!1;break}if(a!==null&&a>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,d,a),e=!1;break}a=d}if(s!==void 0&&_x(s))for(let o=0,d=s.length;o!==d;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,a=1;for(let o=1;o<r;++o){let d=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)d=!0;else{let h=o*i,f=h-i,m=h+i;for(let v=0;v!==i;++v){let g=t[h+v];if(g!==t[f+v]||g!==t[m+v]){d=!0;break}}}if(d){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let m=0;m!==i;++m)t[f+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,d=a*i,l=0;l!==i;++l)t[d+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=vl;var cs=class extends Dn{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ca;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Rl.prototype.ValueTypeName="color";var kl=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};kl.prototype.ValueTypeName="number";var Pl=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=(i-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)qn.slerpFlat(r,0,a,l-o,a,l,d);return r}},qa=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Dn{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ca;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Ll.prototype.ValueTypeName="vector";var Il=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,d,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return d?d(c):c},this.setURLModifier=function(c){return d=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let m=l[h],v=l[h+1];if(m.global&&(m.lastIndex=0),m.test(c))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pm=new Il,Dl=class{constructor(e){this.manager=e!==void 0?e:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var dh=new Nt,yp=new B,wp=new B,gh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wp),t.updateMatrixWorld(),dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ya=class extends Ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,d=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,d=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends gh{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Za=class extends Xa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Nl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $h="\\[\\]\\.:\\/",yx=new RegExp("["+$h+"]","g"),Hh="[^"+$h+"]",wx="[^"+$h.replace("\\.","")+"]",Mx=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Sx=/(WCOD+)?/.source.replace("WCOD",wx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Ax=new RegExp("^"+Mx+Sx+Ex+Tx+"$"),Cx=["material","materials","bones","map"],xh=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(e){let t=Ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let d=i(o.children);if(d)return d}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}d=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(d=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=xh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SS=new Float32Array(1);var zr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ka=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vh(n,e,t,i){let s=Rx(i);switch(t){case kh:return n*e;case Lh:return n*e/s.components*s.byteLength;case Zl:return n*e/s.components*s.byteLength;case Ih:return n*e*2/s.components*s.byteLength;case Kl:return n*e*2/s.components*s.byteLength;case Ph:return n*e*3/s.components*s.byteLength;case Xn:return n*e*4/s.components*s.byteLength;case jl:return n*e*4/s.components*s.byteLength;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(n,16)*Math.max(e,8)/4;case Jl:case ec:return Math.max(n,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bc:case _c:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sc:case Ec:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rx(n){switch(n){case si:case Th:return{byteLength:1,components:1};case $r:case Ah:case Hr:return{byteLength:2,components:1};case Xl:case Yl:return{byteLength:2,components:4};case ps:case ql:case vi:return{byteLength:4,components:1};case Ch:case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Om(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Px(n){let e=new WeakMap;function t(o,d){let l=o.array,c=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(d,f),n.bufferData(d,l,c),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,d,l){let c=d.array,h=d.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,c);else{h.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<h.length;m++){let v=h[f],g=h[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,v=h.length;m<v;m++){let g=h[m];n.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let d=e.get(o);d&&(n.deleteBuffer(d.buffer),e.delete(o))}function a(o,d){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,d));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,d),l.version=o.version}}return{get:s,remove:r,update:a}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ox=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,$x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tb=`#define PI 3.141592653589793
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
} // validated`,nb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ib=`vec3 transformedNormal = objectNormal;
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
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ab=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ob=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lb="gl_FragColor = linearToOutputTexel( gl_FragColor );",cb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,db=`#ifdef USE_ENVMAP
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
#endif`,hb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bb=`#ifdef USE_GRADIENTMAP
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
}`,_b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mb=`uniform bool receiveShadow;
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
#endif`,Sb=`#ifdef USE_ENVMAP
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
#endif`,Eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ab=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rb=`PhysicalMaterial material;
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
#endif`,kb=`struct PhysicalMaterial {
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
}`,Pb=`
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
#endif`,Lb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ib=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ob=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$b=`#if defined( USE_POINTS_UV )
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
#endif`,Hb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`#ifdef USE_MORPHTARGETS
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
#endif`,Yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,b_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,O_=`#if DEPTH_PACKING == 3200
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
}`,B_=`#define DISTANCE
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
}`,z_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,G_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,Y_=`#define LAMBERT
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
}`,Z_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,J_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,ey=`#define PHONG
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
}`,ty=`#define STANDARD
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
}`,ny=`#define STANDARD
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
}`,iy=`#define TOON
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
}`,sy=`#define TOON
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
}`,ry=`uniform float size;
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
}`,ay=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ly=`uniform vec3 color;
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
}`,cy=`uniform float rotation;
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
}`,dy=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Lx,alphahash_pars_fragment:Ix,alphamap_fragment:Dx,alphamap_pars_fragment:Nx,alphatest_fragment:Fx,alphatest_pars_fragment:Ux,aomap_fragment:Ox,aomap_pars_fragment:Bx,batching_pars_vertex:zx,batching_vertex:$x,begin_vertex:Hx,beginnormal_vertex:Vx,bsdfs:Gx,iridescence_fragment:Wx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:Yx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:Kx,color_fragment:jx,color_pars_fragment:Jx,color_pars_vertex:Qx,color_vertex:eb,common:tb,cube_uv_reflection_fragment:nb,defaultnormal_vertex:ib,displacementmap_pars_vertex:sb,displacementmap_vertex:rb,emissivemap_fragment:ab,emissivemap_pars_fragment:ob,colorspace_fragment:lb,colorspace_pars_fragment:cb,envmap_fragment:db,envmap_common_pars_fragment:hb,envmap_pars_fragment:ub,envmap_pars_vertex:fb,envmap_physical_pars_fragment:Sb,envmap_vertex:pb,fog_vertex:mb,fog_pars_vertex:gb,fog_fragment:vb,fog_pars_fragment:xb,gradientmap_pars_fragment:bb,lightmap_pars_fragment:_b,lights_lambert_fragment:yb,lights_lambert_pars_fragment:wb,lights_pars_begin:Mb,lights_toon_fragment:Eb,lights_toon_pars_fragment:Tb,lights_phong_fragment:Ab,lights_phong_pars_fragment:Cb,lights_physical_fragment:Rb,lights_physical_pars_fragment:kb,lights_fragment_begin:Pb,lights_fragment_maps:Lb,lights_fragment_end:Ib,logdepthbuf_fragment:Db,logdepthbuf_pars_fragment:Nb,logdepthbuf_pars_vertex:Fb,logdepthbuf_vertex:Ub,map_fragment:Ob,map_pars_fragment:Bb,map_particle_fragment:zb,map_particle_pars_fragment:$b,metalnessmap_fragment:Hb,metalnessmap_pars_fragment:Vb,morphinstance_vertex:Gb,morphcolor_vertex:Wb,morphnormal_vertex:qb,morphtarget_pars_vertex:Xb,morphtarget_vertex:Yb,normal_fragment_begin:Zb,normal_fragment_maps:Kb,normal_pars_fragment:jb,normal_pars_vertex:Jb,normal_vertex:Qb,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:a_,premultiplied_alpha_fragment:o_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:d_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:v_,skinning_pars_vertex:x_,skinning_vertex:b_,skinnormal_vertex:__,specularmap_fragment:y_,specularmap_pars_fragment:w_,tonemapping_fragment:M_,tonemapping_pars_fragment:S_,transmission_fragment:E_,transmission_pars_fragment:T_,uv_pars_fragment:A_,uv_pars_vertex:C_,uv_vertex:R_,worldpos_vertex:k_,background_vert:P_,background_frag:L_,backgroundCube_vert:I_,backgroundCube_frag:D_,cube_vert:N_,cube_frag:F_,depth_vert:U_,depth_frag:O_,distanceRGBA_vert:B_,distanceRGBA_frag:z_,equirect_vert:$_,equirect_frag:H_,linedashed_vert:V_,linedashed_frag:G_,meshbasic_vert:W_,meshbasic_frag:q_,meshlambert_vert:X_,meshlambert_frag:Y_,meshmatcap_vert:Z_,meshmatcap_frag:K_,meshnormal_vert:j_,meshnormal_frag:J_,meshphong_vert:Q_,meshphong_frag:ey,meshphysical_vert:ty,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ry,points_frag:ay,shadow_vert:oy,shadow_frag:ly,sprite_vert:cy,sprite_frag:dy},ce={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},xi={basic:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new rt(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:nn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:nn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new rt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:nn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:nn([ce.points,ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:nn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:nn([ce.common,ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:nn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:nn([ce.sprite,ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:nn([ce.common,ce.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:nn([ce.lights,ce.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};xi.physical={uniforms:nn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Tc={r:0,b:0,g:0},Ws=new ii,hy=new Nt;function uy(n,e,t,i,s,r,a){let o=new rt(0),d=r===!0?0:1,l,c,h=null,f=0,m=null;function v(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function g(b){let x=!1,T=v(b);T===null?p(o,d):T&&T.isColor&&(p(T,1),x=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function u(b,x){let T=v(x);T&&(T.isCubeTexture||T.mapping===ja)?(c===void 0&&(c=new fn(new Fr(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Gs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ws.copy(x.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),c.material.uniforms.envMap.value=T,c.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(Ws)),c.material.toneMapped=ot.getTransfer(T.colorSpace)!==ut,(h!==T||f!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new fn(new Va(2,2),new In({name:"BackgroundMaterial",uniforms:Gs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ot.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,m=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,x){b.getRGB(Tc,zh(n)),i.buffers.color.setClear(Tc.r,Tc.g,Tc.b,x,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),d=x,p(o,d)},getClearAlpha:function(){return d},setClearAlpha:function(b){d=b,p(o,d)},render:g,addToRenderList:u,dispose:_}}function fy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(w,A,D,N,P){let k=!1,U=h(N,D,A);r!==U&&(r=U,l(r.object)),k=m(w,N,D,P),k&&v(w,N,D,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(w,A,D,N),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function d(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function c(w){return n.deleteVertexArray(w)}function h(w,A,D){let N=D.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let k=P[A.id];k===void 0&&(k={},P[A.id]=k);let U=k[N];return U===void 0&&(U=f(d()),k[N]=U),U}function f(w){let A=[],D=[],N=[];for(let P=0;P<t;P++)A[P]=0,D[P]=0,N[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:N,object:w,attributes:{},index:null}}function m(w,A,D,N){let P=r.attributes,k=A.attributes,U=0,X=D.getAttributes();for(let H in X)if(X[H].location>=0){let le=P[H],he=k[H];if(he===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),le===void 0||le.attribute!==he||he&&le.data!==he.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function v(w,A,D,N){let P={},k=A.attributes,U=0,X=D.getAttributes();for(let H in X)if(X[H].location>=0){let le=k[H];le===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(le=w.instanceColor));let he={};he.attribute=le,le&&le.data&&(he.data=le.data),P[H]=he,U++}r.attributes=P,r.attributesNum=U,r.index=N}function g(){let w=r.newAttributes;for(let A=0,D=w.length;A<D;A++)w[A]=0}function u(w){p(w,0)}function p(w,A){let D=r.newAttributes,N=r.enabledAttributes,P=r.attributeDivisors;D[w]=1,N[w]===0&&(n.enableVertexAttribArray(w),N[w]=1),P[w]!==A&&(n.vertexAttribDivisor(w,A),P[w]=A)}function _(){let w=r.newAttributes,A=r.enabledAttributes;for(let D=0,N=A.length;D<N;D++)A[D]!==w[D]&&(n.disableVertexAttribArray(D),A[D]=0)}function b(w,A,D,N,P,k,U){U===!0?n.vertexAttribIPointer(w,A,D,P,k):n.vertexAttribPointer(w,A,D,N,P,k)}function x(w,A,D,N){g();let P=N.attributes,k=D.getAttributes(),U=A.defaultAttributeValues;for(let X in k){let H=k[X];if(H.location>=0){let ee=P[X];if(ee===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor)),ee!==void 0){let le=ee.normalized,he=ee.itemSize,Pe=e.get(ee);if(Pe===void 0)continue;let Xe=Pe.buffer,at=Pe.type,Ke=Pe.bytesPerElement,Y=at===n.INT||at===n.UNSIGNED_INT||ee.gpuType===ql;if(ee.isInterleavedBufferAttribute){let j=ee.data,me=j.stride,Ne=ee.offset;if(j.isInstancedInterleavedBuffer){for(let Me=0;Me<H.locationSize;Me++)p(H.location+Me,j.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Me=0;Me<H.locationSize;Me++)u(H.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let Me=0;Me<H.locationSize;Me++)b(H.location+Me,he/H.locationSize,at,le,me*Ke,(Ne+he/H.locationSize*Me)*Ke,Y)}else{if(ee.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)p(H.location+j,ee.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let j=0;j<H.locationSize;j++)u(H.location+j);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let j=0;j<H.locationSize;j++)b(H.location+j,he/H.locationSize,at,le,he*Ke,he/H.locationSize*j*Ke,Y)}}else if(U!==void 0){let le=U[X];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(H.location,le);break;case 3:n.vertexAttrib3fv(H.location,le);break;case 4:n.vertexAttrib4fv(H.location,le);break;default:n.vertexAttrib1fv(H.location,le)}}}}_()}function T(){L();for(let w in i){let A=i[w];for(let D in A){let N=A[D];for(let P in N)c(N[P].object),delete N[P];delete A[D]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let D in A){let N=A[D];for(let P in N)c(N[P].object),delete N[P];delete A[D]}delete i[w.id]}function R(w){for(let A in i){let D=i[A];if(D[w.id]===void 0)continue;let N=D[w.id];for(let P in N)c(N[P].object),delete N[P];delete D[w.id]}}function L(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:u,disableUnusedAttributes:_}}function py(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let m=0;for(let v=0;v<h;v++)m+=c[v];t.update(m,i,1)}function d(l,c,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)a(l[v],c[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,c,0,f,0,h);let v=0;for(let g=0;g<h;g++)v+=c[g]*f[g];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=d}function my(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Xn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==si&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==vi&&!L)}function d(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=d(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=v>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:d,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:T,maxSamples:S}}function gy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Gn,o=new He,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,m){let v=h.clippingPlanes,g=h.clipIntersection,u=h.clipShadows,p=n.get(h);if(!s||v===null||v.length===0||r&&!u)r?c(null):l();else{let _=r?0:i,b=_*4,x=p.clippingState||null;d.value=x,x=c(v,f,b,m);for(let T=0;T!==b;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,m,v){let g=h!==null?h.length:0,u=null;if(g!==0){if(u=d.value,v!==!0||u===null){let p=m+g*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(u===null||u.length<p)&&(u=new Float32Array(p));for(let b=0,x=m;b!==g;++b,x+=4)a.copy(h[b]).applyMatrix4(_,o),a.normal.toArray(u,x),u[x+3]=a.constant}d.value=u,d.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,u}}function vy(n){let e=new WeakMap;function t(a,o){return o===Vl?a.mapping=Hs:o===Gl&&(a.mapping=Vs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Vl||o===Gl)if(e.has(a)){let d=e.get(a).texture;return t(d,a.mapping)}else{let d=a.image;if(d&&d.height>0){let l=new wl(d.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let d=e.get(o);d!==void 0&&(e.delete(o),d.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Xr=4,mm=[.125,.215,.35,.446,.526,.582],Ys=20,Gh=new Ya,gm=new rt,Wh=null,qh=0,Xh=0,Yh=!1,Xs=(1+Math.sqrt(5))/2,qr=1/Xs,vm=[new B(-Xs,qr,0),new B(Xs,qr,0),new B(-qr,0,Xs),new B(qr,0,Xs),new B(0,Xs,-qr),new B(0,Xs,qr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],xy=new B,Rc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=xy}=r;Wh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,i,s,d,o),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wh,qh,Xh),this._renderer.xr.enabled=Yh,e.scissorTest=!1,Ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Hr,format:Xn,colorSpace:Bs,depthBuffer:!1},s=xm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=by(r)),this._blurMaterial=_y(r,e,t)}return s}_compileMaterial(e){let t=new fn(this._lodPlanes[0],e);this._renderer.compile(t,Gh)}_sceneToCubeUV(e,t,i,s,r){let d=new Qt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(gm),h.toneMapping=Fi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Da({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),u=new fn(new Fr,g),p=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,p=!0):(g.color.copy(gm),p=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(d.up.set(0,l[b],0),d.position.set(r.x,r.y,r.z),d.lookAt(r.x+c[b],r.y,r.z)):x===1?(d.up.set(0,0,l[b]),d.position.set(r.x,r.y,r.z),d.lookAt(r.x,r.y+c[b],r.z)):(d.up.set(0,l[b],0),d.position.set(r.x,r.y,r.z),d.lookAt(r.x,r.y,r.z+c[b]));let T=this._cubeSize;Ac(s,x*T,b>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(u,d),h.render(e,d)}u.geometry.dispose(),u.material.dispose(),h.toneMapping=m,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Hs||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let d=this._cubeSize;Ac(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(a,Gh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vm[(s-r-1)%vm.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let d=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new fn(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ys-1),g=r/v,u=isFinite(r)?1+Math.floor(c*g):Ys;u>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Ys}`);let p=[],_=0;for(let R=0;R<Ys;++R){let L=R/g,y=Math.exp(-L*L/2);p.push(y),R===0?_+=y:R<u&&(_+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=e.texture,f.samples.value=u,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=v,f.mipInt.value=b-i;let x=this._sizeLods[s],T=3*x*(s>b-Xr?s-b+Xr:0),S=4*(this._cubeSize-x);Ac(t,T,S,3*x,2*x),d.setRenderTarget(t),d.render(h,Gh)}};function by(n){let e=[],t=[],i=[],s=n,r=n-Xr+1+mm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let d=1/o;a>n-Xr?d=mm[a-n+Xr-1]:a===0&&(d=0),i.push(d);let l=1/(o-2),c=-l,h=1+l,f=[c,c,h,c,h,h,c,c,h,h,c,h],m=6,v=6,g=3,u=2,p=1,_=new Float32Array(g*v*m),b=new Float32Array(u*v*m),x=new Float32Array(p*v*m);for(let S=0;S<m;S++){let R=S%3*2/3-1,L=S>2?0:-1,y=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];_.set(y,g*v*S),b.set(f,u*v*S);let w=[S,S,S,S,S,S];x.set(w,p*v*S)}let T=new pi;T.setAttribute("position",new hn(_,g)),T.setAttribute("uv",new hn(b,u)),T.setAttribute("faceIndex",new hn(x,p)),e.push(T),s>Xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xm(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ac(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function _y(n,e,t){let i=new Float32Array(Ys),s=new B(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function bm(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function _m(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function yy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let d=o.mapping,l=d===Vl||d===Gl,c=d===Hs||d===Vs;if(l||c){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Rc(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return l&&m&&m.height>0||c&&m&&s(m)?(t===null&&(t=new Rc(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let d=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&d++;return d===l}function r(o){let d=o.target;d.removeEventListener("dispose",r);let l=e.get(d);l!==void 0&&(e.delete(d),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function wy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function My(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function d(h){let f=h.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function l(h){let f=[],m=h.index,v=h.attributes.position,g=0;if(m!==null){let _=m.array;g=m.version;for(let b=0,x=_.length;b<x;b+=3){let T=_[b+0],S=_[b+1],R=_[b+2];f.push(T,S,S,R,R,T)}}else if(v!==void 0){let _=v.array;g=v.version;for(let b=0,x=_.length/3-1;b<x;b+=3){let T=b+0,S=b+1,R=b+2;f.push(T,S,S,R,R,T)}}else return;let u=new(Bh(f)?Fa:Na)(f,1);u.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,u)}function c(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:d,getWireframeAttribute:c}}function Sy(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function d(f,m){n.drawElements(i,m,r,f*a),t.update(m,i,1)}function l(f,m,v){v!==0&&(n.drawElementsInstanced(i,m,r,f*a,v),t.update(m,i,v))}function c(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,v);let u=0;for(let p=0;p<v;p++)u+=m[p];t.update(u,i,1)}function h(f,m,v,g){if(v===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<f.length;p++)l(f[p]/a,m[p],g[p]);else{u.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,g,0,v);let p=0;for(let _=0;_<v;_++)p+=m[_]*g[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=d,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Ey(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ty(n,e,t){let i=new WeakMap,s=new Ct;function r(a,o,d){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,f=i.get(o);if(f===void 0||f.count!==h){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;m===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let x=o.attributes.position.count*b,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*T*4*h),R=new La(S,x,T,h);R.type=vi,R.needsUpdate=!0;let L=b*4;for(let w=0;w<h;w++){let A=u[w],D=p[w],N=_[w],P=x*T*4*w;for(let k=0;k<A.count;k++){let U=k*L;m===!0&&(s.fromBufferAttribute(A,k),S[P+U+0]=s.x,S[P+U+1]=s.y,S[P+U+2]=s.z,S[P+U+3]=0),v===!0&&(s.fromBufferAttribute(D,k),S[P+U+4]=s.x,S[P+U+5]=s.y,S[P+U+6]=s.z,S[P+U+7]=0),g===!0&&(s.fromBufferAttribute(N,k),S[P+U+8]=s.x,S[P+U+9]=s.y,S[P+U+10]=s.z,S[P+U+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new De(x,T)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];let v=o.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",l)}d.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ay(n,e,t,i){let s=new WeakMap;function r(d){let l=i.render.frame,c=d.geometry,h=e.get(d,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),d.isInstancedMesh&&(d.hasEventListener("dispose",o)===!1&&d.addEventListener("dispose",o),s.get(d)!==l&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),s.set(d,l))),d.isSkinnedMesh){let f=d.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(d){let l=d.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Bm=new tn,ym=new za(1,1),zm=new La,$m=new _l,Hm=new Oa,wm=[],Mm=[],Sm=new Float32Array(16),Em=new Float32Array(9),Tm=new Float32Array(4);function Zr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=wm[s];if(r===void 0&&(r=new Float32Array(s),wm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pc(n,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Tm.set(i),n.uniformMatrix2fv(this.addr,!1,Tm),Vt(t,i)}}function Iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Em.set(i),n.uniformMatrix3fv(this.addr,!1,Em),Vt(t,i)}}function Dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Sm.set(i),n.uniformMatrix4fv(this.addr,!1,Sm),Vt(t,i)}}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function Vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ym.compareFunction=Nh,r=ym):r=Bm,t.setTexture2D(e||r,s)}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$m,s)}function Wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Hm,s)}function qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zm,s)}function Xy(n){switch(n){case 5126:return Cy;case 35664:return Ry;case 35665:return ky;case 35666:return Py;case 35674:return Ly;case 35675:return Iy;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Fy;case 35668:case 35672:return Uy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return zy;case 36295:return $y;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return qy}}function Yy(n,e){n.uniform1fv(this.addr,e)}function Zy(n,e){let t=Zr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ky(n,e){let t=Zr(e,this.size,3);n.uniform3fv(this.addr,t)}function jy(n,e){let t=Zr(e,this.size,4);n.uniform4fv(this.addr,t)}function Jy(n,e){let t=Zr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qy(n,e){let t=Zr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function e1(n,e){let t=Zr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function t1(n,e){n.uniform1iv(this.addr,e)}function n1(n,e){n.uniform2iv(this.addr,e)}function i1(n,e){n.uniform3iv(this.addr,e)}function s1(n,e){n.uniform4iv(this.addr,e)}function r1(n,e){n.uniform1uiv(this.addr,e)}function a1(n,e){n.uniform2uiv(this.addr,e)}function o1(n,e){n.uniform3uiv(this.addr,e)}function l1(n,e){n.uniform4uiv(this.addr,e)}function c1(n,e,t){let i=this.cache,s=e.length,r=Pc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Bm,r[a])}function d1(n,e,t){let i=this.cache,s=e.length,r=Pc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$m,r[a])}function h1(n,e,t){let i=this.cache,s=e.length,r=Pc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Hm,r[a])}function u1(n,e,t){let i=this.cache,s=e.length,r=Pc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zm,r[a])}function f1(n){switch(n){case 5126:return Yy;case 35664:return Zy;case 35665:return Ky;case 35666:return jy;case 35674:return Jy;case 35675:return Qy;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}var Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xy(t.type)}},jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f1(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function Am(n,e){n.seq.push(e),n.map[e.id]=e}function p1(n,e,t){let i=n.name,s=i.length;for(Zh.lastIndex=0;;){let r=Zh.exec(i),a=Zh.lastIndex,o=r[1],d=r[2]==="]",l=r[3];if(d&&(o=o|0),l===void 0||l==="["&&a+2===s){Am(t,l===void 0?new Kh(o,n,e):new jh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Jh(o),Am(t,h)),t=h}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);p1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],d=i[o.id];d.needsUpdate!==!1&&o.setValue(e,d.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Cm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var m1=37297,g1=0;function v1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Rm=new He;function x1(n){ot._getMatrix(Rm,ot.workingColorSpace,n);let e=`mat3( ${Rm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function km(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+v1(n.getShaderSource(e),o)}else return r}function b1(n,e){let t=x1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _1(n,e){let t;switch(e){case qp:t="Linear";break;case Xp:t="Reinhard";break;case Yp:t="Cineon";break;case Zp:t="ACESFilmic";break;case jp:t="AgX";break;case Jp:t="Neutral";break;case Kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new B;function y1(){ot.getLuminanceCoefficients(Cc);let n=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function M1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function S1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function io(n){return n!==""}function Pm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(n){return n.replace(E1,A1)}var T1=new Map;function A1(n,e){let t=Je[e];if(t===void 0){let i=T1.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(n){return n.replace(C1,R1)}function R1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function k1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ep?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function P1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case Vs:e="ENVMAP_TYPE_CUBE";break;case ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Vs&&(e="ENVMAP_MODE_REFRACTION"),e}function I1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sh:e="ENVMAP_BLENDING_MULTIPLY";break;case Gp:e="ENVMAP_BLENDING_MIX";break;case Wp:e="ENVMAP_BLENDING_ADD";break}return e}function D1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function N1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,d=k1(t),l=P1(t),c=L1(t),h=I1(t),f=D1(t),m=w1(t),v=M1(r),g=s.createProgram(),u,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(io).join(`
`),u.length>0&&(u+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(io).join(`
`),p.length>0&&(p+=`
`)):(u=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Fi?_1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,b1("linearToOutputTexel",t.outputColorSpace),y1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),a=Qh(a),a=Pm(a,t),a=Lm(a,t),o=Qh(o),o=Pm(o,t),o=Lm(o,t),a=Im(a),o=Im(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+u+a,x=_+p+o,T=Cm(s,s.VERTEX_SHADER,b),S=Cm(s,s.FRAGMENT_SHADER,x);s.attachShader(g,T),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(T)||"",P=s.getShaderInfoLog(S)||"",k=D.trim(),U=N.trim(),X=P.trim(),H=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,S);else{let le=km(s,T,"vertex"),he=km(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+le+`
`+he)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||X==="")&&(ee=!1);ee&&(A.diagnostics={runnable:H,programLog:k,vertexShader:{log:U,prefix:u},fragmentShader:{log:X,prefix:p}})}s.deleteShader(T),s.deleteShader(S),L=new Yr(s,g),y=S1(s,g)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,m1)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var F1=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tu(e),t.set(e,i)),i}},tu=class{constructor(e){this.id=F1++,this.code=e,this.usedTimes=0}};function U1(n,e,t,i,s,r,a){let o=new Ia,d=new eu,l=new Set,c=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function u(y,w,A,D,N){let P=D.fog,k=N.geometry,U=y.isMeshStandardMaterial?D.environment:null,X=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),H=X&&X.mapping===ja?X.image.height:null,ee=v[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let le=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,he=le!==void 0?le.length:0,Pe=0;k.morphAttributes.position!==void 0&&(Pe=1),k.morphAttributes.normal!==void 0&&(Pe=2),k.morphAttributes.color!==void 0&&(Pe=3);let Xe,at,Ke,Y;if(ee){let dt=xi[ee];Xe=dt.vertexShader,at=dt.fragmentShader}else Xe=y.vertexShader,at=y.fragmentShader,d.update(y),Ke=d.getVertexShaderID(y),Y=d.getFragmentShaderID(y);let j=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,je=!!y.map,zt=!!y.matcap,I=!!X,vt=!!y.aoMap,ze=!!y.lightMap,Le=!!y.bumpMap,be=!!y.normalMap,ft=!!y.displacementMap,xe=!!y.emissiveMap,We=!!y.metalnessMap,ie=!!y.roughnessMap,ge=y.anisotropy>0,C=y.clearcoat>0,M=y.dispersion>0,$=y.iridescence>0,q=y.sheen>0,J=y.transmission>0,W=ge&&!!y.anisotropyMap,Ae=C&&!!y.clearcoatMap,ae=C&&!!y.clearcoatNormalMap,Se=C&&!!y.clearcoatRoughnessMap,Ee=$&&!!y.iridescenceMap,se=$&&!!y.iridescenceThicknessMap,fe=q&&!!y.sheenColorMap,Fe=q&&!!y.sheenRoughnessMap,Te=!!y.specularMap,de=!!y.specularColorMap,Ye=!!y.specularIntensityMap,F=J&&!!y.transmissionMap,re=J&&!!y.thicknessMap,oe=!!y.gradientMap,ve=!!y.alphaMap,te=y.alphaTest>0,K=!!y.alphaHash,ye=!!y.extensions,qe=Fi;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(qe=n.toneMapping);let bt={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:Xe,fragmentShader:at,defines:y.defines,customVertexShaderID:Ke,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Bs,alphaToCoverage:!!y.alphaToCoverage,map:je,matcap:zt,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:H,aoMap:vt,lightMap:ze,bumpMap:Le,normalMap:be,displacementMap:f&&ft,emissiveMap:xe,normalMapObjectSpace:be&&y.normalMapType===nm,normalMapTangentSpace:be&&y.normalMapType===Dh,metalnessMap:We,roughnessMap:ie,anisotropy:ge,anisotropyMap:W,clearcoat:C,clearcoatMap:Ae,clearcoatNormalMap:ae,clearcoatRoughnessMap:Se,dispersion:M,iridescence:$,iridescenceMap:Ee,iridescenceThicknessMap:se,sheen:q,sheenColorMap:fe,sheenRoughnessMap:Fe,specularMap:Te,specularColorMap:de,specularIntensityMap:Ye,transmission:J,transmissionMap:F,thicknessMap:re,gradientMap:oe,opaque:y.transparent===!1&&y.blending===Us&&y.alphaToCoverage===!1,alphaMap:ve,alphaTest:te,alphaHash:K,combine:y.combine,mapUv:je&&g(y.map.channel),aoMapUv:vt&&g(y.aoMap.channel),lightMapUv:ze&&g(y.lightMap.channel),bumpMapUv:Le&&g(y.bumpMap.channel),normalMapUv:be&&g(y.normalMap.channel),displacementMapUv:ft&&g(y.displacementMap.channel),emissiveMapUv:xe&&g(y.emissiveMap.channel),metalnessMapUv:We&&g(y.metalnessMap.channel),roughnessMapUv:ie&&g(y.roughnessMap.channel),anisotropyMapUv:W&&g(y.anisotropyMap.channel),clearcoatMapUv:Ae&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&g(y.sheenRoughnessMap.channel),specularMapUv:Te&&g(y.specularMap.channel),specularColorMapUv:de&&g(y.specularColorMap.channel),specularIntensityMapUv:Ye&&g(y.specularIntensityMap.channel),transmissionMapUv:F&&g(y.transmissionMap.channel),thicknessMapUv:re&&g(y.thicknessMap.channel),alphaMapUv:ve&&g(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(be||ge),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(je||ve),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:je&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===ut,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gi,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ye&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&y.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function p(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)w.push(A),w.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(_(w,y),b(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function _(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function b(y,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let w=v[y.type],A;if(w){let D=xi[w];A=fm.clone(D.uniforms)}else A=y.uniforms;return A}function T(y,w){let A;for(let D=0,N=c.length;D<N;D++){let P=c[D];if(P.cacheKey===w){A=P,++A.usedTimes;break}}return A===void 0&&(A=new N1(n,w,y,r),c.push(A)),A}function S(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),y.destroy()}}function R(y){d.remove(y)}function L(){d.dispose()}return{getParameters:u,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:L}}function O1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,d){n.get(a)[o]=d}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function B1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,m,v,g,u){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:v,renderOrder:h.renderOrder,z:g,group:u},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=g,p.group=u),e++,p}function o(h,f,m,v,g,u){let p=a(h,f,m,v,g,u);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function d(h,f,m,v,g,u){let p=a(h,f,m,v,g,u);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||B1),i.length>1&&i.sort(f||Nm),s.length>1&&s.sort(f||Nm)}function c(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:d,finish:c,sort:l}}function z1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Fm,n.set(i,[a])):s>=r.length?(a=new Fm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function $1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new rt};break;case"SpotLight":t={position:new B,direction:new B,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function H1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var V1=0;function G1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function W1(n){let e=new $1,t=H1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new Nt,a=new Nt;function o(l){let c=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,v=0,g=0,u=0,p=0,_=0,b=0,x=0,T=0,S=0,R=0;l.sort(G1);for(let y=0,w=l.length;y<w;y++){let A=l[y],D=A.color,N=A.intensity,P=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=D.r*N,h+=D.g*N,f+=D.b*N;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],N);R++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,H=t.get(A);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=A.shadow.matrix,_++}i.directional[m]=U,m++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(D).multiplyScalar(N),U.distance=P,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[g]=U;let X=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,X.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[g]=X.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,i.spotShadow[g]=H,i.spotShadowMap[g]=k,x++}g++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(D).multiplyScalar(N),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[u]=U,u++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let X=A.shadow,H=t.get(A);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,i.pointShadow[v]=H,i.pointShadowMap[v]=k,i.pointShadowMatrix[v]=A.shadow.matrix,b++}i.point[v]=U,v++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(N),U.groundColor.copy(A.groundColor).multiplyScalar(N),i.hemi[p]=U,p++}}u>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==m||L.pointLength!==v||L.spotLength!==g||L.rectAreaLength!==u||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==b||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=u,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,L.directionalLength=m,L.pointLength=v,L.spotLength=g,L.rectAreaLength=u,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=b,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=R,i.version=V1++)}function d(l,c){let h=0,f=0,m=0,v=0,g=0,u=c.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let b=l[p];if(b.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(u),h++}else if(b.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(u),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(u),m++}else if(b.isRectAreaLight){let x=i.rectArea[v];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(u),a.identity(),r.copy(b.matrixWorld),r.premultiply(u),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(u),f++}else if(b.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(u),g++}}}return{setup:o,setupView:d,state:i}}function Um(n){let e=new W1(n),t=[],i=[];function s(c){l.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function d(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:d,pushLight:r,pushShadow:a}}function q1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Um(n),e.set(s,[o])):r>=a.length?(o=new Um(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`;function Z1(n,e,t){let i=new Or,s=new De,r=new De,a=new Ct,o=new Sl({depthPacking:tm}),d=new El,l={},c=t.maxTextureSize,h={[Di]:Yt,[Yt]:Di,[gi]:gi},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:X1,fragmentShader:Y1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new pi;v.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new fn(v,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(S,R,L){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||S.length===0)return;let y=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ni),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==mi&&this.type===mi,P=p===mi&&this.type!==mi;for(let k=0,U=S.length;k<U;k++){let X=S[k],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||N===!0||P===!0){let he=this.type!==mi?{minFilter:Wn,magFilter:Wn}:{};H.map!==null&&H.map.dispose(),H.map=new fi(s.x,s.y,he),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let le=H.getViewportCount();for(let he=0;he<le;he++){let Pe=H.getViewport(he);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),D.viewport(a),H.updateMatrices(X,he),i=H.getFrustum(),x(R,L,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===mi&&_(H,L),H.needsUpdate=!1}p=this.type,u.needsUpdate=!1,n.setRenderTarget(y,w,A)};function _(S,R){let L=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,L,f,g,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,L,m,g,null)}function b(S,R,L,y){let w=null,A=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=L.isPointLight===!0?d:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=w.uuid,N=R.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let k=P[N];k===void 0&&(k=w.clone(),P[N]=k,R.addEventListener("dispose",T)),w=k}if(w.visible=R.visible,w.wireframe=R.wireframe,y===mi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:h[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=n.properties.get(w);D.light=L}return w}function x(S,R,L,y,w){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===mi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let N=e.update(S),P=S.material;if(Array.isArray(P)){let k=N.groups;for(let U=0,X=k.length;U<X;U++){let H=k[U],ee=P[H.materialIndex];if(ee&&ee.visible){let le=b(S,ee,y,w);S.onBeforeShadow(n,S,R,L,N,le,H),n.renderBufferDirect(L,null,N,le,S,H),S.onAfterShadow(n,S,R,L,N,le,H)}}}else if(P.visible){let k=b(S,P,y,w);S.onBeforeShadow(n,S,R,L,N,k,null),n.renderBufferDirect(L,null,N,k,S,null),S.onAfterShadow(n,S,R,L,N,k,null)}}let D=S.children;for(let N=0,P=D.length;N<P;N++)x(D[N],R,L,y,w)}function T(S){S.target.removeEventListener("dispose",T);for(let L in l){let y=l[L],w=S.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}var K1={[Fl]:Ul,[Ol]:$l,[Bl]:Hl,[Os]:zl,[Ul]:Fl,[$l]:Ol,[Hl]:Bl,[zl]:Os};function j1(n,e){function t(){let F=!1,re=new Ct,oe=null,ve=new Ct(0,0,0,0);return{setMask:function(te){oe!==te&&!F&&(n.colorMask(te,te,te,te),oe=te)},setLocked:function(te){F=te},setClear:function(te,K,ye,qe,bt){bt===!0&&(te*=qe,K*=qe,ye*=qe),re.set(te,K,ye,qe),ve.equals(re)===!1&&(n.clearColor(te,K,ye,qe),ve.copy(re))},reset:function(){F=!1,oe=null,ve.set(-1,0,0,0)}}}function i(){let F=!1,re=!1,oe=null,ve=null,te=null;return{setReversed:function(K){if(re!==K){let ye=e.get("EXT_clip_control");K?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),re=K;let qe=te;te=null,this.setClear(qe)}},getReversed:function(){return re},setTest:function(K){K?j(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(K){oe!==K&&!F&&(n.depthMask(K),oe=K)},setFunc:function(K){if(re&&(K=K1[K]),ve!==K){switch(K){case Fl:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case $l:n.depthFunc(n.GREATER);break;case Hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=K}},setLocked:function(K){F=K},setClear:function(K){te!==K&&(re&&(K=1-K),n.clearDepth(K),te=K)},reset:function(){F=!1,oe=null,ve=null,te=null,re=!1}}}function s(){let F=!1,re=null,oe=null,ve=null,te=null,K=null,ye=null,qe=null,bt=null;return{setTest:function(dt){F||(dt?j(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(dt){re!==dt&&!F&&(n.stencilMask(dt),re=dt)},setFunc:function(dt,wi,li){(oe!==dt||ve!==wi||te!==li)&&(n.stencilFunc(dt,wi,li),oe=dt,ve=wi,te=li)},setOp:function(dt,wi,li){(K!==dt||ye!==wi||qe!==li)&&(n.stencilOp(dt,wi,li),K=dt,ye=wi,qe=li)},setLocked:function(dt){F=dt},setClear:function(dt){bt!==dt&&(n.clearStencil(dt),bt=dt)},reset:function(){F=!1,re=null,oe=null,ve=null,te=null,K=null,ye=null,qe=null,bt=null}}}let r=new t,a=new i,o=new s,d=new WeakMap,l=new WeakMap,c={},h={},f=new WeakMap,m=[],v=null,g=!1,u=null,p=null,_=null,b=null,x=null,T=null,S=null,R=new rt(0,0,0),L=0,y=!1,w=null,A=null,D=null,N=null,P=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=X>=2);let ee=null,le={},he=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Xe=new Ct().fromArray(he),at=new Ct().fromArray(Pe);function Ke(F,re,oe,ve){let te=new Uint8Array(4),K=n.createTexture();n.bindTexture(F,K),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<oe;ye++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(re+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return K}let Y={};Y[n.TEXTURE_2D]=Ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(Os),Le(!1),be(bh),j(n.CULL_FACE),vt(Ni);function j(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function me(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function Ne(F,re){return h[F]!==re?(n.bindFramebuffer(F,re),h[F]=re,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Me(F,re){let oe=m,ve=!1;if(F){oe=f.get(re),oe===void 0&&(oe=[],f.set(re,oe));let te=F.textures;if(oe.length!==te.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let K=0,ye=te.length;K<ye;K++)oe[K]=n.COLOR_ATTACHMENT0+K;oe.length=te.length,ve=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,ve=!0);ve&&n.drawBuffers(oe)}function je(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let zt={[is]:n.FUNC_ADD,[Ap]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};zt[Rp]=n.MIN,zt[kp]=n.MAX;let I={[Pp]:n.ZERO,[Lp]:n.ONE,[Ip]:n.SRC_COLOR,[pl]:n.SRC_ALPHA,[Bp]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Np]:n.DST_ALPHA,[Dp]:n.ONE_MINUS_SRC_COLOR,[ml]:n.ONE_MINUS_SRC_ALPHA,[Op]:n.ONE_MINUS_DST_COLOR,[Fp]:n.ONE_MINUS_DST_ALPHA,[zp]:n.CONSTANT_COLOR,[$p]:n.ONE_MINUS_CONSTANT_COLOR,[Hp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(F,re,oe,ve,te,K,ye,qe,bt,dt){if(F===Ni){g===!0&&(me(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),F!==Tp){if(F!==u||dt!==y){if((p!==is||x!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,x=is),dt)switch(F){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,b=null,T=null,S=null,R.set(0,0,0),L=0,u=F,y=dt}return}te=te||re,K=K||oe,ye=ye||ve,(re!==p||te!==x)&&(n.blendEquationSeparate(zt[re],zt[te]),p=re,x=te),(oe!==_||ve!==b||K!==T||ye!==S)&&(n.blendFuncSeparate(I[oe],I[ve],I[K],I[ye]),_=oe,b=ve,T=K,S=ye),(qe.equals(R)===!1||bt!==L)&&(n.blendColor(qe.r,qe.g,qe.b,bt),R.copy(qe),L=bt),u=F,y=!1}function ze(F,re){F.side===gi?me(n.CULL_FACE):j(n.CULL_FACE);let oe=F.side===Yt;re&&(oe=!oe),Le(oe),F.blending===Us&&F.transparent===!1?vt(Ni):vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(F){w!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),w=F)}function be(F){F!==Mp?(j(n.CULL_FACE),F!==A&&(F===bh?n.cullFace(n.BACK):F===Sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),A=F}function ft(F){F!==D&&(U&&n.lineWidth(F),D=F)}function xe(F,re,oe){F?(j(n.POLYGON_OFFSET_FILL),(N!==re||P!==oe)&&(n.polygonOffset(re,oe),N=re,P=oe)):me(n.POLYGON_OFFSET_FILL)}function We(F){F?j(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function ie(F){F===void 0&&(F=n.TEXTURE0+k-1),ee!==F&&(n.activeTexture(F),ee=F)}function ge(F,re,oe){oe===void 0&&(ee===null?oe=n.TEXTURE0+k-1:oe=ee);let ve=le[oe];ve===void 0&&(ve={type:void 0,texture:void 0},le[oe]=ve),(ve.type!==F||ve.texture!==re)&&(ee!==oe&&(n.activeTexture(oe),ee=oe),n.bindTexture(F,re||Y[F]),ve.type=F,ve.texture=re)}function C(){let F=le[ee];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(F){Xe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Xe.copy(F))}function Fe(F){at.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function Te(F,re){let oe=l.get(re);oe===void 0&&(oe=new WeakMap,l.set(re,oe));let ve=oe.get(F);ve===void 0&&(ve=n.getUniformBlockIndex(re,F.name),oe.set(F,ve))}function de(F,re){let ve=l.get(re).get(F);d.get(re)!==ve&&(n.uniformBlockBinding(re,ve,F.__bindingPointIndex),d.set(re,ve))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ee=null,le={},h={},f=new WeakMap,m=[],v=null,g=!1,u=null,p=null,_=null,b=null,x=null,T=null,S=null,R=new rt(0,0,0),L=0,y=!1,w=null,A=null,D=null,N=null,P=null,Xe.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:me,bindFramebuffer:Ne,drawBuffers:Me,useProgram:je,setBlending:vt,setMaterial:ze,setFlipSided:Le,setCullFace:be,setLineWidth:ft,setPolygonOffset:xe,setScissorTest:We,activeTexture:ie,bindTexture:ge,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:$,texImage2D:Ee,texImage3D:se,updateUBOMapping:Te,uniformBlockBinding:de,texStorage2D:ae,texStorage3D:Se,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:W,compressedTexSubImage3D:Ae,scissor:fe,viewport:Fe,reset:Ye}}function J1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,c=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,M){return m?new OffscreenCanvas(C,M):Pa("canvas")}function g(C,M,$){let q=1,J=ge(C);if((J.width>$||J.height>$)&&(q=$/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let W=Math.floor(q*J.width),Ae=Math.floor(q*J.height);h===void 0&&(h=v(W,Ae));let ae=M?v(W,Ae):h;return ae.width=W,ae.height=Ae,ae.getContext("2d").drawImage(C,0,0,W,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+Ae+")."),ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function u(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,M,$,q,J=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let W=M;if(M===n.RED&&($===n.FLOAT&&(W=n.R32F),$===n.HALF_FLOAT&&(W=n.R16F),$===n.UNSIGNED_BYTE&&(W=n.R8)),M===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.R8UI),$===n.UNSIGNED_SHORT&&(W=n.R16UI),$===n.UNSIGNED_INT&&(W=n.R32UI),$===n.BYTE&&(W=n.R8I),$===n.SHORT&&(W=n.R16I),$===n.INT&&(W=n.R32I)),M===n.RG&&($===n.FLOAT&&(W=n.RG32F),$===n.HALF_FLOAT&&(W=n.RG16F),$===n.UNSIGNED_BYTE&&(W=n.RG8)),M===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RG8UI),$===n.UNSIGNED_SHORT&&(W=n.RG16UI),$===n.UNSIGNED_INT&&(W=n.RG32UI),$===n.BYTE&&(W=n.RG8I),$===n.SHORT&&(W=n.RG16I),$===n.INT&&(W=n.RG32I)),M===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RGB8UI),$===n.UNSIGNED_SHORT&&(W=n.RGB16UI),$===n.UNSIGNED_INT&&(W=n.RGB32UI),$===n.BYTE&&(W=n.RGB8I),$===n.SHORT&&(W=n.RGB16I),$===n.INT&&(W=n.RGB32I)),M===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),$===n.UNSIGNED_INT&&(W=n.RGBA32UI),$===n.BYTE&&(W=n.RGBA8I),$===n.SHORT&&(W=n.RGBA16I),$===n.INT&&(W=n.RGBA32I)),M===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),M===n.RGBA){let Ae=J?Ra:ot.getTransfer(q);$===n.FLOAT&&(W=n.RGBA32F),$===n.HALF_FLOAT&&(W=n.RGBA16F),$===n.UNSIGNED_BYTE&&(W=Ae===ut?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(C,M){let $;return C?M===null||M===ps||M===Vr?$=n.DEPTH24_STENCIL8:M===vi?$=n.DEPTH32F_STENCIL8:M===$r&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ps||M===Vr?$=n.DEPTH_COMPONENT24:M===vi?$=n.DEPTH_COMPONENT32F:M===$r&&($=n.DEPTH_COMPONENT16),$}function T(C,M){return u(C)===!0||C.isFramebufferTexture&&C.minFilter!==Wn&&C.minFilter!==Ln?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function S(C){let M=C.target;M.removeEventListener("dispose",S),L(M),M.isVideoTexture&&c.delete(M)}function R(C){let M=C.target;M.removeEventListener("dispose",R),w(M)}function L(C){let M=i.get(C);if(M.__webglInit===void 0)return;let $=C.source,q=f.get($);if(q){let J=q[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(C),Object.keys(q).length===0&&f.delete($)}i.remove(C)}function y(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let $=C.source,q=f.get($);delete q[M.__cacheKey],a.memory.textures--}function w(C){let M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let J=0;J<M.__webglFramebuffer[q].length;J++)n.deleteFramebuffer(M.__webglFramebuffer[q][J]);else n.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)n.deleteFramebuffer(M.__webglFramebuffer[q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let $=C.textures;for(let q=0,J=$.length;q<J;q++){let W=i.get($[q]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove($[q])}i.remove(C)}let A=0;function D(){A=0}function N(){let C=A;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function P(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function k(C,M){let $=i.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,C,M);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+M)}function U(C,M){let $=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Y($,C,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+M)}function X(C,M){let $=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Y($,C,M);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+M)}function H(C,M){let $=i.get(C);if(C.version>0&&$.__version!==C.version){j($,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+M)}let ee={[ss]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},le={[Wn]:n.NEAREST,[Qp]:n.NEAREST_MIPMAP_NEAREST,[Ja]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},he={[im]:n.NEVER,[cm]:n.ALWAYS,[sm]:n.LESS,[Nh]:n.LEQUAL,[rm]:n.EQUAL,[lm]:n.GEQUAL,[am]:n.GREATER,[om]:n.NOTEQUAL};function Pe(C,M){if(M.type===vi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ln||M.magFilter===Wl||M.magFilter===Ja||M.magFilter===fs||M.minFilter===Ln||M.minFilter===Wl||M.minFilter===Ja||M.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ee[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ee[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ee[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,le[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,he[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Wn||M.minFilter!==Ja&&M.minFilter!==fs||M.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(C,M){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",S));let q=M.source,J=f.get(q);J===void 0&&(J={},f.set(q,J));let W=P(M);if(W!==C.__cacheKey){J[W]===void 0&&(J[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),J[W].usedTimes++;let Ae=J[C.__cacheKey];Ae!==void 0&&(J[C.__cacheKey].usedTimes--,Ae.usedTimes===0&&y(M)),C.__cacheKey=W,C.__webglTexture=J[W].texture}return $}function at(C,M,$){return Math.floor(Math.floor(C/$)/M)}function Ke(C,M,$,q){let W=C.updateRanges;if(W.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,$,q,M.data);else{W.sort((se,fe)=>se.start-fe.start);let Ae=0;for(let se=1;se<W.length;se++){let fe=W[Ae],Fe=W[se],Te=fe.start+fe.count,de=at(Fe.start,M.width,4),Ye=at(fe.start,M.width,4);Fe.start<=Te+1&&de===Ye&&at(Fe.start+Fe.count-1,M.width,4)===de?fe.count=Math.max(fe.count,Fe.start+Fe.count-fe.start):(++Ae,W[Ae]=Fe)}W.length=Ae+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),Ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let se=0,fe=W.length;se<fe;se++){let Fe=W[se],Te=Math.floor(Fe.start/4),de=Math.ceil(Fe.count/4),Ye=Te%M.width,F=Math.floor(Te/M.width),re=de,oe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Ye,F,re,oe,$,q,M.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function Y(C,M,$){let q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=n.TEXTURE_3D);let J=Xe(C,M),W=M.source;t.bindTexture(q,C.__webglTexture,n.TEXTURE0+$);let Ae=i.get(W);if(W.version!==Ae.__version||J===!0){t.activeTexture(n.TEXTURE0+$);let ae=ot.getPrimaries(ot.workingColorSpace),Se=M.colorSpace===Yn?null:ot.getPrimaries(M.colorSpace),Ee=M.colorSpace===Yn||ae===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let se=g(M.image,!1,s.maxTextureSize);se=ie(M,se);let fe=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type),Te=b(M.internalFormat,fe,Fe,M.colorSpace,M.isVideoTexture);Pe(q,M);let de,Ye=M.mipmaps,F=M.isVideoTexture!==!0,re=Ae.__version===void 0||J===!0,oe=W.dataReady,ve=T(M,se);if(M.isDepthTexture)Te=x(M.format===Gr,M.type),re&&(F?t.texStorage2D(n.TEXTURE_2D,1,Te,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Te,se.width,se.height,0,fe,Fe,null));else if(M.isDataTexture)if(Ye.length>0){F&&re&&t.texStorage2D(n.TEXTURE_2D,ve,Te,Ye[0].width,Ye[0].height);for(let te=0,K=Ye.length;te<K;te++)de=Ye[te],F?oe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,fe,Fe,de.data):t.texImage2D(n.TEXTURE_2D,te,Te,de.width,de.height,0,fe,Fe,de.data);M.generateMipmaps=!1}else F?(re&&t.texStorage2D(n.TEXTURE_2D,ve,Te,se.width,se.height),oe&&Ke(M,se,fe,Fe)):t.texImage2D(n.TEXTURE_2D,0,Te,se.width,se.height,0,fe,Fe,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Te,Ye[0].width,Ye[0].height,se.depth);for(let te=0,K=Ye.length;te<K;te++)if(de=Ye[te],M.format!==Xn)if(fe!==null)if(F){if(oe)if(M.layerUpdates.size>0){let ye=Vh(de.width,de.height,M.format,M.type);for(let qe of M.layerUpdates){let bt=de.data.subarray(qe*ye/de.data.BYTES_PER_ELEMENT,(qe+1)*ye/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,qe,de.width,de.height,1,fe,bt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,se.depth,fe,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Te,de.width,de.height,se.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,se.depth,fe,Fe,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Te,de.width,de.height,se.depth,0,fe,Fe,de.data)}else{F&&re&&t.texStorage2D(n.TEXTURE_2D,ve,Te,Ye[0].width,Ye[0].height);for(let te=0,K=Ye.length;te<K;te++)de=Ye[te],M.format!==Xn?fe!==null?F?oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,fe,de.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Te,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?oe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,fe,Fe,de.data):t.texImage2D(n.TEXTURE_2D,te,Te,de.width,de.height,0,fe,Fe,de.data)}else if(M.isDataArrayTexture)if(F){if(re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Te,se.width,se.height,se.depth),oe)if(M.layerUpdates.size>0){let te=Vh(se.width,se.height,M.format,M.type);for(let K of M.layerUpdates){let ye=se.data.subarray(K*te/se.data.BYTES_PER_ELEMENT,(K+1)*te/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,fe,Fe,ye)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,fe,Fe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,se.width,se.height,se.depth,0,fe,Fe,se.data);else if(M.isData3DTexture)F?(re&&t.texStorage3D(n.TEXTURE_3D,ve,Te,se.width,se.height,se.depth),oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,fe,Fe,se.data)):t.texImage3D(n.TEXTURE_3D,0,Te,se.width,se.height,se.depth,0,fe,Fe,se.data);else if(M.isFramebufferTexture){if(re)if(F)t.texStorage2D(n.TEXTURE_2D,ve,Te,se.width,se.height);else{let te=se.width,K=se.height;for(let ye=0;ye<ve;ye++)t.texImage2D(n.TEXTURE_2D,ye,Te,te,K,0,fe,Fe,null),te>>=1,K>>=1}}else if(Ye.length>0){if(F&&re){let te=ge(Ye[0]);t.texStorage2D(n.TEXTURE_2D,ve,Te,te.width,te.height)}for(let te=0,K=Ye.length;te<K;te++)de=Ye[te],F?oe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,fe,Fe,de):t.texImage2D(n.TEXTURE_2D,te,Te,fe,Fe,de);M.generateMipmaps=!1}else if(F){if(re){let te=ge(se);t.texStorage2D(n.TEXTURE_2D,ve,Te,te.width,te.height)}oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Fe,se)}else t.texImage2D(n.TEXTURE_2D,0,Te,fe,Fe,se);u(M)&&p(q),Ae.__version=W.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function j(C,M,$){if(M.image.length!==6)return;let q=Xe(C,M),J=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+$);let W=i.get(J);if(J.version!==W.__version||q===!0){t.activeTexture(n.TEXTURE0+$);let Ae=ot.getPrimaries(ot.workingColorSpace),ae=M.colorSpace===Yn?null:ot.getPrimaries(M.colorSpace),Se=M.colorSpace===Yn||Ae===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let K=0;K<6;K++)!Ee&&!se?fe[K]=g(M.image[K],!0,s.maxCubemapSize):fe[K]=se?M.image[K].image:M.image[K],fe[K]=ie(M,fe[K]);let Fe=fe[0],Te=r.convert(M.format,M.colorSpace),de=r.convert(M.type),Ye=b(M.internalFormat,Te,de,M.colorSpace),F=M.isVideoTexture!==!0,re=W.__version===void 0||q===!0,oe=J.dataReady,ve=T(M,Fe);Pe(n.TEXTURE_CUBE_MAP,M);let te;if(Ee){F&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Ye,Fe.width,Fe.height);for(let K=0;K<6;K++){te=fe[K].mipmaps;for(let ye=0;ye<te.length;ye++){let qe=te[ye];M.format!==Xn?Te!==null?F?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,qe.width,qe.height,Te,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,qe.width,qe.height,Te,de,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,Ye,qe.width,qe.height,0,Te,de,qe.data)}}}else{if(te=M.mipmaps,F&&re){te.length>0&&ve++;let K=ge(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(se){F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,fe[K].width,fe[K].height,Te,de,fe[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,fe[K].width,fe[K].height,0,Te,de,fe[K].data);for(let ye=0;ye<te.length;ye++){let bt=te[ye].image[K].image;F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,bt.width,bt.height,Te,de,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,Ye,bt.width,bt.height,0,Te,de,bt.data)}}else{F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Te,de,fe[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,Te,de,fe[K]);for(let ye=0;ye<te.length;ye++){let qe=te[ye];F?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,Te,de,qe.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,Ye,Te,de,qe.image[K])}}}u(M)&&p(n.TEXTURE_CUBE_MAP),W.__version=J.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function me(C,M,$,q,J,W){let Ae=r.convert($.format,$.colorSpace),ae=r.convert($.type),Se=b($.internalFormat,Ae,ae,$.colorSpace),Ee=i.get(M),se=i.get($);if(se.__renderTarget=M,!Ee.__hasExternalTextures){let fe=Math.max(1,M.width>>W),Fe=Math.max(1,M.height>>W);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,W,Se,fe,Fe,M.depth,0,Ae,ae,null):t.texImage2D(J,W,Se,fe,Fe,0,Ae,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,J,se.__webglTexture,0,ft(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,J,se.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(C,M,$){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let q=M.depthTexture,J=q&&q.isDepthTexture?q.type:null,W=x(M.stencilBuffer,J),Ae=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=ft(M);xe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,W,M.width,M.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,W,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,W,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,C)}else{let q=M.textures;for(let J=0;J<q.length;J++){let W=q[J],Ae=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),Se=b(W.internalFormat,Ae,ae,W.colorSpace),Ee=ft(M);$&&xe(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Se,M.width,M.height):xe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,Se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(M.depthTexture);q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let J=q.__webglTexture,W=ft(M);if(M.depthTexture.format===Lr)xe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(M.depthTexture.format===Gr)xe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function je(C){let M=i.get(C),$=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=q}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let q=C.texture.mipmaps;q&&q.length>0?Me(M.__webglFramebuffer[0],C):Me(M.__webglFramebuffer,C)}else if($){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=n.createRenderbuffer(),Ne(M.__webglDepthbuffer[q],C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,W)}}else{let q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ne(M.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,W)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(C,M,$){let q=i.get(C);M!==void 0&&me(q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&je(C)}function I(C){let M=C.texture,$=i.get(C),q=i.get(M);C.addEventListener("dispose",R);let J=C.textures,W=C.isWebGLCubeRenderTarget===!0,Ae=J.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=M.version,a.memory.textures++),W){$.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer[ae]=[];for(let Se=0;Se<M.mipmaps.length;Se++)$.__webglFramebuffer[ae][Se]=n.createFramebuffer()}else $.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer=[];for(let ae=0;ae<M.mipmaps.length;ae++)$.__webglFramebuffer[ae]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ae=0,Se=J.length;ae<Se;ae++){let Ee=i.get(J[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ae=0;ae<J.length;ae++){let Se=J[ae];$.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ae]);let Ee=r.convert(Se.format,Se.colorSpace),se=r.convert(Se.type),fe=b(Se.internalFormat,Ee,se,Se.colorSpace,C.isXRRenderTarget===!0),Fe=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,fe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,$.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Ne($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,M);for(let ae=0;ae<6;ae++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)me($.__webglFramebuffer[ae][Se],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se);else me($.__webglFramebuffer[ae],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);u(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ae=0,Se=J.length;ae<Se;ae++){let Ee=J[ae],se=i.get(Ee),fe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,se.__webglTexture),Pe(fe,Ee),me($.__webglFramebuffer,C,Ee,n.COLOR_ATTACHMENT0+ae,fe,0),u(Ee)&&p(fe)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),Pe(ae,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)me($.__webglFramebuffer[Se],C,M,n.COLOR_ATTACHMENT0,ae,Se);else me($.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,ae,0);u(M)&&p(ae),t.unbindTexture()}C.depthBuffer&&je(C)}function vt(C){let M=C.textures;for(let $=0,q=M.length;$<q;$++){let J=M[$];if(u(J)){let W=_(C),Ae=i.get(J).__webglTexture;t.bindTexture(W,Ae),p(W),t.unbindTexture()}}}let ze=[],Le=[];function be(C){if(C.samples>0){if(xe(C)===!1){let M=C.textures,$=C.width,q=C.height,J=n.COLOR_BUFFER_BIT,W=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(C),ae=M.length>1;if(ae)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Se=C.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let se=i.get(M[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,$,q,0,0,$,q,J,n.NEAREST),d===!0&&(ze.length=0,Le.length=0,ze.push(n.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ze.push(W),Le.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let se=i.get(M[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&d){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function We(C){let M=a.render.frame;c.get(C)!==M&&(c.set(C,M),C.update())}function ie(C,M){let $=C.colorSpace,q=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Bs&&$!==Yn&&(ot.getTransfer($)===ut?(q!==Xn||J!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),M}function ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xe}function Q1(n,e){function t(i,s=Yn){let r,a=ot.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return n.BYTE;if(i===Ah)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===kh)return n.ALPHA;if(i===Ph)return n.RGB;if(i===Xn)return n.RGBA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===Gr)return n.DEPTH_STENCIL;if(i===Lh)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===Ih)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===Qa||i===eo||i===to||i===no)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===dc||i===hc||i===uc||i===fc||i===pc||i===mc||i===gc||i===vc||i===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bc||i===_c||i===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bc)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wc||i===Mc||i===Sc||i===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tw=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new In({vertexShader:ew,fragmentShader:tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fn(new Va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends ui{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",d=1,l=null,c=null,h=null,f=null,m=null,v=null,g=typeof XRWebGLBinding<"u",u=new nu,p={},_=t.getContextAttributes(),b=null,x=null,T=[],S=[],R=new De,L=null,y=new Qt;y.viewport=new Ct;let w=new Qt;w.viewport=new Ct;let A=[y,w],D=new Nl,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=T[Y];return j===void 0&&(j=new Ur,T[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=T[Y];return j===void 0&&(j=new Ur,T[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=T[Y];return j===void 0&&(j=new Ur,T[Y]=j),j.getHandSpace()};function k(Y){let j=S.indexOf(Y.inputSource);if(j===-1)return;let me=T[j];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<T.length;Y++){let j=S[Y];j!==null&&(S[Y]=null,T[Y].disconnect(j))}N=null,P=null,u.reset();for(let Y in p)delete p[Y];e.setRenderTarget(b),m=null,f=null,h=null,s=null,x=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ne=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?Gr:Lr,Ne=_.stencil?Vr:ps);let je={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new fi(f.textureWidth,f.textureHeight,{format:Xn,type:si,depthTexture:new za(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new fi(m.framebufferWidth,m.framebufferHeight,{format:Xn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(d),l=null,a=await s.requestReferenceSpace(o),Ke.setContext(s),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function X(Y){for(let j=0;j<Y.removed.length;j++){let me=Y.removed[j],Ne=S.indexOf(me);Ne>=0&&(S[Ne]=null,T[Ne].disconnect(me))}for(let j=0;j<Y.added.length;j++){let me=Y.added[j],Ne=S.indexOf(me);if(Ne===-1){for(let je=0;je<T.length;je++)if(je>=S.length){S.push(me),Ne=je;break}else if(S[je]===null){S[je]=me,Ne=je;break}if(Ne===-1)break}let Me=T[Ne];Me&&Me.connect(me)}}let H=new B,ee=new B;function le(Y,j,me){H.setFromMatrixPosition(j.matrixWorld),ee.setFromMatrixPosition(me.matrixWorld);let Ne=H.distanceTo(ee),Me=j.projectionMatrix.elements,je=me.projectionMatrix.elements,zt=Me[14]/(Me[10]-1),I=Me[14]/(Me[10]+1),vt=(Me[9]+1)/Me[5],ze=(Me[9]-1)/Me[5],Le=(Me[8]-1)/Me[0],be=(je[8]+1)/je[0],ft=zt*Le,xe=zt*be,We=Ne/(-Le+be),ie=We*-Le;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ie),Y.translateZ(We),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Me[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ge=zt+We,C=I+We,M=ft-ie,$=xe+(Ne-ie),q=vt*I/C*ge,J=ze*I/C*ge;Y.projectionMatrix.makePerspective(M,$,q,J,ge,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,me=Y.far;u.texture!==null&&(u.depthNear>0&&(j=u.depthNear),u.depthFar>0&&(me=u.depthFar)),D.near=w.near=y.near=j,D.far=w.far=y.far=me,(N!==D.near||P!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,P=D.far),D.layers.mask=Y.layers.mask|6,y.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let Ne=Y.parent,Me=D.cameras;he(D,Ne);for(let je=0;je<Me.length;je++)he(Me[je],Ne);Me.length===2?le(D,y,w):D.projectionMatrix.copy(y.projectionMatrix),Pe(Y,D,Ne)};function Pe(Y,j,me){me===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ir*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&m===null))return d},this.setFoveation=function(Y){d=Y,f!==null&&(f.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let Xe=null;function at(Y,j){if(c=j.getViewerPose(l||a),v=j,c!==null){let me=c.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let Ne=!1;me.length!==D.cameras.length&&(D.cameras.length=0,Ne=!0);for(let I=0;I<me.length;I++){let vt=me[I],ze=null;if(m!==null)ze=m.getViewport(vt);else{let be=h.getViewSubImage(f,vt);ze=be.viewport,I===0&&(e.setRenderTargetTextures(x,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(x))}let Le=A[I];Le===void 0&&(Le=new Qt,Le.layers.enable(I),Le.viewport=new Ct,A[I]=Le),Le.matrix.fromArray(vt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(vt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ze.x,ze.y,ze.width,ze.height),I===0&&(D.matrix.copy(Le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ne===!0&&D.cameras.push(Le)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let I=h.getDepthInformation(me[0]);I&&I.isValid&&I.texture&&u.init(I,s.renderState)}if(Me&&Me.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let I=0;I<me.length;I++){let vt=me[I].camera;if(vt){let ze=p[vt];ze||(ze=new $a,p[vt]=ze);let Le=h.getCameraImage(vt);ze.sourceTexture=Le}}}}for(let me=0;me<T.length;me++){let Ne=S[me],Me=T[me];Ne!==null&&Me!==void 0&&Me.update(Ne,j,l||a)}Xe&&Xe(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),v=null}let Ke=new Om;Ke.setAnimationLoop(at),this.setAnimationLoop=function(Y){Xe=Y},this.dispose=function(){}}},qs=new ii,nw=new Nt;function iw(n,e){function t(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function i(u,p){p.color.getRGB(u.fogColor.value,zh(n)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function s(u,p,_,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(u,p):p.isMeshToonMaterial?(r(u,p),h(u,p)):p.isMeshPhongMaterial?(r(u,p),c(u,p)):p.isMeshStandardMaterial?(r(u,p),f(u,p),p.isMeshPhysicalMaterial&&m(u,p,x)):p.isMeshMatcapMaterial?(r(u,p),v(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),g(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(a(u,p),p.isLineDashedMaterial&&o(u,p)):p.isPointsMaterial?d(u,p,_,b):p.isSpriteMaterial?l(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,t(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===Yt&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,t(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===Yt&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,t(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,t(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,x=_.envMapRotation;b&&(u.envMap.value=b,qs.copy(x),qs.x*=-1,qs.y*=-1,qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),u.envMapRotation.value.setFromMatrix4(nw.makeRotationFromEuler(qs)),u.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,u.aoMapTransform))}function a(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform))}function o(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function d(u,p,_,b){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*_,u.scale.value=b*.5,p.map&&(u.map.value=p.map,t(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function l(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function c(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function h(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function f(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function m(u,p,_){u.ior.value=p.ior,p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,u.specularIntensityMapTransform))}function v(u,p){p.matcap&&(u.matcap.value=p.matcap)}function g(u,p){let _=e.get(p).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sw(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(_,b){let x=b.program;i.uniformBlockBinding(_,x)}function l(_,b){let x=s[_.id];x===void 0&&(v(_),x=c(_),s[_.id]=x,_.addEventListener("dispose",u));let T=b.program;i.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function c(_){let b=h();_.__bindingPointIndex=b;let x=n.createBuffer(),T=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let b=s[_.id],x=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,R=x.length;S<R;S++){let L=Array.isArray(x[S])?x[S]:[x[S]];for(let y=0,w=L.length;y<w;y++){let A=L[y];if(m(A,S,y,T)===!0){let D=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],P=0;for(let k=0;k<N.length;k++){let U=N[k],X=g(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,D+P,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,P),P+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(_,b,x,T){let S=_.value,R=b+"_"+x;if(T[R]===void 0)return typeof S=="number"||typeof S=="boolean"?T[R]=S:T[R]=S.clone(),!0;{let L=T[R];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return T[R]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function v(_){let b=_.uniforms,x=0,T=16;for(let R=0,L=b.length;R<L;R++){let y=Array.isArray(b[R])?b[R]:[b[R]];for(let w=0,A=y.length;w<A;w++){let D=y[w],N=Array.isArray(D.value)?D.value:[D.value];for(let P=0,k=N.length;P<k;P++){let U=N[P],X=g(U),H=x%T,ee=H%X.boundary,le=H+ee;x+=ee,le!==0&&T-le<X.storage&&(x+=T-le),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=X.storage}}}let S=x%T;return S>0&&(x+=T-S),_.__size=x,_.__cache={},this}function g(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function u(_){let b=_.target;b.removeEventListener("dispose",u);let x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:d,update:l,dispose:p}}var kc=class{constructor(e={}){let{canvas:t=dm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=new Uint32Array(4),g=new Int32Array(4),u=null,p=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=dn;let S=0,R=0,L=null,y=-1,w=null,A=new Ct,D=new Ct,N=null,P=new rt(0),k=0,U=t.width,X=t.height,H=1,ee=null,le=null,he=new Ct(0,0,U,X),Pe=new Ct(0,0,U,X),Xe=!1,at=new Or,Ke=!1,Y=!1,j=new Nt,me=new B,Ne=new Ct,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function zt(){return L===null?H:1}let I=i;function vt(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){let O="webgl2";if(I=vt(O,E),I===null)throw vt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ze,Le,be,ft,xe,We,ie,ge,C,M,$,q,J,W,Ae,ae,Se,Ee,se,fe,Fe,Te,de,Ye;function F(){ze=new wy(I),ze.init(),Te=new Q1(I,ze),Le=new my(I,ze,e,Te),be=new j1(I,ze),Le.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),ft=new Ey(I),xe=new O1,We=new J1(I,ze,be,xe,Le,Te,ft),ie=new vy(x),ge=new yy(x),C=new Px(I),de=new fy(I,C),M=new My(I,C,ft,de),$=new Ay(I,M,C,ft),se=new Ty(I,Le,We),ae=new gy(xe),q=new U1(x,ie,ge,ze,Le,de,ae),J=new iw(x,xe),W=new z1,Ae=new q1(ze),Ee=new uy(x,ie,ge,be,$,m,d),Se=new Z1(x,$,Le),Ye=new sw(I,ft,Le,be),fe=new py(I,ze,ft),Fe=new Sy(I,ze,ft),ft.programs=q.programs,x.capabilities=Le,x.extensions=ze,x.properties=xe,x.renderLists=W,x.shadowMap=Se,x.state=be,x.info=ft}F();let re=new iu(x,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(U,X,!1))},this.getSize=function(E){return E.set(U,X)},this.setSize=function(E,O,V=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,X=O,t.width=Math.floor(E*H),t.height=Math.floor(O*H),V===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(U*H,X*H).floor()},this.setDrawingBufferSize=function(E,O,V){U=E,X=O,H=V,t.width=Math.floor(E*V),t.height=Math.floor(O*V),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,O,V,G){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,O,V,G),be.viewport(A.copy(he).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Pe)},this.setScissor=function(E,O,V,G){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,O,V,G),be.scissor(D.copy(Pe).multiplyScalar(H).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(E){be.setScissorTest(Xe=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,V=!0){let G=0;if(E){let z=!1;if(L!==null){let ne=L.texture.format;z=ne===jl||ne===Kl||ne===Zl}if(z){let ne=L.texture.type,ue=ne===si||ne===ps||ne===$r||ne===Vr||ne===Xl||ne===Yl,_e=Ee.getClearColor(),pe=Ee.getClearAlpha(),Ie=_e.r,Oe=_e.g,Ce=_e.b;ue?(v[0]=Ie,v[1]=Oe,v[2]=Ce,v[3]=pe,I.clearBufferuiv(I.COLOR,0,v)):(g[0]=Ie,g[1]=Oe,g[2]=Ce,g[3]=pe,I.clearBufferiv(I.COLOR,0,g))}else G|=I.COLOR_BUFFER_BIT}O&&(G|=I.DEPTH_BUFFER_BIT),V&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),W.dispose(),Ae.dispose(),xe.dispose(),ie.dispose(),ge.dispose(),$.dispose(),de.dispose(),Ye.dispose(),q.dispose(),re.dispose(),re.removeEventListener("sessionstart",li),re.removeEventListener("sessionend",lf),ys.stop()};function oe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=ft.autoReset,O=Se.enabled,V=Se.autoUpdate,G=Se.needsUpdate,z=Se.type;F(),ft.autoReset=E,Se.enabled=O,Se.autoUpdate=V,Se.needsUpdate=G,Se.type=z}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){let O=E.target;O.removeEventListener("dispose",K),ye(O)}function ye(E){qe(E),xe.remove(E)}function qe(E){let O=xe.get(E).programs;O!==void 0&&(O.forEach(function(V){q.releaseProgram(V)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,V,G,z,ne){O===null&&(O=Me);let ue=z.isMesh&&z.matrixWorld.determinant()<0,_e=S0(E,O,V,G,z);be.setMaterial(G,ue);let pe=V.index,Ie=1;if(G.wireframe===!0){if(pe=M.getWireframeAttribute(V),pe===void 0)return;Ie=2}let Oe=V.drawRange,Ce=V.attributes.position,st=Oe.start*Ie,pt=(Oe.start+Oe.count)*Ie;ne!==null&&(st=Math.max(st,ne.start*Ie),pt=Math.min(pt,(ne.start+ne.count)*Ie)),pe!==null?(st=Math.max(st,0),pt=Math.min(pt,pe.count)):Ce!=null&&(st=Math.max(st,0),pt=Math.min(pt,Ce.count));let kt=pt-st;if(kt<0||kt===1/0)return;de.setup(z,G,_e,V,pe);let _t,xt=fe;if(pe!==null&&(_t=C.get(pe),xt=Fe,xt.setIndex(_t)),z.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*zt()),xt.setMode(I.LINES)):xt.setMode(I.TRIANGLES);else if(z.isLine){let Re=G.linewidth;Re===void 0&&(Re=1),be.setLineWidth(Re*zt()),z.isLineSegments?xt.setMode(I.LINES):z.isLineLoop?xt.setMode(I.LINE_LOOP):xt.setMode(I.LINE_STRIP)}else z.isPoints?xt.setMode(I.POINTS):z.isSprite&&xt.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))xt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Re=z._multiDrawStarts,St=z._multiDrawCounts,lt=z._multiDrawCount,An=pe?C.get(pe).bytesPerElement:1,ar=xe.get(G).currentProgram.getUniforms();for(let Cn=0;Cn<lt;Cn++)ar.setValue(I,"_gl_DrawID",Cn),xt.render(Re[Cn]/An,St[Cn])}else if(z.isInstancedMesh)xt.renderInstances(st,kt,z.count);else if(V.isInstancedBufferGeometry){let Re=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,St=Math.min(V.instanceCount,Re);xt.renderInstances(st,kt,St)}else xt.render(st,kt)};function bt(E,O,V){E.transparent===!0&&E.side===gi&&E.forceSinglePass===!1?(E.side=Yt,E.needsUpdate=!0,So(E,O,V),E.side=Di,E.needsUpdate=!0,So(E,O,V),E.side=gi):So(E,O,V)}this.compile=function(E,O,V=null){V===null&&(V=E),p=Ae.get(V),p.init(O),b.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==V&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let G=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ne=z.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){let _e=ne[ue];bt(_e,V,z),G.add(_e)}else bt(ne,V,z),G.add(ne)}),p=b.pop(),G},this.compileAsync=function(E,O,V=null){let G=this.compile(E,O,V);return new Promise(z=>{function ne(){if(G.forEach(function(ue){xe.get(ue).currentProgram.isReady()&&G.delete(ue)}),G.size===0){z(E);return}setTimeout(ne,10)}ze.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let dt=null;function wi(E){dt&&dt(E)}function li(){ys.stop()}function lf(){ys.start()}let ys=new Om;ys.setAnimationLoop(wi),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(E){dt=E,re.setAnimationLoop(E),E===null?ys.stop():ys.start()},re.addEventListener("sessionstart",li),re.addEventListener("sessionend",lf),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,O,L),p=Ae.get(E,b.length),p.init(O),b.push(p),j.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),at.setFromProjectionMatrix(j,ni,O.reversedDepth),Y=this.localClippingEnabled,Ke=ae.init(this.clippingPlanes,Y),u=W.get(E,_.length),u.init(),_.push(u),re.enabled===!0&&re.isPresenting===!0){let ne=x.xr.getDepthSensingMesh();ne!==null&&yd(ne,O,-1/0,x.sortObjects)}yd(E,O,0,x.sortObjects),u.finish(),x.sortObjects===!0&&u.sort(ee,le),je=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,je&&Ee.addToRenderList(u,E),this.info.render.frame++,Ke===!0&&ae.beginShadows();let V=p.state.shadowsArray;Se.render(V,E,O),Ke===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=u.opaque,z=u.transmissive;if(p.setupLights(),O.isArrayCamera){let ne=O.cameras;if(z.length>0)for(let ue=0,_e=ne.length;ue<_e;ue++){let pe=ne[ue];df(G,z,E,pe)}je&&Ee.render(E);for(let ue=0,_e=ne.length;ue<_e;ue++){let pe=ne[ue];cf(u,E,pe,pe.viewport)}}else z.length>0&&df(G,z,E,O),je&&Ee.render(E),cf(u,E,O);L!==null&&R===0&&(We.updateMultisampleRenderTarget(L),We.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(x,E,O),de.resetDefaultState(),y=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],Ke===!0&&ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?u=_[_.length-1]:u=null};function yd(E,O,V,G){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||at.intersectsSprite(E)){G&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let ue=$.update(E),_e=E.material;_e.visible&&u.push(E,ue,_e,V,Ne.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||at.intersectsObject(E))){let ue=$.update(E),_e=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ne.copy(ue.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(_e)){let pe=ue.groups;for(let Ie=0,Oe=pe.length;Ie<Oe;Ie++){let Ce=pe[Ie],st=_e[Ce.materialIndex];st&&st.visible&&u.push(E,ue,st,V,Ne.z,Ce)}}else _e.visible&&u.push(E,ue,_e,V,Ne.z,null)}}let ne=E.children;for(let ue=0,_e=ne.length;ue<_e;ue++)yd(ne[ue],O,V,G)}function cf(E,O,V,G){let z=E.opaque,ne=E.transmissive,ue=E.transparent;p.setupLightsView(V),Ke===!0&&ae.setGlobalState(x.clippingPlanes,V),G&&be.viewport(A.copy(G)),z.length>0&&Mo(z,O,V),ne.length>0&&Mo(ne,O,V),ue.length>0&&Mo(ue,O,V),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function df(E,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new fi(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?Hr:si,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ne=p.state.transmissionRenderTarget[G.id],ue=G.viewport||A;ne.setSize(ue.z*x.transmissionResolutionScale,ue.w*x.transmissionResolutionScale);let _e=x.getRenderTarget(),pe=x.getActiveCubeFace(),Ie=x.getActiveMipmapLevel();x.setRenderTarget(ne),x.getClearColor(P),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),je&&Ee.render(V);let Oe=x.toneMapping;x.toneMapping=Fi;let Ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Ke===!0&&ae.setGlobalState(x.clippingPlanes,G),Mo(E,V,G),We.updateMultisampleRenderTarget(ne),We.updateRenderTargetMipmap(ne),ze.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,kt=O.length;pt<kt;pt++){let _t=O[pt],xt=_t.object,Re=_t.geometry,St=_t.material,lt=_t.group;if(St.side===gi&&xt.layers.test(G.layers)){let An=St.side;St.side=Yt,St.needsUpdate=!0,hf(xt,V,G,Re,St,lt),St.side=An,St.needsUpdate=!0,st=!0}}st===!0&&(We.updateMultisampleRenderTarget(ne),We.updateRenderTargetMipmap(ne))}x.setRenderTarget(_e,pe,Ie),x.setClearColor(P,k),Ce!==void 0&&(G.viewport=Ce),x.toneMapping=Oe}function Mo(E,O,V){let G=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ne=E.length;z<ne;z++){let ue=E[z],_e=ue.object,pe=ue.geometry,Ie=ue.group,Oe=ue.material;Oe.allowOverride===!0&&G!==null&&(Oe=G),_e.layers.test(V.layers)&&hf(_e,O,V,pe,Oe,Ie)}}function hf(E,O,V,G,z,ne){E.onBeforeRender(x,O,V,G,z,ne),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(x,O,V,G,E,ne),z.transparent===!0&&z.side===gi&&z.forceSinglePass===!1?(z.side=Yt,z.needsUpdate=!0,x.renderBufferDirect(V,O,G,z,E,ne),z.side=Di,z.needsUpdate=!0,x.renderBufferDirect(V,O,G,z,E,ne),z.side=gi):x.renderBufferDirect(V,O,G,z,E,ne),E.onAfterRender(x,O,V,G,z,ne)}function So(E,O,V){O.isScene!==!0&&(O=Me);let G=xe.get(E),z=p.state.lights,ne=p.state.shadowsArray,ue=z.state.version,_e=q.getParameters(E,z.state,ne,O,V),pe=q.getProgramCacheKey(_e),Ie=G.programs;G.environment=E.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(E.isMeshStandardMaterial?ge:ie).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",K),Ie=new Map,G.programs=Ie);let Oe=Ie.get(pe);if(Oe!==void 0){if(G.currentProgram===Oe&&G.lightsStateVersion===ue)return ff(E,_e),Oe}else _e.uniforms=q.getUniforms(E),E.onBeforeCompile(_e,x),Oe=q.acquireProgram(_e,pe),Ie.set(pe,Oe),G.uniforms=_e.uniforms;let Ce=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=ae.uniform),ff(E,_e),G.needsLights=T0(E),G.lightsStateVersion=ue,G.needsLights&&(Ce.ambientLightColor.value=z.state.ambient,Ce.lightProbe.value=z.state.probe,Ce.directionalLights.value=z.state.directional,Ce.directionalLightShadows.value=z.state.directionalShadow,Ce.spotLights.value=z.state.spot,Ce.spotLightShadows.value=z.state.spotShadow,Ce.rectAreaLights.value=z.state.rectArea,Ce.ltc_1.value=z.state.rectAreaLTC1,Ce.ltc_2.value=z.state.rectAreaLTC2,Ce.pointLights.value=z.state.point,Ce.pointLightShadows.value=z.state.pointShadow,Ce.hemisphereLights.value=z.state.hemi,Ce.directionalShadowMap.value=z.state.directionalShadowMap,Ce.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ce.spotShadowMap.value=z.state.spotShadowMap,Ce.spotLightMatrix.value=z.state.spotLightMatrix,Ce.spotLightMap.value=z.state.spotLightMap,Ce.pointShadowMap.value=z.state.pointShadowMap,Ce.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=Oe,G.uniformsList=null,Oe}function uf(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Yr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ff(E,O){let V=xe.get(E);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function S0(E,O,V,G,z){O.isScene!==!0&&(O=Me),We.resetTextureUnits();let ne=O.fog,ue=G.isMeshStandardMaterial?O.environment:null,_e=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Bs,pe=(G.isMeshStandardMaterial?ge:ie).get(G.envMap||ue),Ie=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!V.morphAttributes.position,st=!!V.morphAttributes.normal,pt=!!V.morphAttributes.color,kt=Fi;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(kt=x.toneMapping);let _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xt=_t!==void 0?_t.length:0,Re=xe.get(G),St=p.state.lights;if(Ke===!0&&(Y===!0||E!==w)){let on=E===w&&G.id===y;ae.setState(G,E,on)}let lt=!1;G.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==St.state.version||Re.outputColorSpace!==_e||z.isBatchedMesh&&Re.batching===!1||!z.isBatchedMesh&&Re.batching===!0||z.isBatchedMesh&&Re.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Re.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Re.instancing===!1||!z.isInstancedMesh&&Re.instancing===!0||z.isSkinnedMesh&&Re.skinning===!1||!z.isSkinnedMesh&&Re.skinning===!0||z.isInstancedMesh&&Re.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Re.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Re.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Re.instancingMorph===!1&&z.morphTexture!==null||Re.envMap!==pe||G.fog===!0&&Re.fog!==ne||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ae.numPlanes||Re.numIntersection!==ae.numIntersection)||Re.vertexAlphas!==Ie||Re.vertexTangents!==Oe||Re.morphTargets!==Ce||Re.morphNormals!==st||Re.morphColors!==pt||Re.toneMapping!==kt||Re.morphTargetsCount!==xt)&&(lt=!0):(lt=!0,Re.__version=G.version);let An=Re.currentProgram;lt===!0&&(An=So(G,O,z));let ar=!1,Cn=!1,da=!1,Et=An.getUniforms(),Bn=Re.uniforms;if(be.useProgram(An.program)&&(ar=!0,Cn=!0,da=!0),G.id!==y&&(y=G.id,Cn=!0),ar||w!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(I,"projectionMatrix",E.projectionMatrix),Et.setValue(I,"viewMatrix",E.matrixWorldInverse);let _n=Et.map.cameraPosition;_n!==void 0&&_n.setValue(I,me.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&Et.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Et.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,Cn=!0,da=!0)}if(z.isSkinnedMesh){Et.setOptional(I,z,"bindMatrix"),Et.setOptional(I,z,"bindMatrixInverse");let on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Et.setValue(I,"boneTexture",on.boneTexture,We))}z.isBatchedMesh&&(Et.setOptional(I,z,"batchingTexture"),Et.setValue(I,"batchingTexture",z._matricesTexture,We),Et.setOptional(I,z,"batchingIdTexture"),Et.setValue(I,"batchingIdTexture",z._indirectTexture,We),Et.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&Et.setValue(I,"batchingColorTexture",z._colorsTexture,We));let zn=V.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&se.update(z,V,An),(Cn||Re.receiveShadow!==z.receiveShadow)&&(Re.receiveShadow=z.receiveShadow,Et.setValue(I,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Bn.envMap.value=pe,Bn.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(Bn.envMapIntensity.value=O.environmentIntensity),Cn&&(Et.setValue(I,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&E0(Bn,da),ne&&G.fog===!0&&J.refreshFogUniforms(Bn,ne),J.refreshMaterialUniforms(Bn,G,H,X,p.state.transmissionRenderTarget[E.id]),Yr.upload(I,uf(Re),Bn,We)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Yr.upload(I,uf(Re),Bn,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Et.setValue(I,"center",z.center),Et.setValue(I,"modelViewMatrix",z.modelViewMatrix),Et.setValue(I,"normalMatrix",z.normalMatrix),Et.setValue(I,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let on=G.uniformsGroups;for(let _n=0,wd=on.length;_n<wd;_n++){let ws=on[_n];Ye.update(ws,An),Ye.bind(ws,An)}}return An}function E0(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function T0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,O,V){let G=xe.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),xe.get(E.texture).__webglTexture=O,xe.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let V=xe.get(E);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};let A0=I.createFramebuffer();this.setRenderTarget=function(E,O=0,V=0){L=E,S=O,R=V;let G=!0,z=null,ne=!1,ue=!1;if(E){let pe=xe.get(E);if(pe.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(pe.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(pe.__hasExternalTextures)We.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ce=E.depthTexture;if(pe.__boundDepthTexture!==Ce){if(Ce!==null&&xe.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}let Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ue=!0);let Oe=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?z=Oe[O][V]:z=Oe[O],ne=!0):E.samples>0&&We.useMultisampledRTT(E)===!1?z=xe.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?z=Oe[V]:z=Oe,A.copy(E.viewport),D.copy(E.scissor),N=E.scissorTest}else A.copy(he).multiplyScalar(H).floor(),D.copy(Pe).multiplyScalar(H).floor(),N=Xe;if(V!==0&&(z=A0),be.bindFramebuffer(I.FRAMEBUFFER,z)&&G&&be.drawBuffers(E,z),be.viewport(A),be.scissor(D),be.setScissorTest(N),ne){let pe=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,pe.__webglTexture,V)}else if(ue){let pe=O;for(let Ie=0;Ie<E.textures.length;Ie++){let Oe=xe.get(E.textures[Ie]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ie,Oe.__webglTexture,V,pe)}}else if(E!==null&&V!==0){let pe=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pe.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(E,O,V,G,z,ne,ue,_e=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue]),pe){be.bindFramebuffer(I.FRAMEBUFFER,pe);try{let Ie=E.textures[_e],Oe=Ie.format,Ce=Ie.type;if(!Le.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-G&&V>=0&&V<=E.height-z&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_e),I.readPixels(O,V,G,z,Te.convert(Oe),Te.convert(Ce),ne))}finally{let Ie=L!==null?xe.get(L).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,O,V,G,z,ne,ue,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue]),pe)if(O>=0&&O<=E.width-G&&V>=0&&V<=E.height-z){be.bindFramebuffer(I.FRAMEBUFFER,pe);let Ie=E.textures[_e],Oe=Ie.format,Ce=Ie.type;if(!Le.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_e),I.readPixels(O,V,G,z,Te.convert(Oe),Te.convert(Ce),0);let pt=L!==null?xe.get(L).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,pt);let kt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hm(I,kt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(st),I.deleteSync(kt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,V=0){let G=Math.pow(2,-V),z=Math.floor(E.image.width*G),ne=Math.floor(E.image.height*G),ue=O!==null?O.x:0,_e=O!==null?O.y:0;We.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ue,_e,z,ne),be.unbindTexture()};let C0=I.createFramebuffer(),R0=I.createFramebuffer();this.copyTextureToTexture=function(E,O,V=null,G=null,z=0,ne=null){ne===null&&(z!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=z,z=0):ne=0);let ue,_e,pe,Ie,Oe,Ce,st,pt,kt,_t=E.isCompressedTexture?E.mipmaps[ne]:E.image;if(V!==null)ue=V.max.x-V.min.x,_e=V.max.y-V.min.y,pe=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,Oe=V.min.y,Ce=V.isBox3?V.min.z:0;else{let zn=Math.pow(2,-z);ue=Math.floor(_t.width*zn),_e=Math.floor(_t.height*zn),E.isDataArrayTexture?pe=_t.depth:E.isData3DTexture?pe=Math.floor(_t.depth*zn):pe=1,Ie=0,Oe=0,Ce=0}G!==null?(st=G.x,pt=G.y,kt=G.z):(st=0,pt=0,kt=0);let xt=Te.convert(O.format),Re=Te.convert(O.type),St;O.isData3DTexture?(We.setTexture3D(O,0),St=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),St=I.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),St=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let lt=I.getParameter(I.UNPACK_ROW_LENGTH),An=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ar=I.getParameter(I.UNPACK_SKIP_PIXELS),Cn=I.getParameter(I.UNPACK_SKIP_ROWS),da=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,_t.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ie),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ce);let Et=E.isDataArrayTexture||E.isData3DTexture,Bn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let zn=xe.get(E),on=xe.get(O),_n=xe.get(zn.__renderTarget),wd=xe.get(on.__renderTarget);be.bindFramebuffer(I.READ_FRAMEBUFFER,_n.__webglFramebuffer),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,wd.__webglFramebuffer);for(let ws=0;ws<pe;ws++)Et&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,z,Ce+ws),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(O).__webglTexture,ne,kt+ws)),I.blitFramebuffer(Ie,Oe,ue,_e,st,pt,ue,_e,I.DEPTH_BUFFER_BIT,I.NEAREST);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||xe.has(E)){let zn=xe.get(E),on=xe.get(O);be.bindFramebuffer(I.READ_FRAMEBUFFER,C0),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,R0);for(let _n=0;_n<pe;_n++)Et?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zn.__webglTexture,z,Ce+_n):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zn.__webglTexture,z),Bn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,on.__webglTexture,ne,kt+_n):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,on.__webglTexture,ne),z!==0?I.blitFramebuffer(Ie,Oe,ue,_e,st,pt,ue,_e,I.COLOR_BUFFER_BIT,I.NEAREST):Bn?I.copyTexSubImage3D(St,ne,st,pt,kt+_n,Ie,Oe,ue,_e):I.copyTexSubImage2D(St,ne,st,pt,Ie,Oe,ue,_e);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Bn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(St,ne,st,pt,kt,ue,_e,pe,xt,Re,_t.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(St,ne,st,pt,kt,ue,_e,pe,xt,_t.data):I.texSubImage3D(St,ne,st,pt,kt,ue,_e,pe,xt,Re,_t):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,st,pt,ue,_e,xt,Re,_t.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,st,pt,_t.width,_t.height,xt,_t.data):I.texSubImage2D(I.TEXTURE_2D,ne,st,pt,ue,_e,xt,Re,_t);I.pixelStorei(I.UNPACK_ROW_LENGTH,lt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,An),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ar),I.pixelStorei(I.UNPACK_SKIP_ROWS,Cn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,da),ne===0&&O.generateMipmaps&&I.generateMipmap(St),be.unbindTexture()},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&We.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?We.setTextureCube(E,0):E.isData3DTexture?We.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?We.setTexture2DArray(E,0):We.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){S=0,R=0,L=null,be.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Vm={type:"change"},au={type:"start"},Wm={type:"end"},Lc=new os,Gm=new Gn,rw=Math.cos(70*Oh.DEG2RAD),Gt=new B,Sn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ru=1e-6,Ic=class extends Ka{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hs.ROTATE,MIDDLE:hs.DOLLY,RIGHT:hs.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new qn,this._lastTargetPosition=new B,this._quat=new qn().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zr,this._sphericalDelta=new zr,this._scale=1,this._panOffset=new B,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new B,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ow.bind(this),this._onPointerDown=aw.bind(this),this._onPointerUp=lw.bind(this),this._onContextMenu=mw.bind(this),this._onMouseWheel=hw.bind(this),this._onKeyDown=uw.bind(this),this._onTouchStart=fw.bind(this),this._onTouchMove=pw.bind(this),this._onMouseDown=cw.bind(this),this._onMouseMove=dw.bind(this),this._interceptControlDown=gw.bind(this),this._interceptControlUp=vw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vm),this.update(),this.state=gt.NONE}update(e=null){let t=this.object.position;Gt.copy(t).sub(this.target),Gt.applyQuaternion(this._quat),this._spherical.setFromVector3(Gt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Gt.setFromSpherical(this._spherical),Gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Gt.length();a=this._clampDistance(o*this._scale);let d=o-a;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),r=!!d}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=d!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Lc.origin.copy(this.object.position),Lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lc.direction))<rw?this.object.lookAt(this.target):(Gm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lc.intersectPlane(Gm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ru||this._lastTargetPosition.distanceToSquared(this.target)>ru?(this.dispatchEvent(Vm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Gt.setFromMatrixColumn(t,0),Gt.multiplyScalar(-e),this._panOffset.add(Gt)}_panUp(e,t){this.screenSpacePanning===!0?Gt.setFromMatrixColumn(t,1):(Gt.setFromMatrixColumn(t,0),Gt.crossVectors(this.object.up,Gt)),Gt.multiplyScalar(e),this._panOffset.add(Gt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Gt.copy(s).sub(this.target);let r=Gt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function aw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function ow(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function lw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wm),this.state=gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function cw(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=gt.DOLLY;break;case hs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}break;case hs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(au)}function dw(n){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function hw(n){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(n.preventDefault(),this.dispatchEvent(au),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Wm))}function uw(n){this.enabled!==!1&&this._handleKeyDown(n)}function fw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=gt.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=gt.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(au)}function pw(n){switch(this._trackPointer(n),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=gt.NONE}}function mw(n){this.enabled!==!1&&n.preventDefault()}function gw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dc(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function xw(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function qm(n){let e,t,i;n.length!==2?(e=Dc,t=(o,d)=>Dc(n(o),d),i=(o,d)=>n(o)-d):(e=n===Dc||n===xw?n:bw,t=n,i=n);function s(o,d,l=0,c=o.length){if(l<c){if(e(d,d)!==0)return c;do{let h=l+c>>>1;t(o[h],d)<0?l=h+1:c=h}while(l<c)}return l}function r(o,d,l=0,c=o.length){if(l<c){if(e(d,d)!==0)return c;do{let h=l+c>>>1;t(o[h],d)<=0?l=h+1:c=h}while(l<c)}return l}function a(o,d,l=0,c=o.length){let h=s(o,d,l,c-1);return h>l&&i(o[h-1],d)>-i(o[h],d)?h-1:h}return{left:s,center:a,right:r}}function bw(){return 0}function _w(n){return n===null?NaN:+n}var Xm=qm(Dc),KA=Xm.right,jA=Xm.left,JA=qm(_w).center;var QA=Ym(Zm),e2=Ym(yw);function Ym(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:s,width:r,height:a}=e;if(!((r=Math.floor(r))>=0))throw new RangeError("invalid width");if(!((a=Math.floor(a!==void 0?a:s.length/r))>=0))throw new RangeError("invalid height");if(!r||!a||!t&&!i)return e;let o=t&&n(t),d=i&&n(i),l=s.slice();return o&&d?(Kr(o,l,s,r,a),Kr(o,s,l,r,a),Kr(o,l,s,r,a),jr(d,s,l,r,a),jr(d,l,s,r,a),jr(d,s,l,r,a)):o?(Kr(o,s,l,r,a),Kr(o,l,s,r,a),Kr(o,s,l,r,a)):d&&(jr(d,s,l,r,a),jr(d,l,s,r,a),jr(d,s,l,r,a)),e}}function Kr(n,e,t,i,s){for(let r=0,a=i*s;r<a;)n(e,t,r,r+=i,1)}function jr(n,e,t,i,s){for(let r=0,a=i*s;r<i;++r)n(e,t,r,r+a,i)}function yw(n){let e=Zm(n);return(t,i,s,r,a)=>{s<<=2,r<<=2,a<<=2,e(t,i,s+0,r+0,a),e(t,i,s+1,r+1,a),e(t,i,s+2,r+2,a),e(t,i,s+3,r+3,a)}}function Zm(n){let e=Math.floor(n);if(e===n)return ww(n);let t=n-e,i=2*n+1;return(s,r,a,o,d)=>{if(!((o-=d)>=a))return;let l=e*r[a],c=d*e,h=c+d;for(let f=a,m=a+c;f<m;f+=d)l+=r[Math.min(o,f)];for(let f=a,m=o;f<=m;f+=d)l+=r[Math.min(o,f+c)],s[f]=(l+t*(r[Math.max(a,f-h)]+r[Math.min(o,f+h)]))/i,l-=r[Math.max(a,f-c)]}}function ww(n){let e=2*n+1;return(t,i,s,r,a)=>{if(!((r-=a)>=s))return;let o=n*i[s],d=a*n;for(let l=s,c=s+d;l<c;l+=a)o+=i[Math.min(r,l)];for(let l=s,c=r;l<=c;l+=a)o+=i[Math.min(r,l+d)],t[l]=o/e,o-=i[Math.max(s,l-d)]}}var wt=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let s=0;s<this._n&&s<32;s++){let r=t[s],a=e+r,o=Math.abs(e)<Math.abs(r)?e-(a-r):r-(a-e);o&&(t[i++]=o),e=a}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,s,r,a=0;if(t>0){for(a=e[--t];t>0&&(i=a,s=e[--t],a=i+s,r=s-(a-i),!r););t>0&&(r<0&&e[t-1]<0||r>0&&e[t-1]>0)&&(s=r*2,i=a+s,s==i-a&&(a=i))}return a}};var Mw=Array.prototype,t2=Mw.slice;var n2=Math.sqrt(50),i2=Math.sqrt(10),s2=Math.sqrt(2);function*Sw(n){for(let e of n)yield*e}function Nc(n){return Array.from(Sw(n))}var r2=Ew(Math.random);function Ew(n){return function(t,i=0,s=t.length){let r=s-(i=+i);for(;r;){let a=n()*r--|0,o=t[r+i];t[r+i]=t[a+i],t[a+i]=o}return t}}var Ze=1e-6,Zs=1e-12,nt=Math.PI,pn=nt/2,Jr=nt/4,Wt=nt*2,qt=180/nt,Ve=nt/180,it=Math.abs,Km=Math.atan,sn=Math.atan2,Ue=Math.cos;var Fc=Math.hypot;var $e=Math.sin,jm=Math.sign||function(n){return n>0?1:n<0?-1:0},Zt=Math.sqrt;function Jm(n){return n>1?0:n<-1?nt:Math.acos(n)}function Zn(n){return n>1?pn:n<-1?-pn:Math.asin(n)}function ct(){}function Uc(n,e){n&&eg.hasOwnProperty(n.type)&&eg[n.type](n,e)}var Qm={Feature:function(n,e){Uc(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,s=t.length;++i<s;)Uc(t[i].geometry,e)}},eg={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){ou(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)ou(t[i],e,0)},Polygon:function(n,e){tg(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)tg(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,s=t.length;++i<s;)Uc(t[i],e)}};function ou(n,e,t){var i=-1,s=n.length-t,r;for(e.lineStart();++i<s;)r=n[i],e.point(r[0],r[1],r[2]);e.lineEnd()}function tg(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)ou(n[t],e,1);e.polygonEnd()}function rn(n,e){n&&Qm.hasOwnProperty(n.type)?Qm[n.type](n,e):Uc(n,e)}var so=new wt,Oc=new wt,ng,ig,lu,cu,du,ri={point:ct,lineStart:ct,lineEnd:ct,polygonStart:function(){so=new wt,ri.lineStart=Tw,ri.lineEnd=Aw},polygonEnd:function(){var n=+so;Oc.add(n<0?Wt+n:n),this.lineStart=this.lineEnd=this.point=ct},sphere:function(){Oc.add(Wt)}};function Tw(){ri.point=Cw}function Aw(){sg(ng,ig)}function Cw(n,e){ri.point=sg,ng=n,ig=e,n*=Ve,e*=Ve,lu=n,cu=Ue(e=e/2+Jr),du=$e(e)}function sg(n,e){n*=Ve,e*=Ve,e=e/2+Jr;var t=n-lu,i=t>=0?1:-1,s=i*t,r=Ue(e),a=$e(e),o=du*a,d=cu*r+o*Ue(s),l=o*i*$e(s);so.add(sn(l,d)),lu=n,cu=r,du=a}function hu(n){return Oc=new wt,rn(n,ri),Oc*2}function Ks(n){return[sn(n[1],n[0]),Zn(n[2])]}function Kn(n){var e=n[0],t=n[1],i=Ue(t);return[i*Ue(e),i*$e(e),$e(t)]}function ro(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Ui(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function Bc(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function ao(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function js(n){var e=Zt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}var Rt,En,Lt,Fn,Js,lg,cg,Qr,oo,ms,Bi,Oi={point:uu,lineStart:rg,lineEnd:ag,polygonStart:function(){Oi.point=hg,Oi.lineStart=Rw,Oi.lineEnd=kw,oo=new wt,ri.polygonStart()},polygonEnd:function(){ri.polygonEnd(),Oi.point=uu,Oi.lineStart=rg,Oi.lineEnd=ag,so<0?(Rt=-(Lt=180),En=-(Fn=90)):oo>Ze?Fn=90:oo<-Ze&&(En=-90),Bi[0]=Rt,Bi[1]=Lt},sphere:function(){Rt=-(Lt=180),En=-(Fn=90)}};function uu(n,e){ms.push(Bi=[Rt=n,Lt=n]),e<En&&(En=e),e>Fn&&(Fn=e)}function dg(n,e){var t=Kn([n*Ve,e*Ve]);if(Qr){var i=Ui(Qr,t),s=[i[1],-i[0],0],r=Ui(s,i);js(r),r=Ks(r);var a=n-Js,o=a>0?1:-1,d=r[0]*qt*o,l,c=it(a)>180;c^(o*Js<d&&d<o*n)?(l=r[1]*qt,l>Fn&&(Fn=l)):(d=(d+360)%360-180,c^(o*Js<d&&d<o*n)?(l=-r[1]*qt,l<En&&(En=l)):(e<En&&(En=e),e>Fn&&(Fn=e))),c?n<Js?Nn(Rt,n)>Nn(Rt,Lt)&&(Lt=n):Nn(n,Lt)>Nn(Rt,Lt)&&(Rt=n):Lt>=Rt?(n<Rt&&(Rt=n),n>Lt&&(Lt=n)):n>Js?Nn(Rt,n)>Nn(Rt,Lt)&&(Lt=n):Nn(n,Lt)>Nn(Rt,Lt)&&(Rt=n)}else ms.push(Bi=[Rt=n,Lt=n]);e<En&&(En=e),e>Fn&&(Fn=e),Qr=t,Js=n}function rg(){Oi.point=dg}function ag(){Bi[0]=Rt,Bi[1]=Lt,Oi.point=uu,Qr=null}function hg(n,e){if(Qr){var t=n-Js;oo.add(it(t)>180?t+(t>0?360:-360):t)}else lg=n,cg=e;ri.point(n,e),dg(n,e)}function Rw(){ri.lineStart()}function kw(){hg(lg,cg),ri.lineEnd(),it(oo)>Ze&&(Rt=-(Lt=180)),Bi[0]=Rt,Bi[1]=Lt,Qr=null}function Nn(n,e){return(e-=n)<0?e+360:e}function Pw(n,e){return n[0]-e[0]}function og(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function fu(n){var e,t,i,s,r,a,o;if(Fn=Lt=-(Rt=En=1/0),ms=[],rn(n,Oi),t=ms.length){for(ms.sort(Pw),e=1,i=ms[0],r=[i];e<t;++e)s=ms[e],og(i,s[0])||og(i,s[1])?(Nn(i[0],s[1])>Nn(i[0],i[1])&&(i[1]=s[1]),Nn(s[0],i[1])>Nn(i[0],i[1])&&(i[0]=s[0])):r.push(i=s);for(a=-1/0,t=r.length-1,e=0,i=r[t];e<=t;i=s,++e)s=r[e],(o=Nn(i[1],s[0]))>a&&(a=o,Rt=s[0],Lt=i[1])}return ms=Bi=null,Rt===1/0||En===1/0?[[NaN,NaN],[NaN,NaN]]:[[Rt,En],[Lt,Fn]]}var lo,zc,$c,Hc,Vc,Gc,Wc,qc,pu,mu,gu,pg,mg,mn,gn,vn,ai={sphere:ct,point:vu,lineStart:ug,lineEnd:fg,polygonStart:function(){ai.lineStart=Dw,ai.lineEnd=Nw},polygonEnd:function(){ai.lineStart=ug,ai.lineEnd=fg}};function vu(n,e){n*=Ve,e*=Ve;var t=Ue(e);co(t*Ue(n),t*$e(n),$e(e))}function co(n,e,t){++lo,$c+=(n-$c)/lo,Hc+=(e-Hc)/lo,Vc+=(t-Vc)/lo}function ug(){ai.point=Lw}function Lw(n,e){n*=Ve,e*=Ve;var t=Ue(e);mn=t*Ue(n),gn=t*$e(n),vn=$e(e),ai.point=Iw,co(mn,gn,vn)}function Iw(n,e){n*=Ve,e*=Ve;var t=Ue(e),i=t*Ue(n),s=t*$e(n),r=$e(e),a=sn(Zt((a=gn*r-vn*s)*a+(a=vn*i-mn*r)*a+(a=mn*s-gn*i)*a),mn*i+gn*s+vn*r);zc+=a,Gc+=a*(mn+(mn=i)),Wc+=a*(gn+(gn=s)),qc+=a*(vn+(vn=r)),co(mn,gn,vn)}function fg(){ai.point=vu}function Dw(){ai.point=Fw}function Nw(){gg(pg,mg),ai.point=vu}function Fw(n,e){pg=n,mg=e,n*=Ve,e*=Ve,ai.point=gg;var t=Ue(e);mn=t*Ue(n),gn=t*$e(n),vn=$e(e),co(mn,gn,vn)}function gg(n,e){n*=Ve,e*=Ve;var t=Ue(e),i=t*Ue(n),s=t*$e(n),r=$e(e),a=gn*r-vn*s,o=vn*i-mn*r,d=mn*s-gn*i,l=Fc(a,o,d),c=Zn(l),h=l&&-c/l;pu.add(h*a),mu.add(h*o),gu.add(h*d),zc+=c,Gc+=c*(mn+(mn=i)),Wc+=c*(gn+(gn=s)),qc+=c*(vn+(vn=r)),co(mn,gn,vn)}function xu(n){lo=zc=$c=Hc=Vc=Gc=Wc=qc=0,pu=new wt,mu=new wt,gu=new wt,rn(n,ai);var e=+pu,t=+mu,i=+gu,s=Fc(e,t,i);return s<Zs&&(e=Gc,t=Wc,i=qc,zc<Ze&&(e=$c,t=Hc,i=Vc),s=Fc(e,t,i),s<Zs)?[NaN,NaN]:[sn(t,e)*qt,Zn(i/s)*qt]}function ho(n,e){function t(i,s){return i=n(i,s),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,s){return i=e.invert(i,s),i&&n.invert(i[0],i[1])}),t}function bu(n,e){return it(n)>nt&&(n-=Math.round(n/Wt)*Wt),[n,e]}bu.invert=bu;function _g(n,e,t){return(n%=Wt)?e||t?ho(xg(n),bg(e,t)):xg(n):e||t?bg(e,t):bu}function vg(n){return function(e,t){return e+=n,it(e)>nt&&(e-=Math.round(e/Wt)*Wt),[e,t]}}function xg(n){var e=vg(n);return e.invert=vg(-n),e}function bg(n,e){var t=Ue(n),i=$e(n),s=Ue(e),r=$e(e);function a(o,d){var l=Ue(d),c=Ue(o)*l,h=$e(o)*l,f=$e(d),m=f*t+c*i;return[sn(h*s-m*r,c*t-f*i),Zn(m*s+h*r)]}return a.invert=function(o,d){var l=Ue(d),c=Ue(o)*l,h=$e(o)*l,f=$e(d),m=f*s-h*r;return[sn(h*s+f*r,c*t+m*i),Zn(m*t-c*i)]},a}function wg(n,e,t,i,s,r){if(t){var a=Ue(e),o=$e(e),d=i*t;s==null?(s=e+i*Wt,r=e-d/2):(s=yg(a,s),r=yg(a,r),(i>0?s<r:s>r)&&(s+=i*Wt));for(var l,c=s;i>0?c>r:c<r;c-=d)l=Ks([a,-o*Ue(c),-o*$e(c)]),n.point(l[0],l[1])}}function yg(n,e){e=Kn(e),e[0]-=n,js(e);var t=Jm(-e[1]);return((-e[2]<0?-t:t)+Wt-Ze)%Wt}function Xc(){var n=[],e;return{point:function(t,i,s){e.push([t,i,s])},lineStart:function(){n.push(e=[])},lineEnd:ct,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}function ea(n,e){return it(n[0]-e[0])<Ze&&it(n[1]-e[1])<Ze}function Yc(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function Zc(n,e,t,i,s){var r=[],a=[],o,d;if(n.forEach(function(v){if(!((g=v.length-1)<=0)){var g,u=v[0],p=v[g],_;if(ea(u,p)){if(!u[2]&&!p[2]){for(s.lineStart(),o=0;o<g;++o)s.point((u=v[o])[0],u[1]);s.lineEnd();return}p[0]+=2*Ze}r.push(_=new Yc(u,v,null,!0)),a.push(_.o=new Yc(u,null,_,!1)),r.push(_=new Yc(p,v,null,!1)),a.push(_.o=new Yc(p,null,_,!0))}}),!!r.length){for(a.sort(e),Mg(r),Mg(a),o=0,d=a.length;o<d;++o)a[o].e=t=!t;for(var l=r[0],c,h;;){for(var f=l,m=!0;f.v;)if((f=f.n)===l)return;c=f.z,s.lineStart();do{if(f.v=f.o.v=!0,f.e){if(m)for(o=0,d=c.length;o<d;++o)s.point((h=c[o])[0],h[1]);else i(f.x,f.n.x,1,s);f=f.n}else{if(m)for(c=f.p.z,o=c.length-1;o>=0;--o)s.point((h=c[o])[0],h[1]);else i(f.x,f.p.x,-1,s);f=f.p}f=f.o,c=f.z,m=!m}while(!f.v);s.lineEnd()}}}function Mg(n){if(e=n.length){for(var e,t=0,i=n[0],s;++t<e;)i.n=s=n[t],s.p=i,i=s;i.n=s=n[0],s.p=i}}function _u(n){return it(n[0])<=nt?n[0]:jm(n[0])*((it(n[0])+nt)%Wt-nt)}function Kc(n,e){var t=_u(e),i=e[1],s=$e(i),r=[$e(t),-Ue(t),0],a=0,o=0,d=new wt;s===1?i=pn+Ze:s===-1&&(i=-pn-Ze);for(var l=0,c=n.length;l<c;++l)if(f=(h=n[l]).length)for(var h,f,m=h[f-1],v=_u(m),g=m[1]/2+Jr,u=$e(g),p=Ue(g),_=0;_<f;++_,v=x,u=S,p=R,m=b){var b=h[_],x=_u(b),T=b[1]/2+Jr,S=$e(T),R=Ue(T),L=x-v,y=L>=0?1:-1,w=y*L,A=w>nt,D=u*S;if(d.add(sn(D*y*$e(w),p*R+D*Ue(w))),a+=A?L+y*Wt:L,A^v>=t^x>=t){var N=Ui(Kn(m),Kn(b));js(N);var P=Ui(r,N);js(P);var k=(A^L>=0?-1:1)*Zn(P[2]);(i>k||i===k&&(N[0]||N[1]))&&(o+=A^L>=0?1:-1)}}return(a<-Ze||a<Ze&&d<-Zs)^o&1}function jc(n,e,t,i){return function(s){var r=e(s),a=Xc(),o=e(a),d=!1,l,c,h,f={point:m,lineStart:g,lineEnd:u,polygonStart:function(){f.point=p,f.lineStart=_,f.lineEnd=b,c=[],l=[]},polygonEnd:function(){f.point=m,f.lineStart=g,f.lineEnd=u,c=Nc(c);var x=Kc(l,i);c.length?(d||(s.polygonStart(),d=!0),Zc(c,Ow,x,t,s)):x&&(d||(s.polygonStart(),d=!0),s.lineStart(),t(null,null,1,s),s.lineEnd()),d&&(s.polygonEnd(),d=!1),c=l=null},sphere:function(){s.polygonStart(),s.lineStart(),t(null,null,1,s),s.lineEnd(),s.polygonEnd()}};function m(x,T){n(x,T)&&s.point(x,T)}function v(x,T){r.point(x,T)}function g(){f.point=v,r.lineStart()}function u(){f.point=m,r.lineEnd()}function p(x,T){h.push([x,T]),o.point(x,T)}function _(){o.lineStart(),h=[]}function b(){p(h[0][0],h[0][1]),o.lineEnd();var x=o.clean(),T=a.result(),S,R=T.length,L,y,w;if(h.pop(),l.push(h),h=null,!!R){if(x&1){if(y=T[0],(L=y.length-1)>0){for(d||(s.polygonStart(),d=!0),s.lineStart(),S=0;S<L;++S)s.point((w=y[S])[0],w[1]);s.lineEnd()}return}R>1&&x&2&&T.push(T.pop().concat(T.shift())),c.push(T.filter(Uw))}}return f}}function Uw(n){return n.length>1}function Ow(n,e){return((n=n.x)[0]<0?n[1]-pn-Ze:pn-n[1])-((e=e.x)[0]<0?e[1]-pn-Ze:pn-e[1])}var yu=jc(function(){return!0},Bw,$w,[-nt,-pn]);function Bw(n){var e=NaN,t=NaN,i=NaN,s;return{lineStart:function(){n.lineStart(),s=1},point:function(r,a){var o=r>0?nt:-nt,d=it(r-e);it(d-nt)<Ze?(n.point(e,t=(t+a)/2>0?pn:-pn),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(r,t),s=0):i!==o&&d>=nt&&(it(e-i)<Ze&&(e-=i*Ze),it(r-o)<Ze&&(r-=o*Ze),t=zw(e,t,r,a),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),s=0),n.point(e=r,t=a),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-s}}}function zw(n,e,t,i){var s,r,a=$e(n-t);return it(a)>Ze?Km(($e(e)*(r=Ue(i))*$e(t)-$e(i)*(s=Ue(e))*$e(n))/(s*r*a)):(e+i)/2}function $w(n,e,t,i){var s;if(n==null)s=t*pn,i.point(-nt,s),i.point(0,s),i.point(nt,s),i.point(nt,0),i.point(nt,-s),i.point(0,-s),i.point(-nt,-s),i.point(-nt,0),i.point(-nt,s);else if(it(n[0]-e[0])>Ze){var r=n[0]<e[0]?nt:-nt;s=t*r/2,i.point(-r,s),i.point(0,s),i.point(r,s)}else i.point(e[0],e[1])}function Sg(n){var e=Ue(n),t=2*Ve,i=e>0,s=it(e)>Ze;function r(c,h,f,m){wg(m,n,t,f,c,h)}function a(c,h){return Ue(c)*Ue(h)>e}function o(c){var h,f,m,v,g;return{lineStart:function(){v=m=!1,g=1},point:function(u,p){var _=[u,p],b,x=a(u,p),T=i?x?0:l(u,p):x?l(u+(u<0?nt:-nt),p):0;if(!h&&(v=m=x)&&c.lineStart(),x!==m&&(b=d(h,_),(!b||ea(h,b)||ea(_,b))&&(_[2]=1)),x!==m)g=0,x?(c.lineStart(),b=d(_,h),c.point(b[0],b[1])):(b=d(h,_),c.point(b[0],b[1],2),c.lineEnd()),h=b;else if(s&&h&&i^x){var S;!(T&f)&&(S=d(_,h,!0))&&(g=0,i?(c.lineStart(),c.point(S[0][0],S[0][1]),c.point(S[1][0],S[1][1]),c.lineEnd()):(c.point(S[1][0],S[1][1]),c.lineEnd(),c.lineStart(),c.point(S[0][0],S[0][1],3)))}x&&(!h||!ea(h,_))&&c.point(_[0],_[1]),h=_,m=x,f=T},lineEnd:function(){m&&c.lineEnd(),h=null},clean:function(){return g|(v&&m)<<1}}}function d(c,h,f){var m=Kn(c),v=Kn(h),g=[1,0,0],u=Ui(m,v),p=ro(u,u),_=u[0],b=p-_*_;if(!b)return!f&&c;var x=e*p/b,T=-e*_/b,S=Ui(g,u),R=ao(g,x),L=ao(u,T);Bc(R,L);var y=S,w=ro(R,y),A=ro(y,y),D=w*w-A*(ro(R,R)-1);if(!(D<0)){var N=Zt(D),P=ao(y,(-w-N)/A);if(Bc(P,R),P=Ks(P),!f)return P;var k=c[0],U=h[0],X=c[1],H=h[1],ee;U<k&&(ee=k,k=U,U=ee);var le=U-k,he=it(le-nt)<Ze,Pe=he||le<Ze;if(!he&&H<X&&(ee=X,X=H,H=ee),Pe?he?X+H>0^P[1]<(it(P[0]-k)<Ze?X:H):X<=P[1]&&P[1]<=H:le>nt^(k<=P[0]&&P[0]<=U)){var Xe=ao(y,(-w+N)/A);return Bc(Xe,R),[P,Ks(Xe)]}}}function l(c,h){var f=i?n:nt-n,m=0;return c<-f?m|=1:c>f&&(m|=2),h<-f?m|=4:h>f&&(m|=8),m}return jc(a,o,r,i?[0,-n]:[-nt,n-nt])}function Eg(n,e,t,i,s,r){var a=n[0],o=n[1],d=e[0],l=e[1],c=0,h=1,f=d-a,m=l-o,v;if(v=t-a,!(!f&&v>0)){if(v/=f,f<0){if(v<c)return;v<h&&(h=v)}else if(f>0){if(v>h)return;v>c&&(c=v)}if(v=s-a,!(!f&&v<0)){if(v/=f,f<0){if(v>h)return;v>c&&(c=v)}else if(f>0){if(v<c)return;v<h&&(h=v)}if(v=i-o,!(!m&&v>0)){if(v/=m,m<0){if(v<c)return;v<h&&(h=v)}else if(m>0){if(v>h)return;v>c&&(c=v)}if(v=r-o,!(!m&&v<0)){if(v/=m,m<0){if(v>h)return;v>c&&(c=v)}else if(m>0){if(v<c)return;v<h&&(h=v)}return c>0&&(n[0]=a+c*f,n[1]=o+c*m),h<1&&(e[0]=a+h*f,e[1]=o+h*m),!0}}}}}var uo=1e9,Jc=-uo;function wu(n,e,t,i){function s(l,c){return n<=l&&l<=t&&e<=c&&c<=i}function r(l,c,h,f){var m=0,v=0;if(l==null||(m=a(l,h))!==(v=a(c,h))||d(l,c)<0^h>0)do f.point(m===0||m===3?n:t,m>1?i:e);while((m=(m+h+4)%4)!==v);else f.point(c[0],c[1])}function a(l,c){return it(l[0]-n)<Ze?c>0?0:3:it(l[0]-t)<Ze?c>0?2:1:it(l[1]-e)<Ze?c>0?1:0:c>0?3:2}function o(l,c){return d(l.x,c.x)}function d(l,c){var h=a(l,1),f=a(c,1);return h!==f?h-f:h===0?c[1]-l[1]:h===1?l[0]-c[0]:h===2?l[1]-c[1]:c[0]-l[0]}return function(l){var c=l,h=Xc(),f,m,v,g,u,p,_,b,x,T,S,R={point:L,lineStart:D,lineEnd:N,polygonStart:w,polygonEnd:A};function L(k,U){s(k,U)&&c.point(k,U)}function y(){for(var k=0,U=0,X=m.length;U<X;++U)for(var H=m[U],ee=1,le=H.length,he=H[0],Pe,Xe,at=he[0],Ke=he[1];ee<le;++ee)Pe=at,Xe=Ke,he=H[ee],at=he[0],Ke=he[1],Xe<=i?Ke>i&&(at-Pe)*(i-Xe)>(Ke-Xe)*(n-Pe)&&++k:Ke<=i&&(at-Pe)*(i-Xe)<(Ke-Xe)*(n-Pe)&&--k;return k}function w(){c=h,f=[],m=[],S=!0}function A(){var k=y(),U=S&&k,X=(f=Nc(f)).length;(U||X)&&(l.polygonStart(),U&&(l.lineStart(),r(null,null,1,l),l.lineEnd()),X&&Zc(f,o,k,r,l),l.polygonEnd()),c=l,f=m=v=null}function D(){R.point=P,m&&m.push(v=[]),T=!0,x=!1,_=b=NaN}function N(){f&&(P(g,u),p&&x&&h.rejoin(),f.push(h.result())),R.point=L,x&&c.lineEnd()}function P(k,U){var X=s(k,U);if(m&&v.push([k,U]),T)g=k,u=U,p=X,T=!1,X&&(c.lineStart(),c.point(k,U));else if(X&&x)c.point(k,U);else{var H=[_=Math.max(Jc,Math.min(uo,_)),b=Math.max(Jc,Math.min(uo,b))],ee=[k=Math.max(Jc,Math.min(uo,k)),U=Math.max(Jc,Math.min(uo,U))];Eg(H,ee,n,e,t,i)?(x||(c.lineStart(),c.point(H[0],H[1])),c.point(ee[0],ee[1]),X||c.lineEnd(),S=!1):X&&(c.lineStart(),c.point(k,U),S=!1)}_=k,b=U,x=X}return R}}var Mu,Su,Qc,ed,ta={sphere:ct,point:ct,lineStart:Hw,lineEnd:ct,polygonStart:ct,polygonEnd:ct};function Hw(){ta.point=Gw,ta.lineEnd=Vw}function Vw(){ta.point=ta.lineEnd=ct}function Gw(n,e){n*=Ve,e*=Ve,Su=n,Qc=$e(e),ed=Ue(e),ta.point=Ww}function Ww(n,e){n*=Ve,e*=Ve;var t=$e(e),i=Ue(e),s=it(n-Su),r=Ue(s),a=$e(s),o=i*a,d=ed*t-Qc*i*r,l=Qc*t+ed*i*r;Mu.add(sn(Zt(o*o+d*d),l)),Su=n,Qc=t,ed=i}function Tg(n){return Mu=new wt,rn(n,ta),+Mu}var Eu=[null,null],qw={type:"LineString",coordinates:Eu};function td(n,e){return Eu[0]=n,Eu[1]=e,Tg(qw)}var Ag={Feature:function(n,e){return nd(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,s=t.length;++i<s;)if(nd(t[i].geometry,e))return!0;return!1}},Cg={Sphere:function(){return!0},Point:function(n,e){return Rg(n.coordinates,e)},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)if(Rg(t[i],e))return!0;return!1},LineString:function(n,e){return kg(n.coordinates,e)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)if(kg(t[i],e))return!0;return!1},Polygon:function(n,e){return Pg(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,s=t.length;++i<s;)if(Pg(t[i],e))return!0;return!1},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,s=t.length;++i<s;)if(nd(t[i],e))return!0;return!1}};function nd(n,e){return n&&Cg.hasOwnProperty(n.type)?Cg[n.type](n,e):!1}function Rg(n,e){return td(n,e)===0}function kg(n,e){for(var t,i,s,r=0,a=n.length;r<a;r++){if(i=td(n[r],e),i===0||r>0&&(s=td(n[r],n[r-1]),s>0&&t<=s&&i<=s&&(t+i-s)*(1-Math.pow((t-i)/s,2))<Zs*s))return!0;t=i}return!1}function Pg(n,e){return!!Kc(n.map(Xw),Lg(e))}function Xw(n){return n=n.map(Lg),n.pop(),n}function Lg(n){return[n[0]*Ve,n[1]*Ve]}function Tu(n,e){return(n&&Ag.hasOwnProperty(n.type)?Ag[n.type]:nd)(n,e)}var fo=n=>n;var Au=new wt,Cu=new wt,Ig,Dg,Ru,ku,gs={point:ct,lineStart:ct,lineEnd:ct,polygonStart:function(){gs.lineStart=Yw,gs.lineEnd=Kw},polygonEnd:function(){gs.lineStart=gs.lineEnd=gs.point=ct,Au.add(it(Cu)),Cu=new wt},result:function(){var n=Au/2;return Au=new wt,n}};function Yw(){gs.point=Zw}function Zw(n,e){gs.point=Ng,Ig=Ru=n,Dg=ku=e}function Ng(n,e){Cu.add(ku*n-Ru*e),Ru=n,ku=e}function Kw(){Ng(Ig,Dg)}var Pu=gs;var na=1/0,id=na,po=-na,sd=po,jw={point:Jw,lineStart:ct,lineEnd:ct,polygonStart:ct,polygonEnd:ct,result:function(){var n=[[na,id],[po,sd]];return po=sd=-(id=na=1/0),n}};function Jw(n,e){n<na&&(na=n),n>po&&(po=n),e<id&&(id=e),e>sd&&(sd=e)}var ia=jw;var Lu=0,Iu=0,mo=0,rd=0,ad=0,sa=0,Du=0,Nu=0,go=0,Og,Bg,bi,_i,oi={point:Qs,lineStart:Fg,lineEnd:Ug,polygonStart:function(){oi.lineStart=tM,oi.lineEnd=nM},polygonEnd:function(){oi.point=Qs,oi.lineStart=Fg,oi.lineEnd=Ug},result:function(){var n=go?[Du/go,Nu/go]:sa?[rd/sa,ad/sa]:mo?[Lu/mo,Iu/mo]:[NaN,NaN];return Lu=Iu=mo=rd=ad=sa=Du=Nu=go=0,n}};function Qs(n,e){Lu+=n,Iu+=e,++mo}function Fg(){oi.point=Qw}function Qw(n,e){oi.point=eM,Qs(bi=n,_i=e)}function eM(n,e){var t=n-bi,i=e-_i,s=Zt(t*t+i*i);rd+=s*(bi+n)/2,ad+=s*(_i+e)/2,sa+=s,Qs(bi=n,_i=e)}function Ug(){oi.point=Qs}function tM(){oi.point=iM}function nM(){zg(Og,Bg)}function iM(n,e){oi.point=zg,Qs(Og=bi=n,Bg=_i=e)}function zg(n,e){var t=n-bi,i=e-_i,s=Zt(t*t+i*i);rd+=s*(bi+n)/2,ad+=s*(_i+e)/2,sa+=s,s=_i*n-bi*e,Du+=s*(bi+n),Nu+=s*(_i+e),go+=s*3,Qs(bi=n,_i=e)}var Fu=oi;function od(n){this._context=n}od.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Wt);break}}},result:ct};var Ou=new wt,Uu,$g,Hg,vo,xo,ld={point:ct,lineStart:function(){ld.point=sM},lineEnd:function(){Uu&&Vg($g,Hg),ld.point=ct},polygonStart:function(){Uu=!0},polygonEnd:function(){Uu=null},result:function(){var n=+Ou;return Ou=new wt,n}};function sM(n,e){ld.point=Vg,$g=vo=n,Hg=xo=e}function Vg(n,e){vo-=n,xo-=e,Ou.add(Zt(vo*vo+xo*xo)),vo=n,xo=e}var Bu=ld;var Gg,cd,Wg,qg,ra=class{constructor(e){this._append=e==null?Xg:rM(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==Wg||this._append!==cd){let i=this._radius,s=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,Wg=i,cd=this._append,qg=this._,this._=s}this._+=qg;break}}}result(){let e=this._;return this._="",e.length?e:null}};function Xg(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function rM(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return Xg;if(e!==Gg){let t=10**e;Gg=e,cd=function(s){let r=1;this._+=s[0];for(let a=s.length;r<a;++r)this._+=Math.round(arguments[r]*t)/t+s[r]}}return cd}function zu(n,e){let t=3,i=4.5,s,r;function a(o){return o&&(typeof i=="function"&&r.pointRadius(+i.apply(this,arguments)),rn(o,s(r))),r.result()}return a.area=function(o){return rn(o,s(Pu)),Pu.result()},a.measure=function(o){return rn(o,s(Bu)),Bu.result()},a.bounds=function(o){return rn(o,s(ia)),ia.result()},a.centroid=function(o){return rn(o,s(Fu)),Fu.result()},a.projection=function(o){return arguments.length?(s=o==null?(n=null,fo):(n=o).stream,a):n},a.context=function(o){return arguments.length?(r=o==null?(e=null,new ra(t)):new od(e=o),typeof i!="function"&&r.pointRadius(i),a):e},a.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(r.pointRadius(+o),+o),a):i},a.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let d=Math.floor(o);if(!(d>=0))throw new RangeError(`invalid digits: ${o}`);t=d}return e===null&&(r=new ra(t)),a},a.projection(n).digits(t).context(e)}function bo(n){return function(e){var t=new $u;for(var i in n)t[i]=n[i];return t.stream=e,t}}function $u(){}$u.prototype={constructor:$u,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function Hu(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),rn(t,n.stream(ia)),e(ia.result()),i!=null&&n.clipExtent(i),n}function Vu(n,e,t){return Hu(n,function(i){var s=e[1][0]-e[0][0],r=e[1][1]-e[0][1],a=Math.min(s/(i[1][0]-i[0][0]),r/(i[1][1]-i[0][1])),o=+e[0][0]+(s-a*(i[1][0]+i[0][0]))/2,d=+e[0][1]+(r-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([o,d])},t)}function Yg(n,e,t){return Vu(n,[[0,0],e],t)}function Zg(n,e,t){return Hu(n,function(i){var s=+e,r=s/(i[1][0]-i[0][0]),a=(s-r*(i[1][0]+i[0][0]))/2,o=-r*i[0][1];n.scale(150*r).translate([a,o])},t)}function Kg(n,e,t){return Hu(n,function(i){var s=+e,r=s/(i[1][1]-i[0][1]),a=-r*i[0][0],o=(s-r*(i[1][1]+i[0][1]))/2;n.scale(150*r).translate([a,o])},t)}var jg=16,aM=Ue(30*Ve);function Gu(n,e){return+e?lM(n,e):oM(n)}function oM(n){return bo({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function lM(n,e){function t(i,s,r,a,o,d,l,c,h,f,m,v,g,u){var p=l-i,_=c-s,b=p*p+_*_;if(b>4*e&&g--){var x=a+f,T=o+m,S=d+v,R=Zt(x*x+T*T+S*S),L=Zn(S/=R),y=it(it(S)-1)<Ze||it(r-h)<Ze?(r+h)/2:sn(T,x),w=n(y,L),A=w[0],D=w[1],N=A-i,P=D-s,k=_*N-p*P;(k*k/b>e||it((p*N+_*P)/b-.5)>.3||a*f+o*m+d*v<aM)&&(t(i,s,r,a,o,d,A,D,y,x/=R,T/=R,S,g,u),u.point(A,D),t(A,D,y,x,T,S,l,c,h,f,m,v,g,u))}}return function(i){var s,r,a,o,d,l,c,h,f,m,v,g,u={point:p,lineStart:_,lineEnd:x,polygonStart:function(){i.polygonStart(),u.lineStart=T},polygonEnd:function(){i.polygonEnd(),u.lineStart=_}};function p(L,y){L=n(L,y),i.point(L[0],L[1])}function _(){h=NaN,u.point=b,i.lineStart()}function b(L,y){var w=Kn([L,y]),A=n(L,y);t(h,f,c,m,v,g,h=A[0],f=A[1],c=L,m=w[0],v=w[1],g=w[2],jg,i),i.point(h,f)}function x(){u.point=p,i.lineEnd()}function T(){_(),u.point=S,u.lineEnd=R}function S(L,y){b(s=L,y),r=h,a=f,o=m,d=v,l=g,u.point=b}function R(){t(h,f,c,m,v,g,r,a,s,o,d,l,jg,i),u.lineEnd=x,x()}return u}}var cM=bo({point:function(n,e){this.stream.point(n*Ve,e*Ve)}});function dM(n){return bo({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function hM(n,e,t,i,s){function r(a,o){return a*=i,o*=s,[e+n*a,t-n*o]}return r.invert=function(a,o){return[(a-e)/n*i,(t-o)/n*s]},r}function Jg(n,e,t,i,s,r){if(!r)return hM(n,e,t,i,s);var a=Ue(r),o=$e(r),d=a*n,l=o*n,c=a/n,h=o/n,f=(o*t-a*e)/n,m=(o*e+a*t)/n;function v(g,u){return g*=i,u*=s,[d*g-l*u+e,t-l*g-d*u]}return v.invert=function(g,u){return[i*(c*g-h*u+f),s*(m-h*g-c*u)]},v}function Wu(n){return uM(function(){return n})()}function uM(n){var e,t=150,i=480,s=250,r=0,a=0,o=0,d=0,l=0,c,h=0,f=1,m=1,v=null,g=yu,u=null,p,_,b,x=fo,T=.5,S,R,L,y,w;function A(k){return L(k[0]*Ve,k[1]*Ve)}function D(k){return k=L.invert(k[0],k[1]),k&&[k[0]*qt,k[1]*qt]}A.stream=function(k){return y&&w===k?y:y=cM(dM(c)(g(S(x(w=k)))))},A.preclip=function(k){return arguments.length?(g=k,v=void 0,P()):g},A.postclip=function(k){return arguments.length?(x=k,u=p=_=b=null,P()):x},A.clipAngle=function(k){return arguments.length?(g=+k?Sg(v=k*Ve):(v=null,yu),P()):v*qt},A.clipExtent=function(k){return arguments.length?(x=k==null?(u=p=_=b=null,fo):wu(u=+k[0][0],p=+k[0][1],_=+k[1][0],b=+k[1][1]),P()):u==null?null:[[u,p],[_,b]]},A.scale=function(k){return arguments.length?(t=+k,N()):t},A.translate=function(k){return arguments.length?(i=+k[0],s=+k[1],N()):[i,s]},A.center=function(k){return arguments.length?(r=k[0]%360*Ve,a=k[1]%360*Ve,N()):[r*qt,a*qt]},A.rotate=function(k){return arguments.length?(o=k[0]%360*Ve,d=k[1]%360*Ve,l=k.length>2?k[2]%360*Ve:0,N()):[o*qt,d*qt,l*qt]},A.angle=function(k){return arguments.length?(h=k%360*Ve,N()):h*qt},A.reflectX=function(k){return arguments.length?(f=k?-1:1,N()):f<0},A.reflectY=function(k){return arguments.length?(m=k?-1:1,N()):m<0},A.precision=function(k){return arguments.length?(S=Gu(R,T=k*k),P()):Zt(T)},A.fitExtent=function(k,U){return Vu(A,k,U)},A.fitSize=function(k,U){return Yg(A,k,U)},A.fitWidth=function(k,U){return Zg(A,k,U)},A.fitHeight=function(k,U){return Kg(A,k,U)};function N(){var k=Jg(t,0,0,f,m,h).apply(null,e(r,a)),U=Jg(t,i-k[0],s-k[1],f,m,h);return c=_g(o,d,l),R=ho(e,U),L=ho(c,R),S=Gu(R,T),P()}function P(){return y=w=null,A}return function(){return e=n.apply(this,arguments),A.invert=e.invert&&D,N()}}function dd(n,e){return[n,e]}dd.invert=dd;function qu(){return Wu(dd).scale(152.63)}function Xu(n){return n}function hd(n){if(n==null)return Xu;var e,t,i=n.scale[0],s=n.scale[1],r=n.translate[0],a=n.translate[1];return function(o,d){d||(e=t=0);var l=2,c=o.length,h=new Array(c);for(h[0]=(e+=o[0])*i+r,h[1]=(t+=o[1])*s+a;l<c;)h[l]=o[l],++l;return h}}function Qg(n,e){for(var t,i=n.length,s=i-e;s<--i;)t=n[s],n[s++]=n[i],n[i]=t}function Yu(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return e0(n,t)})}:e0(n,e)}function e0(n,e){var t=e.id,i=e.bbox,s=e.properties==null?{}:e.properties,r=ud(n,e);return t==null&&i==null?{type:"Feature",properties:s,geometry:r}:i==null?{type:"Feature",id:t,properties:s,geometry:r}:{type:"Feature",id:t,bbox:i,properties:s,geometry:r}}function ud(n,e){var t=hd(n.transform),i=n.arcs;function s(c,h){h.length&&h.pop();for(var f=i[c<0?~c:c],m=0,v=f.length;m<v;++m)h.push(t(f[m],m));c<0&&Qg(h,v)}function r(c){return t(c)}function a(c){for(var h=[],f=0,m=c.length;f<m;++f)s(c[f],h);return h.length<2&&h.push(h[0]),h}function o(c){for(var h=a(c);h.length<4;)h.push(h[0]);return h}function d(c){return c.map(o)}function l(c){var h=c.type,f;switch(h){case"GeometryCollection":return{type:h,geometries:c.geometries.map(l)};case"Point":f=r(c.coordinates);break;case"MultiPoint":f=c.coordinates.map(r);break;case"LineString":f=a(c.arcs);break;case"MultiLineString":f=c.arcs.map(a);break;case"Polygon":f=d(c.arcs);break;case"MultiPolygon":f=c.arcs.map(d);break;default:return null}return{type:h,coordinates:f}}return l(e)}function Zu(n,e){var t={},i={},s={},r=[],a=-1;e.forEach(function(l,c){var h=n.arcs[l<0?~l:l],f;h.length<3&&!h[1][0]&&!h[1][1]&&(f=e[++a],e[a]=l,e[c]=f)}),e.forEach(function(l){var c=o(l),h=c[0],f=c[1],m,v;if(m=s[h])if(delete s[m.end],m.push(l),m.end=f,v=i[f]){delete i[v.start];var g=v===m?m:m.concat(v);i[g.start=m.start]=s[g.end=v.end]=g}else i[m.start]=s[m.end]=m;else if(m=i[f])if(delete i[m.start],m.unshift(l),m.start=h,v=s[h]){delete s[v.end];var u=v===m?m:v.concat(m);i[u.start=v.start]=s[u.end=m.end]=u}else i[m.start]=s[m.end]=m;else m=[l],i[m.start=h]=s[m.end=f]=m});function o(l){var c=n.arcs[l<0?~l:l],h=c[0],f;return n.transform?(f=[0,0],c.forEach(function(m){f[0]+=m[0],f[1]+=m[1]})):f=c[c.length-1],l<0?[f,h]:[h,f]}function d(l,c){for(var h in l){var f=l[h];delete c[f.start],delete f.start,delete f.end,f.forEach(function(m){t[m<0?~m:m]=1}),r.push(f)}}return d(s,i),d(i,s),e.forEach(function(l){t[l<0?~l:l]||r.push([l])}),r}function fd(n){return ud(n,t0.apply(this,arguments))}function t0(n,e,t){var i,s,r;if(arguments.length>1)i=fM(n,e,t);else for(s=0,i=new Array(r=n.arcs.length);s<r;++s)i[s]=s;return{type:"MultiLineString",arcs:Zu(n,i)}}function fM(n,e,t){var i=[],s=[],r;function a(h){var f=h<0?~h:h;(s[f]||(s[f]=[])).push({i:h,g:r})}function o(h){h.forEach(a)}function d(h){h.forEach(o)}function l(h){h.forEach(d)}function c(h){switch(r=h,h.type){case"GeometryCollection":h.geometries.forEach(c);break;case"LineString":o(h.arcs);break;case"MultiLineString":case"Polygon":d(h.arcs);break;case"MultiPolygon":l(h.arcs);break}}return c(e),s.forEach(t==null?function(h){i.push(h[0].i)}:function(h){t(h[0].g,h[h.length-1].g)&&i.push(h[0].i)}),i}var vs=100,Ku=6.5,Un=Math.PI/180,n0=20,l0=n=>Math.max(0,Math.min(1,n)),i0=[1,.2,.9,.4,1],s0=n=>n<0?0:i0[Math.min(i0.length-1,Math.floor(n/.045))],gM=n=>fetch(n+"world.json").then(e=>e.json()).then(e=>{let t=Yu(e,e.objects.countries).features;return{countries:t,coast:fd(e,e.objects.countries,(i,s)=>i===s),inner:fd(e,e.objects.countries,(i,s)=>i!==s),bounds:new Map(t.map(i=>[i.id,fu(i)]))}}),vM=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n+"earth-height.jpg"}),r0=(n,e,t=vs)=>new B(Math.cos(n*Un)*Math.sin(e*Un)*t,Math.sin(n*Un)*t,Math.cos(n*Un)*Math.cos(e*Un)*t),xM=n=>{let e=n.clone().normalize();return{lat:Math.asin(e.y)/Un,lng:Math.atan2(e.x,e.z)/Un}},ju=(n,e,t,i)=>zu(qu().scale(i*180/Math.PI).translate([-e*i,t*i]).precision(0),n);function bM(n,e,t){for(let i of n.countries){let[[s,r],[a,o]]=n.bounds.get(i.id);if(!(e<r||e>o)&&!(s<=a?t<s||t>a:t<s&&t>a)&&Tu(i,[t,e]))return i}return null}function _M(n){let e=n.geometry.type==="Polygon"?[n.geometry.coordinates]:n.geometry.type==="MultiPolygon"?n.geometry.coordinates:[],t=n,i=0;for(let a of e){let o={type:"Polygon",coordinates:a},d=hu(o);d>i&&(i=d,t=o)}let[s,r]=xu(t);return{lat:r,lng:s}}function a0(n,e,t,i){let s=t/2,r=document.createElement("canvas");r.width=t,r.height=s;let a=r.getContext("2d"),o=t/4096,d=ju(a,-180,90,t/360),l=f=>(90-f)/180*s;a.fillStyle="#fbfbfc",a.fillRect(0,0,t,s),a.strokeStyle="rgba(11,13,14,.05)",a.lineWidth=Math.max(1,o),a.beginPath();for(let f=0;f<=360;f+=15)a.moveTo(f/360*t,l(75)),a.lineTo(f/360*t,l(-60));for(let f=-60;f<=75;f+=15)a.moveTo(0,l(f)),a.lineTo(t,l(f));a.stroke();let c=12*o;for(let f=c/2,m=0;f<s;f+=c,m++){let v=90-f/s*180,g=l0((80-Math.abs(v))/14);if(g<=0)continue;a.fillStyle=`rgba(70,78,86,${(.2*g).toFixed(3)})`;let u=c/Math.cos(v*Un);for(let p=m%2?u/2:0;p<t;p+=u)a.fillRect(p-o*.9,f-o*.9,o*1.8,o*1.8)}a.beginPath();for(let f of n.countries)d(f);if(a.fillStyle="#dde0e3",a.fill(),a.save(),a.clip(),a.globalCompositeOperation="lighter",a.globalAlpha=.3,a.drawImage(e,0,0,t,s),a.restore(),i&&i.size)for(let f of n.countries){let m=i.get(f.id);m&&(a.beginPath(),d(f),a.fillStyle=`rgba(11,13,14,${(.16+.6*Math.min(1,m)).toFixed(3)})`,a.fill())}a.save(),a.beginPath(),a.rect(2*o,0,t-4*o,l(-85)),a.clip(),a.lineJoin="round",a.beginPath(),d(n.inner),a.strokeStyle="rgba(255,255,255,.95)",a.lineWidth=1.3*o,a.stroke(),a.beginPath(),d(n.coast),a.strokeStyle="rgba(70,78,86,.5)",a.lineWidth=1.1*o,a.stroke(),a.restore();let h=new zs(r);return h.colorSpace=dn,h.wrapS=ss,h}function yM(n,e){let[[t,i],[s,r]]=n.bounds.get(e.id),a=t>s;a?(t=-180,s=180):(t=Math.max(-180,t-1),s=Math.min(180,s+1)),i=Math.max(-90,i-1),r=Math.min(90,r+1);let o=s-t,d=r-i,l=Math.min(90,(a?4096:2048)/o,2048/d),c=document.createElement("canvas");c.width=Math.max(2,Math.round(o*l)),c.height=Math.max(2,Math.round(d*l));let h=c.getContext("2d");h.fillStyle="#000",h.fillRect(0,0,c.width,c.height),h.beginPath(),ju(h,t,r,l)(e),h.fillStyle="rgb(255,0,0)",h.fill(),h.beginPath(),h.rect(2,0,c.width-4,c.height),h.clip(),h.beginPath(),ju(h,t,r,l)(e),h.globalCompositeOperation="lighter",h.strokeStyle="rgb(0,255,0)",h.lineWidth=2.4,h.lineJoin="round",h.stroke();let f=new zs(c);f.colorSpace=Yn,f.generateMipmaps=!1,f.minFilter=Ln,f.wrapS=a?ss:ti,f.wrapT=ti;let m=o/360,v=d/180,g=(t+180)/360,u=(i+90)/180;return f.repeat.set(1/m,1/v),f.offset.set(-g/m,-u/v),f.updateMatrix(),f}var wM=()=>{let n=document.createElement("canvas");n.width=n.height=2;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2,2);let t=new zs(n);return t.colorSpace=Yn,t};function MM(n){let e=new Ha(vs,n),t=e.getAttribute("position"),i=new Float32Array(t.count*2),s=new B,r=[0,0,0],a=[0,0,0];for(let o=0;o<t.count;o+=3){for(let l=0;l<3;l++)s.fromBufferAttribute(t,o+l).normalize(),r[l]=Math.atan2(s.x,s.z)/(2*Math.PI)+.5,a[l]=Math.asin(Math.max(-1,Math.min(1,s.y)))/Math.PI+.5;let d=Math.max(r[0],r[1],r[2]);for(let l=0;l<3;l++)d-r[l]>.5&&(r[l]+=1);for(let l=0;l<3;l++)(a[l]>.9999||a[l]<1e-4)&&(r[l]=(r[(l+1)%3]+r[(l+2)%3])/2);for(let l=0;l<3;l++)i[(o+l)*2]=r[l],i[(o+l)*2+1]=a[l]}return e.setAttribute("uv",new hn(i,2)),e}var SM=`
uniform sampler2D selMap; uniform mat3 selT; uniform float selI; uniform vec3 selCol;
uniform sampler2D hovMap; uniform mat3 hovT; uniform float hovI;`,EM=`
vec4 gSel = texture2D(selMap, (selT * vec3(vMapUv, 1.0)).xy) * selI;
vec4 gHov = texture2D(hovMap, (hovT * vec3(vMapUv, 1.0)).xy) * hovI;
float gLum = dot(diffuseColor.rgb, vec3(0.3333));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, gHov.r * 0.85);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03), gHov.g * 0.7);
diffuseColor.rgb = mix(diffuseColor.rgb, selCol * (0.45 + gLum * 0.9), gSel.r * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), gSel.g * 0.9);`,o0=()=>{try{return getComputedStyle(document.documentElement).getPropertyValue("--globe-sel").trim()}catch{return""}};function c0(n,e={}){let t=n.querySelector("[data-g=host]"),i=n.querySelector("[data-g=state]"),s=n.querySelector("[data-g=tip]"),r=n.querySelector("[data-g=chip]"),a=e.name||(c=>c.properties.n),o=c=>{n.dataset.state=c,i&&(i.hidden=c==="ready")};o("loading");let d=e.base||"",l=!!e.full;Promise.all([gM(d),vM(d)]).then(([c,h])=>{let f;try{f=new kc({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{o("nogl");return}let m=Math.min(window.innerWidth,window.innerHeight)<700;f.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),f.setClearColor(0,0);let v=f.domElement;t.appendChild(v),v.style.cssText="display:block;width:100%;height:100%;outline:none;cursor:grab",v.setAttribute("aria-label","3D-Weltkugel als Horizont. Ziehen zum Drehen, Land anklicken zum Ausw\xE4hlen.");let g=new Ba,u=new Qt(n0,1,1,4e3);g.add(u),g.add(new Za(16777215,1.75));let p=new Br(16777215,2.3);p.position.set(-1.9,1.5,.2),p.target.position.set(0,0,-1),u.add(p,p.target);let _=new Br(15133679,.6);_.position.set(2.2,-.9,-1.6),_.target.position.set(0,0,-1),u.add(_,_.target);let b=new tn(h);b.wrapS=ss,b.needsUpdate=!0;let x=m||f.capabilities.maxTextureSize<4096?2048:4096,T=e.marks||null,S=a0(c,h,x,T);S.anisotropy=Math.min(8,f.capabilities.getMaxAnisotropy());let R=wM(),L={selMap:{value:R},selT:{value:new He},selI:{value:0},selCol:{value:new rt(o0()||e.accent||"#e5383b")},hovMap:{value:R},hovT:{value:new He},hovI:{value:0}},y=new Wa({map:S,displacementMap:b,displacementScale:Ku,flatShading:!0,roughness:.95,metalness:0});y.onBeforeCompile=ie=>{Object.assign(ie.uniforms,L),ie.fragmentShader=ie.fragmentShader.replace("#include <common>",`#include <common>
${SM}`).replace("#include <map_fragment>",`#include <map_fragment>
${EM}`)},g.add(new fn(MM(m?64:128),y)),g.add(new fn(new Ga(vs*1.1,64,48),new In({side:Yt,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 n; void main(){ float i = pow(clamp(0.72 - dot(n, vec3(0.0,0.0,1.0)), 0.0, 1.0), 4.5); gl_FragColor = vec4(0.36,0.40,0.44, i * 0.3); }"})));let w=new Map,A=ie=>{let ge=w.get(ie.id);if(!ge&&(ge=yM(c,ie),w.set(ie.id,ge),w.size>40)){for(let[C,M]of w)if(M!==L.selMap.value&&M!==L.hovMap.value&&M!==ge){M.dispose(),w.delete(C);break}}return ge},D=new Ic(u,v);D.enablePan=!1,D.enableZoom=!1,D.enableDamping=!0,D.dampingFactor=.07,D.rotateSpeed=.32,D.minPolarAngle=l?25*Un:52*Un,D.maxPolarAngle=l?120*Un:84*Un,D.autoRotate=!0,D.autoRotateSpeed=.28,v.style.touchAction="pan-y",u.position.copy(r0(l?34:20,l?9:11,vs*3.3));let N=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;N&&(D.autoRotate=!1);let P=null,k=null,U=0,X=!1,H=0,ee=null,le=0,he,Pe=!0,Xe=0,at=ie=>{let ge=ie&&ie.id!==P?ie.id:null;if(ge===ee)return;if(ee=ge,!ge){L.hovI.value=0;return}let C=A(ie);L.hovMap.value=C,L.hovT.value.copy(C.matrix),le=performance.now()},Ke=ie=>{if(clearTimeout(he),P=ie?ie.id:null,!ie){X=!1,U=performance.now(),H=L.selI.value,k=null,r.style.visibility="hidden",N||(D.autoRotate=!0),e.onSelect&&e.onSelect(null);return}ee===ie.id&&(ee=null,L.hovI.value=0);let ge=A(ie);L.selMap.value=ge,L.selT.value.copy(ge.matrix),L.selI.value=0,X=!0,U=performance.now();let C=_M(ie);k=r0(C.lat,C.lng,vs+Ku+1),r.innerHTML=e.chip?e.chip(a(ie),ie.id):a(ie),s.style.opacity="0",D.autoRotate=!1,e.onSelect&&e.onSelect(ie.id)},Y=new os,j=new as(new B,vs+Ku*.3),me=new B,Ne=new B,Me=ie=>{let ge=v.getBoundingClientRect();if(Ne.set((ie.clientX-ge.left)/ge.width*2-1,-((ie.clientY-ge.top)/ge.height)*2+1,.5).unproject(u),Y.origin.copy(u.position),Y.direction.copy(Ne.sub(u.position).normalize()),!Y.intersectSphere(j,me))return null;let C=xM(me);return bM(c,C.lat,C.lng)},je=null,zt=0;v.addEventListener("pointerdown",ie=>{je={x:ie.clientX,y:ie.clientY},v.style.cursor="grabbing"}),v.addEventListener("pointerup",ie=>{v.style.cursor="grab";let ge=!je||Math.hypot(ie.clientX-je.x,ie.clientY-je.y)>5;if(je=null,ge)return;let C=Me(ie);Ke(C&&C.id!==P?C:null)}),v.addEventListener("pointermove",ie=>{if(ie.pointerType!=="mouse"||ie.buttons){s.style.opacity="0",at(null);return}D.autoRotate&&(D.autoRotate=!1,clearTimeout(he));let ge=performance.now();if(ge-zt<40)return;zt=ge;let C=Me(ie),M=t.getBoundingClientRect();if(v.style.cursor=C?"pointer":"grab",at(C),!C||C.id===P){s.style.opacity="0";return}s.textContent=a(C),s.style.opacity="1",s.style.transform=`translate(${ie.clientX-M.left+14}px, ${ie.clientY-M.top+14}px)`}),v.addEventListener("pointerleave",()=>{s.style.opacity="0",at(null),clearTimeout(he),!N&&!P&&(he=setTimeout(()=>{P||(D.autoRotate=!0)},1200))}),addEventListener("nox-accent",()=>{let ie=o0();ie&&L.selCol.value.set(ie)}),D.addEventListener("start",()=>{D.autoRotate=!1,clearTimeout(he)}),D.addEventListener("end",()=>{clearTimeout(he),N||(he=setTimeout(()=>{P||(D.autoRotate=!0)},2500))});let I=new De(1,1),vt=(ie,ge)=>{if(!ie||!ge)return;I.set(ie,ge),f.setSize(ie,ge,!1),u.aspect=ie/ge;let C=l?.4*Math.min(ie,ge):Math.min(.92*ge,.8*ie),M=2*C*Math.tan(n0/2*Un)/ge;u.position.setLength(vs/Math.sin(Math.atan(M))),l?u.clearViewOffset():u.setViewOffset(ie,ge,0,-.5*ge,ie,ge),u.updateProjectionMatrix()};new ResizeObserver(([ie])=>vt(ie.contentRect.width,ie.contentRect.height)).observe(t),vt(t.clientWidth,t.clientHeight);let ze=new B,Le=new B,be=new B,ft=ie=>{if(!Pe)return;Xe=requestAnimationFrame(ft),D.update();let ge=(ie-U)/1e3;if(L.selI.value=X?s0(ge):H*(1-l0(ge/.25)),ee&&(L.hovI.value=s0((ie-le)/1e3)),k){let C=Le.copy(k).normalize().dot(be.copy(u.position).normalize())>vs/u.position.length()+.02;ze.copy(k).project(u);let M=(ze.x+1)/2*I.x,$=(1-ze.y)/2*I.y;r.style.visibility=C&&$<I.y-8&&M>0&&M<I.x?"visible":"hidden",r.style.transform=`translate(${M.toFixed(1)}px, ${$.toFixed(1)}px)`}f.render(g,u)},xe=ie=>{ie!==Pe&&(Pe=ie,ie?Xe=requestAnimationFrame(ft):cancelAnimationFrame(Xe))},We=!0;new IntersectionObserver(([ie])=>{We=ie.isIntersecting,xe(We&&!document.hidden)}).observe(t),document.addEventListener("visibilitychange",()=>xe(We&&!document.hidden)),n.__globe={setMarks:ie=>{T=ie;let ge=y.map;y.map=a0(c,h,x,T),y.map.anisotropy=ge.anisotropy,y.needsUpdate=!0,ge.dispose()}},n.__pendingMarks&&n.__globe.setMarks(n.__pendingMarks),window.__noxGlobe={cam:u,controls:D,select:ie=>Ke(ie?c.countries.find(ge=>ge.id===ie)??null:null)},f.compile(g,u),Xe=requestAnimationFrame(ie=>{ft(ie),o("ready")})}).catch(()=>o("nogl"))}var Qe=n=>`<path d="${n}"/>`,tr=n=>`<path class="f" d="${n}"/>`,jn=(n,e,t)=>`<circle cx="${n}" cy="${e}" r="${t}"/>`,er=(n,e,t=1.5)=>`<circle class="f" cx="${n}" cy="${e}" r="${t}"/>`,pd=(n,e,t)=>tr(`M${n} ${e}h${t}v${t}h${-t}z`),xs=n=>+n.toFixed(2),d0=(n,e,t,i,s=.34,r=0)=>Qe(Array.from({length:i},(a,o)=>{let d=r+(o+s/2)/i*2*Math.PI,l=r+(o+1-s/2)/i*2*Math.PI;return`M${xs(n+t*Math.cos(d))} ${xs(e+t*Math.sin(d))}A${t} ${t} 0 0 1 ${xs(n+t*Math.cos(l))} ${xs(e+t*Math.sin(l))}`}).join("")),TM=(n,e,t,i,s,r=0)=>Qe(Array.from({length:s},(a,o)=>{let d=r+o/s*2*Math.PI,l=Math.cos(d),c=Math.sin(d);return`M${xs(n+t*l)} ${xs(e+t*c)}L${xs(n+i*l)} ${xs(e+i*c)}`}).join("")),md={rating:Qe("M4 20v-4M8 20v-7M12 20v-10M16 20v-13M20 20V4M2.5 21.5h19"),surface:Qe("M3.5 8V3.5H8M16 3.5h4.5V8M20.5 16v4.5H16M8 20.5H3.5V16")+jn(12,12,3.6)+er(12,12,1.2),vendor:Qe("M12 7.4v4.4M12 11.8l-5 4.6M12 11.8l5 4.6")+pd(9.8,3,4.4)+jn(5.6,18,2.3)+jn(18.4,18,2.3),monitor:jn(12,12,8.6)+d0(12,12,4.8,4,.36,Math.PI/4)+Qe("M12 12l6.1-6.1")+er(12,12,1.5),report:Qe("M5 3.5h10l4 4V20.5H5z")+Qe("M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4")+tr("M15 3.5l4 4h-4z"),shield:Qe("M3.5 3.5h17v17h-17z")+Qe("M12 6.8l5.2 5.2-5.2 5.2L6.8 12z")+er(12,12,1.3),lock:Qe("M3.5 3.5h17v17h-17z")+Qe("M3.5 3.5l5.5 5.5M20.5 3.5L15 9M20.5 20.5L15 15M3.5 20.5L9 15")+pd(9,9,6),check:jn(12,12,8.6)+Qe("M7.8 12.3l2.9 2.9 5.6-6.2"),bell:Qe("M12 3.8l8.8 16H3.2z")+Qe("M12 9.8v4.6")+er(12,17,.9),search:jn(12,12,5.6)+Qe("M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"),layers:tr("M12 3.6l8 4-8 4-8-4z")+Qe("M4 12l8 4 8-4M4 16.4l8 4 8-4"),mail:Qe("M3.5 5.5h17v13h-17z")+Qe("M3.5 5.5l8.5 7 8.5-7"),flag:Qe("M3.5 3.5h17v17h-17z")+tr("M3.5 20.5v-17l17 17z"),users:jn(9,12,5.6)+jn(15,12,5.6)+er(12,12,1.2),clock:jn(12,12,8.6)+Qe("M12 7V12h4")+Qe("M12 1.6v1.6M12 20.8v1.6M1.6 12h1.6M20.8 12h1.6"),globe:jn(12,12,8.6)+'<ellipse cx="12" cy="12" rx="3.7" ry="8.6"/>'+Qe("M3.4 12h17.2M5 7.6h14M5 16.4h14"),bank:Qe("M3.5 8.5L12 3.5l8.5 5z")+Qe("M6.5 11.5v6M10.2 11.5v6M13.8 11.5v6M17.5 11.5v6M3.5 20.5h17"),code:Qe("M5 5.5l6.5 6.5L5 18.5")+tr("M12.5 5.5L19 12l-6.5 6.5z"),health:d0(12,12,8.6,4,.22,Math.PI/4)+Qe("M12 7.6v8.8M7.6 12h8.8"),cap:jn(12,12,8.6)+Qe("M12 6.4l5.2 9H6.8z"),factory:Qe("M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6z")+jn(12,12,3)+Qe("M12 3.2V9M4.4 16.4l5-2.9M19.6 16.4l-5-2.9"),box:Qe("M3.5 3.5h17v17h-17z")+Qe("M8 8h8v8H8z")+Qe("M3.5 3.5L8 8M20.5 3.5L16 8M20.5 20.5L16 16M3.5 20.5L8 16"),book:Qe("M3.5 4.5h17v15h-17z")+Qe("M12 4.5v15M6.5 9h2.8M6.5 12h2.8")+tr("M14.6 8.2h3.2v6.6h-3.2z"),news:tr("M3.5 4.2h9v3.2h-9z")+Qe("M15.5 5.8h5M3.5 11h17M3.5 15h17M3.5 19h10"),flask:TM(12,12,4.6,9.4,8)+Qe("M9.8 9.8h4.4v4.4H9.8z"),abc:Qe("M7.5 3.5h-4v17h4M16.5 3.5h4v17h-4")+pd(9.4,9.4,5.2),cal:[5,12,19].map(n=>[5,12,19].map(e=>e===12&&n===12?pd(9.4,9.4,5.2):er(e,n,1.15)).join("")).join(""),eye:er(12,12,1.7)+Qe("M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4")},an=(n,e="ic")=>`<svg class="${e} gl" viewBox="0 0 24 24" aria-hidden="true">${md[n]||md.check}</svg>`,h0=".gl{fill:none;stroke:currentColor;stroke-width:1.3px;stroke-linecap:square;stroke-linejoin:miter;overflow:visible}.gl *{vector-effect:non-scaling-stroke}.gl .f{fill:currentColor;stroke:none}";function Ju(){let n="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",e=`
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
}`,t=".capture > .btn--p, .phero .acts > .btn--p:first-of-type, .hero .acts > .btn--p:first-of-type, .sc-foot > .btn--p, [data-metal]",i=matchMedia("(prefers-reduced-motion: reduce)"),s,r={},a,o=!1;try{if(a=document.createElement("canvas"),s=a.getContext("webgl",{premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"}),s){let y=(D,N)=>{let P=s.createShader(D);if(s.shaderSource(P,N),s.compileShader(P),!s.getShaderParameter(P,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(P));return P},w=s.createProgram();s.attachShader(w,y(s.VERTEX_SHADER,n)),s.attachShader(w,y(s.FRAGMENT_SHADER,e)),s.linkProgram(w),s.useProgram(w),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let A=s.getAttribLocation(w,"p");s.enableVertexAttribArray(A),s.vertexAttribPointer(A,2,s.FLOAT,!1,0,0);for(let D of["uRes","uT","uM","uHot","uSeed","uSpeed","uLight","uIri","uOff"])r[D]=s.getUniformLocation(w,D);o=!0,a.addEventListener("webglcontextlost",D=>{D.preventDefault(),o=!1,c.forEach(N=>N.btn.classList.add("mb--static"))})}}catch{o=!1}function d(y){return y.hasAttribute("data-metal")||!y.parentElement.classList.contains("capture")||y.closest("#cta, .cta-band, .sc-unlock")?!0:[...(y.closest("[data-page]")||y.closest("main, body")).querySelectorAll(".capture")].find(D=>!D.closest("#cta, .cta-band, .sc-unlock"))===y.parentElement}function l(y){for(let w=y.parentElement;w;w=w.parentElement){let A=getComputedStyle(w).backgroundColor.match(/[\d.]+/g);if(A&&(A[3]===void 0||+A[3]>.5))return(.2126*A[0]+.7152*A[1]+.0722*A[2])/255<.45?"light":"dark"}return"dark"}let c=new Set,h=new Set,f=new IntersectionObserver(y=>{for(let w of y){let A=w.target._mb;A&&(w.isIntersecting?h.add(A):h.delete(A))}S()},{rootMargin:"60px"});function m(y){if(y._mb||y._mbSkip)return;if(l(y)==="light"||getComputedStyle(y).backgroundColor.match(/\d+/g).slice(0,3).reduce((k,U)=>+k+ +U,0)>300){y._mbSkip=!0;return}y.classList.add("mb","mb--dark");let w=document.createElement("span");for(w.className="mb__label";y.firstChild;)w.appendChild(y.firstChild);let A=(k,U)=>{let X=document.createElement(k);return X.className=U,X.setAttribute("aria-hidden","true"),X},D=A("canvas","mb__rim");y.append(A("span","mb__halo"),D,A("span","mb__inner"),w);let N={btn:y,cv:D,ctx:D.getContext("2d"),seed:Math.random()*40,ph:Math.random()*60,rate:.9+Math.random()*.25,mx:-1e4,my:-1e4,hot:0,target:0};y._mb=N,c.add(N),o||y.classList.add("mb--static");let P=k=>{let U=y.getBoundingClientRect();N.mx=k.clientX-U.left,N.my=k.clientY-U.top,N.target=1,y.style.setProperty("--mb-lx",((N.mx-U.width/2)*.45).toFixed(1)+"px"),y.style.setProperty("--mb-ly",((N.my-U.height/2)*.45).toFixed(1)+"px"),S()};y.addEventListener("pointermove",P),y.addEventListener("pointerenter",P),y.addEventListener("pointerleave",()=>{N.target=0,y.style.removeProperty("--mb-lx"),y.style.removeProperty("--mb-ly"),S()}),y.addEventListener("focus",()=>{let k=y.getBoundingClientRect();N.mx=k.width*.3,N.my=0,N.target=.7,S()}),y.addEventListener("blur",()=>{N.target=0,S()}),f.observe(y)}function v(y,w){let A=Math.min(devicePixelRatio||1,2),D=y.btn.getBoundingClientRect(),N=Math.max(1,Math.round(D.width*A)),P=Math.max(1,Math.round(D.height*A));if(!D.width)return;(y.cv.width!==N||y.cv.height!==P)&&(y.cv.width=N,y.cv.height=P),(a.width<N||a.height<P)&&(a.width=Math.max(a.width,N),a.height=Math.max(a.height,P));let k=a.height;s.viewport(0,k-P,N,P),s.uniform2f(r.uOff,0,k-P),s.uniform2f(r.uRes,N,P),s.uniform1f(r.uT,w),s.uniform2f(r.uM,y.mx*A,P-y.my*A),s.uniform1f(r.uHot,y.hot),s.uniform1f(r.uSeed,y.seed),s.uniform1f(r.uSpeed,1),s.uniform1f(r.uLight,0),s.uniform1f(r.uIri,1),s.drawArrays(s.TRIANGLES,0,3),y.ctx.clearRect(0,0,N,P),y.ctx.drawImage(a,0,0,N,P,0,0,N,P)}let g=1.7,u=1.6,p=60,_=0,b=0,x=0;function T(y){if(_=0,document.hidden||!o){x=0;return}let w=!i.matches;if(w&&b&&y-b<1e3/p-2){_=requestAnimationFrame(T);return}let A=x?Math.min((y-x)/1e3,.1):0;x=y,b=y;let D=!1;for(let N of h){if(!N.btn.isConnected){h.delete(N),c.delete(N),f.unobserve(N.btn);continue}N.hot+=(N.target-N.hot)*Math.min(1,A*9||.14),Math.abs(N.target-N.hot)>.01&&(D=!0),w&&(N.ph+=A*N.rate*(g+u*N.hot)),v(N,w?N.ph:N.seed)}w&&h.size||D?_=requestAnimationFrame(T):x=0}function S(){o&&!_&&(_=requestAnimationFrame(T))}document.addEventListener("visibilitychange",S),i.addEventListener?.("change",S),addEventListener("resize",S);let R=()=>{for(let y of c)y.btn.isConnected||(c.delete(y),h.delete(y),f.unobserve(y.btn));document.querySelectorAll(t).forEach(y=>{d(y)&&m(y)}),S()},L=0;new MutationObserver(()=>{L||(L=requestAnimationFrame(()=>{L=0,R()}))}).observe(document.body,{childList:!0,subtree:!0}),R()}var Z=(n,e=document)=>e.querySelector(n),ir=(n,e=document)=>[...e.querySelectorAll(n)],Q=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ge=n=>Math.round(+n||0).toLocaleString("de-CH"),zi=(n,e=1)=>(+n||0).toLocaleString("de-CH",{minimumFractionDigits:e,maximumFractionDigits:e}),la=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,_d=n=>new Date(n).toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"}),$i=n=>new Date(n).toLocaleString("de-CH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});function _s(n){let e=(Date.now()-Date.parse(n))/6e4;return e<0?$i(n):e<1?"gerade eben":e<60?`vor ${Math.round(e)} Min.`:e<1440?`vor ${Math.round(e/60)} Std.`:e<2880?"gestern":_d(n)}function nr(n,e,t=""){if(!e&&!n)return`<span class="delta eq">\xB10 %${t}</span>`;if(!e)return`<span class="delta">neu${t}</span>`;let i=(n-e)/e*100,s=Math.round(i);return s===0?`<span class="delta eq">\xB10 %${t}</span>`:`<span class="delta${s<0?" dn":""}">${s>0?"+":"\u2212"}${Math.abs(s)} %${t}</span>`}var af=null;try{af=new Intl.DisplayNames(["de-CH"],{type:"region"})}catch{}var u0=n=>{try{return af&&/^[A-Z]{2}$/.test(n)&&af.of(n)||n}catch{return n}},Tn=(n,e,t,{cls:i="",go:s=""}={})=>`<section class="t ${i}"><header class="t-h"><span class="t-l">${yi(e)}${n}</span>${s?`<a class="t-go" href="#${s}" aria-label="${n} \xF6ffnen">${ke("arrow")}</a>`:""}</header>${t}</section>`,Ut=(n,e="")=>`<div class="empty"><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,On=n=>`<div class="empty"><b>Das hat nicht geklappt.</b><span>${n&&n.code==="invalid"?"Die Anfrage war ung\xFCltig.":"Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden."}</span></div>`,f0,Ft=n=>{let e=Z("#toast");e.textContent=n,e.classList.add("on"),clearTimeout(f0),f0=setTimeout(()=>e.classList.remove("on"),2200)},Qu={A:"#1d8a4e",B:"#4f8a1c",C:"#a87700",D:"#cc6116",E:"#c4461b",F:"#b8261b"},_o=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",ef={"security-engineer":"Security Engineer",frontend:"Frontend-Entwickler/in","partner-vertrieb":"Partner und Vertrieb",initiativ:"Initiativbewerbung"},p0=["neu","in Pr\xFCfung","Gespr\xE4ch","Zusage","Absage"],AM=["E-Mail","Verschl\xFCsselung","DNS","Website","Angriffsfl\xE4che","Lieferanten","Recht","KI","Nox"],CM={user:"users",eye:"eye",shield:"shield",bolt:"flag",bars:"rating",line:"rating",doc:"report",mail:"mail",cap:"cap",globe:"globe",cal:"cal",table:"layers",img:"surface",search:"search",check:"check",link:"vendor",device:"monitor",filter:"layers",file:"report"},yi=n=>{let e=CM[n]||n;return md[e]?an(e,"gi"):ke(n)},oa=[{key:"uebersicht",label:"\xDCbersicht",icon:"monitor",items:[]},{key:"website",label:"Website",icon:"globe",items:[["besucher","Besucher","eye"],["blog","Blog","news"]]},{key:"kunden",label:"Kunden",icon:"shield",items:[...Mf,["checks","Checks & Leads","rating"],["nachrichten","Nachrichten","mail"]]},Pf,$f,{key:"team",label:"Team",icon:"users",items:[["mitglieder","Mitglieder","users"],["bewerbungen","Bewerbungen","cap"]]},{key:"einstellungen",label:"Einstellungen",short:"Setup",icon:"factory",items:[]}],m0={webseite:"website/besucher",blog:"website/blog",checks:"kunden/checks",nachrichten:"kunden/nachrichten",bewerbungen:"team/bewerbungen",mitglieder:"team/mitglieder"},yo={messages_open:0,applications_new:0},It=null,RM=n=>(n||"").trim().split(/\s+/).map(e=>e[0]).slice(0,2).join("").toUpperCase()||"\u2013",sr=(n,e="")=>n?.photo_url?`<span class="av av-img ${e}" title="${Q(n.name||"")}"><img src="${Q(n.photo_url)}" alt="" loading="lazy" decoding="async"></span>`:`<span class="av av-mono ${e}" title="${Q(n?.name||"")}">${Q(RM(n?.name))}</span>`,kM=n=>n==="nachrichten"?yo.messages_open:n==="bewerbungen"?yo.applications_new:0,PM=n=>n==="kunden"?yo.messages_open:n==="team"?yo.applications_new:0,tf=(n,e,t)=>{let i=PM(n.key);return`<a class="${t}${e?" on":""}" href="#${n.key}" title="${n.label}" ${e?'aria-current="page"':""}>${an(n.icon,"gi")}<span>${n.short||n.label}</span>${i?`<em>${i}</em>`:""}</a>`};document.head.insertAdjacentHTML("beforeend",`<style>${h0}</style>`);document.body.innerHTML=`
<div class="app">
  <aside class="rail" aria-label="Bereiche">
    <a class="rail-logo" href="#uebersicht" aria-label="Nox Team, \xDCbersicht">${Hd}</a>
    <nav class="rail-nav" id="railNav"></nav>
    <div class="rail-foot" id="railFoot"></div>
  </aside>
  <div class="shell-col">
    <header class="hd">
      <nav class="crumb" id="crumb" aria-label="Pfad"></nav>
      <div class="hd-r"><span class="hd-date" id="hdDate"></span>${Yi?'<span class="hd-demo" title="Diese Ansicht zeigt erfundene Zahlen zur Vorschau"><i></i>Vorschau<span> \xB7 Beispieldaten</span></span>':vr?'<span class="hd-demo hd-demo--on" title="Demo-Modus: Beispieldaten, nichts wird gespeichert"><i></i>Demo-Modus<span> \xB7 nichts wird gespeichert</span><button type="button" id="demoOff">Beenden</button></span>':""}<a class="hd-me" href="#einstellungen"><span class="hd-who"><b id="meName"></b><small id="meFn"></small></span><span class="av" id="meAv"></span></a></div>
    </header>
    <div class="subnav" id="subnav" hidden></div>
    <main id="main"><div id="view"></div></main>
  </div>
  <nav class="dock" id="dock" aria-label="Bereiche"></nav>
</div>
<div class="toast" id="toast" role="status"></div>`;Z("#hdDate").textContent=new Date().toLocaleDateString("de-CH",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"});Z("#view").addEventListener("click",n=>{let e=n.target.closest("[data-id]");e&&Ot==="website/blog"&&(location.hash=`website/blog/${e.dataset.id}`)});try{Ju()}catch{}!Yi&&!gr()&&Wo();Z("#demoOff")?.addEventListener("click",()=>{$d(!1),location.reload()});async function LM(){if(!Yi){try{await fetch("https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"logout",session:gr()})})}catch{}try{localStorage.removeItem("nox-session")}catch{}}location.href="../"}function xd(n){let[e,t]=n.split("/"),i=oa.find(a=>a.key===e)||oa[0],s=i.items.find(a=>a[0]===t);Z("#railNav").innerHTML=oa.filter(a=>a.key!=="einstellungen").map(a=>tf(a,a.key===i.key,"ri")).join(""),Z("#railFoot").innerHTML=tf(oa.find(a=>a.key==="einstellungen"),i.key==="einstellungen","ri ri-set")+`<a class="rail-av" href="#einstellungen" title="${Q(It?.name||"")}">${sr(It)}</a>`,Z("#dock").innerHTML=oa.map(a=>tf(a,a.key===i.key,"di")).join(""),Z("#crumb").innerHTML=`<a class="cr-home" href="#uebersicht">Nox Team</a><i>/</i>${s||n.split("/").length>2?`<a href="#${i.key}">${i.label}</a>`:`<span class="cur">${i.label}</span>`}${s?`<i>/</i>${n.split("/").length>2?`<a href="#${i.key}/${s[0]}">${s[1]}</a><i>/</i><span class="cur">${i.key==="website"?"Artikel":"Detail"}</span>`:`<span class="cur">${s[1]}</span>`}`:""}`;let r=Z("#subnav");r.hidden=!i.items.length,i.items.length&&(r.innerHTML=`<div class="sn-in">${s?`<a class="sn-back" href="#${i.key}" aria-label="Zur\xFCck zu ${i.label}">${ke("left")}</a>`:""}${[[null,"\xDCbersicht"],...i.items].map(([a,o,d])=>{let l=a?s?.[0]===a:!s,c=a?kM(a):0;return`<a class="sn${l?" on":""}" href="#${a?`${i.key}/${a}`:i.key}" ${l?'aria-current="page"':""}>${d?an(d,"gi"):""}${o}${c?`<em>${c}</em>`:""}</a>`}).join("")}</div>`)}var wo=n=>{Object.assign(yo,n),xd(Ot||"uebersicht")},Be=Z("#view"),bn=(n,e,t="")=>`<div class="phead"><div><div class="ey"><i></i>${n}</div><h1>${e}</h1></div><div class="ctrl">${t}</div></div>`,IM=()=>new Date().toLocaleDateString("de-CH",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),bs=(n,e,t,i="")=>`<div class="phead hubh"><div><div class="ey"><i></i>${n}</div><h1>${e} <span>${t}</span></h1></div><div class="ctrl">${i}</div></div>`,rr=({href:n,icon:e,title:t,desc:i,value:s="",unit:r="",viz:a="",foot:o="",ext:d=!1})=>`<a class="hub" href="${n}" ${d?'target="_blank" rel="noopener"':""}><div class="hub-top"><span class="hub-ic">${an(e,"gi")}</span><span class="hub-go">${ke("arrow")}</span></div><h3>${t}</h3><p>${i}</p><div class="hub-v">${s!==""?`<b>${s}</b><span>${r}</span>`:""}</div><div class="hub-viz">${a}</div><div class="hub-f">${o}</div></a>`,bd=(n,e)=>{let t=(n||[]).filter(s=>e.includes(s.type)).slice(0,6),i={check:"shield",lead:"flag",message:"mail",application:"cap",post:"report"};return t.length?`<div class="feed">${t.map(s=>`<div class="ev"><span class="ic">${an(i[s.type]||"flag","gi")}</span><div><b>${Q(s.title)}</b><span>${Q(s.sub)}</span></div><time>${_s(s.at)}</time></div>`).join("")}</div>`:""},ca=(n,e,t,i="")=>`<section class="t"><header class="t-h"><span class="t-l">${an(e,"gi")}${n}</span>${i}</header>${t}</section>`;async function DM(){let n=`<a class="btn btn--w" href="../" target="_blank" rel="noopener">${an("globe","gi")}Website \xF6ffnen</a><a class="btn btn--p" href="#website/blog/neu" data-metal>${ke("plus")}Neuer Artikel</a>`;Be.innerHTML=bs("Website \xB7 noxsecure.com","Website","Besucher und Blog",n)+'<div class="ld">Daten werden geladen \u2026</div>';let e,t,i;try{[e,t,i]=await Promise.all([tt("overview"),tt("traffic",{days:30}),tt("posts")])}catch(c){Be.querySelector(".ld").outerHTML=`<section class="t">${On(c)}</section>`;return}if(Ot!=="website")return;let s=e.kpi;wo(s);let r=i.posts||[],a=Date.now(),o=r.filter(c=>c.status==="scheduled"&&Date.parse(c.publish_at)<=a).length,d=(t.pages||[]).slice(0,6),l=Math.max(1,...d.map(c=>c.views));Be.innerHTML=bs("Website \xB7 noxsecure.com","Website","Besucher und Blog",n)+`<div class="hubs">${rr({href:"#website/besucher",icon:"eye",title:"Besucher",desc:"Seitenaufrufe, Herkunft, Ger\xE4te und Trichter, ohne Cookies gez\xE4hlt.",value:Ge(s.visitors_7d),unit:"Besucher \xB7 7 Tage",viz:'<div class="spk" style="height:40px"></div>',foot:`${Ge(s.views_7d)} Seitenaufrufe ${nr(s.views_7d,s.views_prev_7d)}`})}`+rr({href:"#website/blog",icon:"news",title:"Blog",desc:"Redaktionsplan, Artikel bearbeiten, SEO pr\xFCfen. T\xE4glich um 07:30 Uhr online.",value:Ge(s.posts_scheduled),unit:"geplant",viz:Zi(r.length?o/r.length:0),foot:s.next_post?`N\xE4chster: ${Q($i(s.next_post.publish_at))}`:"Kein Artikel geplant"})+`</div><div class="hub-more">${ca("Meistbesuchte Seiten \xB7 30 Tage","rating",d.length?`<div class="rows">${d.map(c=>`<div class="row"><span>${Q(c.path)}</span><span>${Ge(c.views)}</span><div class="bar"><i style="width:${c.views/l*100}%"></i></div></div>`).join("")}</div>`:Ut("Noch keine Seitenaufrufe."),`<a class="t-go" href="#website/besucher" aria-label="Besucher \xF6ffnen">${ke("arrow")}</a>`)}`+ca("Zuletzt ver\xF6ffentlicht","report",bd(e.activity,["post"])||Ut("Noch kein Artikel online."),`<a class="t-go" href="#website/blog" aria-label="Blog \xF6ffnen">${ke("arrow")}</a>`)+"</div>",Yo(Z(".spk",Be),(t.series||[]).slice(-30).map(c=>c.visitors),7)}async function NM(){Be.innerHTML=bs("Kunden \xB7 Anfragen und Checks","Kunden","Checks und Nachrichten")+'<div class="ld">Daten werden geladen \u2026</div>';let n,e;try{[n,e]=await Promise.all([tt("overview"),tt("messages")])}catch(r){Be.querySelector(".ld").outerHTML=`<section class="t">${On(r)}</section>`;return}if(Ot!=="kunden")return;let t=n.kpi;wo(t);let i=e.messages||[],s=i[0];Be.innerHTML=bs("Kunden \xB7 Anfragen und Checks","Kunden","Checks und Nachrichten",`<a class="btn btn--w" href="../#check" target="_blank" rel="noopener">${an("rating","gi")}Schnell-Check \xF6ffnen</a>`)+`<div class="hubs">${rr({href:"#kunden/checks",icon:"rating",title:"Checks & Leads",desc:"Jeder Schnell-Check auf noxsecure.com, mit Note und E-Mail, falls angegeben.",value:Ge(t.checks_7d),unit:"Checks \xB7 7 Tage",viz:Zi(t.checks_7d?t.leads_7d/t.checks_7d:0),foot:`${Ge(t.leads_7d)} Leads ${nr(t.leads_7d,t.leads_prev_7d)}`})}`+rr({href:"#kunden/nachrichten",icon:"mail",title:"Nachrichten",desc:"Anfragen aus dem Kontaktformular, direkt per E-Mail beantworten.",value:Ge(i.length),unit:i.length===1?"Nachricht":"Nachrichten",foot:s?`Letzte ${_s(s.created_at)}`:"Noch keine Nachricht"})+`</div><div class="hub-more">${ca("Zuletzt","flag",bd(n.activity,["check","lead"])||Ut("Noch keine Checks."),`<a class="t-go" href="#kunden/checks" aria-label="Checks \xF6ffnen">${ke("arrow")}</a>`)}`+ca("Neueste Nachrichten","mail",bd(n.activity,["message"])||Ut("Keine Nachrichten."),`<a class="t-go" href="#kunden/nachrichten" aria-label="Nachrichten \xF6ffnen">${ke("arrow")}</a>`)+"</div>"}async function FM(){Be.innerHTML=bs("Team \xB7 Zugang und Karriere","Team","Mitglieder und Bewerbungen")+'<div class="ld">Daten werden geladen \u2026</div>';let n,e,t;try{[n,e,t]=await Promise.all([tt("overview"),tt("team"),tt("applications")])}catch(a){Be.querySelector(".ld").outerHTML=`<section class="t">${On(a)}</section>`;return}if(Ot!=="team")return;let i=n.kpi;wo(i);let s=e.members||[],r=t.applications||[];Be.innerHTML=bs("Team \xB7 Zugang und Karriere","Team","Mitglieder und Bewerbungen",It?.owner?`<a class="btn btn--p" href="#team/mitglieder" data-metal>${ke("plus")}Person eintragen</a>`:"")+`<div class="hubs">${rr({href:"#team/mitglieder",icon:"users",title:"Mitglieder",desc:"Wer eingetragen ist, meldet sich mit der E-Mail an und kommt direkt ins Dashboard.",value:Ge(s.length),unit:s.length===1?"Person":"Personen",viz:`<div class="avs">${s.slice(0,8).map(a=>sr(a)).join("")}</div>`,foot:It?.owner?"Du verwaltest das Team":"Verwaltet vom Gr\xFCnder"})}`+rr({href:"#team/bewerbungen",icon:"cap",title:"Bewerbungen",desc:"Bewerbungen aus der Karriere-Seite, mit Unterlagen und Status.",value:Ge(i.applications_new),unit:"neu",foot:`${Ge(r.length)} insgesamt`})+`</div><div class="hub-more">${ca("Mitglieder","users",s.length?`<div class="feed">${s.map(a=>`<div class="ev">${sr(a)}<div><b>${Q(a.name)}</b><span>${Q(a.function||"\u2013")}</span></div><time>${a.last_login?_s(a.last_login):"noch nie"}</time></div>`).join("")}</div>`:Ut("Noch niemand eingetragen."),`<a class="t-go" href="#team/mitglieder" aria-label="Mitglieder \xF6ffnen">${ke("arrow")}</a>`)}`+ca("Neueste Bewerbungen","cap",bd(n.activity,["application"])||Ut("Keine Bewerbungen."),`<a class="t-go" href="#team/bewerbungen" aria-label="Bewerbungen \xF6ffnen">${ke("arrow")}</a>`)+"</div>"}var nf=["Gr\xFCnder","Security Engineer","Frontend-Entwicklung","Partner und Vertrieb"];async function vd(){Be.innerHTML=bn("Team \xB7 Zugang zum Dashboard","Mitglieder")+'<div class="ld">Mitglieder werden geladen \u2026</div>';let n;try{n=await tt("team")}catch(c){Be.querySelector(".ld").outerHTML=`<section class="t">${On(c)}</section>`;return}if(Ot!=="team/mitglieder")return;let e=n.members||[],t=!!It?.owner,i=(c="")=>{let h=!c||nf.includes(c);return`<label>Funktion<select name="fn" required>${c?"":'<option value="" selected disabled>Funktion w\xE4hlen</option>'}${nf.map(f=>`<option ${f===c?"selected":""}>${f}</option>`).join("")}<option value="__" ${h?"":"selected"}>Anderes \u2026</option></select></label><label class="fn-other" ${h?"hidden":""}>Andere Funktion<input name="fn_other" maxlength="60" value="${h?"":Q(c)}" placeholder="z. B. Buchhaltung"></label>`};if(Be.innerHTML=bn("Team \xB7 Zugang zum Dashboard","Mitglieder",`<span class="chipd">${an("users","gi")}${Ge(e.length)} ${e.length===1?"Person":"Personen"}</span>`)+`<p class="lead-t">Eingetragene Personen k\xF6nnen sich mit ihrer E-Mail anmelden und kommen direkt ins Dashboard.${t?"":" Personen eintragen und entfernen kann nur der Gr\xFCnder."}</p><div class="mem-g"><section class="t">${e.length?`<div class="scroll"><table class="tbl mtbl"><thead><tr><th>Name</th><th>E-Mail</th><th>Funktion</th><th>Seit</th><th>Letzte Anmeldung</th>${t?"<th></th>":""}</tr></thead><tbody>${e.map(c=>`<tr><td class="w"><span class="nm">${sr(c,"av-m")}${Q(c.name)}${c.owner?' <span class="tag">Inhaber</span>':""}</span></td><td data-l="E-Mail">${Q(c.email)}</td><td data-l="Funktion">${Q(c.function||"\u2013")}</td><td data-l="Seit" style="white-space:nowrap">${c.created_at?_d(c.created_at):"\u2013"}</td><td data-l="Letzte Anmeldung" style="white-space:nowrap">${c.last_login?_s(c.last_login):"noch nie"}</td>${t?`<td class="r" style="white-space:nowrap"><button class="ib" data-photo="${Q(c.email)}" title="Bild \xE4ndern" aria-label="Bild von ${Q(c.name)} \xE4ndern">${ke("img")}</button><button class="ib" data-edit="${Q(c.email)}" title="Bearbeiten" aria-label="${Q(c.name)} bearbeiten">${ke("pen")}</button>${c.owner?"":`<button class="ib ib-d" data-rm="${Q(c.email)}" title="Entfernen" aria-label="${Q(c.name)} entfernen">${ke("trash")}</button>`}</td>`:""}</tr>`).join("")}</tbody></table></div>`:Ut("Noch niemand eingetragen.")}</section>`+(t?`<section class="t"><header class="t-h"><span class="t-l">${an("users","gi")}<span id="mfT">Person eintragen</span></span></header><form class="form" id="mf" novalidate><label>Name<input name="name" maxlength="80" required autocomplete="off" placeholder="Vorname Nachname"></label><label>E-Mail<input name="email" type="email" maxlength="200" required autocomplete="off" placeholder="name@noxsecure.com"></label>${i()}<p class="form-msg" hidden></p><div class="acts"><button class="btn btn--p" type="submit" data-metal>Eintragen</button><button class="btn btn--g" type="button" id="mfX" hidden>Abbrechen</button></div></form></section>`:"")+"</div>",!t)return;let s=document.createElement("input");s.type="file",s.accept="image/jpeg,image/png,image/webp",s.hidden=!0,Be.appendChild(s);let r="";Be.querySelectorAll("[data-photo]").forEach(c=>c.onclick=()=>{r=c.dataset.photo,s.value="",s.click()}),s.onchange=async()=>{let c=s.files?.[0];if(!c||!r)return;if(!/^image\/(jpeg|png|webp)$/.test(c.type)){Ft("Bitte ein JPG, PNG oder WebP w\xE4hlen");return}if(c.size>5*1024*1024){Ft("Das Bild ist gr\xF6sser als 5 MB");return}let h=await new Promise((f,m)=>{let v=new FileReader;v.onload=()=>f(String(v.result).split(",")[1]||""),v.onerror=m,v.readAsDataURL(c)});try{await tt("team_photo",{email:r,content_type:c.type,base64:h,filename:c.name}),Ft("Bild gespeichert"),r===It?.email&&(It=await tt("whoami"),w0()),vd()}catch(f){Ft(f.code==="forbidden"?"Nur der Gr\xFCnder darf Bilder \xE4ndern":"Hochladen hat nicht geklappt")}};let a=Z("#mf"),o=(c,h)=>{let f=Z(".form-msg",a);f.textContent=c,f.hidden=!c,f.classList.toggle("bad",!!h)};(()=>{let c=a.fn,h=Z(".fn-other",a);c.onchange=()=>{h.hidden=c.value!=="__",h.hidden||a.fn_other.focus()}})();let l=()=>{a.reset(),a.fn.value="",a.email.readOnly=!1,Z("#mfT").textContent="Person eintragen",Z("button[type=submit]",a).textContent="Eintragen",Z("#mfX").hidden=!0,Z(".fn-other",a).hidden=!0,o("")};Z("#mfX").onclick=l,Be.querySelectorAll("[data-edit]").forEach(c=>c.onclick=()=>{let h=e.find(m=>m.email===c.dataset.edit);if(!h)return;a.name.value=h.name,a.email.value=h.email,a.email.readOnly=!0;let f=nf.includes(h.function);a.fn.value=f?h.function:"__",Z(".fn-other",a).hidden=f,a.fn_other.value=f?"":h.function||"",Z("#mfT").textContent=`${h.name} bearbeiten`,Z("button[type=submit]",a).textContent="Speichern",Z("#mfX").hidden=!1,o(""),a.name.focus(),a.scrollIntoView({block:"nearest",behavior:"smooth"})}),Be.querySelectorAll("[data-rm]").forEach(c=>c.onclick=async()=>{if(!c.dataset.sure){c.dataset.sure="1",c.classList.add("sure"),c.title="Nochmals klicken zum Entfernen",Ft("Nochmals klicken, um die Person zu entfernen"),setTimeout(()=>{c.isConnected&&(delete c.dataset.sure,c.classList.remove("sure"),c.title="Entfernen")},4e3);return}try{await tt("team_remove",{email:c.dataset.rm}),Ft("Entfernt"),vd()}catch(h){Ft(h.code==="forbidden"?"Nur der Gr\xFCnder darf Personen entfernen":"Entfernen hat nicht geklappt")}}),a.addEventListener("submit",async c=>{c.preventDefault();let h=a.name.value.trim(),f=a.email.value.trim().toLowerCase(),m=a.fn.value==="__"?a.fn_other.value.trim():a.fn.value;if(h.length<2){o("Bitte einen Namen eingeben.",!0),a.name.focus();return}if(!/^\S+@\S+\.\S+$/.test(f)){o("Bitte eine g\xFCltige E-Mail-Adresse eingeben.",!0),a.email.focus();return}if(!m){o("Bitte eine Funktion angeben.",!0),(a.fn.value==="__"?a.fn_other:a.fn).focus();return}let v=Z("button[type=submit]",a);v.disabled=!0;try{await tt("team_save",{email:f,name:h,function:m}),Ft(a.email.readOnly?"Gespeichert":`${h} ist eingetragen`),vd()}catch(g){o(g.code==="forbidden"?"Nur der Gr\xFCnder darf Personen eintragen.":g.code==="invalid"?"Diese Angaben passen nicht. Bitte pr\xFCfen.":"Speichern hat nicht geklappt. Bitte nochmals versuchen.",!0),v.disabled=!1}})}var UM="Nox Security \xB7 H\xF6libachstrasse 122b \xB7 8912 Obfelden \xB7 Schweiz",g0=(n,e)=>`<div class="sig"><div class="sig-g">Freundliche Gr\xFCsse</div><b class="sig-n">${Q(n||"Name")}</b><span class="sig-f">${Q(e||"Funktion")}</span><i class="sig-r"></i><div class="sig-b"><div><span class="sig-l">${Hd}<b>Nox Security</b></span><small>Der Blick von aussen</small></div><span class="sig-w">noxsecure.com</span></div><div class="sig-a">${UM}</div></div>`,aa=(n,e,t,i,s)=>`<section class="set-row" id="${n}"><div class="set-l"><span class="set-ic">${an(e,"gi")}</span><h2>${t}</h2><p>${i}</p></div><div class="set-c">${s}</div></section>`,sf=(n,e,t,i)=>`<label class="sw"><input type="checkbox" name="${n}" ${i?"checked":""}><span class="sw-t" aria-hidden="true"><i></i></span><span class="sw-x"><b>${e}</b><small>${t}</small></span></label>`;async function OM(){let n=It||{},e=n.prefs||{},t=n.signature||{},i=t.name||n.name||"",s=t.function||n.function||"";Be.innerHTML=bn("Konto, Benachrichtigungen und Sicherheit","Einstellungen",`<span class="chipd">${an("lock","gi")}${n.owner?"Inhaber":"Mitglied"}</span>`)+`<nav class="set-ix" aria-label="Abschnitte">${[["s-profil","Profil"],["s-demo","Demo-Modus"],["s-look","Darstellung"],["s-mail","Benachrichtigungen"],["s-sig","Signatur"],["s-sec","Sicherheit"]].map(([l,c])=>`<a href="#einstellungen" data-jump="${l}">${c}</a>`).join("")}</nav><div class="set">`+aa("s-profil","users","Profil",`So erscheinen Sie im Dashboard und in der Mitgliederliste.${n.owner?" Name und Funktion \xE4ndern Sie unter Mitglieder.":" \xC4ndern kann das der Gr\xFCnder unter Mitglieder."}`,`<div class="prof">${sr(n,"av-xl")}<div class="kv"><span>Name</span><b>${Q(n.name||"\u2013")}</b><span>Funktion</span><b>${Q(n.function||"\u2013")}</b><span>E-Mail</span><b>${Q(n.email||"\u2013")}</b><span>Rolle</span><b>${n.owner?"Inhaber, verwaltet das Team":"Mitglied"}</b></div></div><div class="acts"><a class="btn btn--w btn--s" href="#team/mitglieder">${an("users","gi")}Zu den Mitgliedern</a></div>`)+aa("s-demo","eye","Demo-Modus","Zeigt in jedem Bereich Beispieldaten: Besucher, Checks, Nachrichten, Blog, Kunden, Finanzen, Dokumente, Team. Ihre echten Daten bleiben unber\xFChrt, und was Sie im Demo-Modus anlegen oder \xE4ndern, wird nicht gespeichert. Gilt nur in diesem Browser.",Yi?'<p class="note">Sie sehen gerade den offenen Vorschau-Link. Er zeigt immer Beispieldaten.</p><div class="acts"><a class="btn btn--w btn--s" href="./">Echtes Dashboard \xF6ffnen</a></div>':`<form class="sws" id="demoSw">${sf("demo","Beispieldaten anzeigen",vr?"Aktiv. Ausschalten zeigt wieder Ihre echten Daten.":"Aus. Sie sehen Ihre echten Daten.",vr)}</form>`)+aa("s-look","layers","Darstellung","Farben f\xFCr Kennzahlen, Diagramme und Status. Das Grundger\xFCst bleibt schwarz-weiss. Gilt sofort, gespeichert in diesem Browser.",`<div class="look">${_f()}</div>`)+aa("s-mail","bell","Benachrichtigungen",`Mails gehen an ${Q(n.email||"Ihre Login-Adresse")}. \xC4nderungen gelten sofort.`,`<form class="sws" id="prefs">${sf("notify_messages","Neue Nachricht","Wenn jemand das Kontaktformular sendet.",e.notify_messages!==!1)}${sf("notify_applications","Neue Bewerbung","Wenn eine Bewerbung \xFCber die Karriere-Seite eingeht.",e.notify_applications!==!1)}</form>`)+aa("s-sig","mail","Signatur f\xFCr Antworten","Steht unter jeder Antwort, die Sie aus dem Dashboard senden. Absender ist immer team@noxsecure.com, Antworten der Kunden kommen an Ihre Login-Adresse.",`<form class="form sigf" id="sigf" novalidate><div class="two-f"><label>Name<input name="name" maxlength="80" value="${Q(i)}" required></label><label>Funktion<input name="function" maxlength="80" value="${Q(s)}" required></label></div><div class="sig-wrap"><span class="note">Vorschau</span><div id="sigPv">${g0(i,s)}</div></div><p class="form-msg" hidden></p><div class="acts"><button class="btn btn--p" type="submit" data-metal>Signatur speichern</button></div></form>`)+aa("s-sec","lock","Sicherheit","Die Anmeldung gilt 30 Tage pro Ger\xE4t. Ist ein Ger\xE4t verloren oder fremd, melden Sie hier alle Ger\xE4te auf einmal ab.",`<div class="sec-l"><div class="sec-i"><div><b>Dieses Ger\xE4t</b><small>Abmelden und zur\xFCck zur Website.</small></div><button class="btn btn--g btn--s" id="logout">${ke("out")}Abmelden</button></div><div class="sec-i"><div><b>Alle Ger\xE4te</b><small>Beendet jede Sitzung mit ${Q(n.email||"dieser Adresse")}, auch diese.</small></div><button class="btn btn--w btn--s btn--d" id="logoutAll">${ke("x")}Alle Ger\xE4te abmelden</button></div><div class="sec-i"><div><b>Website</b><small>noxsecure.com in diesem Fenster \xF6ffnen.</small></div><a class="btn btn--w btn--s" href="../">${an("globe","gi")}Zur Website</a></div></div>`)+"</div>",yf(Be),Z("#demoSw")?.addEventListener("change",l=>{$d(l.target.checked),location.hash="einstellungen",location.reload()}),ir("[data-jump]",Be).forEach(l=>l.onclick=c=>{c.preventDefault(),Z("#"+l.dataset.jump)?.scrollIntoView({behavior:"smooth",block:"start"})}),Z("#logout").onclick=LM;let r=Z("#logoutAll");r.onclick=async()=>{if(!r.dataset.sure){r.dataset.sure="1",r.classList.add("sure"),r.innerHTML=`${ke("x")}Wirklich alle abmelden?`,setTimeout(()=>{r.isConnected&&r.dataset.sure&&(delete r.dataset.sure,r.classList.remove("sure"),r.innerHTML=`${ke("x")}Alle Ger\xE4te abmelden`)},4e3);return}r.disabled=!0;try{await tt("logout_all");try{localStorage.removeItem("nox-session")}catch{}location.href="../#login"}catch{r.disabled=!1,Ft("Das hat nicht geklappt")}};let a=Z("#prefs");a.addEventListener("change",async l=>{let c=l.target;if(!c.name)return;let h={notify_messages:a.notify_messages.checked,notify_applications:a.notify_applications.checked};try{await tt("me_save",{prefs:h}),It={...It,prefs:h},Ft(c.checked?"Benachrichtigung an":"Benachrichtigung aus")}catch{c.checked=!c.checked,Ft("Speichern hat nicht geklappt")}});let o=Z("#sigf"),d=(l,c)=>{let h=Z(".form-msg",o);h.textContent=l,h.hidden=!l,h.classList.toggle("bad",!!c)};o.addEventListener("input",()=>{Z("#sigPv").innerHTML=g0(o.name.value.trim(),o.function.value.trim()),d("")}),o.addEventListener("submit",async l=>{l.preventDefault();let c={name:o.name.value.trim(),function:o.function.value.trim()};if(!c.name||!c.function){d("Bitte Name und Funktion ausf\xFCllen.",!0);return}let h=Z("button[type=submit]",o);h.disabled=!0;try{await tt("me_save",{signature:c}),It={...It,signature:c},Ft("Signatur gespeichert")}catch{d("Speichern hat nicht geklappt. Bitte nochmals versuchen.",!0)}h.disabled=!1})}var xn=null;async function _0(){Be.innerHTML=bn(`Live \xB7 ${IM()}`,"\xDCbersicht",`<div class="seg" id="ovr"><button data-d="7" class="on">7 Tage</button><button data-d="30">30 Tage</button><button data-d="90">90 Tage</button></div><span class="chipd">${ke("cal")}<span id="ovRange"></span></span>`)+'<div class="g" id="ov"><div class="c3 col" id="ovL"></div><div class="c6" id="ovG"></div><div class="c3 col" id="ovR"></div><div class="c8" id="ovC"></div><div class="c4" id="ovA"></div><div class="c4" id="ov1"></div><div class="c4" id="ov2"></div><div class="c4" id="ov3"></div></div>',xn||(xn=document.createElement("section"),xn.className="t gt",xn.innerHTML=`<header class="t-h"><span class="t-l">${yi("globe")}Besucher nach Land</span><span class="live"><i></i>Live</span></header><div class="g-hd"><div class="big" id="gBig">\u2013</div><div class="sub">Seitenaufrufe aus <span id="gN">0</span> L\xE4ndern \xB7 30 Tage</div></div><div class="g-host" data-g="host"></div><div class="g-tip" data-g="tip"></div><div class="g-chip" data-g="chip"></div><div class="g-state" data-g="state">Weltkugel wird geladen \u2026</div><div class="g-leg"><div class="cl" id="gTop"></div><div class="sc">wenige<i></i>viele</div></div>`,c0(xn,{base:"../",full:!0,accent:"#0b0d0e",name:t=>u0(t.id)||t.properties.n,chip:t=>`<span>${Q(t)}</span>`}),new MutationObserver(()=>{xn.dataset.state==="nogl"&&(Z("[data-g=state]",xn).textContent="Die Weltkugel braucht WebGL. In diesem Browser ist es ausgeschaltet.")}).observe(xn,{attributes:!0,attributeFilter:["data-state"]})),Z("#ovG").appendChild(xn);let n=7,e=async()=>{let t=new Date;t.setDate(t.getDate()-n+1),Z("#ovRange").textContent=`${t.toLocaleDateString("de-CH",{day:"numeric",month:"short"})} \u2013 ${new Date().toLocaleDateString("de-CH",{day:"numeric",month:"short"})}`;let i,s;try{[i,s]=await Promise.all([tt("overview"),tt("traffic",{days:Math.max(n*2,30)})])}catch(S){Z("#ovL").innerHTML=`<section class="t">${On(S)}</section>`;return}if(Ot!=="uebersicht")return;let r=i.kpi;wo(r);let a=s.series||[],o=a.slice(-n),d=a.slice(-2*n,-n),l=(S,R)=>S.reduce((L,y)=>L+(y[R]||0),0),c=n===7?r.views_7d:l(o,"views"),h=n===7?r.views_prev_7d:l(d,"views"),f=n===7?r.visitors_7d:l(o,"visitors"),m=n===7?r.visitors_prev_7d:l(d,"visitors"),v=r.checks_7d?r.leads_7d/r.checks_7d*100:0;Z("#ovL").innerHTML=Tn("Besucher heute","user",`<div class="big">${Ge(r.visitors_today)}</div><div class="spk" style="height:46px;margin-top:18px"></div><div class="pair"><div><b>${Ge(r.views_today)}</b><span>Seitenaufrufe heute</span></div><div><b>${nr(f,m)}</b><span>Besucher gg\xFC. Vorperiode</span></div></div>`,{go:"website/besucher"})+Tn(`Seitenaufrufe \xB7 ${n} Tage`,"eye",`<div class="big">${Ge(c)}</div><div class="spk2" style="height:46px;margin-top:18px"></div><div class="pair"><div><b>${Ge(f)}</b><span>Besucher</span></div><div><b>${nr(c,h)}</b><span>gg\xFC. Vorperiode</span></div></div>`,{go:"website/besucher"}),Yo(Z(".spk",Z("#ovL")),a.slice(-30).map(S=>S.visitors),1),Yo(Z(".spk2",Z("#ovL")),a.slice(-30).map(S=>S.views),Math.min(n,30)),Z("#ovR").innerHTML=Tn("Schnell-Checks \xB7 7 Tage","shield",`<div class="big">${Ge(r.checks_7d)}</div><div style="margin-top:22px">${Zi(r.checks_7d?r.leads_7d/r.checks_7d:0)}</div><div class="sub" style="margin-top:6px">Anteil mit E-Mail</div><div class="pair"><div><b>${Ge(r.leads_7d)}</b><span>davon Leads</span></div><div><b>${nr(r.checks_7d,r.checks_prev_7d)}</b><span>gg\xFC. Vorwoche</span></div></div>`,{go:"kunden/checks"})+Tn("Lead-Quote \xB7 7 Tage","bolt",`<div class="gaugeh"><div><b>${Ge(r.checks_7d)}</b><span>Checks</span></div><div><b>${Ge(r.leads_7d)}</b><span>Leads</span></div></div><div class="gauge">${np(v/100)}<div class="gv"><div class="big">${zi(v)}<sup>%</sup></div></div></div><div class="pair" style="padding-top:10px"><div><span>Leads gg\xFC. Vorwoche</span></div><div>${nr(r.leads_7d,r.leads_prev_7d)}</div></div>`,{go:"kunden/checks"});let g=(i.countries||[]).filter(S=>S.country),u=g.reduce((S,R)=>S+R.views,0),p=Math.max(1,...g.map(S=>S.views));Z("#gBig",xn).textContent=Ge(u),Z("#gN",xn).textContent=g.length,Z("#gTop",xn).innerHTML=g.length?g.slice(0,4).map(S=>`<div><span>${Q(u0(S.country))}</span><em>${zi(S.views/u*100,0)} %</em></div>`).join(""):"<div><em>Noch keine Besucher erfasst</em></div>";let _=new Map(g.map(S=>[S.country,Math.sqrt(S.views/p)]));xn.__globe?xn.__globe.setMarks(_):xn.__pendingMarks=_,Z("#ovC").innerHTML=`<section class="t"><header class="t-h"><span class="t-l">${yi("bars")}Seitenaufrufe und Besucher \xB7 30 Tage</span><a class="t-go" href="#website/besucher" aria-label="Webseite \xF6ffnen">${ke("arrow")}</a></header><div class="chead"><div><div class="big">${Ge(l(a.slice(-30),"views"))}</div><div class="sub" style="margin-top:6px">Seitenaufrufe in 30 Tagen \xB7 die letzten 7 Tage dunkel</div></div><div class="legend"><span><i></i>Seitenaufrufe</span><span><i class="o"></i>Besucher (Linie)</span></div></div><div id="ovChart" style="margin-top:18px"></div></section>`,a.length?Xo(Z("#ovChart"),a.slice(-30),{hi:7,h:300}):Z("#ovChart").innerHTML=Ut("Noch keine Seitenaufrufe.","Sobald jemand die Website besucht, erscheint hier der Verlauf.");let b={check:"shield",lead:"bolt",message:"mail",application:"cap",post:"doc"},x=i.activity||[];Z("#ovA").innerHTML=`<section class="t" style="height:100%"><header class="t-h"><span class="t-l">${yi("bolt")}Live-Aktivit\xE4t</span><span class="live"><i></i>aktualisiert ${new Date().toLocaleTimeString("de-CH",{hour:"2-digit",minute:"2-digit"})}</span></header><div class="feed">${x.length?x.slice(0,8).map(S=>`<div class="ev" data-q="${Q(S.title+" "+S.sub)}"><span class="ic">${ke(b[S.type]||"bolt")}</span><div><b>${Q(S.title)}</b><span>${Q(S.sub)}</span></div><time>${_s(S.at)}</time></div>`).join(""):Ut("Noch nichts passiert.","Checks, Leads, Nachrichten und Bewerbungen erscheinen hier, sobald sie eingehen.")}</div></section>`;let T=r.next_post;Z("#ov1").innerHTML=Tn("N\xE4chster Artikel","doc",T?`<div class="mid" style="font-size:22px;line-height:1.2">${Q(T.title)}</div><div class="pair"><div><b>${$i(T.publish_at)}</b><span>geht automatisch online</span></div><div><b>${Ge(r.posts_scheduled)}</b><span>Artikel geplant</span></div></div>`:Ut("Kein Artikel geplant.","Der Wochenauftrag f\xFCllt den Plan jeden Sonntag auf."),{go:"website/blog"}),Z("#ov2").innerHTML=Tn("Nachrichten","mail",`<div class="big">${Ge(r.messages_open)}</div><div class="sub" style="margin-top:8px">${r.messages_open?"Nachrichten im Posteingang":"Keine Nachrichten"}</div>`,{go:"kunden/nachrichten"}),Z("#ov3").innerHTML=Tn("Neue Bewerbungen","cap",`<div class="big">${Ge(r.applications_new)}</div><div class="sub" style="margin-top:8px">${r.applications_new?"warten auf eine Antwort":"Keine neuen Bewerbungen"}</div>`,{go:"team/bewerbungen"})};Z("#ovr").addEventListener("click",t=>{let i=t.target.closest("button");i&&(ir("#ovr button").forEach(s=>s.classList.toggle("on",s===i)),n=+i.dataset.d,e())}),await e()}var gd=[["T",1,"Heute"],["W",7,"7 Tage"],["M",30,"30 Tage"],["Q",90,"90 Tage"],["J",365,"12 Monate"]];async function BM(){Be.innerHTML=bn("Website \xB7 ohne Cookies gez\xE4hlt","Besucher",`<span class="chipd">${ke("cal")}<span id="wRange"></span></span>`)+'<div class="ld">Daten werden geladen \u2026</div>';let n,e;try{[n,e]=await Promise.all([tt("traffic",{days:365}),tt("checks")])}catch(_){Be.querySelector(".ld").outerHTML=`<section class="t">${On(_)}</section>`;return}if(Ot!=="website/besucher")return;let t=n.series||[],i=new Map(t.map(_=>[_.day,{..._,checks:0,leads:0}]));for(let _ of e.checks||[]){let b=la(new Date(_.created_at)),x=i.get(b);x&&(x.checks++,_.lead_email&&x.leads++)}let s=[...i.values()],r={views:["Seitenaufrufe","eye"],visitors:["Besucher","user"],checks:["Schnell-Checks","shield"],leads:["Leads","bolt"]},a={pages:["Seiten","doc"],refs:["Herkunft","link"],devices:["Ger\xE4te","device"],funnel:["Trichter","filter"]},o="views",d=30,l="bars",c=null,h=null,f="",m=(_,b)=>_.reduce((x,T)=>x+(T[b]||0),0);Be.innerHTML=bn("Website \xB7 ohne Cookies gez\xE4hlt","Besucher",`<span class="chipd">${ke("cal")}<span id="wRange"></span></span>`)+'<div class="an"><aside class="side"><div class="seg" id="wMode"><button class="on" data-m="v">Verlauf</button><button data-m="b">Quellen</button></div><div class="mlist" id="wList"></div></aside><div class="ctr" id="wCtr"></div><aside class="figs" id="wFigs"></aside></div><section class="dtab" id="wTab"></section>';let v=()=>{let _=c?"b":"v";ir("#wMode button").forEach(b=>b.classList.toggle("on",b.dataset.m===_)),Z("#wList").innerHTML=`<h4>Verkehr</h4>${["views","visitors"].map(b=>`<button data-k="${b}" class="${!c&&o===b?"on":""}">${r[b][0]}</button>`).join("")}<hr><h4>Wirkung</h4>${["checks","leads"].map(b=>`<button data-k="${b}" class="${!c&&o===b?"on":""}">${r[b][0]}</button>`).join("")}<hr><h4>Aufschl\xFCsselung</h4>${Object.keys(a).map(b=>`<button data-b="${b}" class="${c===b?"on":""}">${a[b][0]}</button>`).join("")}`},g=()=>{let _=new Date;_.setDate(_.getDate()-d+1),Z("#wRange").textContent=d===1?"Heute":`${_.toLocaleDateString("de-CH",{day:"numeric",month:"short",year:d>90?"numeric":void 0})} \u2013 heute`},u=()=>{let _=(x,T=0)=>s.slice(s.length-x-T,s.length-T),b=[["Heute",1],["Letzte 7 Tage",7],["Letzte 30 Tage",30],["Letzte 90 Tage",90]];Z("#wFigs").innerHTML=b.map(([x,T])=>{let S=m(_(T),o),R=m(_(T,T),o);return`<div class="fig"><span>${x}</span><div class="mid">${Ge(S)} ${nr(S,R)}</div></div>`}).join("")+`<div class="fig"><span>${r[o][0]} pro Tag (30 T.)</span><div class="mid">${zi(m(_(30),o)/30,1)}</div></div>`},p=async()=>{if(g(),c){if(f!==`${c}:${d}`)try{h=await tt("traffic",{days:Math.max(d,1)}),f=`${c}:${d}`}catch(S){Z("#wCtr").innerHTML=On(S);return}let _=c==="pages"?(h.pages||[]).map(S=>[S.path,S.views]):c==="refs"?(h.refs||[]).map(S=>[S.host||"Direkt",S.views]):c==="devices"?(h.devices||[]).map(S=>[{desktop:"Computer",mobile:"Handy",tablet:"Tablet"}[S.device]||S.device,S.views]):null,b=_?_.reduce((S,R)=>S+R[1],0):0,x=_?Math.max(1,..._.map(S=>S[1])):1,T;if(c==="funnel"){let S=h.funnel||{visitors:0,checks:0,leads:0},R=[["Besucher",S.visitors,""],["Schnell-Check",S.checks,S.visitors?`${zi(S.checks/S.visitors*100)} % der Besucher`:""],["Lead (E-Mail)",S.leads,S.checks?`${zi(S.leads/S.checks*100)} % der Checks`:""]];T=S.visitors?`<div class="fun" style="margin-top:8px">${R.map(([L,y,w])=>`<div class="st"><div>${L}<small>${w}</small></div><div class="b"><i style="width:${y/Math.max(1,S.visitors)*100}%"></i></div><em>${Ge(y)}</em></div>`).join("")}</div>`:Ut("Noch keine Daten.","Der Trichter f\xFCllt sich mit den ersten Besuchen.")}else T=_&&_.length?`<div class="rows">${_.map(([S,R])=>`<div class="row" data-q="${Q(S)}"><span>${Q(S)}</span><span>${Ge(R)}<em>${zi(R/b*100,0)} %</em></span><div class="bar"><i style="width:${R/x*100}%"></i></div></div>`).join("")}</div>`:Ut("Noch keine Daten in diesem Zeitraum.");Z("#wCtr").innerHTML=`<h2>${a[c][0]}</h2><div class="rule"></div><div class="tools"><span class="sub">${d===1?"Heute":`Letzte ${gd.find(S=>S[1]===d)[2]}`}</span><div class="seg sm" id="wPer">${gd.map(([S,R])=>`<button data-p="${R}" class="${R===d?"on":""}" title="${gd.find(L=>L[1]===R)[2]}">${S}</button>`).join("")}</div></div>${T}`,Z("#wTab").innerHTML="",Z("#wTab").hidden=!0}else{let _=s.slice(-Math.max(d,7));Z("#wCtr").innerHTML=`<h2>${r[o][0]}</h2><div class="rule"></div><div class="tools"><div class="ibs"><button class="ib ${l==="bars"?"on":""}" data-t="bars" title="Balken" aria-label="Balken">${ke("bars")}</button><button class="ib ${l==="line"?"on":""}" data-t="line" title="Linie" aria-label="Linie">${ke("line")}</button></div><div class="seg sm" id="wPer">${gd.map(([y,w,A])=>`<button data-p="${w}" class="${w===d?"on":""}" title="${A}">${y}</button>`).join("")}</div></div><div id="wChart"></div><div class="legend" style="margin-top:12px"><span><i></i>${r[o][0]}</span>${o==="views"?'<span><i class="o"></i>Besucher</span>':o==="checks"?'<span><i class="o"></i>Leads</span>':""}<span><i class="l"></i>fr\xFChere Tage</span></div>`;let b=o==="views"?"visitors":o==="checks"?"leads":null;m(_,o)||b&&m(_,b)?Xo(Z("#wChart"),_,{hi:Math.min(7,_.length),h:300,type:l,key:o,line:b,labels:{views:"Seitenaufrufe",visitors:"Besucher",checks:"Checks",leads:"Leads"}}):Z("#wChart").innerHTML=`<div style="height:300px;display:grid;place-items:center">${Ut("Noch keine Daten in diesem Zeitraum.","Der Z\xE4hler l\xE4uft seit dem Start des Dashboards.")}</div>`;let x=Math.max(d,7),T=s.slice(-x),S=Math.max(1,Math.ceil(x/7)),R=[];for(let y=0;y<T.length;y+=S)R.push(T.slice(y,y+S));let L=y=>S===1?new Date(y[0].day+"T00:00:00").toLocaleDateString("de-CH",{weekday:"short",day:"numeric",month:"short"}):`${new Date(y[0].day+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"})} \u2013 ${new Date(y.at(-1).day+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"})}`;Z("#wTab").hidden=!1,Z("#wTab").innerHTML=`<div class="chead"><h3>Diagrammdaten</h3><span class="sub">${S===1?"pro Tag":`je ${S} Tage`}</span></div><div class="rule"></div><div class="scroll"><table class="tbl"><thead><tr><th></th>${R.map(y=>`<th class="r">${L(y)}</th>`).join("")}</tr></thead><tbody>${Object.keys(r).map(y=>`<tr><td class="w">${r[y][0]}</td>${R.map(w=>`<td class="r">${Ge(m(w,y))}</td>`).join("")}</tr>`).join("")}<tr><td class="w">Lead-Quote</td>${R.map(y=>{let w=m(y,"checks");return`<td class="r">${w?zi(m(y,"leads")/w*100)+" %":"\u2013"}</td>`}).join("")}</tr></tbody></table></div>`}u()};Z("#wMode").addEventListener("click",_=>{let b=_.target.closest("button");b&&(c=b.dataset.m==="b"?c||"pages":null,v(),p())}),Z("#wList").addEventListener("click",_=>{let b=_.target.closest("button");b&&(b.dataset.k?(o=b.dataset.k,c=null):c=b.dataset.b,v(),p())}),Z("#wCtr").addEventListener("click",_=>{let b=_.target.closest("[data-p]"),x=_.target.closest("[data-t]");b&&(d=+b.dataset.p,p()),x&&(l=x.dataset.t,p())}),v(),p()}var v0=n=>n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70),y0=n=>(n||"").replace(/[#>*_`\[\]()!-]/g," ").split(/\s+/).filter(Boolean).length;function zM(n){let e=s=>Q(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/`(.+?)`/g,"<code>$1</code>").replace(/\[(.+?)\]\((.+?)\)/g,(r,a,o)=>`<a href="${/^(https?:|\/|#)/.test(o.replace(/&amp;/g,"&"))?o:"#"}" target="_blank" rel="noopener">${a}</a>`),t=[],i=null;for(let s of(n||"").split(/\n/)){let r=s.trimEnd(),a=r.match(/^\s*(?:[-*]|\d+\.)\s+(.*)/);if(a){let d=/^\s*\d+\./.test(r)?"ol":"ul";(!i||i.t!==d)&&(i&&t.push(`</${i.t}>`),i={t:d},t.push(`<${d}>`)),t.push(`<li>${e(a[1])}</li>`);continue}i&&(t.push(`</${i.t}>`),i=null);let o=r.match(/^(#{1,3})\s+(.*)/);o?t.push(`<h${o[1].length}>${e(o[2])}</h${o[1].length}>`):r.trim()&&t.push(`<p>${e(r)}</p>`)}return i&&t.push(`</${i.t}>`),t.join("")}function $M(n){let e=((n.keywords||[])[0]||"").toLowerCase().trim(),t=n.body_md||"",i=(n.title||"").toLowerCase(),s=[...t.matchAll(/^#{2,3}\s+(.*)$/gm)].map(l=>l[1].toLowerCase()),r=(t.split(/\n\s*\n/).find(l=>l.trim()&&!/^#/.test(l.trim()))||"").toLowerCase(),a=y0(t),o=(n.title||"").length,d=(n.description||"").length;return[[o>=30&&o<=60,`Titel 30\u201360 Zeichen (${o})`],[d>=120&&d<=160,`Beschreibung 120\u2013160 Zeichen (${d})`],[!!e,"Hauptkeyword gesetzt"],[!!e&&i.includes(e),"Keyword im Titel"],[!!e&&s.some(l=>l.includes(e)),"Keyword in einer Zwischen\xFCberschrift"],[!!e&&r.includes(e),"Keyword im ersten Absatz"],[s.length>=2,`Mindestens zwei Zwischen\xFCberschriften (${s.length})`],[a>=800,`Mindestens 800 W\xF6rter (${a})`],[!!n.image_url&&!!(n.image_alt||"").trim(),"Bild mit Alt-Text"],[/\]\((\/|#|https?:\/\/(www\.)?noxsecure\.com)/.test(t),"Interner Link zu noxsecure.com"],[!!n.slug&&n.slug.length<=60&&/^[a-z0-9-]+$/.test(n.slug),"Kurzer, sauberer Slug"]]}var HM=n=>{let e=(n.title||"").length,t=(n.description||"").length,i=[e>=30&&e<=60,t>=120&&t<=160,!!n.image_url&&!!n.image_alt,!!(n.keywords||[]).length,(n.slug||"").length<=60];return i.filter(Boolean).length/i.length},x0=n=>n.status==="paused"?["Pausiert","pa","d"]:n.status==="draft"?["Entwurf","pa","d"]:Date.parse(n.publish_at)<=Date.now()?["Online","pub",""]:["Geplant","","p"];async function VM(){Be.innerHTML=bn("Blog \xB7 t\xE4glich 07:30 Uhr","Blog",`<a class="btn btn--p" href="#website/blog/neu" data-metal>${ke("plus")}Neuer Artikel</a>`)+'<div class="ld">Artikel werden geladen \u2026</div>';let n;try{n=await tt("posts")}catch(u){Be.querySelector(".ld").outerHTML=`<section class="t">${On(u)}</section>`;return}if(Ot!=="website/blog")return;let e=(n.posts||[]).sort((u,p)=>Date.parse(u.publish_at)-Date.parse(p.publish_at)),t=Date.now(),i=e.filter(u=>u.status==="scheduled"&&Date.parse(u.publish_at)>t),s=e.filter(u=>u.status==="scheduled"&&Date.parse(u.publish_at)<=t),r=i[0],a=i.at(-1),o=a?Math.ceil((Date.parse(a.publish_at)-t)/864e5):0,d=new Date;d.setHours(0,0,0,0),d.setDate(d.getDate()-2);let l=14,c=Array.from({length:l},(u,p)=>{let _=new Date(d);return _.setDate(_.getDate()+p),_}),h=u=>Math.floor((Date.parse(u.publish_at)-d.getTime())/864e5),f=e.filter(u=>h(u)>=0&&h(u)<l),m=new Map,v=f.map(u=>{let p=h(u),_=(m.get(p)||0)+1;m.set(p,_);let[b,x]=x0(u);return`<button class="tl-bar ${x}" style="grid-column:${p+1};grid-row:${_}" data-id="${Q(u.id)}" title="${Q(u.title)} \xB7 ${b} \xB7 ${$i(u.publish_at)}"><span>${Q(u.title)}</span></button>`}).join("")+c.map((u,p)=>p>=2&&!m.has(p)?`<a class="tl-bar gap" style="grid-column:${p+1};grid-row:1" href="#website/blog/neu?d=${la(u)}">+ planen</a>`:"").join(""),g=(t-d.getTime())/(l*864e5)*100;Be.innerHTML=bn("Blog \xB7 t\xE4glich 07:30 Uhr","Blog",`<a class="btn btn--p" href="#website/blog/neu" data-metal>${ke("plus")}Neuer Artikel</a>`)+`<div class="g">${Tn("Geplant","cal",`<div class="big">${Ge(i.length)}</div><div class="pair"><div><b>${o?`${o} Tage`:"\u2013"}</b><span>Plan reicht bis</span></div><div><b>${a?_d(a.publish_at):"\u2013"}</b><span>letzter Termin</span></div></div>`,{cls:"c3"})}`+Tn("N\xE4chster Artikel","doc",r?`<div class="mid" style="font-size:20px;line-height:1.25">${Q(r.title)}</div><div class="pair"><div><b>${$i(r.publish_at)}</b><span>automatisch</span></div><div><b>${Q(r.category||"")}</b><span>Kategorie</span></div></div>`:Ut("Nichts geplant.","Der Wochenauftrag f\xFCllt den Plan jeden Sonntag auf."),{cls:"c6"})+Tn("Online","globe",`<div class="big">${Ge(s.length)}</div><div class="pair"><div><b>${Ge(e.filter(u=>u.status!=="scheduled").length)}</b><span>pausiert oder Entwurf</span></div><div><a class="sub" href="../blog/" style="text-decoration:underline">Blog ansehen</a></div></div>`,{cls:"c3"})+`<section class="t c12"><header class="t-h"><span class="t-l">${yi("cal")}Redaktionsplan \xB7 14 Tage</span><div class="legend"><span><i></i>online</span><span><i class="l"></i>geplant</span><span><i class="pa"></i>pausiert</span></div></header><div class="tl-wrap"><div class="tl" style="--n:${l}"><div class="tl-axis">${c.map((u,p)=>`<div class="${p===2?"today":""} ${u.getDay()%6===0?"we":""}"><b>${u.getDate()}</b>${u.toLocaleDateString("de-CH",{weekday:"short",month:p===0||u.getDate()===1?"short":void 0})}</div>`).join("")}</div><div class="tl-body">${v}</div>${g>=0&&g<=100?`<div class="tl-now" style="left:${g}%"></div>`:""}</div></div></section><section class="t c12"><header class="t-h"><span class="t-l">${yi("table")}Alle Artikel</span><span class="sub">${e.length} insgesamt</span></header>${e.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Ver\xF6ffentlichung</th><th>Titel</th><th>Kategorie</th><th>Status</th><th style="width:160px">SEO (Meta)</th><th></th></tr></thead><tbody>${[...e].reverse().map(u=>{let[p,,_]=x0(u),b=HM(u);return`<tr class="cl" data-id="${Q(u.id)}" data-q="${Q(u.title+" "+(u.category||"")+" "+u.slug)}"><td style="white-space:nowrap">${$i(u.publish_at)}</td><td class="w">${Q(u.title)}</td><td>${Q(u.category||"\u2013")}</td><td style="white-space:nowrap"><span class="dot ${_}"></span>${p}</td><td>${Zi(b)}</td><td class="r">${ke("arrow").replace("<svg",'<svg style="width:14px;height:14px;display:inline"')}</td></tr>`}).join("")}</tbody></table></div>`:Ut("Noch keine Artikel.","Lege einen an oder warte auf den Wochenauftrag.")}</section></div>`}async function GM(n,e){Be.innerHTML='<div class="ld">Artikel wird geladen \u2026</div>';let t;if(n==="neu"){let g=e?new Date(e+"T07:30:00"):(()=>{let u=new Date;return u.setDate(u.getDate()+1),u.setHours(7,30,0,0),u})();t={id:null,title:"",slug:"",description:"",keywords:[],category:"E-Mail",body_md:"",image_url:"",image_alt:"",publish_at:g.toISOString(),status:"scheduled"}}else{try{t=(await tt("post",{id:n})).post}catch(g){Be.innerHTML=`<section class="t">${On(g)}</section>`;return}if(!t){Be.innerHTML=`<section class="t">${Ut("Artikel nicht gefunden.")}</section>`;return}}if(!Ot.startsWith("website/blog/"))return;let i=!!t.slug,s=!1,r=new Date(t.publish_at),a=la(r),o=`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`;Be.innerHTML=`<div class="phead" style="padding-bottom:16px"><div><a class="back" href="#website/blog">${ke("left")}Alle Artikel</a><h1 style="font-size:clamp(30px,3.6vw,46px);margin-top:12px" id="eTitle">${Q(t.title)||"Neuer Artikel"}</h1></div><div class="ctrl">${t.id?`<button class="btn btn--w btn--s" id="ePause">${t.status==="paused"?ke("play")+"Fortsetzen":ke("pause")+"Pausieren"}</button><button class="btn btn--w btn--s btn--d" id="eDel">${ke("trash")}L\xF6schen</button>`:""}<button class="btn btn--p" id="eSave" data-metal>Speichern</button></div></div>
  <div class="ed"><form class="t form" id="eForm" novalidate>
    <label><span class="lbl">Titel <span class="cnt" data-c="title"></span></span><input name="title" value="${Q(t.title)}" maxlength="120" required placeholder="Worum geht es, in einem klaren Satz?"></label>
    <div class="two"><label>Slug<input name="slug" value="${Q(t.slug)}" maxlength="80" placeholder="wird aus dem Titel gebildet"></label><label>Kategorie<select name="category">${AM.map(g=>`<option ${g===t.category?"selected":""}>${g}</option>`).join("")}</select></label></div>
    <label><span class="lbl">Beschreibung f\xFCr Google <span class="cnt" data-c="description"></span></span><textarea name="description" rows="2" maxlength="200" placeholder="120 bis 160 Zeichen, mit dem Hauptkeyword">${Q(t.description)}</textarea></label>
    <label>Keywords <span class="note" style="font-weight:400">\xB7 das erste ist das Hauptkeyword, mit Komma trennen</span><input name="keywords" value="${Q((t.keywords||[]).join(", "))}" placeholder="DMARC, E-Mail-Sicherheit, KMU"></label>
    <div class="lbl" style="align-items:center"><span style="font-size:12.5px;font-weight:500">Text (Markdown)</span><div class="seg sm" id="eView"><button type="button" data-v="w" class="on">Schreiben</button><button type="button" data-v="s">Geteilt</button><button type="button" data-v="p">Vorschau</button></div></div>
    <div class="two" id="eBody" style="grid-template-columns:1fr"><textarea class="md" name="body_md" spellcheck="true" placeholder="## Zwischen\xFCberschrift&#10;&#10;Text \u2026">${Q(t.body_md)}</textarea><div class="pv" id="ePv" hidden></div></div>
  </form>
  <aside class="side-col">
    <section class="t"><header class="t-h"><span class="t-l">${yi("cal")}Ver\xF6ffentlichung</span></header><div class="form"><div class="two"><label>Datum<input type="date" id="eDate" value="${a}"></label><label>Uhrzeit<input type="time" id="eTime" value="${o}"></label></div><label>Status<select id="eStatus">${[["scheduled","Geplant (geht automatisch online)"],["paused","Pausiert"],["draft","Entwurf"]].map(([g,u])=>`<option value="${g}" ${t.status===g?"selected":""}>${u}</option>`).join("")}</select></label><p class="note" id="eWhen"></p></div></section>
    <section class="t"><header class="t-h"><span class="t-l">${yi("img")}Titelbild</span></header><label class="img-drop" id="eDrop">${t.image_url?`<img src="${Q(t.image_url)}" alt="">`:"<span>Bild hierher ziehen oder klicken<br>JPG, PNG oder WebP, max. 5 MB, 16:9</span>"}<input type="file" accept="image/jpeg,image/png,image/webp"></label><div class="form" style="margin-top:12px"><label>Alt-Text<input id="eAlt" value="${Q(t.image_alt)}" placeholder="Was ist auf dem Bild zu sehen?"></label></div></section>
    <section class="t"><header class="t-h"><span class="t-l">${yi("search")}SEO-Check</span><b id="eScore" style="font-weight:500"></b></header><div id="eTick"></div><div class="seo" id="eSeo" style="margin-top:10px"></div></section>
    <p class="msg" id="eMsg" hidden></p>
  </aside></div>`;let d=Z("#eForm"),l=()=>{let g=Z("#eDate").value,u=Z("#eTime").value||"07:30";return{...t,title:d.title.value.trim(),slug:v0(d.slug.value||d.title.value),category:d.category.value,description:d.description.value.trim(),keywords:d.keywords.value.split(",").map(p=>p.trim()).filter(Boolean),body_md:d.body_md.value,image_alt:Z("#eAlt").value.trim(),publish_at:g?new Date(`${g}T${u}:00`).toISOString():t.publish_at,status:Z("#eStatus").value,reading_min:Math.max(1,Math.round(y0(d.body_md.value)/200))}},c=()=>{let g=l(),u=(x,T,S)=>{let R=Z(`[data-c="${x}"]`),L=(g[x]||"").length;R.textContent=`${L} / ${T}\u2013${S}`,R.className=`cnt ${L>=T&&L<=S?"ok":L?"bad":""}`};u("title",30,60),u("description",120,160),Z("#eTitle").textContent=g.title||"Neuer Artikel";let p=$M(g),_=p.filter(x=>x[0]).length;Z("#eScore").textContent=`${Math.round(_/p.length*100)} %`,Z("#eTick").innerHTML=Zi(_/p.length),Z("#eSeo").innerHTML=p.map(([x,T])=>`<div class="${x?"":"no"}">${ke(x?"check":"x")}<span>${Q(T)}</span></div>`).join("");let b=new Date(g.publish_at);Z("#eWhen").textContent=g.status==="scheduled"?b>new Date?`Geht am ${b.toLocaleString("de-CH",{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})} online.`:"Ist online (Zeitpunkt liegt in der Vergangenheit).":g.status==="paused"?"Pausiert: geht nicht online, bis du fortsetzt.":"Entwurf: nur hier sichtbar.",Z("#ePv").hidden||(Z("#ePv").innerHTML=(t.image_url?`<img class="cover" src="${Q(t.image_url)}" alt="">`:"")+`<h1>${Q(g.title)}</h1>`+zM(g.body_md))};d.addEventListener("input",g=>{s=!0,g.target.name==="slug"&&(i=!0),g.target.name==="title"&&!i&&(d.slug.value=v0(d.title.value)),c()}),["eDate","eTime","eStatus","eAlt"].forEach(g=>Z("#"+g).addEventListener("input",()=>{s=!0,c()})),Z("#eView").addEventListener("click",g=>{let u=g.target.closest("button");if(!u)return;ir("#eView button").forEach(_=>_.classList.toggle("on",_===u));let p=u.dataset.v;d.body_md.hidden=p==="p",Z("#ePv").hidden=p==="w",Z("#eBody").style.gridTemplateColumns=p==="s"?"":"1fr",c()});let h=Z("#eDrop"),f=Z("input",h),m=async g=>{if(!g)return;if(!/^image\/(jpeg|png|webp)$/.test(g.type))return v("Nur JPG, PNG oder WebP.",!0);if(g.size>5*1024*1024)return v("Das Bild ist gr\xF6sser als 5 MB.",!0);h.innerHTML="<span>Wird hochgeladen \u2026</span>",h.appendChild(f);let u=await new Promise(p=>{let _=new FileReader;_.onload=()=>p(String(_.result).split(",")[1]),_.readAsDataURL(g)});try{let p=await tt("upload_image",{filename:g.name,content_type:g.type,base64:u});t.image_url=p.url,s=!0,h.innerHTML=`<img src="${Q(p.url)}" alt="">`,h.appendChild(f),Z("#eAlt").value||Z("#eAlt").focus(),c()}catch{h.innerHTML="<span>Hochladen fehlgeschlagen. Nochmals versuchen.</span>",h.appendChild(f)}};f.addEventListener("change",()=>m(f.files[0])),h.addEventListener("dragover",g=>{g.preventDefault(),h.classList.add("over")}),h.addEventListener("dragleave",()=>h.classList.remove("over")),h.addEventListener("drop",g=>{g.preventDefault(),h.classList.remove("over"),m(g.dataTransfer.files[0])});let v=(g,u=!1)=>{let p=Z("#eMsg");p.textContent=g,p.hidden=!1,p.classList.toggle("bad",u)};Z("#eSave").addEventListener("click",async()=>{let g=l();if(g.title.length<5)return d.title.focus(),v("Bitte einen Titel setzen.",!0);if(!g.body_md.trim()&&g.status==="scheduled")return v("Ein geplanter Artikel braucht Text.",!0);Z("#eSave").disabled=!0;try{let u=await tt("save_post",{post:g});s=!1,Ft("Gespeichert"),!t.id&&u.post?.id&&(history.replaceState(null,"",`#website/blog/${u.post.id}`),Ot=`blog/${u.post.id}`),t={...g,...u.post||{}},c()}catch(u){v(u.code==="invalid"?"Der Slug ist schon vergeben oder ein Feld ist ung\xFCltig.":"Speichern hat nicht geklappt.",!0)}finally{Z("#eSave").disabled=!1}}),Z("#ePause")?.addEventListener("click",async()=>{let g=t.status==="paused"?"scheduled":"paused";try{await tt("set_post_status",{id:t.id,status:g}),t.status=g,Z("#eStatus").value=g,Z("#ePause").innerHTML=g==="paused"?ke("play")+"Fortsetzen":ke("pause")+"Pausieren",Ft(g==="paused"?"Pausiert":"Wieder geplant"),c()}catch{v("Das hat nicht geklappt.",!0)}}),Z("#eDel")?.addEventListener("click",async g=>{let u=g.currentTarget;if(!u.dataset.sure){u.dataset.sure="1",u.innerHTML=`${ke("trash")}Wirklich l\xF6schen?`,setTimeout(()=>{u.isConnected&&(delete u.dataset.sure,u.innerHTML=`${ke("trash")}L\xF6schen`)},4e3);return}try{await tt("delete_post",{id:t.id}),Ft("Gel\xF6scht"),location.hash="website/blog"}catch{v("L\xF6schen hat nicht geklappt.",!0)}}),addEventListener("beforeunload",g=>{s&&Ot.startsWith("website/blog/")&&g.preventDefault()}),c()}async function WM(){Be.innerHTML=bn("Schnell-Checks auf noxsecure.com","Checks & Leads")+'<div class="ld">Checks werden geladen \u2026</div>';let n;try{n=await tt("checks")}catch(l){Be.querySelector(".ld").outerHTML=`<section class="t">${On(l)}</section>`;return}if(Ot!=="kunden/checks")return;let e=[...n.checks||[]].sort((l,c)=>Date.parse(c.created_at)-Date.parse(l.created_at)),t=Date.now(),i=e.filter(l=>t-Date.parse(l.created_at)<30*864e5),s=e.filter(l=>l.lead_email),r=new Map;for(let l=29;l>=0;l--){let c=new Date;c.setDate(c.getDate()-l),r.set(la(c),{day:la(c),checks:0,leads:0})}for(let l of i){let c=r.get(la(new Date(l.created_at)));c&&(c.checks++,l.lead_email&&c.leads++)}let a=e.length?e.reduce((l,c)=>l+(c.score||0),0)/e.length:0,o=i.filter(l=>l.lead_email).length;Be.innerHTML=bn("Schnell-Checks auf noxsecure.com","Checks & Leads",`<span class="chipd">${ke("cal")}Letzte 30 Tage</span>`)+`<section class="t" style="padding:28px 26px 24px"><div class="chead"><div class="legend"><span><i></i>Checks</span><span><i class="o"></i>Leads (Linie)</span></div><div class="seg sm"><button class="on">30 Tage</button></div></div><div class="hero-n" style="margin-top:6px">${Ge(i.length)}</div><div class="hero-l">Schnell-Checks \xB7 davon ${Ge(o)} mit E-Mail (${i.length?zi(o/i.length*100):"0,0"} %)</div><div id="cChart" style="margin-top:24px"></div></section><div class="g" style="margin-top:var(--gap)">${Tn("Leads insgesamt","bolt",`<div class="big">${Ge(s.length)}</div><div style="margin-top:auto;padding-top:22px">${Zi(e.length?s.length/e.length:0)}</div><div class="pair" style="padding-top:8px"><div><span>Anteil aller Checks</span></div><div><b>${e.length?zi(s.length/e.length*100):"0.0"} %</b></div></div>`,{cls:"c4"})}${Tn("Durchschnittliche Note","shield",e.length?`<div class="big" style="color:${Qu[_o(a)]}">${_o(a)}<sup>${Ge(a)}</sup></div><div style="margin-top:auto;padding-top:22px">${Zi(a/1e3)}</div><div class="pair" style="padding-top:8px"><div><span>Durchschnitt \xFCber ${Ge(e.length)} Checks</span></div><div><b>${Ge(a)} / 1000</b></div></div>`:Ut("Noch keine Checks."),{cls:"c4"})}${Tn("H\xE4ufigste Note","bars",e.length?(()=>{let l={};return e.forEach(c=>l[c.grade||_o(c.score)]=(l[c.grade||_o(c.score)]||0)+1),`<div class="rows">${"ABCDEF".split("").map(c=>`<div class="row"><span><span class="grade" style="color:${Qu[c]};width:20px;height:20px;font-size:10.5px;margin-right:8px">${c}</span></span><span>${Ge(l[c]||0)}</span><div class="bar"><i style="width:${(l[c]||0)/e.length*100}%"></i></div></div>`).join("")}</div>`})():Ut("Noch keine Checks."),{cls:"c4"})}<section class="t c12"><header class="t-h"><span class="t-l">${yi("table")}Alle Checks</span><span class="sub">${Ge(e.length)} \xB7 neueste zuerst</span></header>${e.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Domain</th><th>Note</th><th class="r">Punkte</th><th>Lead</th><th>Zeitpunkt</th><th></th></tr></thead><tbody>${e.map(l=>{let c=l.grade||_o(l.score);return`<tr data-q="${Q(l.domain+" "+(l.lead_email||""))}"><td class="w">${Q(l.domain)}</td><td><span class="grade" style="color:${Qu[c]||"#666"}">${Q(c)}</span></td><td class="r">${Ge(l.score)}</td><td>${l.lead_email?`<a href="mailto:${Q(l.lead_email)}" style="text-decoration:underline">${Q(l.lead_email)}</a>`:'<span class="sub">\u2013</span>'}</td><td style="white-space:nowrap">${_s(l.created_at)}</td><td class="r"><a class="t-go" style="display:inline-grid" href="../#ergebnis/${encodeURIComponent(l.id)}" target="_blank" rel="noopener" aria-label="Ergebnis \xF6ffnen">${ke("arrow")}</a></td></tr>`}).join("")}</tbody></table></div>`:Ut("Noch keine Checks.","Sobald jemand auf noxsecure.com eine Domain pr\xFCft, steht sie hier.")}</section></div>`;let d=[...r.values()];i.length?Xo(Z("#cChart"),d,{hi:7,h:230,key:"checks",line:"leads",labels:{checks:"Checks",leads:"Leads"}}):Z("#cChart").innerHTML=""}var of=[["neu","Neu"],["beantwortet","Beantwortet"],["erledigt","Erledigt"]],b0=n=>(of.find(e=>e[0]===(n||"neu"))||of[0])[1],rf="";async function qM(){Be.innerHTML=bn("Kontaktformular und Anfragen","Nachrichten")+'<div class="ld">Nachrichten werden geladen \u2026</div>';let n;try{n=await tt("messages")}catch(a){Be.querySelector(".ld").outerHTML=`<section class="t">${On(a)}</section>`;return}if(Ot!=="kunden/nachrichten")return;let e=n.messages||[],t=e.filter(a=>(a.status||"neu")==="neu").length;if(Be.innerHTML=bn("Kontaktformular und Anfragen","Nachrichten",`<span class="chipd">${ke("mail")}${Ge(t)} offen \xB7 ${Ge(e.length)} insgesamt</span>`)+(e.length?`<div class="msg-g"><section class="t msg-list" aria-label="Nachrichten">${e.map(a=>`<button class="mi" data-m="${Q(a.id)}"><span class="mi-top"><b>${Q(a.topic||"Nachricht")}</b><time>${_s(a.created_at)}</time></span><span class="mi-from">${Q(a.email)}</span><span class="mi-ex">${Q(String(a.message||"").replace(/\s+/g," ").slice(0,90))}</span><span class="mi-ft"><span class="st st-${Q(a.status||"neu")}">${b0(a.status)}</span>${(a.replies||[]).length?`<span class="mi-n">${ke("mail")}${a.replies.length}</span>`:""}</span></button>`).join("")}</section><section class="t msg-d" id="msgD" aria-live="polite"></section></div>`:`<section class="t">${Ut("Keine Nachrichten.","Nachrichten aus dem Kontaktformular erscheinen hier.")}</section>`),!e.length)return;let i=()=>It?.signature?.name||It?.name||"Nox Team",s=(a,o)=>{let d=e.find(m=>m.id===a)||e[0];rf=d.id,ir(".mi",Be).forEach(m=>m.classList.toggle("on",m.dataset.m===d.id));let l=`Re: Ihre Nachricht an Nox: ${d.topic||"Anfrage"}`,c=d.replies||[];Z("#msgD").innerHTML=`<div class="md-h"><div><div class="ey"><i></i>${Q(d.topic||"Nachricht")}</div><h2>${Q(d.email)}</h2></div><label class="md-st">Status<select class="sel" id="mSt">${of.map(([m,v])=>`<option value="${m}" ${m===(d.status||"neu")?"selected":""}>${v}</option>`).join("")}</select></label></div><div class="kv md-kv"><span>Von</span><a href="mailto:${Q(d.email)}">${Q(d.email)}</a><span>Anliegen</span><b>${Q(d.topic||"\u2013")}</b><span>Eingang</span><b>${$i(d.created_at)}</b><span>Antworten</span><b>${c.length?`${c.length} gesendet`:"noch keine"}</b></div><div class="md-sec"><span class="md-lab">Nachricht</span><blockquote class="md-q">${Q(d.message||"")}</blockquote></div><div class="md-sec"><span class="md-lab">Antworten-Verlauf</span>${c.length?`<ol class="thr">${c.map(m=>`<li><div class="thr-h">${sr({name:m.sent_by_name})}<div><b>${Q(m.sent_by_name||"Nox Team")}</b><small>${Q(m.sent_by_email||"")} \xB7 ${$i(m.created_at)}</small></div></div><div class="thr-s">${Q(m.subject||"")}</div><p>${Q(m.body||"")}</p></li>`).join("")}</ol>`:'<p class="note">Noch keine Antwort gesendet.</p>'}</div><form class="form md-f" id="rf" novalidate><span class="md-lab">Antwort schreiben</span><label>Betreff<input name="subject" maxlength="160" value="${Q(l)}" required></label><label>Text<textarea name="body" rows="8" maxlength="8000" required placeholder="Guten Tag

\u2026"></textarea></label><div class="md-from">${ke("mail")}<span>Absender: <b>${Q(i())}</b> \xB7 Nox Security &lt;team@noxsecure.com&gt; \xB7 Antworten gehen an <b>${Q(It?.email||"Ihre Login-Adresse")}</b></span></div><p class="note">Ihre Signatur wird unten angeh\xE4ngt. \xC4ndern unter <a class="ul" href="#einstellungen">Einstellungen</a>.</p><p class="form-msg" hidden></p><div class="acts"><button class="btn btn--p" type="submit" data-metal>${ke("mail")}Antwort senden</button></div></form>`;try{Ju()}catch{}Z("#mSt").onchange=async m=>{let v=m.target.value;try{await tt("set_status",{table:"contact_messages",id:d.id,status:v}),d.status=v,r(d),Ft("Status gespeichert")}catch{m.target.value=d.status||"neu",Ft("Das hat nicht geklappt")}};let h=Z("#rf"),f=(m,v)=>{let g=Z(".form-msg",h);g.textContent=m,g.hidden=!m,g.classList.toggle("bad",!!v)};h.addEventListener("submit",async m=>{m.preventDefault();let v=h.subject.value.trim(),g=h.body.value.trim();if(!v){f("Bitte einen Betreff eingeben.",!0),h.subject.focus();return}if(g.length<2){f("Bitte einen Text schreiben.",!0),h.body.focus();return}let u=Z("button[type=submit]",h);u.disabled=!0,f("Wird gesendet \u2026");try{let p=await tt("reply",{id:d.id,subject:v,body:g});(d.replies||[]).some(_=>_.id===p.reply?.id)||(d.replies=[...d.replies||[],p.reply]),d.status="beantwortet",r(d),Ft(`Antwort an ${d.email} gesendet`),s(d.id)}catch(p){f(p.code==="mail"?"Die Mail konnte nicht gesendet werden. Bitte sp\xE4ter nochmals versuchen.":p.code==="invalid"?"Betreff und Text bitte pr\xFCfen.":"Senden hat nicht geklappt. Bitte nochmals versuchen.",!0),u.disabled=!1}}),o&&matchMedia("(max-width:1023px)").matches&&Z("#msgD").scrollIntoView({behavior:"smooth",block:"start"})},r=a=>{let o=Z(`.mi[data-m="${CSS.escape(a.id)}"]`,Be);o&&(Z(".mi-ft",o).innerHTML=`<span class="st st-${Q(a.status||"neu")}">${b0(a.status)}</span>${(a.replies||[]).length?`<span class="mi-n">${ke("mail")}${a.replies.length}</span>`:""}`)};ir(".mi",Be).forEach(a=>a.onclick=()=>s(a.dataset.m,!0)),s(e.some(a=>a.id===rf)?rf:e[0].id,!1)}async function XM(){Be.innerHTML=bn("Karriere auf noxsecure.com","Bewerbungen")+'<div class="ld">Bewerbungen werden geladen \u2026</div>';let n;try{n=await tt("applications")}catch(i){Be.querySelector(".ld").outerHTML=`<section class="t">${On(i)}</section>`;return}if(Ot!=="team/bewerbungen")return;let e=n.applications||[],t=i=>e.filter(s=>(s.status||"neu")===i).length;Be.innerHTML=bn("Karriere auf noxsecure.com","Bewerbungen",`<span class="chipd">${ke("cap")}${Ge(e.length)} insgesamt</span>`)+`<div class="g">${p0.map(i=>Tn(i[0].toUpperCase()+i.slice(1),i==="neu"?"bolt":i==="Zusage"?"check":i==="Absage"?"x":"user",`<div class="big">${Ge(t(i))}</div>`,{cls:"c2x"})).join("")}</div><section class="t" style="margin-top:var(--gap)">${e.length?e.map((i,s)=>`<details class="it" ${s===0?"open":""} data-q="${Q(i.name+" "+i.email+" "+(ef[i.job]||i.job))}"><summary><b>${Q(i.name)}</b><span>${Q(ef[i.job]||i.job)}</span><time>${_s(i.created_at)}</time><span class="st-chip" style="background:var(--bg3);color:var(--ink)">${Q(i.status||"neu")}</span></summary><div class="body"><div class="kv"><span>Stelle</span><b style="font-weight:500">${Q(ef[i.job]||i.job)}</b><span>E-Mail</span><a href="mailto:${Q(i.email)}" style="text-decoration:underline">${Q(i.email)}</a>${i.links?`<span>Links</span><span style="color:var(--ink)">${Q(i.links)}</span>`:""}<span>Eingang</span><span style="color:var(--ink)">${$i(i.created_at)}</span></div>${i.message?`<p>${Q(i.message)}</p>`:""}${(i.files||[]).length?`<div class="files">${i.files.map(r=>`<a href="${Q(r.url)}" target="_blank" rel="noopener">${ke("file")}${Q(r.name)}</a>`).join("")}</div>`:'<span class="note">Keine Dateien angeh\xE4ngt.</span>'}<div class="acts"><select class="sel" data-app="${Q(i.id)}" aria-label="Status">${p0.map(r=>`<option ${r===(i.status||"neu")?"selected":""}>${r}</option>`).join("")}</select><a class="btn btn--p btn--s" href="mailto:${Q(i.email)}?subject=${encodeURIComponent("Ihre Bewerbung bei Nox")}">${ke("mail")}Antworten</a></div></div></details>`).join(""):Ut("Keine Bewerbungen.","Bewerbungen aus der Karriere-Seite erscheinen hier.")}</section>`,Be.querySelector(".g").style.gridTemplateColumns="repeat(auto-fit,minmax(150px,1fr))",ir("[data-app]",Be).forEach(i=>i.addEventListener("change",async()=>{try{await tt("set_status",{table:"job_applications",id:i.dataset.app,status:i.value}),Ft("Status gespeichert"),i.closest("details").querySelector(".st-chip").textContent=i.value}catch{Ft("Das hat nicht geklappt")}}))}function w0(){Z("#meName").textContent=It?.name||It?.email||"",Z("#meFn").textContent=It?.function||"";let n=Z("#meAv");n.outerHTML=sr(It).replace('class="av','id="meAv" class="av'),xd(Ot||"uebersicht")}var Ot="",YM={finanzen:If,dokumente:Xf},ZM={finanzen:["eintrag"],dokumente:["doc"]},KM=(n="")=>({view:Be,api:tt,esc:Q,glyph:an,ic:ke,toast:Ft,n0:Ge,dLong:_d,ME:It,DEMO:qo,go:e=>{location.hash=String(e).replace(/^#/,"")},head:bn,hubTitle:bs,hubHead:bs,hubTile:rr,query:new URLSearchParams(n||""),current:()=>Ot});async function M0(){let n=decodeURIComponent(location.hash.slice(1))||"uebersicht",[e,t]=n.split("?");m0[e]?e=m0[e]:/^blog\//.test(e)&&(e="website/"+e),`${e}${t?"?"+t:""}`!==n&&history.replaceState(null,"",`#${e}${t?"?"+t:""}`);let[i,s]=e.split("/"),r=oa.find(o=>o.key===i),a=YM[i]||(i==="kunden"&&s==="firmen"?Ef:null);if(a&&(!s||r.items.some(o=>o[0]===s)||ZM[i]?.includes(s))){Ot=e,xd(e),scrollTo(0,0);try{await a(e,KM(t))}catch(o){console.error(o),Be.innerHTML=`<section class="t">${On(o)}</section>`}return}if(!r||s&&!r.items.some(o=>o[0]===s)){location.hash="uebersicht";return}Ot=e,xd(e),scrollTo(0,0),e==="uebersicht"?await _0():e==="website"?await DM():e==="website/besucher"?await BM():e==="website/blog"?await VM():e.startsWith("website/blog/")?await GM(e.slice(13),new URLSearchParams(t||"").get("d")):e==="kunden"?await NM():e==="kunden/checks"?await WM():e==="kunden/nachrichten"?await qM():e==="team"?await FM():e==="team/mitglieder"?await vd():e==="team/bewerbungen"?await XM():e==="einstellungen"&&await OM()}addEventListener("hashchange",M0);(qo||gr())&&(async()=>{try{It=await tt("whoami")}catch{It=null}w0(),await M0(),Ot!=="uebersicht"&&tt("overview").then(n=>wo(n.kpi)).catch(()=>{}),setInterval(()=>{Ot==="uebersicht"&&!document.hidden&&_0()},12e4)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
