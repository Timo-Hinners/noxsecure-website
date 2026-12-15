(()=>{var Eu=7,wr=()=>((Eu=Eu*16807%2147483647)-1)/2147483646,Tu=n=>n[Math.floor(wr()*n.length)],Er=n=>{let e=new Date;return e.setHours(0,0,0,0),e.setDate(e.getDate()+n),e},En=n=>n.toISOString(),rm=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,_s=Array.from({length:365},(n,e)=>{let t=Er(e-364),i=t.getDay(),r=40+e*.55,s=i===0||i===6?.55:1,a=Math.round((r+30*Math.sin(e/9)+wr()*40)*s+(e>340?60:0));return{day:rm(t),views:a,visitors:Math.round(a*(.52+wr()*.12))}}),Au=["beispiel-treuhand.ch","muster-bau.ch","demo-praxis.ch","alpen-beispiel.ch","test-garage.ch","beispiel-shop.de","muster-kanzlei.at","demo-schreinerei.ch","beispiel-hotel.ch","muster-logistik.ch","demo-verein.ch","beispiel-studio.ch"],sm=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",Zi=Array.from({length:46},(n,e)=>{let t=Math.round(480+wr()*470),i=new Date(Date.now()-e*36e5*(5+wr()*9));return{id:`demo-${e}`,domain:Tu(Au),score:t,grade:sm(t),created_at:En(i),lead_email:wr()>.62?`kontakt@${Tu(Au)}`:null}}),am=[["DMARC einfach erkl\xE4rt: So sch\xFCtzen KMU ihre Absenderadresse","E-Mail"],["HSTS: Warum HTTPS allein nicht reicht","Verschl\xFCsselung"],["Lieferanten-Risiko: Die f\xFCnf Fragen vor jedem neuen Partner","Lieferanten"],["Sicherheits-Header im \xDCberblick: Was jede Website setzen sollte","Website"],["Zertifikat abgelaufen: So verhindern Sie den Ausfall","Verschl\xFCsselung"],["Was das revDSG f\xFCr die Website eines KMU bedeutet","Recht"],["SPF, DKIM, DMARC: Die Reihenfolge, die funktioniert","E-Mail"],["Offene Ports finden, bevor es andere tun","Angriffsfl\xE4che"],["Schatten-IT im KMU: Erkennen statt verbieten","Angriffsfl\xE4che"],["Phishing-Abwehr beginnt beim DNS","DNS"],["Software-Versionen verraten mehr, als Ihnen lieb ist","Website"],["Die Sicherheitsnote lesen: Was A bis F bedeutet","Nox"],["DNSSEC in f\xFCnf Minuten erkl\xE4rt","DNS"],["Cookies und Sicherheit: Die drei Attribute, die z\xE4hlen","Website"],["KI-Tools im Team: Eine Richtlinie auf einer Seite","KI"],["Vom Befund zur Massnahme: Ein Bericht in der Praxis","Nox"]],om=n=>n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70),lm=n=>`## Worum es geht

Viele kleine und mittlere Unternehmen in der Schweiz untersch\xE4tzen, wie viel von aussen sichtbar ist. ${n} zeigt, worauf es ankommt.

## Was Sie pr\xFCfen sollten

- Ist der Eintrag gesetzt?
- Stimmt die Konfiguration mit Ihrem Mailanbieter \xFCberein?
- Wer ist intern zust\xE4ndig?

## So gehen Sie vor

Beginnen Sie mit einem **kostenlosen Schnell-Check** auf [noxsecure.com](/#check). Er zeigt in einer Minute, wo Ihre Domain steht.

## Fazit

Wer die Grundlagen sauber setzt, schliesst die h\xE4ufigsten L\xFCcken mit wenig Aufwand.`,fn=am.map(([n,e],t)=>{let i=Er(t-6);return i.setHours(7,30,0,0),{id:`p${t}`,slug:om(n),title:n,category:e,topic:e,description:`${n.split(":")[0]}: kurz erkl\xE4rt f\xFCr KMU in der Schweiz, mit konkreten Schritten und einem kostenlosen Check.`.slice(0,158),keywords:[e,"KMU","Cybersicherheit"],image_url:"",image_alt:n,reading_min:5,publish_at:En(i),status:t===9?"paused":"scheduled",created_at:En(Er(-8)),updated_at:En(Er(-1)),body_md:lm(n)}}),nc=[{id:"m1",created_at:En(new Date(Date.now()-24e5)),email:"anna.muster@beispiel-treuhand.ch",topic:"Frage zum Angebot",message:`Guten Tag

Wir sind ein Treuhandb\xFCro mit 12 Mitarbeitenden. Was kostet der Vollbericht f\xFCr unsere Domain?

Freundliche Gr\xFCsse
Anna Muster (Beispiel)`},{id:"m2",created_at:En(new Date(Date.now()-26e6)),email:"it@muster-bau.ch",topic:"Befund beanstanden",message:"Der Befund zu HSTS stimmt aus unserer Sicht nicht, wir haben den Header seit letzter Woche gesetzt."},{id:"m3",created_at:En(new Date(Date.now()-19e7)),email:"info@demo-praxis.ch",topic:"Anfrage",message:`plan: report
domain: demo-praxis.ch`}],ys=[{id:"a1",created_at:En(new Date(Date.now()-52e5)),job:"security-engineer",name:"Lukas Beispiel",email:"lukas@example.com",message:"Ich arbeite seit vier Jahren im Pentesting und w\xFCrde gerne an den Pr\xFCfregeln mitarbeiten.",links:"github.com/beispiel",status:"neu",files:[{name:"Lebenslauf.pdf",url:"#"},{name:"Zeugnisse.pdf",url:"#"}]},{id:"a2",created_at:En(new Date(Date.now()-96e6)),job:"frontend",name:"Mara Muster",email:"mara@example.com",message:"Frontend mit Fokus auf Barrierefreiheit, Portfolio im Link.",links:"mara-muster.example",status:"in Pr\xFCfung",files:[{name:"CV_Mara.pdf",url:"#"}]}],cm=()=>{let n=[];return Zi.slice(0,10).forEach(e=>n.push({type:"check",at:e.created_at,title:e.domain,sub:`Schnell-Check \xB7 Note ${e.grade} \xB7 ${e.score}`})),Zi.filter(e=>e.lead_email).slice(0,5).forEach(e=>n.push({type:"lead",at:new Date(Date.parse(e.created_at)-6e4).toISOString(),title:e.lead_email,sub:`Lead \xB7 ${e.domain}`})),nc.forEach(e=>n.push({type:"message",at:e.created_at,title:e.topic,sub:e.email})),ys.forEach(e=>n.push({type:"application",at:e.created_at,title:e.name,sub:`Bewerbung \xB7 ${e.job}`})),fn.filter(e=>Date.parse(e.publish_at)<Date.now()).forEach(e=>n.push({type:"post",at:e.publish_at,title:e.title,sub:"Blog \xB7 ver\xF6ffentlicht"})),n.sort((e,t)=>Date.parse(t.at)-Date.parse(e.at)).slice(0,30)},_i=(n,e)=>n.reduce((t,i)=>t+i[e],0),yi=[{email:"timo@hinners.ch",name:"Timo Hinners",function:"Gr\xFCnder",owner:!0,created_at:En(Er(-10)),last_login:En(new Date(Date.now()-4*6e4))},{email:"beispiel@noxsecure.com",name:"Beispiel Person",function:"Security Engineer",owner:!1,created_at:En(Er(-2)),last_login:null}];async function Cu(n,e){await new Promise(s=>setTimeout(s,120));let t=Date.now(),i=s=>t-Date.parse(s.created_at)<7*864e5,r=s=>!i(s)&&t-Date.parse(s.created_at)<14*864e5;if(n==="overview"){let s=_s.slice(-7),a=_s.slice(-14,-7),o=fn.filter(c=>c.status==="scheduled"&&Date.parse(c.publish_at)>t).sort((c,l)=>Date.parse(c.publish_at)-Date.parse(l.publish_at))[0];return{ok:!0,kpi:{visitors_today:_s.at(-1).visitors,views_today:_s.at(-1).views,views_7d:_i(s,"views"),views_prev_7d:_i(a,"views"),visitors_7d:_i(s,"visitors"),visitors_prev_7d:_i(a,"visitors"),checks_7d:Zi.filter(i).length,checks_prev_7d:Zi.filter(r).length,leads_7d:Zi.filter(c=>i(c)&&c.lead_email).length,leads_prev_7d:Zi.filter(c=>r(c)&&c.lead_email).length,messages_open:nc.length,applications_new:ys.filter(c=>c.status==="neu").length,posts_scheduled:fn.filter(c=>c.status==="scheduled"&&Date.parse(c.publish_at)>t).length,next_post:o?{title:o.title,publish_at:o.publish_at}:null},activity:cm(),countries:[["CH",1840],["DE",612],["AT",244],["US",120],["FR",76],["IT",58],["LI",31],["NL",22],["GB",19]].map(([c,l])=>({country:c,views:l}))}}if(n==="traffic"){let s=e.days==="all"?365:+e.days||30,a=_s.slice(-s),o=_i(a,"visitors");return{ok:!0,series:a,pages:[["/",.38],["/#check",.17],["/#preise",.11],["/blog/dmarc-einfach-erklaert",.08],["/#beispielbericht",.07],["/#methodik",.05],["/#karriere",.04],["/#kontakt",.03]].map(([c,l])=>({path:c,views:Math.round(_i(a,"views")*l)})),refs:[["Direkt",.46],["google.com",.31],["linkedin.com",.11],["bing.com",.05],["duckduckgo.com",.04]].map(([c,l])=>({host:c,views:Math.round(_i(a,"views")*l)})),devices:[["desktop",.58],["mobile",.37],["tablet",.05]].map(([c,l])=>({device:c,views:Math.round(_i(a,"views")*l)})),funnel:{visitors:o,checks:Math.round(o*.064),leads:Math.round(o*.021)}}}if(n==="whoami")return{ok:!0,email:"timo@hinners.ch",name:"Timo Hinners",function:"Gr\xFCnder",owner:!0};if(n==="team")return{ok:!0,members:yi};if(n==="team_save"){let s=String(e.email||"").trim().toLowerCase(),a=String(e.name||"").trim(),o=String(e.function||"").trim();if(!/^\S+@\S+\.\S+$/.test(s)||a.length<2||!o)return{ok:!1,error:"invalid"};let c=yi.find(h=>h.email===s),l={...c||{owner:!1,created_at:new Date().toISOString(),last_login:null},email:s,name:a,function:o};return yi=c?yi.map(h=>h.email===s?l:h):[...yi,l],{ok:!0,member:l}}if(n==="team_remove"){let s=yi.find(a=>a.email===e.email);return!s||s.owner?{ok:!1,error:"invalid"}:(yi=yi.filter(a=>a.email!==e.email),{ok:!0})}if(n==="checks")return{ok:!0,checks:Zi};if(n==="messages")return{ok:!0,messages:nc};if(n==="applications")return{ok:!0,applications:ys};if(n==="set_status")return ys=ys.map(s=>s.id===e.id?{...s,status:e.status}:s),{ok:!0};if(n==="posts")return{ok:!0,posts:fn.map(({body_md:s,...a})=>a)};if(n==="post")return{ok:!0,post:fn.find(s=>s.id===e.id)};if(n==="save_post"){let s={...e.post,updated_at:new Date().toISOString()};return s.id?fn=fn.map(a=>a.id===s.id?{...a,...s}:a):(s.id=`p${Date.now()}`,s.created_at=s.updated_at,fn.push(s)),{ok:!0,post:fn.find(a=>a.id===s.id)}}return n==="set_post_status"?(fn=fn.map(s=>s.id===e.id?{...s,status:e.status}:s),{ok:!0}):n==="delete_post"?(fn=fn.filter(s=>s.id!==e.id),{ok:!0}):n==="upload_image"?{ok:!0,url:`data:${e.content_type};base64,${e.base64}`}:{ok:!1,error:"invalid"}}var hm="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-admin",Ki=new URLSearchParams(location.search).has("demo"),Ms=()=>{try{return localStorage.getItem("nox-session")||""}catch{return""}},Ta=()=>{location.href="../#login"},bs=class extends Error{constructor(e){super(e),this.code=e}};async function ct(n,e={}){if(Ki)return Cu(n,e);let t=Ms();if(!t)throw Ta(),new bs("auth");let i,r={};try{i=await fetch(hm,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:n,session:t,...e})}),r=await i.json()}catch{throw new bs("server")}if(!r.ok)throw r.error==="auth"&&Ta(),new bs(r.error||"server");return r}var Ru=n=>Math.round(n).toLocaleString("de-CH"),um=n=>new Date(n+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"}),dm=n=>{if(n<=5)return 5;let e=10**Math.floor(Math.log10(n)),t=n/e;return(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*e};function Aa(n,e,{hi:t=7,h:i=300,type:r="bars",key:s="views",line:a="visitors",labels:o={views:"Seitenaufrufe",visitors:"Besucher"}}={}){n.classList.add("chart"),n.innerHTML=`<svg role="img" aria-label="Verlauf ${o[s]}"></svg><div class="tt"></div>`;let c=n.querySelector("svg"),l=n.querySelector(".tt"),h=()=>{let d=n.clientWidth;if(!d)return;let m=40,g=26,x=8,f=e.length,p=d-m,b=i-g-x,S=dm(Math.max(1,...e.map(_=>Math.max(_[s],_[a]||0)))*1.1),y=_=>m+(_+.5)*(p/f),T=_=>x+b-_/S*b,w=Math.max(1,Math.min(10,p/f*(f>120?.55:.34))),R="";for(let _=0;_<=4;_++){let A=S/4*_,L=T(A);R+=`<line x1="${m}" x2="${d}" y1="${L}" y2="${L}" stroke="${_?"#eeeeec":"#d9dadb"}"/><text x="${m-10}" y="${L+4}" text-anchor="end" font-size="11" fill="#9aa0a8">${A>=1e3?(A/1e3).toLocaleString("de-CH")+"k":A}</text>`}t&&f>t&&(R+=`<rect x="${m+(f-t)*(p/f)}" y="${x}" width="${t*(p/f)}" height="${b}" fill="#0b0d0e" fill-opacity=".035"/>`);for(let _=0;_<f*3;_++){let A=m+_/(f*3)*p;R+=`<line x1="${A}" x2="${A}" y1="${x+b+4}" y2="${x+b+8}" stroke="#e3e3e1"/>`}if(r==="bars")e.forEach((_,A)=>{let L=A>=f-t;R+=`<rect x="${y(A)-w/2}" y="${T(_[s])}" width="${w}" height="${Math.max(0,x+b-T(_[s]))}" fill="${L?"#0b0d0e":"#cfd2d5"}"/>`});else{let _=e.map((A,L)=>`${L?"L":"M"}${y(L).toFixed(1)},${T(A[s]).toFixed(1)}`).join("");R+=`<path d="${_}L${y(f-1)},${x+b}L${y(0)},${x+b}Z" fill="#0b0d0e" fill-opacity=".06"/><path d="${_}" fill="none" stroke="#0b0d0e" stroke-width="1.6"/>`}if(a&&e[0]&&a in e[0]){let _=e.map((L,N)=>[y(N),T(L[a])]),A=`M${_[0][0]},${_[0][1]}`;for(let L=1;L<_.length;L++){let[N,O]=_[L-1],[D,z]=_[L],Y=(N+D)/2;A+=`C${Y},${O} ${Y},${z} ${D},${z}`}R+=`<path d="${A}" fill="none" stroke="#0b0d0e" stroke-width="${r==="bars"?1.5:1.2}" ${r==="bars"?"":'stroke-dasharray="3 3"'}/>`}let P=Math.ceil(f/Math.max(2,Math.floor(p/78)));e.forEach((_,A)=>{(A%P===0&&f-1-A>=P||A===f-1)&&(R+=`<text x="${y(A)}" y="${i-6}" text-anchor="${A===f-1?"end":"middle"}" font-size="11" fill="#9aa0a8">${um(_.day)}</text>`)}),R+=`<line class="cur" x1="0" x2="0" y1="${x}" y2="${x+b}" stroke="#0b0d0e" stroke-width="1" opacity="0"/>`,c.setAttribute("viewBox",`0 0 ${d} ${i}`),c.setAttribute("height",i),c.innerHTML=R;let v=c.querySelector(".cur");c.onpointermove=_=>{let A=c.getBoundingClientRect(),L=Math.max(0,Math.min(f-1,Math.floor((_.clientX-A.left-m)/p*f))),N=e[L];N&&(v.setAttribute("x1",y(L)),v.setAttribute("x2",y(L)),v.setAttribute("opacity",".35"),l.innerHTML=`${new Date(N.day+"T00:00:00").toLocaleDateString("de-CH",{weekday:"short",day:"numeric",month:"long"})}<br><b>${Ru(N[s])}</b> ${o[s]}${a&&N[a]!=null?`<br><b>${Ru(N[a])}</b> ${o[a]}`:""}`,l.style.left=Math.min(Math.max(y(L),70),d-70)+"px",l.style.top=Math.max(0,T(N[s])-8)+"px",l.style.opacity=1)},c.onpointerleave=()=>{l.style.opacity=0,v.setAttribute("opacity",0)}};new ResizeObserver(h).observe(n),h()}function Ca(n,e,t=7){let i=()=>{let r=n.clientWidth,s=n.clientHeight||44;if(!r)return;let a=e.length,o=Math.max(1,...e),c=Math.max(1,r/a*.42);n.innerHTML=`<svg viewBox="0 0 ${r} ${s}" width="${r}" height="${s}" aria-hidden="true">${e.map((l,h)=>{let u=Math.max(1,l/o*(s-2));return`<rect x="${(h+.5)*(r/a)-c/2}" y="${s-u}" width="${c}" height="${u}" fill="${h>=a-t?"#0b0d0e":"#d4d6d9"}"/>`}).join("")}</svg>`};new ResizeObserver(i).observe(n),i()}function Pu(n){let r=Math.PI,s=r-Math.PI*Math.max(0,Math.min(1,n)),a=(g,x=100)=>[120+x*Math.cos(g),116-x*Math.sin(g)],[o,c]=a(r),[l,h]=a(s),[u,d]=a(0),m="";for(let g=0;g<=40;g++){let x=Math.PI-g/40*Math.PI,[f,p]=a(x,109),[b,S]=a(x,100+(g%10?13:16));m+=`<line x1="${f}" y1="${p}" x2="${b}" y2="${S}" stroke="#cfd2d5"/>`}return`<svg viewBox="0 0 240 128" aria-hidden="true">${m}<path d="M${o},${c}A100,100 0 0 1 ${u},${d}" fill="none" stroke="#ececea" stroke-width="12"/><path d="M${o},${c}A100,100 0 0 1 ${l},${h}" fill="none" stroke="#0b0d0e" stroke-width="12"/><circle cx="${l}" cy="${h}" r="5" fill="#fff" stroke="#e5383b" stroke-width="2.5"/></svg>`}var bi=n=>`<div class="tick" aria-hidden="true"><span class="fill" style="width:${Math.max(2,Math.min(100,n*100)).toFixed(1)}%"></span><span class="cap"></span><span class="rest"></span></div>`;var fm={arrow:'<path d="M7 17 17 7M9 7h8v8"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',out:'<path d="M14 4h6v16h-6M10 8l-4 4 4 4M6 12h10"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',user:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5"/>',shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',mail:'<rect x="3" y="5.5" width="18" height="13"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',doc:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',cap:'<path d="M2.5 9 12 4.5 21.5 9 12 13.5Z"/><path d="M6.5 11v5c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2v-5"/>',pen:'<path d="M4 20h4L19.5 8.5l-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z"/>',bars:'<path d="M5 20V11M10 20V5M15 20v-8M20 20V8"/>',line:'<path d="m3.5 17 5-6 4 3.5 7.5-9"/><path d="M3.5 20.5h17"/>',plus:'<path d="M12 5v14M5 12h14"/>',left:'<path d="M15 5 8 12l7 7"/>',pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M7 5v14l12-7Z"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',file:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',img:'<rect x="3.5" y="4.5" width="17" height="15"/><circle cx="9" cy="9.5" r="1.8"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',device:'<rect x="3" y="5" width="13" height="10"/><path d="M7 19h5M9.5 15v4"/><rect x="17.5" y="9" width="4" height="10"/>',bolt:'<path d="M13 2.5 5 13.5h6.5L10.5 21.5 19 10h-6.5Z"/>',table:'<rect x="3.5" y="4.5" width="17" height="15"/><path d="M3.5 9.5h17M3.5 14.5h17M10 9.5v10"/>'},Ge=n=>`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${fm[n]||""}</svg>`,Iu='<svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>';var ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ju=0,Dc=1,Qu=2;var Nc=1,ed=2,Kn=3,hi=0,kt=1,Jn=2,ui=0,ir=1,Uc=2,Fc=3,kc=4,td=5,Ri=100,nd=101,id=102,rd=103,sd=104,ad=200,od=201,ld=202,cd=203,Ya=204,Za=205,hd=206,ud=207,dd=208,fd=209,pd=210,md=211,gd=212,xd=213,vd=214,xo=0,vo=1,_o=2,rr=3,yo=4,bo=5,Mo=6,So=7,Oc=0,_d=1,yd=2,di=0,bd=1,Md=2,Sd=3,wd=4,Ed=5,Td=6,Ad=7;var Bc=300,lr=301,cr=302,wo=303,Eo=304,js=306,Pi=1e3,Bn=1001,Ka=1002,Cn=1003,Cd=1004;var Qs=1005;var gn=1006,To=1007;var Bi=1008;var Vn=1009,zc=1010,Hc=1011,Zr=1012,Ao=1013,zi=1014,jn=1015,Kr=1016,Co=1017,Ro=1018,Jr=1020,Vc=35902,Gc=35899,Wc=1021,$c=1022,Pn=1023,zr=1026,jr=1027,Xc=1028,Po=1029,qc=1030,Io=1031;var Lo=1033,ea=33776,ta=33777,na=33778,ia=33779,Do=35840,No=35841,Uo=35842,Fo=35843,ko=36196,Oo=37492,Bo=37496,zo=37808,Ho=37809,Vo=37810,Go=37811,Wo=37812,$o=37813,Xo=37814,qo=37815,Yo=37816,Zo=37817,Ko=37818,Jo=37819,jo=37820,Qo=37821,el=36492,tl=36494,nl=36495,il=36283,rl=36284,sl=36285,al=36286;var Rs=2300,Ja=2301,qa=2302,Ec=2400,Tc=2401,Ac=2402;var Rd=3200,Pd=3201;var Yc=0,Id=1,In="",Kt="srgb",sr="srgb-linear",Ps="linear",ht="srgb";var tr=7680;var Cc=519,Ld=512,Dd=513,Nd=514,Zc=515,Ud=516,Fd=517,kd=518,Od=519,Rc=35044;var Kc="300 es",zn=2e3,Is=2001;var qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,As=Math.PI/180,Hr=180/Math.PI;function Qr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Jc(n,e){return(n%e+e)%e}function pm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function mm(n,e,t){return n!==e?(t-n)/(e-n):0}function Cs(n,e,t){return(1-t)*n+t*e}function gm(n,e,t,i){return Cs(n,e,1-Math.exp(-t*i))}function xm(n,e=1){return e-Math.abs(Jc(n,e*2)-e)}function vm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _m(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ym(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bm(n,e){return n+Math.random()*(e-n)}function Mm(n){return n*(.5-Math.random())}function Sm(n){n!==void 0&&(Lu=n);let e=Lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wm(n){return n*As}function Em(n){return n*Hr}function Tm(n){return(n&n-1)===0&&n!==0}function Am(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rm(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),m=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*m,o*l);break;case"YXY":n.set(c*m,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Or(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var jc={DEG2RAD:As,RAD2DEG:Hr,generateUUID:Qr,clamp:je,euclideanModulo:Jc,mapLinear:pm,inverseLerp:mm,lerp:Cs,damp:gm,pingpong:xm,smoothstep:vm,smootherstep:_m,randInt:ym,randFloat:bm,randFloatSpread:Mm,seededRandom:Sm,degToRad:wm,radToDeg:Em,isPowerOfTwo:Tm,ceilPowerOfTwo:Am,floorPowerOfTwo:Cm,setQuaternionFromProperEuler:Rm,normalize:Zt,denormalize:Or},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],m=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==m||h!==g){let f=1-o,p=c*d+l*m+h*g+u*x,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let T=Math.sqrt(S),w=Math.atan2(T,p*b);f=Math.sin(f*w)/T,o=Math.sin(o*w)/T}let y=o*b;if(c=c*f+d*y,l=l*f+m*y,h=h*f+g*y,u=u*f+x*y,f===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*m-l*d,e[t+1]=c*g+h*d+l*u-o*m,e[t+2]=l*g+h*m+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),d=c(i/2),m=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"YZX":this._x=d*h*u+l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u-d*m*g;break;case"XZY":this._x=d*h*u-l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new k,Du=new Rn,Be=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],m=i[5],g=i[8],x=r[0],f=r[3],p=r[6],b=r[1],S=r[4],y=r[7],T=r[2],w=r[5],R=r[8];return s[0]=a*x+o*b+c*T,s[3]=a*f+o*S+c*w,s[6]=a*p+o*y+c*R,s[1]=l*x+h*b+u*T,s[4]=l*f+h*S+u*w,s[7]=l*p+h*y+u*R,s[2]=d*x+m*b+g*T,s[5]=d*f+m*S+g*w,s[8]=d*p+m*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,m=l*s-a*c,g=t*u+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Be;function Qc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ls(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bd(){let n=Ls("canvas");return n.style.display="block",n}var Nu={};function Vr(n){n in Nu||(Nu[n]=!0,console.warn(n))}function zd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Uu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let n={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=Br(r.r),r.g=Br(r.g),r.b=Br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===In?Ps:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sr]:{primaries:e,whitePoint:i,transfer:Ps,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}var st=Pm();function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=Ls("canvas")),Tr.width=e.width,Tr.height=e.height;let r=Tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ci(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,Gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(sc(r[a].image)):s.push(sc(r[a]))}else s=sc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lm=0,ac=new k,Gt=class n extends qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bn,r=Bn,s=gn,a=Bi,o=Pn,c=Vn,l=n.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Qr(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Bc;Gt.DEFAULT_ANISOTROPY=1;var Mt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],g=c[9],x=c[2],f=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(m+1)/2,T=(p+1)/2,w=(h+d)/4,R=(u+x)/4,P=(g+f)/4;return S>y&&S>T?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=R/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=P/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=R/s,r=P/s),this.set(i,r,s,t),this}let b=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends qn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Gt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Qa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ds=class extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(s,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ra.copy(i.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),Pa.subVectors(this.max,Ss),Ar.subVectors(e.a,Ss),Cr.subVectors(e.b,Ss),Rr.subVectors(e.c,Ss),Mi.subVectors(Cr,Ar),Si.subVectors(Rr,Cr),Ji.subVectors(Ar,Rr);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Ji.z,Ji.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Ji.z,0,-Ji.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Ji.y,Ji.x,0];return!oc(t,Ar,Cr,Rr,Pa)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Ar,Cr,Rr,Pa))?!1:(Ia.crossVectors(Mi,Si),t=[Ia.x,Ia.y,Ia.z],oc(t,Ar,Cr,Rr,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new k,new k,new k,new k,new k,new k,new k,new k],Fn=new k,Ra=new Ii,Ar=new k,Cr=new k,Rr=new k,Mi=new k,Si=new k,Ji=new k,Ss=new k,Pa=new k,Ia=new k,ji=new k;function oc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ji.fromArray(n,s);let o=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),h=i.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Dm=new Ii,ws=new k,lc=new k,Li=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ws,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(lc)),this.expandByPoint(ws.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},si=new k,cc=new k,La=new k,wi=new k,hc=new k,Da=new k,uc=new k,Di=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cc.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(cc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(La),o=wi.dot(this.direction),c=-wi.dot(La),l=wi.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),m=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),m=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cc).addScaledVector(La,d),m}intersectSphere(e,t){si.subVectors(e.center,this.origin);let i=si.dot(this.direction),r=si.dot(si)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,s){hc.subVectors(t,e),Da.subVectors(i,e),uc.crossVectors(hc,Da);let a=this.direction.dot(uc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,e);let c=o*this.direction.dot(Da.crossVectors(wi,Da));if(c<0)return null;let l=o*this.direction.dot(hc.cross(wi));if(l<0||c+l>a)return null;let h=-o*wi.dot(uc);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class n{constructor(e,t,i,r,s,a,o,c,l,h,u,d,m,g,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,h,u,d,m,g,x,f)}set(e,t,i,r,s,a,o,c,l,h,u,d,m,g,x,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,m=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,m=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-m,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,Um)}lookAt(e,t,i){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ei.crossVectors(i,pn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ei.crossVectors(i,pn)),Ei.normalize(),Na.crossVectors(pn,Ei),r[0]=Ei.x,r[4]=Na.x,r[8]=pn.x,r[1]=Ei.y,r[5]=Na.y,r[9]=pn.y,r[2]=Ei.z,r[6]=Na.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],m=i[13],g=i[2],x=i[6],f=i[10],p=i[14],b=i[3],S=i[7],y=i[11],T=i[15],w=r[0],R=r[4],P=r[8],v=r[12],_=r[1],A=r[5],L=r[9],N=r[13],O=r[2],D=r[6],z=r[10],Y=r[14],V=r[3],Q=r[7],le=r[11],ue=r[15];return s[0]=a*w+o*_+c*O+l*V,s[4]=a*R+o*A+c*D+l*Q,s[8]=a*P+o*L+c*z+l*le,s[12]=a*v+o*N+c*Y+l*ue,s[1]=h*w+u*_+d*O+m*V,s[5]=h*R+u*A+d*D+m*Q,s[9]=h*P+u*L+d*z+m*le,s[13]=h*v+u*N+d*Y+m*ue,s[2]=g*w+x*_+f*O+p*V,s[6]=g*R+x*A+f*D+p*Q,s[10]=g*P+x*L+f*z+p*le,s[14]=g*v+x*N+f*Y+p*ue,s[3]=b*w+S*_+y*O+T*V,s[7]=b*R+S*A+y*D+T*Q,s[11]=b*P+S*L+y*z+T*le,s[15]=b*v+S*N+y*Y+T*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],x=e[7],f=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*m-i*c*m)+x*(+t*c*m-t*l*d+s*a*d-r*a*m+r*l*h-s*c*h)+f*(+t*l*u-t*o*m-s*a*u+i*a*m+s*o*h-i*l*h)+p*(-r*o*h-t*c*u+t*o*d+r*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],f=e[14],p=e[15],b=u*f*l-x*d*l+x*c*m-o*f*m-u*c*p+o*d*p,S=g*d*l-h*f*l-g*c*m+a*f*m+h*c*p-a*d*p,y=h*x*l-g*u*l+g*o*m-a*x*m-h*o*p+a*u*p,T=g*u*c-h*x*c-g*o*d+a*x*d+h*o*f-a*u*f,w=t*b+i*S+r*y+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=b*R,e[1]=(x*d*s-u*f*s-x*r*m+i*f*m+u*r*p-i*d*p)*R,e[2]=(o*f*s-x*c*s+x*r*l-i*f*l-o*r*p+i*c*p)*R,e[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*m-i*c*m)*R,e[4]=S*R,e[5]=(h*f*s-g*d*s+g*r*m-t*f*m-h*r*p+t*d*p)*R,e[6]=(g*c*s-a*f*s-g*r*l+t*f*l+a*r*p-t*c*p)*R,e[7]=(a*d*s-h*c*s+h*r*l-t*d*l-a*r*m+t*c*m)*R,e[8]=y*R,e[9]=(g*u*s-h*x*s-g*i*m+t*x*m+h*i*p-t*u*p)*R,e[10]=(a*x*s-g*o*s+g*i*l-t*x*l-a*i*p+t*o*p)*R,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*m-t*o*m)*R,e[12]=T*R,e[13]=(h*x*r-g*u*r+g*i*d-t*x*d-h*i*f+t*u*f)*R,e[14]=(g*o*r-a*x*r-g*i*c+t*x*c+a*i*f-t*o*f)*R,e[15]=(a*u*r-h*o*r+h*i*c-t*u*c-a*i*d+t*o*d)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,m=s*h,g=s*u,x=a*h,f=a*u,p=o*u,b=c*l,S=c*h,y=c*u,T=i.x,w=i.y,R=i.z;return r[0]=(1-(x+p))*T,r[1]=(m+y)*T,r[2]=(g-S)*T,r[3]=0,r[4]=(m-y)*w,r[5]=(1-(d+p))*w,r[6]=(f+b)*w,r[7]=0,r[8]=(g+S)*R,r[9]=(f-b)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Pr.set(r[0],r[1],r[2]).length(),a=Pr.set(r[4],r[5],r[6]).length(),o=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],kn.copy(this);let l=1/s,h=1/a,u=1/o;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=zn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),g,x;if(c)g=s/(a-s),x=a*s/(a-s);else if(o===zn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Is)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=zn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),g,x;if(c)g=1/(a-s),x=a/(a-s);else if(o===zn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Is)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new k,kn=new Tt,Nm=new k(0,0,0),Um=new k(1,1,1),Ei=new k,Na=new k,pn=new k,ku=new Tt,Ou=new Rn,Hn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fm=0,Bu=new k,Ir=new Rn,ai=new Tt,Ua=new k,Es=new k,km=new k,Om=new Rn,zu=new k(1,0,0),Hu=new k(0,1,0),Vu=new k(0,0,1),Gu={type:"added"},Bm={type:"removed"},Lr={type:"childadded",child:null},dc={type:"childremoved",child:null},jt=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Hn,i=new Rn,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Be}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ua.copy(e):Ua.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Es,Ua,this.up):ai.lookAt(Ua,Es,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(ai),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};jt.DEFAULT_UP=new k(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new k,oi=new k,fc=new k,li=new k,Dr=new k,Nr=new k,Wu=new k,pc=new k,mc=new k,gc=new k,xc=new Mt,vc=new Mt,_c=new Mt,Ci=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),On.subVectors(e,t),r.cross(On);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){On.subVectors(r,t),oi.subVectors(i,t),fc.subVectors(e,t);let a=On.dot(On),o=On.dot(oi),c=On.dot(fc),l=oi.dot(oi),h=oi.dot(fc),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return xc.setScalar(0),vc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,i),_c.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xc,s.x),a.addScaledVector(vc,s.y),a.addScaledVector(_c,s.z),a}static isFrontFacing(e,t,i,r){return On.subVectors(i,t),oi.subVectors(e,t),On.cross(oi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),On.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Dr.subVectors(r,i),Nr.subVectors(s,i),pc.subVectors(e,i);let c=Dr.dot(pc),l=Nr.dot(pc);if(c<=0&&l<=0)return t.copy(i);mc.subVectors(e,r);let h=Dr.dot(mc),u=Nr.dot(mc);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Dr,a);gc.subVectors(e,s);let m=Dr.dot(gc),g=Nr.dot(gc);if(g>=0&&m<=g)return t.copy(s);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Nr,o);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Wu.subVectors(s,r),o=(u-h)/(u-h+(m-g)),t.copy(r).addScaledVector(Wu,o);let p=1/(f+x+d);return a=x*p,o=d*p,t.copy(i).addScaledVector(Dr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function yc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var it=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Jc(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=yc(a,s,e+1/3),this.g=yc(a,s,e),this.b=yc(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=Hd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return st.workingToColorSpace(zt.copy(this),e),Math.round(je(zt.r*255,0,255))*65536+Math.round(je(zt.g*255,0,255))*256+Math.round(je(zt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(zt.copy(this),t);let i=zt.r,r=zt.g,s=zt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Kt){st.workingToColorSpace(zt.copy(this),e);let t=zt.r,i=zt.g,r=zt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Fa);let i=Cs(Ti.h,Fa.h,t),r=Cs(Ti.s,Fa.s,t),s=Cs(Ti.l,Fa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new it;it.NAMES=Hd;var zm=0,Ni=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=ir,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ya&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==Ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Us=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new k,ka=new Le,Hm=0,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Or(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Or(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Or(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Or(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),r=Zt(r,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var Fs=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ks=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vt=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vm=0,Tn=new Tt,bc=new jt,Ur=new k,mn=new Ii,Ts=new Ii,Ut=new k,Zn=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qc(e)?ks:Fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(mn.min,Ts.min),mn.expandByPoint(Ut),Ut.addVectors(mn.max,Ts.max),mn.expandByPoint(Ut)):(mn.expandByPoint(Ts.min),mn.expandByPoint(Ts.max))}mn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ut.fromBufferAttribute(o,l),c&&(Ur.fromBufferAttribute(e,l),Ut.add(Ur)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new k,c[P]=new k;let l=new k,h=new k,u=new k,d=new Le,m=new Le,g=new Le,x=new k,f=new k;function p(P,v,_){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,v),g.fromBufferAttribute(s,_),h.sub(l),u.sub(l),m.sub(d),g.sub(d);let A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(A),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(A),o[P].add(x),o[v].add(x),o[_].add(x),c[P].add(f),c[v].add(f),c[_].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,v=b.length;P<v;++P){let _=b[P],A=_.start,L=_.count;for(let N=A,O=A+L;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new k,y=new k,T=new k,w=new k;function R(P){T.fromBufferAttribute(r,P),w.copy(T);let v=o[P];S.copy(v),S.sub(T.multiplyScalar(T.dot(v))).normalize(),y.crossVectors(w,v);let A=y.dot(c[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,A)}for(let P=0,v=b.length;P<v;++P){let _=b[P],A=_.start,L=_.count;for(let N=A,O=A+L;N<O;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new k,s=new k,a=new k,o=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let x=0,f=c.length;x<f;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[m++]}return new Jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=e(d,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new Tt,Qi=new Di,Oa=new Li,Xu=new k,Ba=new k,za=new k,Ha=new k,Mc=new k,Va=new k,qu=new k,Ga=new k,Qt=class extends jt{constructor(e=new Zn,t=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Va.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Mc.fromBufferAttribute(u,e),a?Va.addScaledVector(Mc,h):Va.addScaledVector(Mc.sub(t),h))}t.add(Va)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(Oa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Oa,Xu)===null||Qi.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&($u.copy(s).invert(),Qi.copy(e.ray).applyMatrix4($u),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=a[f.materialIndex],b=Math.max(f.start,m.start),S=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let y=b,T=S;y<T;y+=3){let w=o.getX(y),R=o.getX(y+1),P=o.getX(y+2);r=Wa(this,p,e,i,l,h,u,w,R,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let b=o.getX(f),S=o.getX(f+1),y=o.getX(f+2);r=Wa(this,a,e,i,l,h,u,b,S,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=a[f.materialIndex],b=Math.max(f.start,m.start),S=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let y=b,T=S;y<T;y+=3){let w=y,R=y+1,P=y+2;r=Wa(this,p,e,i,l,h,u,w,R,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let b=f,S=f+1,y=f+2;r=Wa(this,a,e,i,l,h,u,b,S,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}};function Gm(n,e,t,i,r,s,a,o){let c;if(e.side===kt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===hi,o),c===null)return null;Ga.copy(o),Ga.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ga);return l<t.near||l>t.far?null:{distance:l,point:Ga.clone(),object:n}}function Wa(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Ba),n.getVertexPosition(c,za),n.getVertexPosition(l,Ha);let h=Gm(n,e,t,i,Ba,za,Ha,qu);if(h){let u=new k;Ci.getBarycoord(qu,Ba,za,Ha,u),r&&(h.uv=Ci.getInterpolatedAttribute(r,o,c,l,u,new Le)),s&&(h.uv1=Ci.getInterpolatedAttribute(s,o,c,l,u,new Le)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,c,l,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};Ci.getNormal(Ba,za,Ha,d.normal),h.face=d,h.barycoord=u}return h}var Wr=class n extends Zn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(x,f,p,b,S,y,T,w,R,P,v){let _=y/R,A=T/P,L=y/2,N=T/2,O=w/2,D=R+1,z=P+1,Y=0,V=0,Q=new k;for(let le=0;le<z;le++){let ue=le*A-N;for(let Re=0;Re<D;Re++){let $e=Re*_-L;Q[x]=$e*b,Q[f]=ue*S,Q[p]=O,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[f]=0,Q[p]=w>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Re/R),u.push(1-le/P),Y+=1}}for(let le=0;le<P;le++)for(let ue=0;ue<R;ue++){let Re=d+ue+D*le,$e=d+ue+D*(le+1),rt=d+(ue+1)+D*(le+1),Ye=d+(ue+1)+D*le;c.push(Re,$e,Ye),c.push($e,rt,Ye),V+=6}o.addGroup(m,V,v),m+=V,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=hr(n[t]);for(let r in i)e[r]=i[r]}return e}function Wm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function eh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Vd={clone:hr,merge:Wt},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Os=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new k,Yu=new Le,Zu=new Le,Ht=class extends Os{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Zu),t.subVectors(Zu,Yu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(As*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,kr=1,to=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(Fr,kr,e,t);r.layers=this.layers,this.add(r);let s=new Ht(Fr,kr,e,t);s.layers=this.layers,this.add(s);let a=new Ht(Fr,kr,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Fr,kr,e,t);o.layers=this.layers,this.add(o);let c=new Ht(Fr,kr,e,t);c.layers=this.layers,this.add(c);let l=new Ht(Fr,kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Is)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Bs=class extends Gt{constructor(e=[],t=lr,i,r,s,a,o,c,l,h){super(e,t,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},no=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Bs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wr(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:ui});s.uniforms.tEquirect.value=t;let a=new Qt(r,s),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=gn),new to(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},nr=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),p=this._getHandJoint(l,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var zs=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Sc=new k,Ym=new k,Zm=new Be,An=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sc.subVectors(i,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Sc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zm.getNormalMatrix(e),r=this.coplanarPoint(Sc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Li,Km=new Le(.5,.5),$a=new k,Xr=class{constructor(e=new An,t=new An,i=new An,r=new An,s=new An,a=new An){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],m=s[7],g=s[8],x=s[9],f=s[10],p=s[11],b=s[12],S=s[13],y=s[14],T=s[15];if(r[0].setComponents(l-a,m-h,p-g,T-b).normalize(),r[1].setComponents(l+a,m+h,p+g,T+b).normalize(),r[2].setComponents(l+o,m+u,p+x,T+S).normalize(),r[3].setComponents(l-o,m-u,p-x,T-S).normalize(),i)r[4].setComponents(c,d,f,y).normalize(),r[5].setComponents(l-c,m-d,p-f,T-y).normalize();else if(r[4].setComponents(l-c,m-d,p-f,T-y).normalize(),t===zn)r[5].setComponents(l+c,m+d,p+f,T+y).normalize();else if(t===Is)r[5].setComponents(c,d,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Km.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if($a.x=r.normal.x>0?e.max.x:e.min.x,$a.y=r.normal.y>0?e.max.y:e.min.y,$a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ar=class extends Gt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hs=class extends Gt{constructor(e,t,i=zi,r,s,a,o=Cn,c=Cn,l,h=zr,u=1){if(h!==zr&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vs=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var io=class n extends Zn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(s.slice(),3)),this.setAttribute("uv",new Vt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let S=new k,y=new k,T=new k;for(let w=0;w<t.length;w+=3)m(t[w+0],S),m(t[w+1],y),m(t[w+2],T),c(S,y,T,b)}function c(b,S,y,T){let w=T+1,R=[];for(let P=0;P<=w;P++){R[P]=[];let v=b.clone().lerp(y,P/w),_=S.clone().lerp(y,P/w),A=w-P;for(let L=0;L<=A;L++)L===0&&P===w?R[P][L]=v:R[P][L]=v.clone().lerp(_,L/A)}for(let P=0;P<w;P++)for(let v=0;v<2*(w-P)-1;v++){let _=Math.floor(v/2);v%2===0?(d(R[P][_+1]),d(R[P+1][_]),d(R[P][_])):(d(R[P][_+1]),d(R[P+1][_+1]),d(R[P+1][_]))}}function l(b){let S=new k;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(b),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function h(){let b=new k;for(let S=0;S<s.length;S+=3){b.x=s[S+0],b.y=s[S+1],b.z=s[S+2];let y=f(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(y,1-T)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let S=a[b+0],y=a[b+2],T=a[b+4],w=Math.max(S,y,T),R=Math.min(S,y,T);w>.9&&R<.1&&(S<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function m(b,S){let y=b*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let b=new k,S=new k,y=new k,T=new k,w=new Le,R=new Le,P=new Le;for(let v=0,_=0;v<s.length;v+=9,_+=6){b.set(s[v+0],s[v+1],s[v+2]),S.set(s[v+3],s[v+4],s[v+5]),y.set(s[v+6],s[v+7],s[v+8]),w.set(a[_+0],a[_+1]),R.set(a[_+2],a[_+3]),P.set(a[_+4],a[_+5]),T.copy(b).add(S).add(y).divideScalar(3);let A=f(T);x(w,_+0,b,A),x(R,_+2,S,A),x(P,_+4,y,A)}}function x(b,S,y,T){T<0&&b.x===1&&(a[S]=b.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Gs=class n extends io{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ws=class n extends Zn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,m=[],g=[],x=[],f=[];for(let p=0;p<h;p++){let b=p*d-a;for(let S=0;S<l;S++){let y=S*u-s;g.push(y,-b,0),x.push(0,0,1),f.push(S/o),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let S=b+l*p,y=b+l*(p+1),T=b+1+l*(p+1),w=b+1+l*p;m.push(S,y,w),m.push(y,T,w)}this.setIndex(m),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var $s=class n extends Zn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new k,d=new k,m=[],g=[],x=[],f=[];for(let p=0;p<=i;p++){let b=[],S=p/i,y=0;p===0&&a===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let w=T/t;u.x=-e*Math.cos(r+w*s)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(r+w*s)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(w+y,1-S),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let S=h[p][b+1],y=h[p][b],T=h[p+1][b],w=h[p+1][b+1];(p!==0||a>0)&&m.push(S,y,w),(p!==i-1||c<Math.PI)&&m.push(y,T,w)}this.setIndex(m),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ro=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Jm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var or=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends or{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:s=e,o=2*t-i;break;case Ac:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tc:a=e,c=2*i-t;break;case Ac:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),x=g*g,f=x*g,p=-d*f+2*d*x-d*g,b=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-m)*f+(1.5+m)*x+.5*g,y=m*f-m*x;for(let T=0;T!==o;++T)s[T]=p*a[h+T]+b*a[l+T]+S*a[c+T]+y*a[u+T];return s}},oo=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},lo=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xa(t,this.TimeBufferType),this.values=Xa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xa(e.times,Array),values:Xa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Jm(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===qa,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,d=u-i,m=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let m=0;m!==i;++m)t[d+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ja;var Ui=class extends vn{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Rs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends vn{constructor(e,t,i,r){super(e,t,i,r)}};co.prototype.ValueTypeName="color";var ho=class extends vn{constructor(e,t,i,r){super(e,t,i,r)}};ho.prototype.ValueTypeName="number";var uo=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Rn.slerpFlat(s,0,a,l-o,a,l,c);return s}},qs=class extends vn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends vn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Rs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends vn{constructor(e,t,i,r){super(e,t,i,r)}};fo.prototype.ValueTypeName="vector";var po=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gd=new po,mo=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var wc=new Tt,Ku=new k,Ju=new k,Pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ku),Ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ju),t.updateMatrixWorld(),wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zs=class extends Os{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends Pc{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ks=class extends Ys{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var go=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var th="\\[\\]\\.:\\/",jm=new RegExp("["+th+"]","g"),nh="[^"+th+"]",Qm="[^"+th.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",nh),tg=/(WCOD+)?/.source.replace("WCOD",Qm),ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),rg=new RegExp("^"+eg+tg+ng+ig+"$"),sg=["material","materials","bones","map"],Lc=class{constructor(e,t,i){let r=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);sg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Lc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lb=new Float32Array(1);var Yr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Js=class extends qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ih(n,e,t,i){let r=ag(i);switch(t){case Wc:return n*e;case Xc:return n*e/r.components*r.byteLength;case Po:return n*e/r.components*r.byteLength;case qc:return n*e*2/r.components*r.byteLength;case Io:return n*e*2/r.components*r.byteLength;case $c:return n*e*3/r.components*r.byteLength;case Pn:return n*e*4/r.components*r.byteLength;case Lo:return n*e*4/r.components*r.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:case Fo:return Math.max(n,16)*Math.max(e,8)/4;case Do:case Uo:return Math.max(n,8)*Math.max(e,8)/2;case ko:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case il:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sl:case al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(n){switch(n){case Vn:case zc:return{byteLength:1,components:1};case Zr:case Hc:case Kr:return{byteLength:2,components:1};case Co:case Ro:return{byteLength:2,components:4};case zi:case Ao:case jn:return{byteLength:4,components:1};case Vc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lg(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,o0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Ex=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:cg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:dg,alphatest_fragment:fg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:xg,batching_vertex:vg,begin_vertex:_g,beginnormal_vertex:yg,bsdfs:bg,iridescence_fragment:Mg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Ag,color_fragment:Cg,color_pars_fragment:Rg,color_pars_vertex:Pg,color_vertex:Ig,common:Lg,cube_uv_reflection_fragment:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:kg,emissivemap_pars_fragment:Og,colorspace_fragment:Bg,colorspace_pars_fragment:zg,envmap_fragment:Hg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Gg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:t0,envmap_vertex:$g,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Zg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:Jg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:r0,lights_phong_pars_fragment:s0,lights_physical_fragment:a0,lights_physical_pars_fragment:o0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:x0,map_particle_pars_fragment:v0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:y0,morphinstance_vertex:b0,morphcolor_vertex:M0,morphnormal_vertex:S0,morphtarget_pars_vertex:w0,morphtarget_vertex:E0,normal_fragment_begin:T0,normal_fragment_maps:A0,normal_pars_fragment:C0,normal_pars_vertex:R0,normal_vertex:P0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:U0,opaque_fragment:F0,packing:k0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:H0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:$0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:K0,skinnormal_vertex:J0,specularmap_fragment:j0,specularmap_pars_fragment:Q0,tonemapping_fragment:ex,tonemapping_pars_fragment:tx,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:rx,uv_pars_vertex:sx,uv_vertex:ax,worldpos_vertex:ox,background_vert:lx,background_frag:cx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:dx,cube_frag:fx,depth_vert:px,depth_frag:mx,distanceRGBA_vert:gx,distanceRGBA_frag:xx,equirect_vert:vx,equirect_frag:_x,linedashed_vert:yx,linedashed_frag:bx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:wx,meshlambert_frag:Ex,meshmatcap_vert:Tx,meshmatcap_frag:Ax,meshnormal_vert:Cx,meshnormal_frag:Rx,meshphong_vert:Px,meshphong_frag:Ix,meshphysical_vert:Lx,meshphysical_frag:Dx,meshtoon_vert:Nx,meshtoon_frag:Ux,points_vert:Fx,points_frag:kx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:zx,sprite_frag:Hx},ce={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Qn={basic:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new it(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Wt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Wt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new it(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Wt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Wt([ce.points,ce.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Wt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Wt([ce.common,ce.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Wt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Wt([ce.sprite,ce.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Wt([ce.common,ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Wt([ce.lights,ce.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Qn.physical={uniforms:Wt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var ol={r:0,b:0,g:0},ur=new Hn,Vx=new Tt;function Gx(n,e,t,i,r,s,a){let o=new it(0),c=s===!0?0:1,l,h,u=null,d=0,m=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function x(S){let y=!1,T=g(S);T===null?p(o,c):T&&T.isColor&&(p(T,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(S,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===js)?(h===void 0&&(h=new Qt(new Wr(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:hr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ur.copy(y.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(ur)),h.material.toneMapped=st.getTransfer(T.colorSpace)!==ht,(u!==T||d!==T.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,m=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Qt(new Ws(2,2),new xn({name:"BackgroundMaterial",uniforms:hr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=st.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,m=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,y){S.getRGB(ol,eh(n)),i.buffers.color.setClear(ol.r,ol.g,ol.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:x,addToRenderList:f,dispose:b}}function Wx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(_,A,L,N,O){let D=!1,z=u(N,L,A);s!==z&&(s=z,l(s.object)),D=m(_,N,L,O),D&&g(_,N,L,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,y(_,A,L,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,A,L){let N=L.wireframe===!0,O=i[_.id];O===void 0&&(O={},i[_.id]=O);let D=O[A.id];D===void 0&&(D={},O[A.id]=D);let z=D[N];return z===void 0&&(z=d(c()),D[N]=z),z}function d(_){let A=[],L=[],N=[];for(let O=0;O<t;O++)A[O]=0,L[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:N,object:_,attributes:{},index:null}}function m(_,A,L,N){let O=s.attributes,D=A.attributes,z=0,Y=L.getAttributes();for(let V in Y)if(Y[V].location>=0){let le=O[V],ue=D[V];if(ue===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor)),le===void 0||le.attribute!==ue||ue&&le.data!==ue.data)return!0;z++}return s.attributesNum!==z||s.index!==N}function g(_,A,L,N){let O={},D=A.attributes,z=0,Y=L.getAttributes();for(let V in Y)if(Y[V].location>=0){let le=D[V];le===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(le=_.instanceColor));let ue={};ue.attribute=le,le&&le.data&&(ue.data=le.data),O[V]=ue,z++}s.attributes=O,s.attributesNum=z,s.index=N}function x(){let _=s.newAttributes;for(let A=0,L=_.length;A<L;A++)_[A]=0}function f(_){p(_,0)}function p(_,A){let L=s.newAttributes,N=s.enabledAttributes,O=s.attributeDivisors;L[_]=1,N[_]===0&&(n.enableVertexAttribArray(_),N[_]=1),O[_]!==A&&(n.vertexAttribDivisor(_,A),O[_]=A)}function b(){let _=s.newAttributes,A=s.enabledAttributes;for(let L=0,N=A.length;L<N;L++)A[L]!==_[L]&&(n.disableVertexAttribArray(L),A[L]=0)}function S(_,A,L,N,O,D,z){z===!0?n.vertexAttribIPointer(_,A,L,O,D):n.vertexAttribPointer(_,A,L,N,O,D)}function y(_,A,L,N){x();let O=N.attributes,D=L.getAttributes(),z=A.defaultAttributeValues;for(let Y in D){let V=D[Y];if(V.location>=0){let Q=O[Y];if(Q===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let le=Q.normalized,ue=Q.itemSize,Re=e.get(Q);if(Re===void 0)continue;let $e=Re.buffer,rt=Re.type,Ye=Re.bytesPerElement,q=rt===n.INT||rt===n.UNSIGNED_INT||Q.gpuType===Ao;if(Q.isInterleavedBufferAttribute){let K=Q.data,me=K.stride,De=Q.offset;if(K.isInstancedInterleavedBuffer){for(let Me=0;Me<V.locationSize;Me++)p(V.location+Me,K.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Me=0;Me<V.locationSize;Me++)f(V.location+Me);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let Me=0;Me<V.locationSize;Me++)S(V.location+Me,ue/V.locationSize,rt,le,me*Ye,(De+ue/V.locationSize*Me)*Ye,q)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)p(V.location+K,Q.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<V.locationSize;K++)f(V.location+K);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let K=0;K<V.locationSize;K++)S(V.location+K,ue/V.locationSize,rt,le,ue*Ye,ue/V.locationSize*K*Ye,q)}}else if(z!==void 0){let le=z[Y];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(V.location,le);break;case 3:n.vertexAttrib3fv(V.location,le);break;case 4:n.vertexAttrib4fv(V.location,le);break;default:n.vertexAttrib1fv(V.location,le)}}}}b()}function T(){P();for(let _ in i){let A=i[_];for(let L in A){let N=A[L];for(let O in N)h(N[O].object),delete N[O];delete A[L]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let L in A){let N=A[L];for(let O in N)h(N[O].object),delete N[O];delete A[L]}delete i[_.id]}function R(_){for(let A in i){let L=i[A];if(L[_.id]===void 0)continue;let N=L[_.id];for(let O in N)h(N[O].object),delete N[O];delete L[_.id]}}function P(){v(),a=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function $x(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,i,1)}function c(l,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Xx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Pn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Vn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==jn&&!P)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function qx(n){let e=this,t=null,i=0,r=!1,s=!1,a=new An,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||r;return r=d,i=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!f)s?h(null):l();else{let b=s?0:i,S=b*4,y=p.clippingState||null;c.value=y,y=h(g,d,S,m);for(let T=0;T!==S;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=c.value,g!==!0||f===null){let p=m+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<p)&&(f=new Float32Array(p));for(let S=0,y=m;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(b,o),a.normal.toArray(f,y),f[y+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function Yx(n){let e=new WeakMap;function t(a,o){return o===wo?a.mapping=lr:o===Eo&&(a.mapping=cr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===wo||o===Eo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new no(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ts=4,Wd=[.125,.215,.35,.446,.526,.582],pr=20,rh=new Zs,$d=new it,sh=null,ah=0,oh=0,lh=!1,fr=(1+Math.sqrt(5))/2,es=1/fr,Xd=[new k(-fr,es,0),new k(fr,es,0),new k(-es,0,fr),new k(es,0,fr),new k(0,fr,-es),new k(0,fr,es),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Zx=new k,hl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Zx}=s;sh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,ah,oh),this._renderer.xr.enabled=lh,e.scissorTest=!1,ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Kr,format:Pn,colorSpace:sr,depthBuffer:!1},r=qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kx(s)),this._blurMaterial=Jx(s,e,t)}return r}_compileMaterial(e){let t=new Qt(this._lodPlanes[0],e);this._renderer.compile(t,rh)}_sceneToCubeUV(e,t,i,r,s){let c=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor($d),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Us({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),f=new Qt(new Wr,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy($d),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[S],s.y,s.z)):y===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[S]));let T=this._cubeSize;ll(r,y*T,S>2?T:0,T,T),u.setRenderTarget(r),p&&u.render(f,c),u.render(e,c)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===lr||e.mapping===cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;ll(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,rh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Xd[(r-s-1)%Xd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[r],l),d=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*pr-1),x=s/g,f=isFinite(s)?1+Math.floor(h*x):pr;f>pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${pr}`);let p=[],b=0;for(let R=0;R<pr;++R){let P=R/x,v=Math.exp(-P*P/2);p.push(v),R===0?b+=v:R<f&&(b+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let y=this._sizeLods[r],T=3*y*(r>S-ts?r-S+ts:0),w=4*(this._cubeSize-y);ll(t,T,w,3*y,2*y),c.setRenderTarget(t),c.render(u,rh)}};function Kx(n){let e=[],t=[],i=[],r=n,s=n-ts+1+Wd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-ts?c=Wd[a-n+ts-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,f=2,p=1,b=new Float32Array(x*g*m),S=new Float32Array(f*g*m),y=new Float32Array(p*g*m);for(let w=0;w<m;w++){let R=w%3*2/3-1,P=w>2?0:-1,v=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(v,x*g*w),S.set(d,f*g*w);let _=[w,w,w,w,w,w];y.set(_,p*g*w)}let T=new Zn;T.setAttribute("position",new Jt(b,x)),T.setAttribute("uv",new Jt(S,f)),T.setAttribute("faceIndex",new Jt(y,p)),e.push(T),r>ts&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qd(n,e,t){let i=new Yn(n,e,t);return i.texture.mapping=js,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ll(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Jx(n,e,t){let i=new Float32Array(pr),r=new k(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Yd(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Zd(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function jx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===wo||c===Eo,h=c===lr||c===cr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new hl(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new hl(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Qx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Vr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ev(n,e,t,i){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let b=m.array;x=m.version;for(let S=0,y=b.length;S<y;S+=3){let T=b[S+0],w=b[S+1],R=b[S+2];d.push(T,w,w,R,R,T)}}else if(g!==void 0){let b=g.array;x=g.version;for(let S=0,y=b.length/3-1;S<y;S+=3){let T=S+0,w=S+1,R=S+2;d.push(T,w,w,R,R,T)}}else return;let f=new(Qc(d)?ks:Fs)(d,1);f.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,f)}function h(u){let d=s.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function tv(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,m){n.drawElements(i,m,s,d*a),t.update(m,i,1)}function l(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*a,g),t.update(m,i,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];t.update(f,i,1)}function u(d,m,g,x){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)l(d[p]/a,m[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=m[b]*x[b];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function iv(n,e,t){let i=new WeakMap,r=new Mt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let v=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*u),R=new Ds(w,y,T,u);R.type=jn,R.needsUpdate=!0;let P=S*4;for(let _=0;_<u;_++){let A=f[_],L=p[_],N=b[_],O=y*T*4*_;for(let D=0;D<A.count;D++){let z=D*P;m===!0&&(r.fromBufferAttribute(A,D),w[O+z+0]=r.x,w[O+z+1]=r.y,w[O+z+2]=r.z,w[O+z+3]=0),g===!0&&(r.fromBufferAttribute(L,D),w[O+z+4]=r.x,w[O+z+5]=r.y,w[O+z+6]=r.z,w[O+z+7]=0),x===!0&&(r.fromBufferAttribute(N,D),w[O+z+8]=r.x,w[O+z+9]=r.y,w[O+z+10]=r.z,w[O+z+11]=N.itemSize===4?r.w:1)}}d={count:u,texture:R,size:new Le(y,T)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function rv(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var mf=new Gt,Kd=new Hs(1,1),gf=new Ds,xf=new eo,vf=new Bs,Jd=[],jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Jd[r];if(s===void 0&&(s=new Float32Array(r),Jd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dl(n,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;tf.set(i),n.uniformMatrix2fv(this.addr,!1,tf),It(t,i)}}function hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;ef.set(i),n.uniformMatrix3fv(this.addr,!1,ef),It(t,i)}}function uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),It(t,i)}}function dv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function yv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Kd.compareFunction=Zc,s=Kd):s=mf,t.setTexture2D(e||s,r)}function bv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||xf,r)}function Mv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||vf,r)}function Sv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||gf,r)}function wv(n){switch(n){case 5126:return sv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return vv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Ev(n,e){n.uniform1fv(this.addr,e)}function Tv(n,e){let t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function Av(n,e){let t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function Cv(n,e){let t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function Rv(n,e){let t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Pv(n,e){let t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Iv(n,e){let t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lv(n,e){n.uniform1iv(this.addr,e)}function Dv(n,e){n.uniform2iv(this.addr,e)}function Nv(n,e){n.uniform3iv(this.addr,e)}function Uv(n,e){n.uniform4iv(this.addr,e)}function Fv(n,e){n.uniform1uiv(this.addr,e)}function kv(n,e){n.uniform2uiv(this.addr,e)}function Ov(n,e){n.uniform3uiv(this.addr,e)}function Bv(n,e){n.uniform4uiv(this.addr,e)}function zv(n,e,t){let i=this.cache,r=e.length,s=dl(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||mf,s[a])}function Hv(n,e,t){let i=this.cache,r=e.length,s=dl(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||xf,s[a])}function Vv(n,e,t){let i=this.cache,r=e.length,s=dl(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||vf,s[a])}function Gv(n,e,t){let i=this.cache,r=e.length,s=dl(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||gf,s[a])}function Wv(n){switch(n){case 5126:return Ev;case 35664:return Tv;case 35665:return Av;case 35666:return Cv;case 35674:return Rv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return kv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}var hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}},uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wv(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},ch=/(\w+)(\])?(\[|\.)?/g;function nf(n,e){n.seq.push(e),n.map[e.id]=e}function $v(n,e,t){let i=n.name,r=i.length;for(ch.lastIndex=0;;){let s=ch.exec(i),a=ch.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){nf(t,l===void 0?new hh(o,n,e):new uh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new dh(o),nf(t,u)),t=u}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);$v(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function rf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Xv=37297,qv=0;function Yv(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var sf=new Be;function Zv(n){st._getMatrix(sf,st.workingColorSpace,n);let e=`mat3( ${sf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Ps:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function af(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Yv(n.getShaderSource(e),o)}else return s}function Kv(n,e){let t=Zv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jv(n,e){let t;switch(e){case bd:t="Linear";break;case Md:t="Reinhard";break;case Sd:t="Cineon";break;case wd:t="ACESFilmic";break;case Td:t="AgX";break;case Ad:t="Neutral";break;case Ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cl=new k;function jv(){st.getLuminanceCoefficients(cl);let n=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function e_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function t_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ra(n){return n!==""}function of(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(n){return n.replace(n_,r_)}var i_=new Map;function r_(n,e){let t=Ke[e];if(t===void 0){let i=i_.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fh(t)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(n){return n.replace(s_,a_)}function a_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function o_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ed?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function l_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case lr:case cr:e="ENVMAP_TYPE_CUBE";break;case js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function c_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===cr&&(e="ENVMAP_MODE_REFRACTION"),e}function h_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Oc:e="ENVMAP_BLENDING_MULTIPLY";break;case _d:e="ENVMAP_BLENDING_MIX";break;case yd:e="ENVMAP_BLENDING_ADD";break}return e}function u_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function d_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=o_(t),l=l_(t),h=c_(t),u=h_(t),d=u_(t),m=Qv(t),g=e_(s),x=r.createProgram(),f,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),p.length>0&&(p+=`
`)):(f=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),p=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?Ke.tonemapping_pars_fragment:"",t.toneMapping!==di?Jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Kv("linearToOutputTexel",t.outputColorSpace),jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=fh(a),a=of(a,t),a=lf(a,t),o=fh(o),o=of(o,t),o=lf(o,t),a=cf(a),o=cf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+f+a,y=b+p+o,T=rf(r,r.VERTEX_SHADER,S),w=rf(r,r.FRAGMENT_SHADER,y);r.attachShader(x,T),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(A){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",N=r.getShaderInfoLog(T)||"",O=r.getShaderInfoLog(w)||"",D=L.trim(),z=N.trim(),Y=O.trim(),V=!0,Q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,w);else{let le=af(r,T,"vertex"),ue=af(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+le+`
`+ue)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(z===""||Y==="")&&(Q=!1);Q&&(A.diagnostics={runnable:V,programLog:D,vertexShader:{log:z,prefix:f},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(T),r.deleteShader(w),P=new ns(r,x),v=t_(r,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Xv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var f_=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mh(e),t.set(e,i)),i}},mh=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function p_(n,e,t,i,r,s,a){let o=new Ns,c=new ph,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,_,A,L,N){let O=L.fog,D=N.geometry,z=v.isMeshStandardMaterial?L.environment:null,Y=(v.isMeshStandardMaterial?t:e).get(v.envMap||z),V=Y&&Y.mapping===js?Y.image.height:null,Q=g[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let le=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ue=le!==void 0?le.length:0,Re=0;D.morphAttributes.position!==void 0&&(Re=1),D.morphAttributes.normal!==void 0&&(Re=2),D.morphAttributes.color!==void 0&&(Re=3);let $e,rt,Ye,q;if(Q){let lt=Qn[Q];$e=lt.vertexShader,rt=lt.fragmentShader}else $e=v.vertexShader,rt=v.fragmentShader,c.update(v),Ye=c.getVertexShaderID(v),q=c.getFragmentShaderID(v);let K=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,Ze=!!v.map,Rt=!!v.matcap,I=!!Y,pt=!!v.aoMap,ke=!!v.lightMap,Pe=!!v.bumpMap,_e=!!v.normalMap,ut=!!v.displacementMap,xe=!!v.emissiveMap,He=!!v.metalnessMap,re=!!v.roughnessMap,ve=v.anisotropy>0,C=v.clearcoat>0,M=v.dispersion>0,H=v.iridescence>0,X=v.sheen>0,J=v.transmission>0,$=ve&&!!v.anisotropyMap,Te=C&&!!v.clearcoatMap,se=C&&!!v.clearcoatNormalMap,Se=C&&!!v.clearcoatRoughnessMap,we=H&&!!v.iridescenceMap,ne=H&&!!v.iridescenceThicknessMap,fe=X&&!!v.sheenColorMap,Ne=X&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,he=!!v.specularColorMap,Xe=!!v.specularIntensityMap,U=J&&!!v.transmissionMap,ie=J&&!!v.thicknessMap,ae=!!v.gradientMap,ge=!!v.alphaMap,ee=v.alphaTest>0,Z=!!v.alphaHash,be=!!v.extensions,Ve=di;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let gt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:$e,fragmentShader:rt,defines:v.defines,customVertexShaderID:Ye,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:sr,alphaToCoverage:!!v.alphaToCoverage,map:Ze,matcap:Rt,envMap:I,envMapMode:I&&Y.mapping,envMapCubeUVHeight:V,aoMap:pt,lightMap:ke,bumpMap:Pe,normalMap:_e,displacementMap:d&&ut,emissiveMap:xe,normalMapObjectSpace:_e&&v.normalMapType===Id,normalMapTangentSpace:_e&&v.normalMapType===Yc,metalnessMap:He,roughnessMap:re,anisotropy:ve,anisotropyMap:$,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:se,clearcoatRoughnessMap:Se,dispersion:M,iridescence:H,iridescenceMap:we,iridescenceThicknessMap:ne,sheen:X,sheenColorMap:fe,sheenRoughnessMap:Ne,specularMap:Ee,specularColorMap:he,specularIntensityMap:Xe,transmission:J,transmissionMap:U,thicknessMap:ie,gradientMap:ae,opaque:v.transparent===!1&&v.blending===ir&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:ee,alphaHash:Z,combine:v.combine,mapUv:Ze&&x(v.map.channel),aoMapUv:pt&&x(v.aoMap.channel),lightMapUv:ke&&x(v.lightMap.channel),bumpMapUv:Pe&&x(v.bumpMap.channel),normalMapUv:_e&&x(v.normalMap.channel),displacementMapUv:ut&&x(v.displacementMap.channel),emissiveMapUv:xe&&x(v.emissiveMap.channel),metalnessMapUv:He&&x(v.metalnessMap.channel),roughnessMapUv:re&&x(v.roughnessMap.channel),anisotropyMapUv:$&&x(v.anisotropyMap.channel),clearcoatMapUv:Te&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(v.sheenRoughnessMap.channel),specularMapUv:Ee&&x(v.specularMap.channel),specularColorMapUv:he&&x(v.specularColorMap.channel),specularIntensityMapUv:Xe&&x(v.specularIntensityMap.channel),transmissionMapUv:U&&x(v.transmissionMap.channel),thicknessMapUv:ie&&x(v.thicknessMap.channel),alphaMapUv:ge&&x(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||ve),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ze||ge),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Re,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ze&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:xe&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Jn,flipSided:v.side===kt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:be&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&v.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)_.push(A),_.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(b(_,v),S(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function b(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function S(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function y(v){let _=g[v.type],A;if(_){let L=Qn[_];A=Vd.clone(L.uniforms)}else A=v.uniforms;return A}function T(v,_){let A;for(let L=0,N=h.length;L<N;L++){let O=h[L];if(O.cacheKey===_){A=O,++A.usedTimes;break}}return A===void 0&&(A=new d_(n,_,v,s),h.push(A)),A}function w(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function R(v){c.remove(v)}function P(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:P}}function m_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function g_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function df(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,d,m,g,x,f){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=f),e++,p}function o(u,d,m,g,x,f){let p=a(u,d,m,g,x,f);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):t.push(p)}function c(u,d,m,g,x,f){let p=a(u,d,m,g,x,f);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||g_),i.length>1&&i.sort(d||uf),r.length>1&&r.sort(d||uf)}function h(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function x_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new df,n.set(i,[a])):r>=s.length?(a=new df,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function v_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new it};break;case"SpotLight":t={position:new k,direction:new k,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function __(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var y_=0;function b_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M_(n){let e=new v_,t=__(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let r=new k,s=new Tt,a=new Tt;function o(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let m=0,g=0,x=0,f=0,p=0,b=0,S=0,y=0,T=0,w=0,R=0;l.sort(b_);for(let v=0,_=l.length;v<_;v++){let A=l[v],L=A.color,N=A.intensity,O=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*N,u+=L.g*N,d+=L.b*N;else if(A.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(A.sh.coefficients[z],N);R++}else if(A.isDirectionalLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Y=A.shadow,V=t.get(A);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=D,i.directionalShadowMatrix[m]=A.shadow.matrix,b++}i.directional[m]=z,m++}else if(A.isSpotLight){let z=e.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(L).multiplyScalar(N),z.distance=O,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,i.spot[x]=z;let Y=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,Y.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[x]=Y.matrix,A.castShadow){let V=t.get(A);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=D,y++}x++}else if(A.isRectAreaLight){let z=e.get(A);z.color.copy(L).multiplyScalar(N),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),i.rectArea[f]=z,f++}else if(A.isPointLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let Y=A.shadow,V=t.get(A);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=A.shadow.matrix,S++}i.point[g]=z,g++}else if(A.isHemisphereLight){let z=e.get(A);z.skyColor.copy(A.color).multiplyScalar(N),z.groundColor.copy(A.groundColor).multiplyScalar(N),i.hemi[p]=z,p++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==f||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==T||P.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=f,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,P.directionalLength=m,P.pointLength=g,P.spotLength=x,P.rectAreaLength=f,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=T,P.numLightProbes=R,i.version=y_++)}function c(l,h){let u=0,d=0,m=0,g=0,x=0,f=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let S=l[p];if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),u++}else if(S.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),m++}else if(S.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(S.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),d++}else if(S.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(f),x++}}}return{setup:o,setupView:c,state:i}}function ff(n){let e=new M_(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function S_(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new ff(n),e.set(r,[o])):s>=a.length?(o=new ff(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;function T_(n,e,t){let i=new Xr,r=new Le,s=new Le,a=new Mt,o=new ro({depthPacking:Pd}),c=new so,l={},h=t.maxTextureSize,u={[hi]:kt,[kt]:hi,[Jn]:Jn},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:w_,fragmentShader:E_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Zn;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let p=this.type;this.render=function(w,R,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let v=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ui),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==Kn&&this.type===Kn,O=p===Kn&&this.type!==Kn;for(let D=0,z=w.length;D<z;D++){let Y=w[D],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let Q=V.getFrameExtents();if(r.multiply(Q),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,V.mapSize.y=s.y)),V.map===null||N===!0||O===!0){let ue=this.type!==Kn?{minFilter:Cn,magFilter:Cn}:{};V.map!==null&&V.map.dispose(),V.map=new Yn(r.x,r.y,ue),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let le=V.getViewportCount();for(let ue=0;ue<le;ue++){let Re=V.getViewport(ue);a.set(s.x*Re.x,s.y*Re.y,s.x*Re.z,s.y*Re.w),L.viewport(a),V.updateMatrices(Y,ue),i=V.getFrustum(),y(R,P,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===Kn&&b(V,P),V.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(v,_,A)};function b(w,R){let P=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yn(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,P,m,x,null)}function S(w,R,P,v){let _=null,A=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)_=A;else if(_=P.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let L=_.uuid,N=R.uuid,O=l[L];O===void 0&&(O={},l[L]=O);let D=O[N];D===void 0&&(D=_.clone(),O[N]=D,R.addEventListener("dispose",T)),_=D}if(_.visible=R.visible,_.wireframe=R.wireframe,v===Kn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=n.properties.get(_);L.light=P}return _}function y(w,R,P,v,_){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Kn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let N=e.update(w),O=w.material;if(Array.isArray(O)){let D=N.groups;for(let z=0,Y=D.length;z<Y;z++){let V=D[z],Q=O[V.materialIndex];if(Q&&Q.visible){let le=S(w,Q,v,_);w.onBeforeShadow(n,w,R,P,N,le,V),n.renderBufferDirect(P,null,N,le,w,V),w.onAfterShadow(n,w,R,P,N,le,V)}}}else if(O.visible){let D=S(w,O,v,_);w.onBeforeShadow(n,w,R,P,N,D,null),n.renderBufferDirect(P,null,N,D,w,null),w.onAfterShadow(n,w,R,P,N,D,null)}}let L=w.children;for(let N=0,O=L.length;N<O;N++)y(L[N],R,P,v,_)}function T(w){w.target.removeEventListener("dispose",T);for(let P in l){let v=l[P],_=w.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var A_={[xo]:vo,[_o]:Mo,[yo]:So,[rr]:bo,[vo]:xo,[Mo]:_o,[So]:yo,[bo]:rr};function C_(n,e){function t(){let U=!1,ie=new Mt,ae=null,ge=new Mt(0,0,0,0);return{setMask:function(ee){ae!==ee&&!U&&(n.colorMask(ee,ee,ee,ee),ae=ee)},setLocked:function(ee){U=ee},setClear:function(ee,Z,be,Ve,gt){gt===!0&&(ee*=Ve,Z*=Ve,be*=Ve),ie.set(ee,Z,be,Ve),ge.equals(ie)===!1&&(n.clearColor(ee,Z,be,Ve),ge.copy(ie))},reset:function(){U=!1,ae=null,ge.set(-1,0,0,0)}}}function i(){let U=!1,ie=!1,ae=null,ge=null,ee=null;return{setReversed:function(Z){if(ie!==Z){let be=e.get("EXT_clip_control");Z?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ie=Z;let Ve=ee;ee=null,this.setClear(Ve)}},getReversed:function(){return ie},setTest:function(Z){Z?K(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(Z){ae!==Z&&!U&&(n.depthMask(Z),ae=Z)},setFunc:function(Z){if(ie&&(Z=A_[Z]),ge!==Z){switch(Z){case xo:n.depthFunc(n.NEVER);break;case vo:n.depthFunc(n.ALWAYS);break;case _o:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case yo:n.depthFunc(n.EQUAL);break;case bo:n.depthFunc(n.GEQUAL);break;case Mo:n.depthFunc(n.GREATER);break;case So:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Z}},setLocked:function(Z){U=Z},setClear:function(Z){ee!==Z&&(ie&&(Z=1-Z),n.clearDepth(Z),ee=Z)},reset:function(){U=!1,ae=null,ge=null,ee=null,ie=!1}}}function r(){let U=!1,ie=null,ae=null,ge=null,ee=null,Z=null,be=null,Ve=null,gt=null;return{setTest:function(lt){U||(lt?K(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(lt){ie!==lt&&!U&&(n.stencilMask(lt),ie=lt)},setFunc:function(lt,ii,Xn){(ae!==lt||ge!==ii||ee!==Xn)&&(n.stencilFunc(lt,ii,Xn),ae=lt,ge=ii,ee=Xn)},setOp:function(lt,ii,Xn){(Z!==lt||be!==ii||Ve!==Xn)&&(n.stencilOp(lt,ii,Xn),Z=lt,be=ii,Ve=Xn)},setLocked:function(lt){U=lt},setClear:function(lt){gt!==lt&&(n.clearStencil(lt),gt=lt)},reset:function(){U=!1,ie=null,ae=null,ge=null,ee=null,Z=null,be=null,Ve=null,gt=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,x=!1,f=null,p=null,b=null,S=null,y=null,T=null,w=null,R=new it(0,0,0),P=0,v=!1,_=null,A=null,L=null,N=null,O=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Y>=2);let Q=null,le={},ue=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),$e=new Mt().fromArray(ue),rt=new Mt().fromArray(Re);function Ye(U,ie,ae,ge){let ee=new Uint8Array(4),Z=n.createTexture();n.bindTexture(U,Z),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<ae;be++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(ie+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return Z}let q={};q[n.TEXTURE_2D]=Ye(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=Ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=Ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=Ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(rr),Pe(!1),_e(Dc),K(n.CULL_FACE),pt(ui);function K(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function me(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function De(U,ie){return u[U]!==ie?(n.bindFramebuffer(U,ie),u[U]=ie,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ie),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Me(U,ie){let ae=m,ge=!1;if(U){ae=d.get(ie),ae===void 0&&(ae=[],d.set(ie,ae));let ee=U.textures;if(ae.length!==ee.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,be=ee.length;Z<be;Z++)ae[Z]=n.COLOR_ATTACHMENT0+Z;ae.length=ee.length,ge=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ae)}function Ze(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Rt={[Ri]:n.FUNC_ADD,[nd]:n.FUNC_SUBTRACT,[id]:n.FUNC_REVERSE_SUBTRACT};Rt[rd]=n.MIN,Rt[sd]=n.MAX;let I={[ad]:n.ZERO,[od]:n.ONE,[ld]:n.SRC_COLOR,[Ya]:n.SRC_ALPHA,[pd]:n.SRC_ALPHA_SATURATE,[dd]:n.DST_COLOR,[hd]:n.DST_ALPHA,[cd]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[fd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[md]:n.CONSTANT_COLOR,[gd]:n.ONE_MINUS_CONSTANT_COLOR,[xd]:n.CONSTANT_ALPHA,[vd]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(U,ie,ae,ge,ee,Z,be,Ve,gt,lt){if(U===ui){x===!0&&(me(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),U!==td){if(U!==f||lt!==v){if((p!==Ri||y!==Ri)&&(n.blendEquation(n.FUNC_ADD),p=Ri,y=Ri),lt)switch(U){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uc:n.blendFunc(n.ONE,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,S=null,T=null,w=null,R.set(0,0,0),P=0,f=U,v=lt}return}ee=ee||ie,Z=Z||ae,be=be||ge,(ie!==p||ee!==y)&&(n.blendEquationSeparate(Rt[ie],Rt[ee]),p=ie,y=ee),(ae!==b||ge!==S||Z!==T||be!==w)&&(n.blendFuncSeparate(I[ae],I[ge],I[Z],I[be]),b=ae,S=ge,T=Z,w=be),(Ve.equals(R)===!1||gt!==P)&&(n.blendColor(Ve.r,Ve.g,Ve.b,gt),R.copy(Ve),P=gt),f=U,v=!1}function ke(U,ie){U.side===Jn?me(n.CULL_FACE):K(n.CULL_FACE);let ae=U.side===kt;ie&&(ae=!ae),Pe(ae),U.blending===ir&&U.transparent===!1?pt(ui):pt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let ge=U.stencilWrite;o.setTest(ge),ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function _e(U){U!==ju?(K(n.CULL_FACE),U!==A&&(U===Dc?n.cullFace(n.BACK):U===Qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),A=U}function ut(U){U!==L&&(z&&n.lineWidth(U),L=U)}function xe(U,ie,ae){U?(K(n.POLYGON_OFFSET_FILL),(N!==ie||O!==ae)&&(n.polygonOffset(ie,ae),N=ie,O=ae)):me(n.POLYGON_OFFSET_FILL)}function He(U){U?K(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function re(U){U===void 0&&(U=n.TEXTURE0+D-1),Q!==U&&(n.activeTexture(U),Q=U)}function ve(U,ie,ae){ae===void 0&&(Q===null?ae=n.TEXTURE0+D-1:ae=Q);let ge=le[ae];ge===void 0&&(ge={type:void 0,texture:void 0},le[ae]=ge),(ge.type!==U||ge.texture!==ie)&&(Q!==ae&&(n.activeTexture(ae),Q=ae),n.bindTexture(U,ie||q[U]),ge.type=U,ge.texture=ie)}function C(){let U=le[Q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(U){$e.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function Ne(U){rt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function Ee(U,ie){let ae=l.get(ie);ae===void 0&&(ae=new WeakMap,l.set(ie,ae));let ge=ae.get(U);ge===void 0&&(ge=n.getUniformBlockIndex(ie,U.name),ae.set(U,ge))}function he(U,ie){let ge=l.get(ie).get(U);c.get(ie)!==ge&&(n.uniformBlockBinding(ie,ge,U.__bindingPointIndex),c.set(ie,ge))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,le={},u={},d=new WeakMap,m=[],g=null,x=!1,f=null,p=null,b=null,S=null,y=null,T=null,w=null,R=new it(0,0,0),P=0,v=!1,_=null,A=null,L=null,N=null,O=null,$e.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:me,bindFramebuffer:De,drawBuffers:Me,useProgram:Ze,setBlending:pt,setMaterial:ke,setFlipSided:Pe,setCullFace:_e,setLineWidth:ut,setPolygonOffset:xe,setScissorTest:He,activeTexture:re,bindTexture:ve,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:we,texImage3D:ne,updateUBOMapping:Ee,uniformBlockBinding:he,texStorage2D:se,texStorage3D:Se,texSubImage2D:X,texSubImage3D:J,compressedTexSubImage2D:$,compressedTexSubImage3D:Te,scissor:fe,viewport:Ne,reset:Xe}}function R_(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return m?new OffscreenCanvas(C,M):Ls("canvas")}function x(C,M,H){let X=1,J=ve(C);if((J.width>H||J.height>H)&&(X=H/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let $=Math.floor(X*J.width),Te=Math.floor(X*J.height);u===void 0&&(u=g($,Te));let se=M?g($,Te):u;return se.width=$,se.height=Te,se.getContext("2d").drawImage(C,0,0,$,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+Te+")."),se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function f(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,M,H,X,J=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=M;if(M===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),M===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),M===n.RGBA){let Te=J?Ps:st.getTransfer(X);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Te===ht?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(C,M){let H;return C?M===null||M===zi||M===Jr?H=n.DEPTH24_STENCIL8:M===jn?H=n.DEPTH32F_STENCIL8:M===Zr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===Jr?H=n.DEPTH_COMPONENT24:M===jn?H=n.DEPTH_COMPONENT32F:M===Zr&&(H=n.DEPTH_COMPONENT16),H}function T(C,M){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==Cn&&C.minFilter!==gn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){let M=C.target;M.removeEventListener("dispose",w),P(M),M.isVideoTexture&&h.delete(M)}function R(C){let M=C.target;M.removeEventListener("dispose",R),_(M)}function P(C){let M=i.get(C);if(M.__webglInit===void 0)return;let H=C.source,X=d.get(H);if(X){let J=X[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&v(C),Object.keys(X).length===0&&d.delete(H)}i.remove(C)}function v(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let H=C.source,X=d.get(H);delete X[M.__cacheKey],a.memory.textures--}function _(C){let M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let J=0;J<M.__webglFramebuffer[X].length;J++)n.deleteFramebuffer(M.__webglFramebuffer[X][J]);else n.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)n.deleteFramebuffer(M.__webglFramebuffer[X]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=C.textures;for(let X=0,J=H.length;X<J;X++){let $=i.get(H[X]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(H[X])}i.remove(C)}let A=0;function L(){A=0}function N(){let C=A;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),A+=1,C}function O(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function D(C,M){let H=i.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let X=C.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function z(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){q(H,C,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function Y(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){q(H,C,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function V(C,M){let H=i.get(C);if(C.version>0&&H.__version!==C.version){K(H,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let Q={[Pi]:n.REPEAT,[Bn]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},le={[Cn]:n.NEAREST,[Cd]:n.NEAREST_MIPMAP_NEAREST,[Qs]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[To]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},ue={[Ld]:n.NEVER,[Od]:n.ALWAYS,[Dd]:n.LESS,[Zc]:n.LEQUAL,[Nd]:n.EQUAL,[kd]:n.GEQUAL,[Ud]:n.GREATER,[Fd]:n.NOTEQUAL};function Re(C,M){if(M.type===jn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===gn||M.magFilter===To||M.magFilter===Qs||M.magFilter===Bi||M.minFilter===gn||M.minFilter===To||M.minFilter===Qs||M.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Q[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Q[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Q[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,le[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Cn||M.minFilter!==Qs&&M.minFilter!==Bi||M.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function $e(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));let X=M.source,J=d.get(X);J===void 0&&(J={},d.set(X,J));let $=O(M);if($!==C.__cacheKey){J[$]===void 0&&(J[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),J[$].usedTimes++;let Te=J[C.__cacheKey];Te!==void 0&&(J[C.__cacheKey].usedTimes--,Te.usedTimes===0&&v(M)),C.__cacheKey=$,C.__webglTexture=J[$].texture}return H}function rt(C,M,H){return Math.floor(Math.floor(C/H)/M)}function Ye(C,M,H,X){let $=C.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,X,M.data);else{$.sort((ne,fe)=>ne.start-fe.start);let Te=0;for(let ne=1;ne<$.length;ne++){let fe=$[Te],Ne=$[ne],Ee=fe.start+fe.count,he=rt(Ne.start,M.width,4),Xe=rt(fe.start,M.width,4);Ne.start<=Ee+1&&he===Xe&&rt(Ne.start+Ne.count-1,M.width,4)===he?fe.count=Math.max(fe.count,Ne.start+Ne.count-fe.start):(++Te,$[Te]=Ne)}$.length=Te+1;let se=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),we=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ne=0,fe=$.length;ne<fe;ne++){let Ne=$[ne],Ee=Math.floor(Ne.start/4),he=Math.ceil(Ne.count/4),Xe=Ee%M.width,U=Math.floor(Ee/M.width),ie=he,ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Xe,U,ie,ae,H,X,M.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function q(C,M,H){let X=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=n.TEXTURE_3D);let J=$e(C,M),$=M.source;t.bindTexture(X,C.__webglTexture,n.TEXTURE0+H);let Te=i.get($);if($.version!==Te.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let se=st.getPrimaries(st.workingColorSpace),Se=M.colorSpace===In?null:st.getPrimaries(M.colorSpace),we=M.colorSpace===In||se===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ne=x(M.image,!1,r.maxTextureSize);ne=re(M,ne);let fe=s.convert(M.format,M.colorSpace),Ne=s.convert(M.type),Ee=S(M.internalFormat,fe,Ne,M.colorSpace,M.isVideoTexture);Re(X,M);let he,Xe=M.mipmaps,U=M.isVideoTexture!==!0,ie=Te.__version===void 0||J===!0,ae=$.dataReady,ge=T(M,ne);if(M.isDepthTexture)Ee=y(M.format===jr,M.type),ie&&(U?t.texStorage2D(n.TEXTURE_2D,1,Ee,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Ee,ne.width,ne.height,0,fe,Ne,null));else if(M.isDataTexture)if(Xe.length>0){U&&ie&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,Xe[0].width,Xe[0].height);for(let ee=0,Z=Xe.length;ee<Z;ee++)he=Xe[ee],U?ae&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,fe,Ne,he.data):t.texImage2D(n.TEXTURE_2D,ee,Ee,he.width,he.height,0,fe,Ne,he.data);M.generateMipmaps=!1}else U?(ie&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,ne.width,ne.height),ae&&Ye(M,ne,fe,Ne)):t.texImage2D(n.TEXTURE_2D,0,Ee,ne.width,ne.height,0,fe,Ne,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ee,Xe[0].width,Xe[0].height,ne.depth);for(let ee=0,Z=Xe.length;ee<Z;ee++)if(he=Xe[ee],M.format!==Pn)if(fe!==null)if(U){if(ae)if(M.layerUpdates.size>0){let be=ih(he.width,he.height,M.format,M.type);for(let Ve of M.layerUpdates){let gt=he.data.subarray(Ve*be/he.data.BYTES_PER_ELEMENT,(Ve+1)*be/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ve,he.width,he.height,1,fe,gt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,fe,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Ee,he.width,he.height,ne.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,fe,Ne,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Ee,he.width,he.height,ne.depth,0,fe,Ne,he.data)}else{U&&ie&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,Xe[0].width,Xe[0].height);for(let ee=0,Z=Xe.length;ee<Z;ee++)he=Xe[ee],M.format!==Pn?fe!==null?U?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,fe,he.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Ee,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ae&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,fe,Ne,he.data):t.texImage2D(n.TEXTURE_2D,ee,Ee,he.width,he.height,0,fe,Ne,he.data)}else if(M.isDataArrayTexture)if(U){if(ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ee,ne.width,ne.height,ne.depth),ae)if(M.layerUpdates.size>0){let ee=ih(ne.width,ne.height,M.format,M.type);for(let Z of M.layerUpdates){let be=ne.data.subarray(Z*ee/ne.data.BYTES_PER_ELEMENT,(Z+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,fe,Ne,be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,Ne,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,ne.width,ne.height,ne.depth,0,fe,Ne,ne.data);else if(M.isData3DTexture)U?(ie&&t.texStorage3D(n.TEXTURE_3D,ge,Ee,ne.width,ne.height,ne.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,Ne,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,ne.width,ne.height,ne.depth,0,fe,Ne,ne.data);else if(M.isFramebufferTexture){if(ie)if(U)t.texStorage2D(n.TEXTURE_2D,ge,Ee,ne.width,ne.height);else{let ee=ne.width,Z=ne.height;for(let be=0;be<ge;be++)t.texImage2D(n.TEXTURE_2D,be,Ee,ee,Z,0,fe,Ne,null),ee>>=1,Z>>=1}}else if(Xe.length>0){if(U&&ie){let ee=ve(Xe[0]);t.texStorage2D(n.TEXTURE_2D,ge,Ee,ee.width,ee.height)}for(let ee=0,Z=Xe.length;ee<Z;ee++)he=Xe[ee],U?ae&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,fe,Ne,he):t.texImage2D(n.TEXTURE_2D,ee,Ee,fe,Ne,he);M.generateMipmaps=!1}else if(U){if(ie){let ee=ve(ne);t.texStorage2D(n.TEXTURE_2D,ge,Ee,ee.width,ee.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ne,ne)}else t.texImage2D(n.TEXTURE_2D,0,Ee,fe,Ne,ne);f(M)&&p(X),Te.__version=$.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function K(C,M,H){if(M.image.length!==6)return;let X=$e(C,M),J=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let $=i.get(J);if(J.version!==$.__version||X===!0){t.activeTexture(n.TEXTURE0+H);let Te=st.getPrimaries(st.workingColorSpace),se=M.colorSpace===In?null:st.getPrimaries(M.colorSpace),Se=M.colorSpace===In||Te===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let Z=0;Z<6;Z++)!we&&!ne?fe[Z]=x(M.image[Z],!0,r.maxCubemapSize):fe[Z]=ne?M.image[Z].image:M.image[Z],fe[Z]=re(M,fe[Z]);let Ne=fe[0],Ee=s.convert(M.format,M.colorSpace),he=s.convert(M.type),Xe=S(M.internalFormat,Ee,he,M.colorSpace),U=M.isVideoTexture!==!0,ie=$.__version===void 0||X===!0,ae=J.dataReady,ge=T(M,Ne);Re(n.TEXTURE_CUBE_MAP,M);let ee;if(we){U&&ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Xe,Ne.width,Ne.height);for(let Z=0;Z<6;Z++){ee=fe[Z].mipmaps;for(let be=0;be<ee.length;be++){let Ve=ee[be];M.format!==Pn?Ee!==null?U?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,0,0,Ve.width,Ve.height,Ee,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,Xe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,0,0,Ve.width,Ve.height,Ee,he,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,Xe,Ve.width,Ve.height,0,Ee,he,Ve.data)}}}else{if(ee=M.mipmaps,U&&ie){ee.length>0&&ge++;let Z=ve(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Xe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){U?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,fe[Z].width,fe[Z].height,Ee,he,fe[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,fe[Z].width,fe[Z].height,0,Ee,he,fe[Z].data);for(let be=0;be<ee.length;be++){let gt=ee[be].image[Z].image;U?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,0,0,gt.width,gt.height,Ee,he,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,Xe,gt.width,gt.height,0,Ee,he,gt.data)}}else{U?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ee,he,fe[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,Ee,he,fe[Z]);for(let be=0;be<ee.length;be++){let Ve=ee[be];U?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,0,0,Ee,he,Ve.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,Xe,Ee,he,Ve.image[Z])}}}f(M)&&p(n.TEXTURE_CUBE_MAP),$.__version=J.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function me(C,M,H,X,J,$){let Te=s.convert(H.format,H.colorSpace),se=s.convert(H.type),Se=S(H.internalFormat,Te,se,H.colorSpace),we=i.get(M),ne=i.get(H);if(ne.__renderTarget=M,!we.__hasExternalTextures){let fe=Math.max(1,M.width>>$),Ne=Math.max(1,M.height>>$);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,$,Se,fe,Ne,M.depth,0,Te,se,null):t.texImage2D(J,$,Se,fe,Ne,0,Te,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,J,ne.__webglTexture,0,ut(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,J,ne.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(C,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let X=M.depthTexture,J=X&&X.isDepthTexture?X.type:null,$=y(M.stencilBuffer,J),Te=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=ut(M);xe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,$,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,C)}else{let X=M.textures;for(let J=0;J<X.length;J++){let $=X[J],Te=s.convert($.format,$.colorSpace),se=s.convert($.type),Se=S($.internalFormat,Te,se,$.colorSpace),we=ut(M);H&&xe(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Se,M.width,M.height):xe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,Se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),D(M.depthTexture,0);let J=X.__webglTexture,$=ut(M);if(M.depthTexture.format===zr)xe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(M.depthTexture.format===jr)xe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ze(C){let M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let X=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=X}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let X=C.texture.mipmaps;X&&X.length>0?Me(M.__webglFramebuffer[0],C):Me(M.__webglFramebuffer,C)}else if(H){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=n.createRenderbuffer(),De(M.__webglDepthbuffer[X],C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,$)}}else{let X=C.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),De(M.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(C,M,H){let X=i.get(C);M!==void 0&&me(X.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ze(C)}function I(C){let M=C.texture,H=i.get(C),X=i.get(M);C.addEventListener("dispose",R);let J=C.textures,$=C.isWebGLCubeRenderTarget===!0,Te=J.length>1;if(Te||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=M.version,a.memory.textures++),$){H.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[se]=[];for(let Se=0;Se<M.mipmaps.length;Se++)H.__webglFramebuffer[se][Se]=n.createFramebuffer()}else H.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)H.__webglFramebuffer[se]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Te)for(let se=0,Se=J.length;se<Se;se++){let we=i.get(J[se]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){let Se=J[se];H.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[se]);let we=s.convert(Se.format,Se.colorSpace),ne=s.convert(Se.type),fe=S(Se.internalFormat,we,ne,Se.colorSpace,C.isXRRenderTarget===!0),Ne=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,fe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,H.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),De(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Re(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)me(H.__webglFramebuffer[se][Se],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se);else me(H.__webglFramebuffer[se],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);f(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let se=0,Se=J.length;se<Se;se++){let we=J[se],ne=i.get(we),fe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ne.__webglTexture),Re(fe,we),me(H.__webglFramebuffer,C,we,n.COLOR_ATTACHMENT0+se,fe,0),f(we)&&p(fe)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,X.__webglTexture),Re(se,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)me(H.__webglFramebuffer[Se],C,M,n.COLOR_ATTACHMENT0,se,Se);else me(H.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,se,0);f(M)&&p(se),t.unbindTexture()}C.depthBuffer&&Ze(C)}function pt(C){let M=C.textures;for(let H=0,X=M.length;H<X;H++){let J=M[H];if(f(J)){let $=b(C),Te=i.get(J).__webglTexture;t.bindTexture($,Te),p($),t.unbindTexture()}}}let ke=[],Pe=[];function _e(C){if(C.samples>0){if(xe(C)===!1){let M=C.textures,H=C.width,X=C.height,J=n.COLOR_BUFFER_BIT,$=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(C),se=M.length>1;if(se)for(let we=0;we<M.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Se=C.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<M.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let ne=i.get(M[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,H,X,0,0,H,X,J,n.NEAREST),c===!0&&(ke.length=0,Pe.length=0,ke.push(n.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ke.push($),Pe.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<M.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let ne=i.get(M[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ut(C){return Math.min(r.maxSamples,C.samples)}function xe(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function He(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function re(C,M){let H=C.colorSpace,X=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==sr&&H!==In&&(st.getTransfer(H)===ht?(X!==Pn||J!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=Rt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xe}function P_(n,e){function t(i,r=In){let s,a=st.getTransfer(r);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Co)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ro)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zc)return n.BYTE;if(i===Hc)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===Ao)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===Wc)return n.ALPHA;if(i===$c)return n.RGB;if(i===Pn)return n.RGBA;if(i===zr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===Xc)return n.RED;if(i===Po)return n.RED_INTEGER;if(i===qc)return n.RG;if(i===Io)return n.RG_INTEGER;if(i===Lo)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Do||i===No||i===Uo||i===Fo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Do)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ko||i===Oo||i===Bo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ko||i===Oo)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Bo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zo||i===Ho||i===Vo||i===Go||i===Wo||i===$o||i===Xo||i===qo||i===Yo||i===Zo||i===Ko||i===Jo||i===jo||i===Qo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Go)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===tl||i===nl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===el)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===il||i===rl||i===sl||i===al)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===il)return s.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:I_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new Ws(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends qn{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",f=new gh,p={},b=t.getContextAttributes(),S=null,y=null,T=[],w=[],R=new Le,P=null,v=new Ht;v.viewport=new Mt;let _=new Ht;_.viewport=new Mt;let A=[v,_],L=new go,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=T[q];return K===void 0&&(K=new $r,T[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=T[q];return K===void 0&&(K=new $r,T[q]=K),K.getGripSpace()},this.getHand=function(q){let K=T[q];return K===void 0&&(K=new $r,T[q]=K),K.getHandSpace()};function D(q){let K=w.indexOf(q.inputSource);if(K===-1)return;let me=T[K];me!==void 0&&(me.update(q.inputSource,q.frame,l||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",Y);for(let q=0;q<T.length;q++){let K=w[q];K!==null&&(w[q]=null,T[q].disconnect(K))}N=null,O=null,f.reset();for(let q in p)delete p[q];e.setRenderTarget(S),m=null,d=null,u=null,r=null,y=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",z),r.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,De=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=b.stencil?jr:zr,De=b.stencil?Jr:zi);let Ze={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Yn(d.textureWidth,d.textureHeight,{format:Pn,type:Vn,depthTexture:new Hs(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Yn(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ye.setContext(r),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(q){for(let K=0;K<q.removed.length;K++){let me=q.removed[K],De=w.indexOf(me);De>=0&&(w[De]=null,T[De].disconnect(me))}for(let K=0;K<q.added.length;K++){let me=q.added[K],De=w.indexOf(me);if(De===-1){for(let Ze=0;Ze<T.length;Ze++)if(Ze>=w.length){w.push(me),De=Ze;break}else if(w[Ze]===null){w[Ze]=me,De=Ze;break}if(De===-1)break}let Me=T[De];Me&&Me.connect(me)}}let V=new k,Q=new k;function le(q,K,me){V.setFromMatrixPosition(K.matrixWorld),Q.setFromMatrixPosition(me.matrixWorld);let De=V.distanceTo(Q),Me=K.projectionMatrix.elements,Ze=me.projectionMatrix.elements,Rt=Me[14]/(Me[10]-1),I=Me[14]/(Me[10]+1),pt=(Me[9]+1)/Me[5],ke=(Me[9]-1)/Me[5],Pe=(Me[8]-1)/Me[0],_e=(Ze[8]+1)/Ze[0],ut=Rt*Pe,xe=Rt*_e,He=De/(-Pe+_e),re=He*-Pe;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(re),q.translateZ(He),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Me[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ve=Rt+He,C=I+He,M=ut-re,H=xe+(De-re),X=pt*I/C*ve,J=ke*I/C*ve;q.projectionMatrix.makePerspective(M,H,X,J,ve,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ue(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let K=q.near,me=q.far;f.texture!==null&&(f.depthNear>0&&(K=f.depthNear),f.depthFar>0&&(me=f.depthFar)),L.near=_.near=v.near=K,L.far=_.far=v.far=me,(N!==L.near||O!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,O=L.far),L.layers.mask=q.layers.mask|6,v.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;let De=q.parent,Me=L.cameras;ue(L,De);for(let Ze=0;Ze<Me.length;Ze++)ue(Me[Ze],De);Me.length===2?le(L,v,_):L.projectionMatrix.copy(v.projectionMatrix),Re(q,L,De)};function Re(q,K,me){me===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Hr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(q){return p[q]};let $e=null;function rt(q,K){if(h=K.getViewerPose(l||a),g=K,h!==null){let me=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let De=!1;me.length!==L.cameras.length&&(L.cameras.length=0,De=!0);for(let I=0;I<me.length;I++){let pt=me[I],ke=null;if(m!==null)ke=m.getViewport(pt);else{let _e=u.getViewSubImage(d,pt);ke=_e.viewport,I===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let Pe=A[I];Pe===void 0&&(Pe=new Ht,Pe.layers.enable(I),Pe.viewport=new Mt,A[I]=Pe),Pe.matrix.fromArray(pt.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(pt.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ke.x,ke.y,ke.width,ke.height),I===0&&(L.matrix.copy(Pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),De===!0&&L.cameras.push(Pe)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let I=u.getDepthInformation(me[0]);I&&I.isValid&&I.texture&&f.init(I,r.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<me.length;I++){let pt=me[I].camera;if(pt){let ke=p[pt];ke||(ke=new Vs,p[pt]=ke);let Pe=u.getCameraImage(pt);ke.sourceTexture=Pe}}}}for(let me=0;me<T.length;me++){let De=w[me],Me=T[me];De!==null&&Me!==void 0&&Me.update(De,K,l||a)}$e&&$e(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ye=new pf;Ye.setAnimationLoop(rt),this.setAnimationLoop=function(q){$e=q},this.dispose=function(){}}},dr=new Hn,D_=new Tt;function N_(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,eh(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function r(f,p,b,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(f,p):p.isMeshToonMaterial?(s(f,p),u(f,p)):p.isMeshPhongMaterial?(s(f,p),h(f,p)):p.isMeshStandardMaterial?(s(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,y)):p.isMeshMatcapMaterial?(s(f,p),g(f,p)):p.isMeshDepthMaterial?s(f,p):p.isMeshDistanceMaterial?(s(f,p),x(f,p)):p.isMeshNormalMaterial?s(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?c(f,p,b,S):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===kt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===kt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let b=e.get(p),S=b.envMap,y=b.envMapRotation;S&&(f.envMap.value=S,dr.copy(y),dr.x*=-1,dr.y*=-1,dr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),f.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(dr)),f.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,b,S){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=S*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,b){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let b=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function U_(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let y=S.program;i.uniformBlockBinding(b,y)}function l(b,S){let y=r[b.id];y===void 0&&(g(b),y=h(b),r[b.id]=y,b.addEventListener("dispose",f));let T=S.program;i.updateUBOMapping(b,T);let w=e.render.frame;s[b.id]!==w&&(d(b),s[b.id]=w)}function h(b){let S=u();b.__bindingPointIndex=S;let y=n.createBuffer(),T=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=r[b.id],y=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,R=y.length;w<R;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,_=P.length;v<_;v++){let A=P[v];if(m(A,w,v,T)===!0){let L=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],O=0;for(let D=0;D<N.length;D++){let z=N[D],Y=x(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,L+O,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,O),O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,S,y,T){let w=b.value,R=S+"_"+y;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let P=T[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return T[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(b){let S=b.uniforms,y=0,T=16;for(let R=0,P=S.length;R<P;R++){let v=Array.isArray(S[R])?S[R]:[S[R]];for(let _=0,A=v.length;_<A;_++){let L=v[_],N=Array.isArray(L.value)?L.value:[L.value];for(let O=0,D=N.length;O<D;O++){let z=N[O],Y=x(z),V=y%T,Q=V%Y.boundary,le=V+Q;y+=Q,le!==0&&T-le<Y.storage&&(y+=T-le),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=Y.storage}}}let w=y%T;return w>0&&(y+=T-w),b.__size=y,b.__cache={},this}function x(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function f(b){let S=b.target;S.removeEventListener("dispose",f);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let b in r)n.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var ul=class{constructor(e={}){let{canvas:t=Bd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),f=null,p=null,b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Kt;let w=0,R=0,P=null,v=-1,_=null,A=new Mt,L=new Mt,N=null,O=new it(0),D=0,z=t.width,Y=t.height,V=1,Q=null,le=null,ue=new Mt(0,0,z,Y),Re=new Mt(0,0,z,Y),$e=!1,rt=new Xr,Ye=!1,q=!1,K=new Tt,me=new k,De=new Mt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Rt(){return P===null?V:1}let I=i;function pt(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ee,!1),I===null){let F="webgl2";if(I=pt(F,E),I===null)throw pt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ke,Pe,_e,ut,xe,He,re,ve,C,M,H,X,J,$,Te,se,Se,we,ne,fe,Ne,Ee,he,Xe;function U(){ke=new Qx(I),ke.init(),Ee=new P_(I,ke),Pe=new Xx(I,ke,e,Ee),_e=new C_(I,ke),Pe.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),ut=new nv(I),xe=new m_,He=new R_(I,ke,_e,xe,Pe,Ee,ut),re=new Yx(y),ve=new jx(y),C=new lg(I),he=new Wx(I,C),M=new ev(I,C,ut,he),H=new rv(I,M,C,ut),ne=new iv(I,Pe,He),se=new qx(xe),X=new p_(y,re,ve,ke,Pe,he,se),J=new N_(y,xe),$=new x_,Te=new S_(ke),we=new Gx(y,re,ve,_e,H,m,c),Se=new T_(y,H,Pe),Xe=new U_(I,ut,Pe,_e),fe=new $x(I,ke,ut),Ne=new tv(I,ke,ut),ut.programs=X.programs,y.capabilities=Pe,y.extensions=ke,y.properties=xe,y.renderLists=$,y.shadowMap=Se,y.state=_e,y.info=ut}U();let ie=new xh(y,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(z,Y,!1))},this.getSize=function(E){return E.set(z,Y)},this.setSize=function(E,F,G=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,Y=F,t.width=Math.floor(E*V),t.height=Math.floor(F*V),G===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(z*V,Y*V).floor()},this.setDrawingBufferSize=function(E,F,G){z=E,Y=F,V=G,t.width=Math.floor(E*G),t.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,F,G,W){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,F,G,W),_e.viewport(A.copy(ue).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Re)},this.setScissor=function(E,F,G,W){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,F,G,W),_e.scissor(L.copy(Re).multiplyScalar(V).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(E){_e.setScissorTest($e=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,G=!0){let W=0;if(E){let B=!1;if(P!==null){let te=P.texture.format;B=te===Lo||te===Io||te===Po}if(B){let te=P.texture.type,de=te===Vn||te===zi||te===Zr||te===Jr||te===Co||te===Ro,ye=we.getClearColor(),pe=we.getClearAlpha(),Ie=ye.r,Fe=ye.g,Ae=ye.b;de?(g[0]=Ie,g[1]=Fe,g[2]=Ae,g[3]=pe,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ie,x[1]=Fe,x[2]=Ae,x[3]=pe,I.clearBufferiv(I.COLOR,0,x))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),we.dispose(),$.dispose(),Te.dispose(),xe.dispose(),re.dispose(),ve.dispose(),H.dispose(),he.dispose(),Xe.dispose(),X.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Xn),ie.removeEventListener("sessionend",_u),qi.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=ut.autoReset,F=Se.enabled,G=Se.autoUpdate,W=Se.needsUpdate,B=Se.type;U(),ut.autoReset=E,Se.enabled=F,Se.autoUpdate=G,Se.needsUpdate=W,Se.type=B}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Z(E){let F=E.target;F.removeEventListener("dispose",Z),be(F)}function be(E){Ve(E),xe.remove(E)}function Ve(E){let F=xe.get(E).programs;F!==void 0&&(F.forEach(function(G){X.releaseProgram(G)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,W,B,te){F===null&&(F=Me);let de=B.isMesh&&B.matrixWorld.determinant()<0,ye=jp(E,F,G,W,B);_e.setMaterial(W,de);let pe=G.index,Ie=1;if(W.wireframe===!0){if(pe=M.getWireframeAttribute(G),pe===void 0)return;Ie=2}let Fe=G.drawRange,Ae=G.attributes.position,nt=Fe.start*Ie,dt=(Fe.start+Fe.count)*Ie;te!==null&&(nt=Math.max(nt,te.start*Ie),dt=Math.min(dt,(te.start+te.count)*Ie)),pe!==null?(nt=Math.max(nt,0),dt=Math.min(dt,pe.count)):Ae!=null&&(nt=Math.max(nt,0),dt=Math.min(dt,Ae.count));let wt=dt-nt;if(wt<0||wt===1/0)return;he.setup(B,W,ye,G,pe);let xt,mt=fe;if(pe!==null&&(xt=C.get(pe),mt=Ne,mt.setIndex(xt)),B.isMesh)W.wireframe===!0?(_e.setLineWidth(W.wireframeLinewidth*Rt()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(B.isLine){let Ce=W.linewidth;Ce===void 0&&(Ce=1),_e.setLineWidth(Ce*Rt()),B.isLineSegments?mt.setMode(I.LINES):B.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else B.isPoints?mt.setMode(I.POINTS):B.isSprite&&mt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))mt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ce=B._multiDrawStarts,yt=B._multiDrawCounts,at=B._multiDrawCount,un=pe?C.get(pe).bytesPerElement:1,Sr=xe.get(W).currentProgram.getUniforms();for(let dn=0;dn<at;dn++)Sr.setValue(I,"_gl_DrawID",dn),mt.render(Ce[dn]/un,yt[dn])}else if(B.isInstancedMesh)mt.renderInstances(nt,wt,B.count);else if(G.isInstancedBufferGeometry){let Ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,yt=Math.min(G.instanceCount,Ce);mt.renderInstances(nt,wt,yt)}else mt.render(nt,wt)};function gt(E,F,G){E.transparent===!0&&E.side===Jn&&E.forceSinglePass===!1?(E.side=kt,E.needsUpdate=!0,Ea(E,F,G),E.side=hi,E.needsUpdate=!0,Ea(E,F,G),E.side=Jn):Ea(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),p=Te.get(G),p.init(F),S.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==G&&E.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){let ye=te[de];gt(ye,G,B),W.add(ye)}else gt(te,G,B),W.add(te)}),p=S.pop(),W},this.compileAsync=function(E,F,G=null){let W=this.compile(E,F,G);return new Promise(B=>{function te(){if(W.forEach(function(de){xe.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){B(E);return}setTimeout(te,10)}ke.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let lt=null;function ii(E){lt&&lt(E)}function Xn(){qi.stop()}function _u(){qi.start()}let qi=new pf;qi.setAnimationLoop(ii),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(E){lt=E,ie.setAnimationLoop(E),E===null?qi.stop():qi.start()},ie.addEventListener("sessionstart",Xn),ie.addEventListener("sessionend",_u),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,F,P),p=Te.get(E,S.length),p.init(F),S.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),rt.setFromProjectionMatrix(K,zn,F.reversedDepth),q=this.localClippingEnabled,Ye=se.init(this.clippingPlanes,q),f=$.get(E,b.length),f.init(),b.push(f),ie.enabled===!0&&ie.isPresenting===!0){let te=y.xr.getDepthSensingMesh();te!==null&&ec(te,F,-1/0,y.sortObjects)}ec(E,F,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(Q,le),Ze=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ze&&we.addToRenderList(f,E),this.info.render.frame++,Ye===!0&&se.beginShadows();let G=p.state.shadowsArray;Se.render(G,E,F),Ye===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=f.opaque,B=f.transmissive;if(p.setupLights(),F.isArrayCamera){let te=F.cameras;if(B.length>0)for(let de=0,ye=te.length;de<ye;de++){let pe=te[de];bu(W,B,E,pe)}Ze&&we.render(E);for(let de=0,ye=te.length;de<ye;de++){let pe=te[de];yu(f,E,pe,pe.viewport)}}else B.length>0&&bu(W,B,E,F),Ze&&we.render(E),yu(f,E,F);P!==null&&R===0&&(He.updateMultisampleRenderTarget(P),He.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,F),he.resetDefaultState(),v=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],Ye===!0&&se.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?f=b[b.length-1]:f=null};function ec(E,F,G,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||rt.intersectsSprite(E)){W&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);let de=H.update(E),ye=E.material;ye.visible&&f.push(E,de,ye,G,De.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||rt.intersectsObject(E))){let de=H.update(E),ye=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),De.copy(de.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(ye)){let pe=de.groups;for(let Ie=0,Fe=pe.length;Ie<Fe;Ie++){let Ae=pe[Ie],nt=ye[Ae.materialIndex];nt&&nt.visible&&f.push(E,de,nt,G,De.z,Ae)}}else ye.visible&&f.push(E,de,ye,G,De.z,null)}}let te=E.children;for(let de=0,ye=te.length;de<ye;de++)ec(te[de],F,G,W)}function yu(E,F,G,W){let B=E.opaque,te=E.transmissive,de=E.transparent;p.setupLightsView(G),Ye===!0&&se.setGlobalState(y.clippingPlanes,G),W&&_e.viewport(A.copy(W)),B.length>0&&wa(B,F,G),te.length>0&&wa(te,F,G),de.length>0&&wa(de,F,G),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function bu(E,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Yn(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Kr:Vn,minFilter:Bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let te=p.state.transmissionRenderTarget[W.id],de=W.viewport||A;te.setSize(de.z*y.transmissionResolutionScale,de.w*y.transmissionResolutionScale);let ye=y.getRenderTarget(),pe=y.getActiveCubeFace(),Ie=y.getActiveMipmapLevel();y.setRenderTarget(te),y.getClearColor(O),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),Ze&&we.render(G);let Fe=y.toneMapping;y.toneMapping=di;let Ae=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ye===!0&&se.setGlobalState(y.clippingPlanes,W),wa(E,G,W),He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te),ke.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let dt=0,wt=F.length;dt<wt;dt++){let xt=F[dt],mt=xt.object,Ce=xt.geometry,yt=xt.material,at=xt.group;if(yt.side===Jn&&mt.layers.test(W.layers)){let un=yt.side;yt.side=kt,yt.needsUpdate=!0,Mu(mt,G,W,Ce,yt,at),yt.side=un,yt.needsUpdate=!0,nt=!0}}nt===!0&&(He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te))}y.setRenderTarget(ye,pe,Ie),y.setClearColor(O,D),Ae!==void 0&&(W.viewport=Ae),y.toneMapping=Fe}function wa(E,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,te=E.length;B<te;B++){let de=E[B],ye=de.object,pe=de.geometry,Ie=de.group,Fe=de.material;Fe.allowOverride===!0&&W!==null&&(Fe=W),ye.layers.test(G.layers)&&Mu(ye,F,G,pe,Fe,Ie)}}function Mu(E,F,G,W,B,te){E.onBeforeRender(y,F,G,W,B,te),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,F,G,W,E,te),B.transparent===!0&&B.side===Jn&&B.forceSinglePass===!1?(B.side=kt,B.needsUpdate=!0,y.renderBufferDirect(G,F,W,B,E,te),B.side=hi,B.needsUpdate=!0,y.renderBufferDirect(G,F,W,B,E,te),B.side=Jn):y.renderBufferDirect(G,F,W,B,E,te),E.onAfterRender(y,F,G,W,B,te)}function Ea(E,F,G){F.isScene!==!0&&(F=Me);let W=xe.get(E),B=p.state.lights,te=p.state.shadowsArray,de=B.state.version,ye=X.getParameters(E,B.state,te,F,G),pe=X.getProgramCacheKey(ye),Ie=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?ve:re).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",Z),Ie=new Map,W.programs=Ie);let Fe=Ie.get(pe);if(Fe!==void 0){if(W.currentProgram===Fe&&W.lightsStateVersion===de)return wu(E,ye),Fe}else ye.uniforms=X.getUniforms(E),E.onBeforeCompile(ye,y),Fe=X.acquireProgram(ye,pe),Ie.set(pe,Fe),W.uniforms=ye.uniforms;let Ae=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=se.uniform),wu(E,ye),W.needsLights=em(E),W.lightsStateVersion=de,W.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMap.value=B.state.directionalShadowMap,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotShadowMap.value=B.state.spotShadowMap,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMap.value=B.state.pointShadowMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Fe,W.uniformsList=null,Fe}function Su(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=ns.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function wu(E,F){let G=xe.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function jp(E,F,G,W,B){F.isScene!==!0&&(F=Me),He.resetTextureUnits();let te=F.fog,de=W.isMeshStandardMaterial?F.environment:null,ye=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:sr,pe=(W.isMeshStandardMaterial?ve:re).get(W.envMap||de),Ie=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Fe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,dt=!!G.morphAttributes.color,wt=di;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(wt=y.toneMapping);let xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,mt=xt!==void 0?xt.length:0,Ce=xe.get(W),yt=p.state.lights;if(Ye===!0&&(q===!0||E!==_)){let Yt=E===_&&W.id===v;se.setState(W,E,Yt)}let at=!1;W.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==yt.state.version||Ce.outputColorSpace!==ye||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==pe||W.fog===!0&&Ce.fog!==te||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==se.numPlanes||Ce.numIntersection!==se.numIntersection)||Ce.vertexAlphas!==Ie||Ce.vertexTangents!==Fe||Ce.morphTargets!==Ae||Ce.morphNormals!==nt||Ce.morphColors!==dt||Ce.toneMapping!==wt||Ce.morphTargetsCount!==mt)&&(at=!0):(at=!0,Ce.__version=W.version);let un=Ce.currentProgram;at===!0&&(un=Ea(W,F,B));let Sr=!1,dn=!1,vs=!1,bt=un.getUniforms(),Sn=Ce.uniforms;if(_e.useProgram(un.program)&&(Sr=!0,dn=!0,vs=!0),W.id!==v&&(v=W.id,dn=!0),Sr||_!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(I,"projectionMatrix",E.projectionMatrix),bt.setValue(I,"viewMatrix",E.matrixWorldInverse);let an=bt.map.cameraPosition;an!==void 0&&an.setValue(I,me.setFromMatrixPosition(E.matrixWorld)),Pe.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,dn=!0,vs=!0)}if(B.isSkinnedMesh){bt.setOptional(I,B,"bindMatrix"),bt.setOptional(I,B,"bindMatrixInverse");let Yt=B.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),bt.setValue(I,"boneTexture",Yt.boneTexture,He))}B.isBatchedMesh&&(bt.setOptional(I,B,"batchingTexture"),bt.setValue(I,"batchingTexture",B._matricesTexture,He),bt.setOptional(I,B,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",B._indirectTexture,He),bt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",B._colorsTexture,He));let wn=G.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ne.update(B,G,un),(dn||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,bt.setValue(I,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Sn.envMap.value=pe,Sn.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Sn.envMapIntensity.value=F.environmentIntensity),dn&&(bt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ce.needsLights&&Qp(Sn,vs),te&&W.fog===!0&&J.refreshFogUniforms(Sn,te),J.refreshMaterialUniforms(Sn,W,V,Y,p.state.transmissionRenderTarget[E.id]),ns.upload(I,Su(Ce),Sn,He)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ns.upload(I,Su(Ce),Sn,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(I,"center",B.center),bt.setValue(I,"modelViewMatrix",B.modelViewMatrix),bt.setValue(I,"normalMatrix",B.normalMatrix),bt.setValue(I,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Yt=W.uniformsGroups;for(let an=0,tc=Yt.length;an<tc;an++){let Yi=Yt[an];Xe.update(Yi,un),Xe.bind(Yi,un)}}return un}function Qp(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function em(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,F,G){let W=xe.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),xe.get(E.texture).__webglTexture=F,xe.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let G=xe.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let tm=I.createFramebuffer();this.setRenderTarget=function(E,F=0,G=0){P=E,w=F,R=G;let W=!0,B=null,te=!1,de=!1;if(E){let pe=xe.get(E);if(pe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(pe.__webglFramebuffer===void 0)He.setupRenderTarget(E);else if(pe.__hasExternalTextures)He.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(pe.__boundDepthTexture!==Ae){if(Ae!==null&&xe.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(E)}}let Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(de=!0);let Fe=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[F])?B=Fe[F][G]:B=Fe[F],te=!0):E.samples>0&&He.useMultisampledRTT(E)===!1?B=xe.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?B=Fe[G]:B=Fe,A.copy(E.viewport),L.copy(E.scissor),N=E.scissorTest}else A.copy(ue).multiplyScalar(V).floor(),L.copy(Re).multiplyScalar(V).floor(),N=$e;if(G!==0&&(B=tm),_e.bindFramebuffer(I.FRAMEBUFFER,B)&&W&&_e.drawBuffers(E,B),_e.viewport(A),_e.scissor(L),_e.setScissorTest(N),te){let pe=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,pe.__webglTexture,G)}else if(de){let pe=F;for(let Ie=0;Ie<E.textures.length;Ie++){let Fe=xe.get(E.textures[Ie]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ie,Fe.__webglTexture,G,pe)}}else if(E!==null&&G!==0){let pe=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pe.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(E,F,G,W,B,te,de,ye=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(pe=pe[de]),pe){_e.bindFramebuffer(I.FRAMEBUFFER,pe);try{let Ie=E.textures[ye],Fe=Ie.format,Ae=Ie.type;if(!Pe.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&G>=0&&G<=E.height-B&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ye),I.readPixels(F,G,W,B,Ee.convert(Fe),Ee.convert(Ae),te))}finally{let Ie=P!==null?xe.get(P).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,W,B,te,de,ye=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(pe=pe[de]),pe)if(F>=0&&F<=E.width-W&&G>=0&&G<=E.height-B){_e.bindFramebuffer(I.FRAMEBUFFER,pe);let Ie=E.textures[ye],Fe=Ie.format,Ae=Ie.type;if(!Pe.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ye),I.readPixels(F,G,W,B,Ee.convert(Fe),Ee.convert(Ae),0);let dt=P!==null?xe.get(P).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,dt);let wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await zd(I,wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(nt),I.deleteSync(wt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,G=0){let W=Math.pow(2,-G),B=Math.floor(E.image.width*W),te=Math.floor(E.image.height*W),de=F!==null?F.x:0,ye=F!==null?F.y:0;He.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,de,ye,B,te),_e.unbindTexture()};let nm=I.createFramebuffer(),im=I.createFramebuffer();this.copyTextureToTexture=function(E,F,G=null,W=null,B=0,te=null){te===null&&(B!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let de,ye,pe,Ie,Fe,Ae,nt,dt,wt,xt=E.isCompressedTexture?E.mipmaps[te]:E.image;if(G!==null)de=G.max.x-G.min.x,ye=G.max.y-G.min.y,pe=G.isBox3?G.max.z-G.min.z:1,Ie=G.min.x,Fe=G.min.y,Ae=G.isBox3?G.min.z:0;else{let wn=Math.pow(2,-B);de=Math.floor(xt.width*wn),ye=Math.floor(xt.height*wn),E.isDataArrayTexture?pe=xt.depth:E.isData3DTexture?pe=Math.floor(xt.depth*wn):pe=1,Ie=0,Fe=0,Ae=0}W!==null?(nt=W.x,dt=W.y,wt=W.z):(nt=0,dt=0,wt=0);let mt=Ee.convert(F.format),Ce=Ee.convert(F.type),yt;F.isData3DTexture?(He.setTexture3D(F,0),yt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(He.setTexture2DArray(F,0),yt=I.TEXTURE_2D_ARRAY):(He.setTexture2D(F,0),yt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let at=I.getParameter(I.UNPACK_ROW_LENGTH),un=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Sr=I.getParameter(I.UNPACK_SKIP_PIXELS),dn=I.getParameter(I.UNPACK_SKIP_ROWS),vs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ie),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ae);let bt=E.isDataArrayTexture||E.isData3DTexture,Sn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let wn=xe.get(E),Yt=xe.get(F),an=xe.get(wn.__renderTarget),tc=xe.get(Yt.__renderTarget);_e.bindFramebuffer(I.READ_FRAMEBUFFER,an.__webglFramebuffer),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,tc.__webglFramebuffer);for(let Yi=0;Yi<pe;Yi++)bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,B,Ae+Yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(F).__webglTexture,te,wt+Yi)),I.blitFramebuffer(Ie,Fe,de,ye,nt,dt,de,ye,I.DEPTH_BUFFER_BIT,I.NEAREST);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||xe.has(E)){let wn=xe.get(E),Yt=xe.get(F);_e.bindFramebuffer(I.READ_FRAMEBUFFER,nm),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,im);for(let an=0;an<pe;an++)bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wn.__webglTexture,B,Ae+an):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wn.__webglTexture,B),Sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,te,wt+an):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,te),B!==0?I.blitFramebuffer(Ie,Fe,de,ye,nt,dt,de,ye,I.COLOR_BUFFER_BIT,I.NEAREST):Sn?I.copyTexSubImage3D(yt,te,nt,dt,wt+an,Ie,Fe,de,ye):I.copyTexSubImage2D(yt,te,nt,dt,Ie,Fe,de,ye);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Sn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(yt,te,nt,dt,wt,de,ye,pe,mt,Ce,xt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(yt,te,nt,dt,wt,de,ye,pe,mt,xt.data):I.texSubImage3D(yt,te,nt,dt,wt,de,ye,pe,mt,Ce,xt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,te,nt,dt,de,ye,mt,Ce,xt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,te,nt,dt,xt.width,xt.height,mt,xt.data):I.texSubImage2D(I.TEXTURE_2D,te,nt,dt,de,ye,mt,Ce,xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,at),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,un),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Sr),I.pixelStorei(I.UNPACK_SKIP_ROWS,dn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,vs),te===0&&F.generateMipmaps&&I.generateMipmap(yt),_e.unbindTexture()},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&He.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?He.setTextureCube(E,0):E.isData3DTexture?He.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?He.setTexture2DArray(E,0):He.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,_e.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var _f={type:"change"},yh={type:"start"},bf={type:"end"},fl=new Di,yf=new An,F_=Math.cos(70*jc.DEG2RAD),Lt=new k,on=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_h=1e-6,pl=class extends Js{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ki.ROTATE,MIDDLE:ki.DOLLY,RIGHT:ki.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Rn,this._lastTargetPosition=new k,this._quat=new Rn().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yr,this._sphericalDelta=new Yr,this._scale=1,this._panOffset=new k,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new k,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=O_.bind(this),this._onPointerDown=k_.bind(this),this._onPointerUp=B_.bind(this),this._onContextMenu=X_.bind(this),this._onMouseWheel=V_.bind(this),this._onKeyDown=G_.bind(this),this._onTouchStart=W_.bind(this),this._onTouchMove=$_.bind(this),this._onMouseDown=z_.bind(this),this._onMouseMove=H_.bind(this),this._interceptControlDown=q_.bind(this),this._interceptControlUp=Y_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_f),this.update(),this.state=ft.NONE}update(e=null){let t=this.object.position;Lt.copy(t).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=on:i>Math.PI&&(i-=on),r<-Math.PI?r+=on:r>Math.PI&&(r-=on),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Lt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<F_?this.object.lookAt(this.target):(yf.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(yf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>_h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_h||this._lastTargetPosition.distanceToSquared(this.target)>_h?(this.dispatchEvent(_f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?on/60*this.autoRotateSpeed*e:on/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Lt.setFromMatrixColumn(t,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,t){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(t,1):(Lt.setFromMatrixColumn(t,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Lt.copy(r).sub(this.target);let s=Lt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function k_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function O_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function B_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bf),this.state=ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function z_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ft.DOLLY;break;case ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}break;case ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(yh)}function H_(n){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function V_(n){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(n.preventDefault(),this.dispatchEvent(yh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(bf))}function G_(n){this.enabled!==!1&&this._handleKeyDown(n)}function W_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ft.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ft.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(yh)}function $_(n){switch(this._trackPointer(n),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ft.NONE}}function X_(n){this.enabled!==!1&&n.preventDefault()}function q_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Y_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ml(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function Z_(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function Mf(n){let e,t,i;n.length!==2?(e=ml,t=(o,c)=>ml(n(o),c),i=(o,c)=>n(o)-c):(e=n===ml||n===Z_?n:K_,t=n,i=n);function r(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<0?l=u+1:h=u}while(l<h)}return l}function s(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<=0?l=u+1:h=u}while(l<h)}return l}function a(o,c,l=0,h=o.length){let u=r(o,c,l,h-1);return u>l&&i(o[u-1],c)>-i(o[u],c)?u-1:u}return{left:r,center:a,right:s}}function K_(){return 0}function J_(n){return n===null?NaN:+n}var Sf=Mf(ml),rw=Sf.right,sw=Sf.left,aw=Mf(J_).center;var ow=wf(Ef),lw=wf(j_);function wf(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:s,height:a}=e;if(!((s=Math.floor(s))>=0))throw new RangeError("invalid width");if(!((a=Math.floor(a!==void 0?a:r.length/s))>=0))throw new RangeError("invalid height");if(!s||!a||!t&&!i)return e;let o=t&&n(t),c=i&&n(i),l=r.slice();return o&&c?(rs(o,l,r,s,a),rs(o,r,l,s,a),rs(o,l,r,s,a),ss(c,r,l,s,a),ss(c,l,r,s,a),ss(c,r,l,s,a)):o?(rs(o,r,l,s,a),rs(o,l,r,s,a),rs(o,r,l,s,a)):c&&(ss(c,r,l,s,a),ss(c,l,r,s,a),ss(c,r,l,s,a)),e}}function rs(n,e,t,i,r){for(let s=0,a=i*r;s<a;)n(e,t,s,s+=i,1)}function ss(n,e,t,i,r){for(let s=0,a=i*r;s<i;++s)n(e,t,s,s+a,i)}function j_(n){let e=Ef(n);return(t,i,r,s,a)=>{r<<=2,s<<=2,a<<=2,e(t,i,r+0,s+0,a),e(t,i,r+1,s+1,a),e(t,i,r+2,s+2,a),e(t,i,r+3,s+3,a)}}function Ef(n){let e=Math.floor(n);if(e===n)return Q_(n);let t=n-e,i=2*n+1;return(r,s,a,o,c)=>{if(!((o-=c)>=a))return;let l=e*s[a],h=c*e,u=h+c;for(let d=a,m=a+h;d<m;d+=c)l+=s[Math.min(o,d)];for(let d=a,m=o;d<=m;d+=c)l+=s[Math.min(o,d+h)],r[d]=(l+t*(s[Math.max(a,d-u)]+s[Math.min(o,d+u)]))/i,l-=s[Math.max(a,d-h)]}}function Q_(n){let e=2*n+1;return(t,i,r,s,a)=>{if(!((s-=a)>=r))return;let o=n*i[r],c=a*n;for(let l=r,h=r+c;l<h;l+=a)o+=i[Math.min(s,l)];for(let l=r,h=s;l<=h;l+=a)o+=i[Math.min(s,l+c)],t[l]=o/e,o-=i[Math.max(r,l-c)]}}var _t=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let s=t[r],a=e+s,o=Math.abs(e)<Math.abs(s)?e-(a-s):s-(a-e);o&&(t[i++]=o),e=a}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,s,a=0;if(t>0){for(a=e[--t];t>0&&(i=a,r=e[--t],a=i+r,s=r-(a-i),!s););t>0&&(s<0&&e[t-1]<0||s>0&&e[t-1]>0)&&(r=s*2,i=a+r,r==i-a&&(a=i))}return a}};var ey=Array.prototype,cw=ey.slice;var hw=Math.sqrt(50),uw=Math.sqrt(10),dw=Math.sqrt(2);function*ty(n){for(let e of n)yield*e}function gl(n){return Array.from(ty(n))}var fw=ny(Math.random);function ny(n){return function(t,i=0,r=t.length){let s=r-(i=+i);for(;s;){let a=n()*s--|0,o=t[s+i];t[s+i]=t[a+i],t[a+i]=o}return t}}var qe=1e-6,mr=1e-12,et=Math.PI,en=et/2,as=et/4,Dt=et*2,Nt=180/et,ze=et/180,tt=Math.abs,Tf=Math.atan,$t=Math.atan2,Ue=Math.cos;var xl=Math.hypot;var Oe=Math.sin,Af=Math.sign||function(n){return n>0?1:n<0?-1:0},Ot=Math.sqrt;function Cf(n){return n>1?0:n<-1?et:Math.acos(n)}function Ln(n){return n>1?en:n<-1?-en:Math.asin(n)}function ot(){}function vl(n,e){n&&Pf.hasOwnProperty(n.type)&&Pf[n.type](n,e)}var Rf={Feature:function(n,e){vl(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)vl(t[i].geometry,e)}},Pf={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){bh(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)bh(t[i],e,0)},Polygon:function(n,e){If(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)If(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)vl(t[i],e)}};function bh(n,e,t){var i=-1,r=n.length-t,s;for(e.lineStart();++i<r;)s=n[i],e.point(s[0],s[1],s[2]);e.lineEnd()}function If(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)bh(n[t],e,1);e.polygonEnd()}function Xt(n,e){n&&Rf.hasOwnProperty(n.type)?Rf[n.type](n,e):vl(n,e)}var sa=new _t,_l=new _t,Lf,Df,Mh,Sh,wh,Gn={point:ot,lineStart:ot,lineEnd:ot,polygonStart:function(){sa=new _t,Gn.lineStart=iy,Gn.lineEnd=ry},polygonEnd:function(){var n=+sa;_l.add(n<0?Dt+n:n),this.lineStart=this.lineEnd=this.point=ot},sphere:function(){_l.add(Dt)}};function iy(){Gn.point=sy}function ry(){Nf(Lf,Df)}function sy(n,e){Gn.point=Nf,Lf=n,Df=e,n*=ze,e*=ze,Mh=n,Sh=Ue(e=e/2+as),wh=Oe(e)}function Nf(n,e){n*=ze,e*=ze,e=e/2+as;var t=n-Mh,i=t>=0?1:-1,r=i*t,s=Ue(e),a=Oe(e),o=wh*a,c=Sh*s+o*Ue(r),l=o*i*Oe(r);sa.add($t(l,c)),Mh=n,Sh=s,wh=a}function Eh(n){return _l=new _t,Xt(n,Gn),_l*2}function gr(n){return[$t(n[1],n[0]),Ln(n[2])]}function Dn(n){var e=n[0],t=n[1],i=Ue(t);return[i*Ue(e),i*Oe(e),Oe(t)]}function aa(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function fi(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function yl(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function oa(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function xr(n){var e=Ot(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}var St,ln,Et,yn,vr,Of,Bf,os,la,Hi,mi,pi={point:Th,lineStart:Uf,lineEnd:Ff,polygonStart:function(){pi.point=Hf,pi.lineStart=ay,pi.lineEnd=oy,la=new _t,Gn.polygonStart()},polygonEnd:function(){Gn.polygonEnd(),pi.point=Th,pi.lineStart=Uf,pi.lineEnd=Ff,sa<0?(St=-(Et=180),ln=-(yn=90)):la>qe?yn=90:la<-qe&&(ln=-90),mi[0]=St,mi[1]=Et},sphere:function(){St=-(Et=180),ln=-(yn=90)}};function Th(n,e){Hi.push(mi=[St=n,Et=n]),e<ln&&(ln=e),e>yn&&(yn=e)}function zf(n,e){var t=Dn([n*ze,e*ze]);if(os){var i=fi(os,t),r=[i[1],-i[0],0],s=fi(r,i);xr(s),s=gr(s);var a=n-vr,o=a>0?1:-1,c=s[0]*Nt*o,l,h=tt(a)>180;h^(o*vr<c&&c<o*n)?(l=s[1]*Nt,l>yn&&(yn=l)):(c=(c+360)%360-180,h^(o*vr<c&&c<o*n)?(l=-s[1]*Nt,l<ln&&(ln=l)):(e<ln&&(ln=e),e>yn&&(yn=e))),h?n<vr?_n(St,n)>_n(St,Et)&&(Et=n):_n(n,Et)>_n(St,Et)&&(St=n):Et>=St?(n<St&&(St=n),n>Et&&(Et=n)):n>vr?_n(St,n)>_n(St,Et)&&(Et=n):_n(n,Et)>_n(St,Et)&&(St=n)}else Hi.push(mi=[St=n,Et=n]);e<ln&&(ln=e),e>yn&&(yn=e),os=t,vr=n}function Uf(){pi.point=zf}function Ff(){mi[0]=St,mi[1]=Et,pi.point=Th,os=null}function Hf(n,e){if(os){var t=n-vr;la.add(tt(t)>180?t+(t>0?360:-360):t)}else Of=n,Bf=e;Gn.point(n,e),zf(n,e)}function ay(){Gn.lineStart()}function oy(){Hf(Of,Bf),Gn.lineEnd(),tt(la)>qe&&(St=-(Et=180)),mi[0]=St,mi[1]=Et,os=null}function _n(n,e){return(e-=n)<0?e+360:e}function ly(n,e){return n[0]-e[0]}function kf(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function Ah(n){var e,t,i,r,s,a,o;if(yn=Et=-(St=ln=1/0),Hi=[],Xt(n,pi),t=Hi.length){for(Hi.sort(ly),e=1,i=Hi[0],s=[i];e<t;++e)r=Hi[e],kf(i,r[0])||kf(i,r[1])?(_n(i[0],r[1])>_n(i[0],i[1])&&(i[1]=r[1]),_n(r[0],i[1])>_n(i[0],i[1])&&(i[0]=r[0])):s.push(i=r);for(a=-1/0,t=s.length-1,e=0,i=s[t];e<=t;i=r,++e)r=s[e],(o=_n(i[1],r[0]))>a&&(a=o,St=r[0],Et=i[1])}return Hi=mi=null,St===1/0||ln===1/0?[[NaN,NaN],[NaN,NaN]]:[[St,ln],[Et,yn]]}var ca,bl,Ml,Sl,wl,El,Tl,Al,Ch,Rh,Ph,Wf,$f,tn,nn,rn,Wn={sphere:ot,point:Ih,lineStart:Vf,lineEnd:Gf,polygonStart:function(){Wn.lineStart=uy,Wn.lineEnd=dy},polygonEnd:function(){Wn.lineStart=Vf,Wn.lineEnd=Gf}};function Ih(n,e){n*=ze,e*=ze;var t=Ue(e);ha(t*Ue(n),t*Oe(n),Oe(e))}function ha(n,e,t){++ca,Ml+=(n-Ml)/ca,Sl+=(e-Sl)/ca,wl+=(t-wl)/ca}function Vf(){Wn.point=cy}function cy(n,e){n*=ze,e*=ze;var t=Ue(e);tn=t*Ue(n),nn=t*Oe(n),rn=Oe(e),Wn.point=hy,ha(tn,nn,rn)}function hy(n,e){n*=ze,e*=ze;var t=Ue(e),i=t*Ue(n),r=t*Oe(n),s=Oe(e),a=$t(Ot((a=nn*s-rn*r)*a+(a=rn*i-tn*s)*a+(a=tn*r-nn*i)*a),tn*i+nn*r+rn*s);bl+=a,El+=a*(tn+(tn=i)),Tl+=a*(nn+(nn=r)),Al+=a*(rn+(rn=s)),ha(tn,nn,rn)}function Gf(){Wn.point=Ih}function uy(){Wn.point=fy}function dy(){Xf(Wf,$f),Wn.point=Ih}function fy(n,e){Wf=n,$f=e,n*=ze,e*=ze,Wn.point=Xf;var t=Ue(e);tn=t*Ue(n),nn=t*Oe(n),rn=Oe(e),ha(tn,nn,rn)}function Xf(n,e){n*=ze,e*=ze;var t=Ue(e),i=t*Ue(n),r=t*Oe(n),s=Oe(e),a=nn*s-rn*r,o=rn*i-tn*s,c=tn*r-nn*i,l=xl(a,o,c),h=Ln(l),u=l&&-h/l;Ch.add(u*a),Rh.add(u*o),Ph.add(u*c),bl+=h,El+=h*(tn+(tn=i)),Tl+=h*(nn+(nn=r)),Al+=h*(rn+(rn=s)),ha(tn,nn,rn)}function Lh(n){ca=bl=Ml=Sl=wl=El=Tl=Al=0,Ch=new _t,Rh=new _t,Ph=new _t,Xt(n,Wn);var e=+Ch,t=+Rh,i=+Ph,r=xl(e,t,i);return r<mr&&(e=El,t=Tl,i=Al,bl<qe&&(e=Ml,t=Sl,i=wl),r=xl(e,t,i),r<mr)?[NaN,NaN]:[$t(t,e)*Nt,Ln(i/r)*Nt]}function ua(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}function Dh(n,e){return tt(n)>et&&(n-=Math.round(n/Dt)*Dt),[n,e]}Dh.invert=Dh;function Kf(n,e,t){return(n%=Dt)?e||t?ua(Yf(n),Zf(e,t)):Yf(n):e||t?Zf(e,t):Dh}function qf(n){return function(e,t){return e+=n,tt(e)>et&&(e-=Math.round(e/Dt)*Dt),[e,t]}}function Yf(n){var e=qf(n);return e.invert=qf(-n),e}function Zf(n,e){var t=Ue(n),i=Oe(n),r=Ue(e),s=Oe(e);function a(o,c){var l=Ue(c),h=Ue(o)*l,u=Oe(o)*l,d=Oe(c),m=d*t+h*i;return[$t(u*r-m*s,h*t-d*i),Ln(m*r+u*s)]}return a.invert=function(o,c){var l=Ue(c),h=Ue(o)*l,u=Oe(o)*l,d=Oe(c),m=d*r-u*s;return[$t(u*r+d*s,h*t+m*i),Ln(m*t-h*i)]},a}function jf(n,e,t,i,r,s){if(t){var a=Ue(e),o=Oe(e),c=i*t;r==null?(r=e+i*Dt,s=e-c/2):(r=Jf(a,r),s=Jf(a,s),(i>0?r<s:r>s)&&(r+=i*Dt));for(var l,h=r;i>0?h>s:h<s;h-=c)l=gr([a,-o*Ue(h),-o*Oe(h)]),n.point(l[0],l[1])}}function Jf(n,e){e=Dn(e),e[0]-=n,xr(e);var t=Cf(-e[1]);return((-e[2]<0?-t:t)+Dt-qe)%Dt}function Cl(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:ot,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}function ls(n,e){return tt(n[0]-e[0])<qe&&tt(n[1]-e[1])<qe}function Rl(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function Pl(n,e,t,i,r){var s=[],a=[],o,c;if(n.forEach(function(g){if(!((x=g.length-1)<=0)){var x,f=g[0],p=g[x],b;if(ls(f,p)){if(!f[2]&&!p[2]){for(r.lineStart(),o=0;o<x;++o)r.point((f=g[o])[0],f[1]);r.lineEnd();return}p[0]+=2*qe}s.push(b=new Rl(f,g,null,!0)),a.push(b.o=new Rl(f,null,b,!1)),s.push(b=new Rl(p,g,null,!1)),a.push(b.o=new Rl(p,null,b,!0))}}),!!s.length){for(a.sort(e),Qf(s),Qf(a),o=0,c=a.length;o<c;++o)a[o].e=t=!t;for(var l=s[0],h,u;;){for(var d=l,m=!0;d.v;)if((d=d.n)===l)return;h=d.z,r.lineStart();do{if(d.v=d.o.v=!0,d.e){if(m)for(o=0,c=h.length;o<c;++o)r.point((u=h[o])[0],u[1]);else i(d.x,d.n.x,1,r);d=d.n}else{if(m)for(h=d.p.z,o=h.length-1;o>=0;--o)r.point((u=h[o])[0],u[1]);else i(d.x,d.p.x,-1,r);d=d.p}d=d.o,h=d.z,m=!m}while(!d.v);r.lineEnd()}}}function Qf(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}function Nh(n){return tt(n[0])<=et?n[0]:Af(n[0])*((tt(n[0])+et)%Dt-et)}function Il(n,e){var t=Nh(e),i=e[1],r=Oe(i),s=[Oe(t),-Ue(t),0],a=0,o=0,c=new _t;r===1?i=en+qe:r===-1&&(i=-en-qe);for(var l=0,h=n.length;l<h;++l)if(d=(u=n[l]).length)for(var u,d,m=u[d-1],g=Nh(m),x=m[1]/2+as,f=Oe(x),p=Ue(x),b=0;b<d;++b,g=y,f=w,p=R,m=S){var S=u[b],y=Nh(S),T=S[1]/2+as,w=Oe(T),R=Ue(T),P=y-g,v=P>=0?1:-1,_=v*P,A=_>et,L=f*w;if(c.add($t(L*v*Oe(_),p*R+L*Ue(_))),a+=A?P+v*Dt:P,A^g>=t^y>=t){var N=fi(Dn(m),Dn(S));xr(N);var O=fi(s,N);xr(O);var D=(A^P>=0?-1:1)*Ln(O[2]);(i>D||i===D&&(N[0]||N[1]))&&(o+=A^P>=0?1:-1)}}return(a<-qe||a<qe&&c<-mr)^o&1}function Ll(n,e,t,i){return function(r){var s=e(r),a=Cl(),o=e(a),c=!1,l,h,u,d={point:m,lineStart:x,lineEnd:f,polygonStart:function(){d.point=p,d.lineStart=b,d.lineEnd=S,h=[],l=[]},polygonEnd:function(){d.point=m,d.lineStart=x,d.lineEnd=f,h=gl(h);var y=Il(l,i);h.length?(c||(r.polygonStart(),c=!0),Pl(h,my,y,t,r)):y&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),h=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function m(y,T){n(y,T)&&r.point(y,T)}function g(y,T){s.point(y,T)}function x(){d.point=g,s.lineStart()}function f(){d.point=m,s.lineEnd()}function p(y,T){u.push([y,T]),o.point(y,T)}function b(){o.lineStart(),u=[]}function S(){p(u[0][0],u[0][1]),o.lineEnd();var y=o.clean(),T=a.result(),w,R=T.length,P,v,_;if(u.pop(),l.push(u),u=null,!!R){if(y&1){if(v=T[0],(P=v.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),w=0;w<P;++w)r.point((_=v[w])[0],_[1]);r.lineEnd()}return}R>1&&y&2&&T.push(T.pop().concat(T.shift())),h.push(T.filter(py))}}return d}}function py(n){return n.length>1}function my(n,e){return((n=n.x)[0]<0?n[1]-en-qe:en-n[1])-((e=e.x)[0]<0?e[1]-en-qe:en-e[1])}var Uh=Ll(function(){return!0},gy,vy,[-et,-en]);function gy(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(s,a){var o=s>0?et:-et,c=tt(s-e);tt(c-et)<qe?(n.point(e,t=(t+a)/2>0?en:-en),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(s,t),r=0):i!==o&&c>=et&&(tt(e-i)<qe&&(e-=i*qe),tt(s-o)<qe&&(s-=o*qe),t=xy(e,t,s,a),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=s,t=a),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function xy(n,e,t,i){var r,s,a=Oe(n-t);return tt(a)>qe?Tf((Oe(e)*(s=Ue(i))*Oe(t)-Oe(i)*(r=Ue(e))*Oe(n))/(r*s*a)):(e+i)/2}function vy(n,e,t,i){var r;if(n==null)r=t*en,i.point(-et,r),i.point(0,r),i.point(et,r),i.point(et,0),i.point(et,-r),i.point(0,-r),i.point(-et,-r),i.point(-et,0),i.point(-et,r);else if(tt(n[0]-e[0])>qe){var s=n[0]<e[0]?et:-et;r=t*s/2,i.point(-s,r),i.point(0,r),i.point(s,r)}else i.point(e[0],e[1])}function ep(n){var e=Ue(n),t=2*ze,i=e>0,r=tt(e)>qe;function s(h,u,d,m){jf(m,n,t,d,h,u)}function a(h,u){return Ue(h)*Ue(u)>e}function o(h){var u,d,m,g,x;return{lineStart:function(){g=m=!1,x=1},point:function(f,p){var b=[f,p],S,y=a(f,p),T=i?y?0:l(f,p):y?l(f+(f<0?et:-et),p):0;if(!u&&(g=m=y)&&h.lineStart(),y!==m&&(S=c(u,b),(!S||ls(u,S)||ls(b,S))&&(b[2]=1)),y!==m)x=0,y?(h.lineStart(),S=c(b,u),h.point(S[0],S[1])):(S=c(u,b),h.point(S[0],S[1],2),h.lineEnd()),u=S;else if(r&&u&&i^y){var w;!(T&d)&&(w=c(b,u,!0))&&(x=0,i?(h.lineStart(),h.point(w[0][0],w[0][1]),h.point(w[1][0],w[1][1]),h.lineEnd()):(h.point(w[1][0],w[1][1]),h.lineEnd(),h.lineStart(),h.point(w[0][0],w[0][1],3)))}y&&(!u||!ls(u,b))&&h.point(b[0],b[1]),u=b,m=y,d=T},lineEnd:function(){m&&h.lineEnd(),u=null},clean:function(){return x|(g&&m)<<1}}}function c(h,u,d){var m=Dn(h),g=Dn(u),x=[1,0,0],f=fi(m,g),p=aa(f,f),b=f[0],S=p-b*b;if(!S)return!d&&h;var y=e*p/S,T=-e*b/S,w=fi(x,f),R=oa(x,y),P=oa(f,T);yl(R,P);var v=w,_=aa(R,v),A=aa(v,v),L=_*_-A*(aa(R,R)-1);if(!(L<0)){var N=Ot(L),O=oa(v,(-_-N)/A);if(yl(O,R),O=gr(O),!d)return O;var D=h[0],z=u[0],Y=h[1],V=u[1],Q;z<D&&(Q=D,D=z,z=Q);var le=z-D,ue=tt(le-et)<qe,Re=ue||le<qe;if(!ue&&V<Y&&(Q=Y,Y=V,V=Q),Re?ue?Y+V>0^O[1]<(tt(O[0]-D)<qe?Y:V):Y<=O[1]&&O[1]<=V:le>et^(D<=O[0]&&O[0]<=z)){var $e=oa(v,(-_+N)/A);return yl($e,R),[O,gr($e)]}}}function l(h,u){var d=i?n:et-n,m=0;return h<-d?m|=1:h>d&&(m|=2),u<-d?m|=4:u>d&&(m|=8),m}return Ll(a,o,s,i?[0,-n]:[-et,n-et])}function tp(n,e,t,i,r,s){var a=n[0],o=n[1],c=e[0],l=e[1],h=0,u=1,d=c-a,m=l-o,g;if(g=t-a,!(!d&&g>0)){if(g/=d,d<0){if(g<h)return;g<u&&(u=g)}else if(d>0){if(g>u)return;g>h&&(h=g)}if(g=r-a,!(!d&&g<0)){if(g/=d,d<0){if(g>u)return;g>h&&(h=g)}else if(d>0){if(g<h)return;g<u&&(u=g)}if(g=i-o,!(!m&&g>0)){if(g/=m,m<0){if(g<h)return;g<u&&(u=g)}else if(m>0){if(g>u)return;g>h&&(h=g)}if(g=s-o,!(!m&&g<0)){if(g/=m,m<0){if(g>u)return;g>h&&(h=g)}else if(m>0){if(g<h)return;g<u&&(u=g)}return h>0&&(n[0]=a+h*d,n[1]=o+h*m),u<1&&(e[0]=a+u*d,e[1]=o+u*m),!0}}}}}var da=1e9,Dl=-da;function Fh(n,e,t,i){function r(l,h){return n<=l&&l<=t&&e<=h&&h<=i}function s(l,h,u,d){var m=0,g=0;if(l==null||(m=a(l,u))!==(g=a(h,u))||c(l,h)<0^u>0)do d.point(m===0||m===3?n:t,m>1?i:e);while((m=(m+u+4)%4)!==g);else d.point(h[0],h[1])}function a(l,h){return tt(l[0]-n)<qe?h>0?0:3:tt(l[0]-t)<qe?h>0?2:1:tt(l[1]-e)<qe?h>0?1:0:h>0?3:2}function o(l,h){return c(l.x,h.x)}function c(l,h){var u=a(l,1),d=a(h,1);return u!==d?u-d:u===0?h[1]-l[1]:u===1?l[0]-h[0]:u===2?l[1]-h[1]:h[0]-l[0]}return function(l){var h=l,u=Cl(),d,m,g,x,f,p,b,S,y,T,w,R={point:P,lineStart:L,lineEnd:N,polygonStart:_,polygonEnd:A};function P(D,z){r(D,z)&&h.point(D,z)}function v(){for(var D=0,z=0,Y=m.length;z<Y;++z)for(var V=m[z],Q=1,le=V.length,ue=V[0],Re,$e,rt=ue[0],Ye=ue[1];Q<le;++Q)Re=rt,$e=Ye,ue=V[Q],rt=ue[0],Ye=ue[1],$e<=i?Ye>i&&(rt-Re)*(i-$e)>(Ye-$e)*(n-Re)&&++D:Ye<=i&&(rt-Re)*(i-$e)<(Ye-$e)*(n-Re)&&--D;return D}function _(){h=u,d=[],m=[],w=!0}function A(){var D=v(),z=w&&D,Y=(d=gl(d)).length;(z||Y)&&(l.polygonStart(),z&&(l.lineStart(),s(null,null,1,l),l.lineEnd()),Y&&Pl(d,o,D,s,l),l.polygonEnd()),h=l,d=m=g=null}function L(){R.point=O,m&&m.push(g=[]),T=!0,y=!1,b=S=NaN}function N(){d&&(O(x,f),p&&y&&u.rejoin(),d.push(u.result())),R.point=P,y&&h.lineEnd()}function O(D,z){var Y=r(D,z);if(m&&g.push([D,z]),T)x=D,f=z,p=Y,T=!1,Y&&(h.lineStart(),h.point(D,z));else if(Y&&y)h.point(D,z);else{var V=[b=Math.max(Dl,Math.min(da,b)),S=Math.max(Dl,Math.min(da,S))],Q=[D=Math.max(Dl,Math.min(da,D)),z=Math.max(Dl,Math.min(da,z))];tp(V,Q,n,e,t,i)?(y||(h.lineStart(),h.point(V[0],V[1])),h.point(Q[0],Q[1]),Y||h.lineEnd(),w=!1):Y&&(h.lineStart(),h.point(D,z),w=!1)}b=D,S=z,y=Y}return R}}var kh,Oh,Nl,Ul,cs={sphere:ot,point:ot,lineStart:_y,lineEnd:ot,polygonStart:ot,polygonEnd:ot};function _y(){cs.point=by,cs.lineEnd=yy}function yy(){cs.point=cs.lineEnd=ot}function by(n,e){n*=ze,e*=ze,Oh=n,Nl=Oe(e),Ul=Ue(e),cs.point=My}function My(n,e){n*=ze,e*=ze;var t=Oe(e),i=Ue(e),r=tt(n-Oh),s=Ue(r),a=Oe(r),o=i*a,c=Ul*t-Nl*i*s,l=Nl*t+Ul*i*s;kh.add($t(Ot(o*o+c*c),l)),Oh=n,Nl=t,Ul=i}function np(n){return kh=new _t,Xt(n,cs),+kh}var Bh=[null,null],Sy={type:"LineString",coordinates:Bh};function Fl(n,e){return Bh[0]=n,Bh[1]=e,np(Sy)}var ip={Feature:function(n,e){return kl(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)if(kl(t[i].geometry,e))return!0;return!1}},rp={Sphere:function(){return!0},Point:function(n,e){return sp(n.coordinates,e)},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(sp(t[i],e))return!0;return!1},LineString:function(n,e){return ap(n.coordinates,e)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(ap(t[i],e))return!0;return!1},Polygon:function(n,e){return op(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(op(t[i],e))return!0;return!1},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)if(kl(t[i],e))return!0;return!1}};function kl(n,e){return n&&rp.hasOwnProperty(n.type)?rp[n.type](n,e):!1}function sp(n,e){return Fl(n,e)===0}function ap(n,e){for(var t,i,r,s=0,a=n.length;s<a;s++){if(i=Fl(n[s],e),i===0||s>0&&(r=Fl(n[s],n[s-1]),r>0&&t<=r&&i<=r&&(t+i-r)*(1-Math.pow((t-i)/r,2))<mr*r))return!0;t=i}return!1}function op(n,e){return!!Il(n.map(wy),lp(e))}function wy(n){return n=n.map(lp),n.pop(),n}function lp(n){return[n[0]*ze,n[1]*ze]}function zh(n,e){return(n&&ip.hasOwnProperty(n.type)?ip[n.type]:kl)(n,e)}var fa=n=>n;var Hh=new _t,Vh=new _t,cp,hp,Gh,Wh,Vi={point:ot,lineStart:ot,lineEnd:ot,polygonStart:function(){Vi.lineStart=Ey,Vi.lineEnd=Ay},polygonEnd:function(){Vi.lineStart=Vi.lineEnd=Vi.point=ot,Hh.add(tt(Vh)),Vh=new _t},result:function(){var n=Hh/2;return Hh=new _t,n}};function Ey(){Vi.point=Ty}function Ty(n,e){Vi.point=up,cp=Gh=n,hp=Wh=e}function up(n,e){Vh.add(Wh*n-Gh*e),Gh=n,Wh=e}function Ay(){up(cp,hp)}var $h=Vi;var hs=1/0,Ol=hs,pa=-hs,Bl=pa,Cy={point:Ry,lineStart:ot,lineEnd:ot,polygonStart:ot,polygonEnd:ot,result:function(){var n=[[hs,Ol],[pa,Bl]];return pa=Bl=-(Ol=hs=1/0),n}};function Ry(n,e){n<hs&&(hs=n),n>pa&&(pa=n),e<Ol&&(Ol=e),e>Bl&&(Bl=e)}var us=Cy;var Xh=0,qh=0,ma=0,zl=0,Hl=0,ds=0,Yh=0,Zh=0,ga=0,pp,mp,ei,ti,$n={point:_r,lineStart:dp,lineEnd:fp,polygonStart:function(){$n.lineStart=Ly,$n.lineEnd=Dy},polygonEnd:function(){$n.point=_r,$n.lineStart=dp,$n.lineEnd=fp},result:function(){var n=ga?[Yh/ga,Zh/ga]:ds?[zl/ds,Hl/ds]:ma?[Xh/ma,qh/ma]:[NaN,NaN];return Xh=qh=ma=zl=Hl=ds=Yh=Zh=ga=0,n}};function _r(n,e){Xh+=n,qh+=e,++ma}function dp(){$n.point=Py}function Py(n,e){$n.point=Iy,_r(ei=n,ti=e)}function Iy(n,e){var t=n-ei,i=e-ti,r=Ot(t*t+i*i);zl+=r*(ei+n)/2,Hl+=r*(ti+e)/2,ds+=r,_r(ei=n,ti=e)}function fp(){$n.point=_r}function Ly(){$n.point=Ny}function Dy(){gp(pp,mp)}function Ny(n,e){$n.point=gp,_r(pp=ei=n,mp=ti=e)}function gp(n,e){var t=n-ei,i=e-ti,r=Ot(t*t+i*i);zl+=r*(ei+n)/2,Hl+=r*(ti+e)/2,ds+=r,r=ti*n-ei*e,Yh+=r*(ei+n),Zh+=r*(ti+e),ga+=r*3,_r(ei=n,ti=e)}var Kh=$n;function Vl(n){this._context=n}Vl.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Dt);break}}},result:ot};var jh=new _t,Jh,xp,vp,xa,va,Gl={point:ot,lineStart:function(){Gl.point=Uy},lineEnd:function(){Jh&&_p(xp,vp),Gl.point=ot},polygonStart:function(){Jh=!0},polygonEnd:function(){Jh=null},result:function(){var n=+jh;return jh=new _t,n}};function Uy(n,e){Gl.point=_p,xp=xa=n,vp=va=e}function _p(n,e){xa-=n,va-=e,jh.add(Ot(xa*xa+va*va)),xa=n,va=e}var Qh=Gl;var yp,Wl,bp,Mp,fs=class{constructor(e){this._append=e==null?Sp:Fy(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==bp||this._append!==Wl){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,bp=i,Wl=this._append,Mp=this._,this._=r}this._+=Mp;break}}}result(){let e=this._;return this._="",e.length?e:null}};function Sp(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function Fy(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return Sp;if(e!==yp){let t=10**e;yp=e,Wl=function(r){let s=1;this._+=r[0];for(let a=r.length;s<a;++s)this._+=Math.round(arguments[s]*t)/t+r[s]}}return Wl}function eu(n,e){let t=3,i=4.5,r,s;function a(o){return o&&(typeof i=="function"&&s.pointRadius(+i.apply(this,arguments)),Xt(o,r(s))),s.result()}return a.area=function(o){return Xt(o,r($h)),$h.result()},a.measure=function(o){return Xt(o,r(Qh)),Qh.result()},a.bounds=function(o){return Xt(o,r(us)),us.result()},a.centroid=function(o){return Xt(o,r(Kh)),Kh.result()},a.projection=function(o){return arguments.length?(r=o==null?(n=null,fa):(n=o).stream,a):n},a.context=function(o){return arguments.length?(s=o==null?(e=null,new fs(t)):new Vl(e=o),typeof i!="function"&&s.pointRadius(i),a):e},a.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(s.pointRadius(+o),+o),a):i},a.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let c=Math.floor(o);if(!(c>=0))throw new RangeError(`invalid digits: ${o}`);t=c}return e===null&&(s=new fs(t)),a},a.projection(n).digits(t).context(e)}function _a(n){return function(e){var t=new tu;for(var i in n)t[i]=n[i];return t.stream=e,t}}function tu(){}tu.prototype={constructor:tu,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function nu(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),Xt(t,n.stream(us)),e(us.result()),i!=null&&n.clipExtent(i),n}function iu(n,e,t){return nu(n,function(i){var r=e[1][0]-e[0][0],s=e[1][1]-e[0][1],a=Math.min(r/(i[1][0]-i[0][0]),s/(i[1][1]-i[0][1])),o=+e[0][0]+(r-a*(i[1][0]+i[0][0]))/2,c=+e[0][1]+(s-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([o,c])},t)}function wp(n,e,t){return iu(n,[[0,0],e],t)}function Ep(n,e,t){return nu(n,function(i){var r=+e,s=r/(i[1][0]-i[0][0]),a=(r-s*(i[1][0]+i[0][0]))/2,o=-s*i[0][1];n.scale(150*s).translate([a,o])},t)}function Tp(n,e,t){return nu(n,function(i){var r=+e,s=r/(i[1][1]-i[0][1]),a=-s*i[0][0],o=(r-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([a,o])},t)}var Ap=16,ky=Ue(30*ze);function ru(n,e){return+e?By(n,e):Oy(n)}function Oy(n){return _a({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function By(n,e){function t(i,r,s,a,o,c,l,h,u,d,m,g,x,f){var p=l-i,b=h-r,S=p*p+b*b;if(S>4*e&&x--){var y=a+d,T=o+m,w=c+g,R=Ot(y*y+T*T+w*w),P=Ln(w/=R),v=tt(tt(w)-1)<qe||tt(s-u)<qe?(s+u)/2:$t(T,y),_=n(v,P),A=_[0],L=_[1],N=A-i,O=L-r,D=b*N-p*O;(D*D/S>e||tt((p*N+b*O)/S-.5)>.3||a*d+o*m+c*g<ky)&&(t(i,r,s,a,o,c,A,L,v,y/=R,T/=R,w,x,f),f.point(A,L),t(A,L,v,y,T,w,l,h,u,d,m,g,x,f))}}return function(i){var r,s,a,o,c,l,h,u,d,m,g,x,f={point:p,lineStart:b,lineEnd:y,polygonStart:function(){i.polygonStart(),f.lineStart=T},polygonEnd:function(){i.polygonEnd(),f.lineStart=b}};function p(P,v){P=n(P,v),i.point(P[0],P[1])}function b(){u=NaN,f.point=S,i.lineStart()}function S(P,v){var _=Dn([P,v]),A=n(P,v);t(u,d,h,m,g,x,u=A[0],d=A[1],h=P,m=_[0],g=_[1],x=_[2],Ap,i),i.point(u,d)}function y(){f.point=p,i.lineEnd()}function T(){b(),f.point=w,f.lineEnd=R}function w(P,v){S(r=P,v),s=u,a=d,o=m,c=g,l=x,f.point=S}function R(){t(u,d,h,m,g,x,s,a,r,o,c,l,Ap,i),f.lineEnd=y,y()}return f}}var zy=_a({point:function(n,e){this.stream.point(n*ze,e*ze)}});function Hy(n){return _a({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function Vy(n,e,t,i,r){function s(a,o){return a*=i,o*=r,[e+n*a,t-n*o]}return s.invert=function(a,o){return[(a-e)/n*i,(t-o)/n*r]},s}function Cp(n,e,t,i,r,s){if(!s)return Vy(n,e,t,i,r);var a=Ue(s),o=Oe(s),c=a*n,l=o*n,h=a/n,u=o/n,d=(o*t-a*e)/n,m=(o*e+a*t)/n;function g(x,f){return x*=i,f*=r,[c*x-l*f+e,t-l*x-c*f]}return g.invert=function(x,f){return[i*(h*x-u*f+d),r*(m-u*x-h*f)]},g}function su(n){return Gy(function(){return n})()}function Gy(n){var e,t=150,i=480,r=250,s=0,a=0,o=0,c=0,l=0,h,u=0,d=1,m=1,g=null,x=Uh,f=null,p,b,S,y=fa,T=.5,w,R,P,v,_;function A(D){return P(D[0]*ze,D[1]*ze)}function L(D){return D=P.invert(D[0],D[1]),D&&[D[0]*Nt,D[1]*Nt]}A.stream=function(D){return v&&_===D?v:v=zy(Hy(h)(x(w(y(_=D)))))},A.preclip=function(D){return arguments.length?(x=D,g=void 0,O()):x},A.postclip=function(D){return arguments.length?(y=D,f=p=b=S=null,O()):y},A.clipAngle=function(D){return arguments.length?(x=+D?ep(g=D*ze):(g=null,Uh),O()):g*Nt},A.clipExtent=function(D){return arguments.length?(y=D==null?(f=p=b=S=null,fa):Fh(f=+D[0][0],p=+D[0][1],b=+D[1][0],S=+D[1][1]),O()):f==null?null:[[f,p],[b,S]]},A.scale=function(D){return arguments.length?(t=+D,N()):t},A.translate=function(D){return arguments.length?(i=+D[0],r=+D[1],N()):[i,r]},A.center=function(D){return arguments.length?(s=D[0]%360*ze,a=D[1]%360*ze,N()):[s*Nt,a*Nt]},A.rotate=function(D){return arguments.length?(o=D[0]%360*ze,c=D[1]%360*ze,l=D.length>2?D[2]%360*ze:0,N()):[o*Nt,c*Nt,l*Nt]},A.angle=function(D){return arguments.length?(u=D%360*ze,N()):u*Nt},A.reflectX=function(D){return arguments.length?(d=D?-1:1,N()):d<0},A.reflectY=function(D){return arguments.length?(m=D?-1:1,N()):m<0},A.precision=function(D){return arguments.length?(w=ru(R,T=D*D),O()):Ot(T)},A.fitExtent=function(D,z){return iu(A,D,z)},A.fitSize=function(D,z){return wp(A,D,z)},A.fitWidth=function(D,z){return Ep(A,D,z)},A.fitHeight=function(D,z){return Tp(A,D,z)};function N(){var D=Cp(t,0,0,d,m,u).apply(null,e(s,a)),z=Cp(t,i-D[0],r-D[1],d,m,u);return h=Kf(o,c,l),R=ua(e,z),P=ua(h,R),w=ru(R,T),O()}function O(){return v=_=null,A}return function(){return e=n.apply(this,arguments),A.invert=e.invert&&L,N()}}function $l(n,e){return[n,e]}$l.invert=$l;function au(){return su($l).scale(152.63)}function ou(n){return n}function Xl(n){if(n==null)return ou;var e,t,i=n.scale[0],r=n.scale[1],s=n.translate[0],a=n.translate[1];return function(o,c){c||(e=t=0);var l=2,h=o.length,u=new Array(h);for(u[0]=(e+=o[0])*i+s,u[1]=(t+=o[1])*r+a;l<h;)u[l]=o[l],++l;return u}}function Rp(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}function lu(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return Pp(n,t)})}:Pp(n,e)}function Pp(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=ql(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:t,properties:r,geometry:s}:{type:"Feature",id:t,bbox:i,properties:r,geometry:s}}function ql(n,e){var t=Xl(n.transform),i=n.arcs;function r(h,u){u.length&&u.pop();for(var d=i[h<0?~h:h],m=0,g=d.length;m<g;++m)u.push(t(d[m],m));h<0&&Rp(u,g)}function s(h){return t(h)}function a(h){for(var u=[],d=0,m=h.length;d<m;++d)r(h[d],u);return u.length<2&&u.push(u[0]),u}function o(h){for(var u=a(h);u.length<4;)u.push(u[0]);return u}function c(h){return h.map(o)}function l(h){var u=h.type,d;switch(u){case"GeometryCollection":return{type:u,geometries:h.geometries.map(l)};case"Point":d=s(h.coordinates);break;case"MultiPoint":d=h.coordinates.map(s);break;case"LineString":d=a(h.arcs);break;case"MultiLineString":d=h.arcs.map(a);break;case"Polygon":d=c(h.arcs);break;case"MultiPolygon":d=h.arcs.map(c);break;default:return null}return{type:u,coordinates:d}}return l(e)}function cu(n,e){var t={},i={},r={},s=[],a=-1;e.forEach(function(l,h){var u=n.arcs[l<0?~l:l],d;u.length<3&&!u[1][0]&&!u[1][1]&&(d=e[++a],e[a]=l,e[h]=d)}),e.forEach(function(l){var h=o(l),u=h[0],d=h[1],m,g;if(m=r[u])if(delete r[m.end],m.push(l),m.end=d,g=i[d]){delete i[g.start];var x=g===m?m:m.concat(g);i[x.start=m.start]=r[x.end=g.end]=x}else i[m.start]=r[m.end]=m;else if(m=i[d])if(delete i[m.start],m.unshift(l),m.start=u,g=r[u]){delete r[g.end];var f=g===m?m:g.concat(m);i[f.start=g.start]=r[f.end=m.end]=f}else i[m.start]=r[m.end]=m;else m=[l],i[m.start=u]=r[m.end=d]=m});function o(l){var h=n.arcs[l<0?~l:l],u=h[0],d;return n.transform?(d=[0,0],h.forEach(function(m){d[0]+=m[0],d[1]+=m[1]})):d=h[h.length-1],l<0?[d,u]:[u,d]}function c(l,h){for(var u in l){var d=l[u];delete h[d.start],delete d.start,delete d.end,d.forEach(function(m){t[m<0?~m:m]=1}),s.push(d)}}return c(r,i),c(i,r),e.forEach(function(l){t[l<0?~l:l]||s.push([l])}),s}function Yl(n){return ql(n,Ip.apply(this,arguments))}function Ip(n,e,t){var i,r,s;if(arguments.length>1)i=Wy(n,e,t);else for(r=0,i=new Array(s=n.arcs.length);r<s;++r)i[r]=r;return{type:"MultiLineString",arcs:cu(n,i)}}function Wy(n,e,t){var i=[],r=[],s;function a(u){var d=u<0?~u:u;(r[d]||(r[d]=[])).push({i:u,g:s})}function o(u){u.forEach(a)}function c(u){u.forEach(o)}function l(u){u.forEach(c)}function h(u){switch(s=u,u.type){case"GeometryCollection":u.geometries.forEach(h);break;case"LineString":o(u.arcs);break;case"MultiLineString":case"Polygon":c(u.arcs);break;case"MultiPolygon":l(u.arcs);break}}return h(e),r.forEach(t==null?function(u){i.push(u[0].i)}:function(u){t(u[0].g,u[u.length-1].g)&&i.push(u[0].i)}),i}var Gi=100,hu=6.5,bn=Math.PI/180,Lp=20,kp=n=>Math.max(0,Math.min(1,n)),Dp=[1,.2,.9,.4,1],Np=n=>n<0?0:Dp[Math.min(Dp.length-1,Math.floor(n/.045))],qy=n=>fetch(n+"world.json").then(e=>e.json()).then(e=>{let t=lu(e,e.objects.countries).features;return{countries:t,coast:Yl(e,e.objects.countries,(i,r)=>i===r),inner:Yl(e,e.objects.countries,(i,r)=>i!==r),bounds:new Map(t.map(i=>[i.id,Ah(i)]))}}),Yy=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n+"earth-height.jpg"}),Up=(n,e,t=Gi)=>new k(Math.cos(n*bn)*Math.sin(e*bn)*t,Math.sin(n*bn)*t,Math.cos(n*bn)*Math.cos(e*bn)*t),Zy=n=>{let e=n.clone().normalize();return{lat:Math.asin(e.y)/bn,lng:Math.atan2(e.x,e.z)/bn}},uu=(n,e,t,i)=>eu(au().scale(i*180/Math.PI).translate([-e*i,t*i]).precision(0),n);function Ky(n,e,t){for(let i of n.countries){let[[r,s],[a,o]]=n.bounds.get(i.id);if(!(e<s||e>o)&&!(r<=a?t<r||t>a:t<r&&t>a)&&zh(i,[t,e]))return i}return null}function Jy(n){let e=n.geometry.type==="Polygon"?[n.geometry.coordinates]:n.geometry.type==="MultiPolygon"?n.geometry.coordinates:[],t=n,i=0;for(let a of e){let o={type:"Polygon",coordinates:a},c=Eh(o);c>i&&(i=c,t=o)}let[r,s]=Lh(t);return{lat:s,lng:r}}function Fp(n,e,t,i){let r=t/2,s=document.createElement("canvas");s.width=t,s.height=r;let a=s.getContext("2d"),o=t/4096,c=uu(a,-180,90,t/360),l=d=>(90-d)/180*r;a.fillStyle="#fbfbfc",a.fillRect(0,0,t,r),a.strokeStyle="rgba(11,13,14,.05)",a.lineWidth=Math.max(1,o),a.beginPath();for(let d=0;d<=360;d+=15)a.moveTo(d/360*t,l(75)),a.lineTo(d/360*t,l(-60));for(let d=-60;d<=75;d+=15)a.moveTo(0,l(d)),a.lineTo(t,l(d));a.stroke();let h=12*o;for(let d=h/2,m=0;d<r;d+=h,m++){let g=90-d/r*180,x=kp((80-Math.abs(g))/14);if(x<=0)continue;a.fillStyle=`rgba(70,78,86,${(.2*x).toFixed(3)})`;let f=h/Math.cos(g*bn);for(let p=m%2?f/2:0;p<t;p+=f)a.fillRect(p-o*.9,d-o*.9,o*1.8,o*1.8)}a.beginPath();for(let d of n.countries)c(d);if(a.fillStyle="#dde0e3",a.fill(),a.save(),a.clip(),a.globalCompositeOperation="lighter",a.globalAlpha=.3,a.drawImage(e,0,0,t,r),a.restore(),i&&i.size)for(let d of n.countries){let m=i.get(d.id);m&&(a.beginPath(),c(d),a.fillStyle=`rgba(11,13,14,${(.16+.6*Math.min(1,m)).toFixed(3)})`,a.fill())}a.save(),a.beginPath(),a.rect(2*o,0,t-4*o,l(-85)),a.clip(),a.lineJoin="round",a.beginPath(),c(n.inner),a.strokeStyle="rgba(255,255,255,.95)",a.lineWidth=1.3*o,a.stroke(),a.beginPath(),c(n.coast),a.strokeStyle="rgba(70,78,86,.5)",a.lineWidth=1.1*o,a.stroke(),a.restore();let u=new ar(s);return u.colorSpace=Kt,u.wrapS=Pi,u}function jy(n,e){let[[t,i],[r,s]]=n.bounds.get(e.id),a=t>r;a?(t=-180,r=180):(t=Math.max(-180,t-1),r=Math.min(180,r+1)),i=Math.max(-90,i-1),s=Math.min(90,s+1);let o=r-t,c=s-i,l=Math.min(90,(a?4096:2048)/o,2048/c),h=document.createElement("canvas");h.width=Math.max(2,Math.round(o*l)),h.height=Math.max(2,Math.round(c*l));let u=h.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,h.width,h.height),u.beginPath(),uu(u,t,s,l)(e),u.fillStyle="rgb(255,0,0)",u.fill(),u.beginPath(),u.rect(2,0,h.width-4,h.height),u.clip(),u.beginPath(),uu(u,t,s,l)(e),u.globalCompositeOperation="lighter",u.strokeStyle="rgb(0,255,0)",u.lineWidth=2.4,u.lineJoin="round",u.stroke();let d=new ar(h);d.colorSpace=In,d.generateMipmaps=!1,d.minFilter=gn,d.wrapS=a?Pi:Bn,d.wrapT=Bn;let m=o/360,g=c/180,x=(t+180)/360,f=(i+90)/180;return d.repeat.set(1/m,1/g),d.offset.set(-x/m,-f/g),d.updateMatrix(),d}var Qy=()=>{let n=document.createElement("canvas");n.width=n.height=2;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2,2);let t=new ar(n);return t.colorSpace=In,t};function eb(n){let e=new Gs(Gi,n),t=e.getAttribute("position"),i=new Float32Array(t.count*2),r=new k,s=[0,0,0],a=[0,0,0];for(let o=0;o<t.count;o+=3){for(let l=0;l<3;l++)r.fromBufferAttribute(t,o+l).normalize(),s[l]=Math.atan2(r.x,r.z)/(2*Math.PI)+.5,a[l]=Math.asin(Math.max(-1,Math.min(1,r.y)))/Math.PI+.5;let c=Math.max(s[0],s[1],s[2]);for(let l=0;l<3;l++)c-s[l]>.5&&(s[l]+=1);for(let l=0;l<3;l++)(a[l]>.9999||a[l]<1e-4)&&(s[l]=(s[(l+1)%3]+s[(l+2)%3])/2);for(let l=0;l<3;l++)i[(o+l)*2]=s[l],i[(o+l)*2+1]=a[l]}return e.setAttribute("uv",new Jt(i,2)),e}var tb=`
uniform sampler2D selMap; uniform mat3 selT; uniform float selI; uniform vec3 selCol;
uniform sampler2D hovMap; uniform mat3 hovT; uniform float hovI;`,nb=`
vec4 gSel = texture2D(selMap, (selT * vec3(vMapUv, 1.0)).xy) * selI;
vec4 gHov = texture2D(hovMap, (hovT * vec3(vMapUv, 1.0)).xy) * hovI;
float gLum = dot(diffuseColor.rgb, vec3(0.3333));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, gHov.r * 0.85);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03), gHov.g * 0.7);
diffuseColor.rgb = mix(diffuseColor.rgb, selCol * (0.45 + gLum * 0.9), gSel.r * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), gSel.g * 0.9);`;function Op(n,e={}){let t=n.querySelector("[data-g=host]"),i=n.querySelector("[data-g=state]"),r=n.querySelector("[data-g=tip]"),s=n.querySelector("[data-g=chip]"),a=e.name||(h=>h.properties.n),o=h=>{n.dataset.state=h,i&&(i.hidden=h==="ready")};o("loading");let c=e.base||"",l=!!e.full;Promise.all([qy(c),Yy(c)]).then(([h,u])=>{let d;try{d=new ul({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{o("nogl");return}let m=Math.min(window.innerWidth,window.innerHeight)<700;d.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),d.setClearColor(0,0);let g=d.domElement;t.appendChild(g),g.style.cssText="display:block;width:100%;height:100%;outline:none;cursor:grab",g.setAttribute("aria-label","3D-Weltkugel als Horizont. Ziehen zum Drehen, Land anklicken zum Ausw\xE4hlen.");let x=new zs,f=new Ht(Lp,1,1,4e3);x.add(f),x.add(new Ks(16777215,1.75));let p=new qr(16777215,2.3);p.position.set(-1.9,1.5,.2),p.target.position.set(0,0,-1),f.add(p,p.target);let b=new qr(15133679,.6);b.position.set(2.2,-.9,-1.6),b.target.position.set(0,0,-1),f.add(b,b.target);let S=new Gt(u);S.wrapS=Pi,S.needsUpdate=!0;let y=m||d.capabilities.maxTextureSize<4096?2048:4096,T=e.marks||null,w=Fp(h,u,y,T);w.anisotropy=Math.min(8,d.capabilities.getMaxAnisotropy());let R=Qy(),P={selMap:{value:R},selT:{value:new Be},selI:{value:0},selCol:{value:new it(e.accent||"#e5383b")},hovMap:{value:R},hovT:{value:new Be},hovI:{value:0}},v=new Xs({map:w,displacementMap:S,displacementScale:hu,flatShading:!0,roughness:.95,metalness:0});v.onBeforeCompile=re=>{Object.assign(re.uniforms,P),re.fragmentShader=re.fragmentShader.replace("#include <common>",`#include <common>
${tb}`).replace("#include <map_fragment>",`#include <map_fragment>
${nb}`)},x.add(new Qt(eb(m?64:128),v)),x.add(new Qt(new $s(Gi*1.1,64,48),new xn({side:kt,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 n; void main(){ float i = pow(clamp(0.72 - dot(n, vec3(0.0,0.0,1.0)), 0.0, 1.0), 4.5); gl_FragColor = vec4(0.36,0.40,0.44, i * 0.3); }"})));let _=new Map,A=re=>{let ve=_.get(re.id);if(!ve&&(ve=jy(h,re),_.set(re.id,ve),_.size>40)){for(let[C,M]of _)if(M!==P.selMap.value&&M!==P.hovMap.value&&M!==ve){M.dispose(),_.delete(C);break}}return ve},L=new pl(f,g);L.enablePan=!1,L.enableZoom=!1,L.enableDamping=!0,L.dampingFactor=.07,L.rotateSpeed=.32,L.minPolarAngle=l?25*bn:52*bn,L.maxPolarAngle=l?120*bn:84*bn,L.autoRotate=!0,L.autoRotateSpeed=.28,g.style.touchAction="pan-y",f.position.copy(Up(l?34:20,l?9:11,Gi*3.3));let N=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;N&&(L.autoRotate=!1);let O=null,D=null,z=0,Y=!1,V=0,Q=null,le=0,ue,Re=!0,$e=0,rt=re=>{let ve=re&&re.id!==O?re.id:null;if(ve===Q)return;if(Q=ve,!ve){P.hovI.value=0;return}let C=A(re);P.hovMap.value=C,P.hovT.value.copy(C.matrix),le=performance.now()},Ye=re=>{if(clearTimeout(ue),O=re?re.id:null,!re){Y=!1,z=performance.now(),V=P.selI.value,D=null,s.style.visibility="hidden",N||(L.autoRotate=!0),e.onSelect&&e.onSelect(null);return}Q===re.id&&(Q=null,P.hovI.value=0);let ve=A(re);P.selMap.value=ve,P.selT.value.copy(ve.matrix),P.selI.value=0,Y=!0,z=performance.now();let C=Jy(re);D=Up(C.lat,C.lng,Gi+hu+1),s.innerHTML=e.chip?e.chip(a(re),re.id):a(re),r.style.opacity="0",L.autoRotate=!1,e.onSelect&&e.onSelect(re.id)},q=new Di,K=new Li(new k,Gi+hu*.3),me=new k,De=new k,Me=re=>{let ve=g.getBoundingClientRect();if(De.set((re.clientX-ve.left)/ve.width*2-1,-((re.clientY-ve.top)/ve.height)*2+1,.5).unproject(f),q.origin.copy(f.position),q.direction.copy(De.sub(f.position).normalize()),!q.intersectSphere(K,me))return null;let C=Zy(me);return Ky(h,C.lat,C.lng)},Ze=null,Rt=0;g.addEventListener("pointerdown",re=>{Ze={x:re.clientX,y:re.clientY},g.style.cursor="grabbing"}),g.addEventListener("pointerup",re=>{g.style.cursor="grab";let ve=!Ze||Math.hypot(re.clientX-Ze.x,re.clientY-Ze.y)>5;if(Ze=null,ve)return;let C=Me(re);Ye(C&&C.id!==O?C:null)}),g.addEventListener("pointermove",re=>{if(re.pointerType!=="mouse"||re.buttons){r.style.opacity="0",rt(null);return}L.autoRotate&&(L.autoRotate=!1,clearTimeout(ue));let ve=performance.now();if(ve-Rt<40)return;Rt=ve;let C=Me(re),M=t.getBoundingClientRect();if(g.style.cursor=C?"pointer":"grab",rt(C),!C||C.id===O){r.style.opacity="0";return}r.textContent=a(C),r.style.opacity="1",r.style.transform=`translate(${re.clientX-M.left+14}px, ${re.clientY-M.top+14}px)`}),g.addEventListener("pointerleave",()=>{r.style.opacity="0",rt(null),clearTimeout(ue),!N&&!O&&(ue=setTimeout(()=>{O||(L.autoRotate=!0)},1200))}),L.addEventListener("start",()=>{L.autoRotate=!1,clearTimeout(ue)}),L.addEventListener("end",()=>{clearTimeout(ue),N||(ue=setTimeout(()=>{O||(L.autoRotate=!0)},2500))});let I=new Le(1,1),pt=(re,ve)=>{if(!re||!ve)return;I.set(re,ve),d.setSize(re,ve,!1);let C=l?.4*Math.min(re,ve):Math.min(.92*ve,.8*re),M=2*C*Math.tan(Lp/2*bn)/ve;f.position.setLength(Gi/Math.sin(Math.atan(M))),l?f.clearViewOffset():f.setViewOffset(re,ve,0,-.5*ve,re,ve)};new ResizeObserver(([re])=>pt(re.contentRect.width,re.contentRect.height)).observe(t),pt(t.clientWidth,t.clientHeight);let ke=new k,Pe=new k,_e=new k,ut=re=>{if(!Re)return;$e=requestAnimationFrame(ut),L.update();let ve=(re-z)/1e3;if(P.selI.value=Y?Np(ve):V*(1-kp(ve/.25)),Q&&(P.hovI.value=Np((re-le)/1e3)),D){let C=Pe.copy(D).normalize().dot(_e.copy(f.position).normalize())>Gi/f.position.length()+.02;ke.copy(D).project(f);let M=(ke.x+1)/2*I.x,H=(1-ke.y)/2*I.y;s.style.visibility=C&&H<I.y-8&&M>0&&M<I.x?"visible":"hidden",s.style.transform=`translate(${M.toFixed(1)}px, ${H.toFixed(1)}px)`}d.render(x,f)},xe=re=>{re!==Re&&(Re=re,re?$e=requestAnimationFrame(ut):cancelAnimationFrame($e))},He=!0;new IntersectionObserver(([re])=>{He=re.isIntersecting,xe(He&&!document.hidden)}).observe(t),document.addEventListener("visibilitychange",()=>xe(He&&!document.hidden)),n.__globe={setMarks:re=>{T=re;let ve=v.map;v.map=Fp(h,u,y,T),v.map.anisotropy=ve.anisotropy,v.needsUpdate=!0,ve.dispose()}},n.__pendingMarks&&n.__globe.setMarks(n.__pendingMarks),window.__noxGlobe={cam:f,controls:L,select:re=>Ye(re?h.countries.find(ve=>ve.id===re)??null:null)},d.compile(x,f),$e=requestAnimationFrame(re=>{ut(re),o("ready")})}).catch(()=>o("nogl"))}var Je=n=>`<path d="${n}"/>`,br=n=>`<path class="f" d="${n}"/>`,Nn=(n,e,t)=>`<circle cx="${n}" cy="${e}" r="${t}"/>`,yr=(n,e,t=1.5)=>`<circle class="f" cx="${n}" cy="${e}" r="${t}"/>`,Zl=(n,e,t)=>br(`M${n} ${e}h${t}v${t}h${-t}z`),Wi=n=>+n.toFixed(2),Bp=(n,e,t,i,r=.34,s=0)=>Je(Array.from({length:i},(a,o)=>{let c=s+(o+r/2)/i*2*Math.PI,l=s+(o+1-r/2)/i*2*Math.PI;return`M${Wi(n+t*Math.cos(c))} ${Wi(e+t*Math.sin(c))}A${t} ${t} 0 0 1 ${Wi(n+t*Math.cos(l))} ${Wi(e+t*Math.sin(l))}`}).join("")),ib=(n,e,t,i,r,s=0)=>Je(Array.from({length:r},(a,o)=>{let c=s+o/r*2*Math.PI,l=Math.cos(c),h=Math.sin(c);return`M${Wi(n+t*l)} ${Wi(e+t*h)}L${Wi(n+i*l)} ${Wi(e+i*h)}`}).join("")),Kl={rating:Je("M4 20v-4M8 20v-7M12 20v-10M16 20v-13M20 20V4M2.5 21.5h19"),surface:Je("M3.5 8V3.5H8M16 3.5h4.5V8M20.5 16v4.5H16M8 20.5H3.5V16")+Nn(12,12,3.6)+yr(12,12,1.2),vendor:Je("M12 7.4v4.4M12 11.8l-5 4.6M12 11.8l5 4.6")+Zl(9.8,3,4.4)+Nn(5.6,18,2.3)+Nn(18.4,18,2.3),monitor:Nn(12,12,8.6)+Bp(12,12,4.8,4,.36,Math.PI/4)+Je("M12 12l6.1-6.1")+yr(12,12,1.5),report:Je("M5 3.5h10l4 4V20.5H5z")+Je("M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4")+br("M15 3.5l4 4h-4z"),shield:Je("M3.5 3.5h17v17h-17z")+Je("M12 6.8l5.2 5.2-5.2 5.2L6.8 12z")+yr(12,12,1.3),lock:Je("M3.5 3.5h17v17h-17z")+Je("M3.5 3.5l5.5 5.5M20.5 3.5L15 9M20.5 20.5L15 15M3.5 20.5L9 15")+Zl(9,9,6),check:Nn(12,12,8.6)+Je("M7.8 12.3l2.9 2.9 5.6-6.2"),bell:Je("M12 3.8l8.8 16H3.2z")+Je("M12 9.8v4.6")+yr(12,17,.9),search:Nn(12,12,5.6)+Je("M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"),layers:br("M12 3.6l8 4-8 4-8-4z")+Je("M4 12l8 4 8-4M4 16.4l8 4 8-4"),mail:Je("M3.5 5.5h17v13h-17z")+Je("M3.5 5.5l8.5 7 8.5-7"),flag:Je("M3.5 3.5h17v17h-17z")+br("M3.5 20.5v-17l17 17z"),users:Nn(9,12,5.6)+Nn(15,12,5.6)+yr(12,12,1.2),clock:Nn(12,12,8.6)+Je("M12 7V12h4")+Je("M12 1.6v1.6M12 20.8v1.6M1.6 12h1.6M20.8 12h1.6"),globe:Nn(12,12,8.6)+'<ellipse cx="12" cy="12" rx="3.7" ry="8.6"/>'+Je("M3.4 12h17.2M5 7.6h14M5 16.4h14"),bank:Je("M3.5 8.5L12 3.5l8.5 5z")+Je("M6.5 11.5v6M10.2 11.5v6M13.8 11.5v6M17.5 11.5v6M3.5 20.5h17"),code:Je("M5 5.5l6.5 6.5L5 18.5")+br("M12.5 5.5L19 12l-6.5 6.5z"),health:Bp(12,12,8.6,4,.22,Math.PI/4)+Je("M12 7.6v8.8M7.6 12h8.8"),cap:Nn(12,12,8.6)+Je("M12 6.4l5.2 9H6.8z"),factory:Je("M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6z")+Nn(12,12,3)+Je("M12 3.2V9M4.4 16.4l5-2.9M19.6 16.4l-5-2.9"),box:Je("M3.5 3.5h17v17h-17z")+Je("M8 8h8v8H8z")+Je("M3.5 3.5L8 8M20.5 3.5L16 8M20.5 20.5L16 16M3.5 20.5L8 16"),book:Je("M3.5 4.5h17v15h-17z")+Je("M12 4.5v15M6.5 9h2.8M6.5 12h2.8")+br("M14.6 8.2h3.2v6.6h-3.2z"),news:br("M3.5 4.2h9v3.2h-9z")+Je("M15.5 5.8h5M3.5 11h17M3.5 15h17M3.5 19h10"),flask:ib(12,12,4.6,9.4,8)+Je("M9.8 9.8h4.4v4.4H9.8z"),abc:Je("M7.5 3.5h-4v17h4M16.5 3.5h4v17h-4")+Zl(9.4,9.4,5.2),cal:[5,12,19].map(n=>[5,12,19].map(e=>e===12&&n===12?Zl(9.4,9.4,5.2):yr(e,n,1.15)).join("")).join(""),eye:yr(12,12,1.7)+Je("M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4")},Mn=(n,e="ic")=>`<svg class="${e} gl" viewBox="0 0 24 24" aria-hidden="true">${Kl[n]||Kl.check}</svg>`,zp=".gl{fill:none;stroke:currentColor;stroke-width:1.3px;stroke-linecap:square;stroke-linejoin:miter;overflow:visible}.gl *{vector-effect:non-scaling-stroke}.gl .f{fill:currentColor;stroke:none}";function Hp(){let n="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",e=`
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
}`,t=".capture > .btn--p, .phero .acts > .btn--p:first-of-type, .hero .acts > .btn--p:first-of-type, .sc-foot > .btn--p, [data-metal]",i=matchMedia("(prefers-reduced-motion: reduce)"),r,s={},a,o=!1;try{if(a=document.createElement("canvas"),r=a.getContext("webgl",{premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"}),r){let v=(L,N)=>{let O=r.createShader(L);if(r.shaderSource(O,N),r.compileShader(O),!r.getShaderParameter(O,r.COMPILE_STATUS))throw new Error(r.getShaderInfoLog(O));return O},_=r.createProgram();r.attachShader(_,v(r.VERTEX_SHADER,n)),r.attachShader(_,v(r.FRAGMENT_SHADER,e)),r.linkProgram(_),r.useProgram(_),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW);let A=r.getAttribLocation(_,"p");r.enableVertexAttribArray(A),r.vertexAttribPointer(A,2,r.FLOAT,!1,0,0);for(let L of["uRes","uT","uM","uHot","uSeed","uSpeed","uLight","uIri","uOff"])s[L]=r.getUniformLocation(_,L);o=!0,a.addEventListener("webglcontextlost",L=>{L.preventDefault(),o=!1,h.forEach(N=>N.btn.classList.add("mb--static"))})}}catch{o=!1}function c(v){return v.hasAttribute("data-metal")||!v.parentElement.classList.contains("capture")||v.closest("#cta, .cta-band, .sc-unlock")?!0:[...(v.closest("[data-page]")||v.closest("main, body")).querySelectorAll(".capture")].find(L=>!L.closest("#cta, .cta-band, .sc-unlock"))===v.parentElement}function l(v){for(let _=v.parentElement;_;_=_.parentElement){let A=getComputedStyle(_).backgroundColor.match(/[\d.]+/g);if(A&&(A[3]===void 0||+A[3]>.5))return(.2126*A[0]+.7152*A[1]+.0722*A[2])/255<.45?"light":"dark"}return"dark"}let h=new Set,u=new Set,d=new IntersectionObserver(v=>{for(let _ of v){let A=_.target._mb;A&&(_.isIntersecting?u.add(A):u.delete(A))}w()},{rootMargin:"60px"});function m(v){if(v._mb||v._mbSkip)return;if(l(v)==="light"||getComputedStyle(v).backgroundColor.match(/\d+/g).slice(0,3).reduce((D,z)=>+D+ +z,0)>300){v._mbSkip=!0;return}v.classList.add("mb","mb--dark");let _=document.createElement("span");for(_.className="mb__label";v.firstChild;)_.appendChild(v.firstChild);let A=(D,z)=>{let Y=document.createElement(D);return Y.className=z,Y.setAttribute("aria-hidden","true"),Y},L=A("canvas","mb__rim");v.append(A("span","mb__halo"),L,A("span","mb__inner"),_);let N={btn:v,cv:L,ctx:L.getContext("2d"),seed:Math.random()*40,ph:Math.random()*60,rate:.9+Math.random()*.25,mx:-1e4,my:-1e4,hot:0,target:0};v._mb=N,h.add(N),o||v.classList.add("mb--static");let O=D=>{let z=v.getBoundingClientRect();N.mx=D.clientX-z.left,N.my=D.clientY-z.top,N.target=1,v.style.setProperty("--mb-lx",((N.mx-z.width/2)*.45).toFixed(1)+"px"),v.style.setProperty("--mb-ly",((N.my-z.height/2)*.45).toFixed(1)+"px"),w()};v.addEventListener("pointermove",O),v.addEventListener("pointerenter",O),v.addEventListener("pointerleave",()=>{N.target=0,v.style.removeProperty("--mb-lx"),v.style.removeProperty("--mb-ly"),w()}),v.addEventListener("focus",()=>{let D=v.getBoundingClientRect();N.mx=D.width*.3,N.my=0,N.target=.7,w()}),v.addEventListener("blur",()=>{N.target=0,w()}),d.observe(v)}function g(v,_){let A=Math.min(devicePixelRatio||1,2),L=v.btn.getBoundingClientRect(),N=Math.max(1,Math.round(L.width*A)),O=Math.max(1,Math.round(L.height*A));if(!L.width)return;(v.cv.width!==N||v.cv.height!==O)&&(v.cv.width=N,v.cv.height=O),(a.width<N||a.height<O)&&(a.width=Math.max(a.width,N),a.height=Math.max(a.height,O));let D=a.height;r.viewport(0,D-O,N,O),r.uniform2f(s.uOff,0,D-O),r.uniform2f(s.uRes,N,O),r.uniform1f(s.uT,_),r.uniform2f(s.uM,v.mx*A,O-v.my*A),r.uniform1f(s.uHot,v.hot),r.uniform1f(s.uSeed,v.seed),r.uniform1f(s.uSpeed,1),r.uniform1f(s.uLight,0),r.uniform1f(s.uIri,1),r.drawArrays(r.TRIANGLES,0,3),v.ctx.clearRect(0,0,N,O),v.ctx.drawImage(a,0,0,N,O,0,0,N,O)}let x=1.7,f=1.6,p=60,b=0,S=0,y=0;function T(v){if(b=0,document.hidden||!o){y=0;return}let _=!i.matches;if(_&&S&&v-S<1e3/p-2){b=requestAnimationFrame(T);return}let A=y?Math.min((v-y)/1e3,.1):0;y=v,S=v;let L=!1;for(let N of u){if(!N.btn.isConnected){u.delete(N),h.delete(N),d.unobserve(N.btn);continue}N.hot+=(N.target-N.hot)*Math.min(1,A*9||.14),Math.abs(N.target-N.hot)>.01&&(L=!0),_&&(N.ph+=A*N.rate*(x+f*N.hot)),g(N,_?N.ph:N.seed)}_&&u.size||L?b=requestAnimationFrame(T):y=0}function w(){o&&!b&&(b=requestAnimationFrame(T))}document.addEventListener("visibilitychange",w),i.addEventListener?.("change",w),addEventListener("resize",w);let R=()=>{for(let v of h)v.btn.isConnected||(h.delete(v),u.delete(v),d.unobserve(v.btn));document.querySelectorAll(t).forEach(v=>{c(v)&&m(v)}),w()},P=0;new MutationObserver(()=>{P||(P=requestAnimationFrame(()=>{P=0,R()}))}).observe(document.body,{childList:!0,subtree:!0}),R()}var j=(n,e=document)=>e.querySelector(n),Ql=(n,e=document)=>[...e.querySelectorAll(n)],oe=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),We=n=>Math.round(+n||0).toLocaleString("de-CH"),gi=(n,e=1)=>(+n||0).toLocaleString("de-CH",{minimumFractionDigits:e,maximumFractionDigits:e}),ms=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,vu=n=>new Date(n).toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"}),$i=n=>new Date(n).toLocaleString("de-CH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});function Xi(n){let e=(Date.now()-Date.parse(n))/6e4;return e<0?$i(n):e<1?"gerade eben":e<60?`vor ${Math.round(e)} Min.`:e<1440?`vor ${Math.round(e/60)} Std.`:e<2880?"gestern":vu(n)}function Mr(n,e,t=""){if(!e&&!n)return`<span class="delta eq">\xB10 %${t}</span>`;if(!e)return`<span class="delta">neu${t}</span>`;let i=(n-e)/e*100,r=Math.round(i);return r===0?`<span class="delta eq">\xB10 %${t}</span>`:`<span class="delta${r<0?" dn":""}">${r>0?"+":"\u2212"}${Math.abs(r)} %${t}</span>`}var gu=null;try{gu=new Intl.DisplayNames(["de-CH"],{type:"region"})}catch{}var Vp=n=>{try{return gu&&/^[A-Z]{2}$/.test(n)&&gu.of(n)||n}catch{return n}},cn=(n,e,t,{cls:i="",go:r=""}={})=>`<section class="t ${i}"><header class="t-h"><span class="t-l">${ni(e)}${n}</span>${r?`<a class="t-go" href="#${r}" aria-label="${n} \xF6ffnen">${Ge("arrow")}</a>`:""}</header>${t}</section>`,At=(n,e="")=>`<div class="empty"><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,Un=n=>`<div class="empty"><b>Das hat nicht geklappt.</b><span>${n&&n.code==="invalid"?"Die Anfrage war ung\xFCltig.":"Die Daten sind gerade nicht erreichbar. Bitte in einem Moment neu laden."}</span></div>`,Gp,xi=n=>{let e=j("#toast");e.textContent=n,e.classList.add("on"),clearTimeout(Gp),Gp=setTimeout(()=>e.classList.remove("on"),2200)},du={A:"#1d8a4e",B:"#4f8a1c",C:"#a87700",D:"#cc6116",E:"#c4461b",F:"#b8261b"},ya=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",fu={"security-engineer":"Security Engineer",frontend:"Frontend-Entwickler/in","partner-vertrieb":"Partner und Vertrieb",initiativ:"Initiativbewerbung"},Wp=["neu","in Pr\xFCfung","Gespr\xE4ch","Zusage","Absage"],rb=["E-Mail","Verschl\xFCsselung","DNS","Website","Angriffsfl\xE4che","Lieferanten","Recht","KI","Nox"],sb={user:"users",eye:"eye",shield:"shield",bolt:"flag",bars:"rating",line:"rating",doc:"report",mail:"mail",cap:"cap",globe:"globe",cal:"cal",table:"layers",img:"surface",search:"search",check:"check",link:"vendor",device:"monitor",filter:"layers",file:"report"},ni=n=>{let e=sb[n]||n;return Kl[e]?Mn(e,"gi"):Ge(n)},ps=[{key:"uebersicht",label:"\xDCbersicht",icon:"monitor",items:[]},{key:"website",label:"Website",icon:"globe",items:[["besucher","Besucher","eye"],["blog","Blog","news"]]},{key:"kunden",label:"Kunden",icon:"shield",items:[["checks","Checks & Leads","rating"],["nachrichten","Nachrichten","mail"]]},{key:"team",label:"Team",icon:"users",items:[["mitglieder","Mitglieder","users"],["bewerbungen","Bewerbungen","cap"]]},{key:"einstellungen",label:"Einstellungen",short:"Setup",icon:"factory",items:[]}],$p={webseite:"website/besucher",blog:"website/blog",checks:"kunden/checks",nachrichten:"kunden/nachrichten",bewerbungen:"team/bewerbungen",mitglieder:"team/mitglieder"},ba={messages_open:0,applications_new:0},qt=null,Ma=n=>(n||"").trim().split(/\s+/).map(e=>e[0]).slice(0,2).join("").toUpperCase()||"\u2013",ab=n=>n==="nachrichten"?ba.messages_open:n==="bewerbungen"?ba.applications_new:0,ob=n=>n==="kunden"?ba.messages_open:n==="team"?ba.applications_new:0,pu=(n,e,t)=>{let i=ob(n.key);return`<a class="${t}${e?" on":""}" href="#${n.key}" title="${n.label}" ${e?'aria-current="page"':""}>${Mn(n.icon,"gi")}<span>${n.short||n.label}</span>${i?`<em>${i}</em>`:""}</a>`};document.head.insertAdjacentHTML("beforeend",`<style>${zp}</style>`);document.body.innerHTML=`
<div class="app">
  <aside class="rail" aria-label="Bereiche">
    <a class="rail-logo" href="#uebersicht" aria-label="Nox Team, \xDCbersicht">${Iu}</a>
    <nav class="rail-nav" id="railNav"></nav>
    <div class="rail-foot" id="railFoot"></div>
  </aside>
  <div class="shell-col">
    <header class="hd">
      <nav class="crumb" id="crumb" aria-label="Pfad"></nav>
      <div class="hd-r"><span class="hd-date" id="hdDate"></span>${Ki?'<span class="hd-demo" title="Diese Ansicht zeigt erfundene Zahlen zur Vorschau"><i></i>Vorschau<span> \xB7 Beispieldaten</span></span>':""}<a class="hd-me" href="#einstellungen"><span class="hd-who"><b id="meName"></b><small id="meFn"></small></span><span class="av" id="meAv"></span></a></div>
    </header>
    <div class="subnav" id="subnav" hidden></div>
    <main id="main"><div id="view"></div></main>
  </div>
  <nav class="dock" id="dock" aria-label="Bereiche"></nav>
</div>
<div class="toast" id="toast" role="status"></div>`;j("#hdDate").textContent=new Date().toLocaleDateString("de-CH",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"});j("#view").addEventListener("click",n=>{let e=n.target.closest("[data-id]");e&&Ft==="website/blog"&&(location.hash=`website/blog/${e.dataset.id}`)});try{Hp()}catch{}!Ki&&!Ms()&&Ta();async function lb(){if(!Ki){try{await fetch("https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"logout",session:Ms()})})}catch{}try{localStorage.removeItem("nox-session")}catch{}}location.href="../"}function Yp(n){let[e,t]=n.split("/"),i=ps.find(a=>a.key===e)||ps[0],r=i.items.find(a=>a[0]===t);j("#railNav").innerHTML=ps.filter(a=>a.key!=="einstellungen").map(a=>pu(a,a.key===i.key,"ri")).join(""),j("#railFoot").innerHTML=pu(ps[4],i.key==="einstellungen","ri ri-set")+`<a class="rail-av" href="#einstellungen" title="${oe(qt?.name||"")}"><span class="av">${oe(Ma(qt?.name))}</span></a>`,j("#dock").innerHTML=ps.map(a=>pu(a,a.key===i.key,"di")).join(""),j("#crumb").innerHTML=`<a class="cr-home" href="#uebersicht">Nox Team</a><i>/</i>${r||n.split("/").length>2?`<a href="#${i.key}">${i.label}</a>`:`<span class="cur">${i.label}</span>`}${r?`<i>/</i>${n.split("/").length>2?`<a href="#${i.key}/${r[0]}">${r[1]}</a><i>/</i><span class="cur">Artikel</span>`:`<span class="cur">${r[1]}</span>`}`:""}`;let s=j("#subnav");s.hidden=!i.items.length,i.items.length&&(s.innerHTML=`<div class="sn-in">${r?`<a class="sn-back" href="#${i.key}" aria-label="Zur\xFCck zu ${i.label}">${Ge("left")}</a>`:""}${[[null,"\xDCbersicht"],...i.items].map(([a,o,c])=>{let l=a?r?.[0]===a:!r,h=a?ab(a):0;return`<a class="sn${l?" on":""}" href="#${a?`${i.key}/${a}`:i.key}" ${l?'aria-current="page"':""}>${c?Mn(c,"gi"):""}${o}${h?`<em>${h}</em>`:""}</a>`}).join("")}</div>`)}var Sa=n=>{Object.assign(ba,n),Yp(Ft||"uebersicht")},Qe=j("#view"),hn=(n,e,t="")=>`<div class="phead"><div><div class="ey"><i></i>${n}</div><h1>${e}</h1></div><div class="ctrl">${t}</div></div>`,cb=()=>new Date().toLocaleDateString("de-CH",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),gs=(n,e,t,i="")=>`<div class="phead hubh"><div><div class="ey"><i></i>${n}</div><h1>${e} <span>${t}</span></h1></div><div class="ctrl">${i}</div></div>`,xs=({href:n,icon:e,title:t,desc:i,value:r="",unit:s="",viz:a="",foot:o="",ext:c=!1})=>`<a class="hub" href="${n}" ${c?'target="_blank" rel="noopener"':""}><div class="hub-top"><span class="hub-ic">${Mn(e,"gi")}</span><span class="hub-go">${Ge("arrow")}</span></div><h3>${t}</h3><p>${i}</p><div class="hub-v">${r!==""?`<b>${r}</b><span>${s}</span>`:""}</div><div class="hub-viz">${a}</div><div class="hub-f">${o}</div></a>`,jl=(n,e)=>{let t=(n||[]).filter(r=>e.includes(r.type)).slice(0,6),i={check:"shield",lead:"flag",message:"mail",application:"cap",post:"report"};return t.length?`<div class="feed">${t.map(r=>`<div class="ev"><span class="ic">${Mn(i[r.type]||"flag","gi")}</span><div><b>${oe(r.title)}</b><span>${oe(r.sub)}</span></div><time>${Xi(r.at)}</time></div>`).join("")}</div>`:""},vi=(n,e,t,i="")=>`<section class="t"><header class="t-h"><span class="t-l">${Mn(e,"gi")}${n}</span>${i}</header>${t}</section>`;async function hb(){let n=`<a class="btn btn--w" href="../" target="_blank" rel="noopener">${Mn("globe","gi")}Website \xF6ffnen</a><a class="btn btn--p" href="#website/blog/neu" data-metal>${Ge("plus")}Neuer Artikel</a>`;Qe.innerHTML=gs("Website \xB7 noxsecure.com","Website","Besucher und Blog",n)+'<div class="ld">Daten werden geladen \u2026</div>';let e,t,i;try{[e,t,i]=await Promise.all([ct("overview"),ct("traffic",{days:30}),ct("posts")])}catch(h){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(h)}</section>`;return}if(Ft!=="website")return;let r=e.kpi;Sa(r);let s=i.posts||[],a=Date.now(),o=s.filter(h=>h.status==="scheduled"&&Date.parse(h.publish_at)<=a).length,c=(t.pages||[]).slice(0,6),l=Math.max(1,...c.map(h=>h.views));Qe.innerHTML=gs("Website \xB7 noxsecure.com","Website","Besucher und Blog",n)+`<div class="hubs">${xs({href:"#website/besucher",icon:"eye",title:"Besucher",desc:"Seitenaufrufe, Herkunft, Ger\xE4te und Trichter, ohne Cookies gez\xE4hlt.",value:We(r.visitors_7d),unit:"Besucher \xB7 7 Tage",viz:'<div class="spk" style="height:40px"></div>',foot:`${We(r.views_7d)} Seitenaufrufe ${Mr(r.views_7d,r.views_prev_7d)}`})}`+xs({href:"#website/blog",icon:"news",title:"Blog",desc:"Redaktionsplan, Artikel bearbeiten, SEO pr\xFCfen. T\xE4glich um 07:30 Uhr online.",value:We(r.posts_scheduled),unit:"geplant",viz:bi(s.length?o/s.length:0),foot:r.next_post?`N\xE4chster: ${oe($i(r.next_post.publish_at))}`:"Kein Artikel geplant"})+`</div><div class="hub-more">${vi("Meistbesuchte Seiten \xB7 30 Tage","rating",c.length?`<div class="rows">${c.map(h=>`<div class="row"><span>${oe(h.path)}</span><span>${We(h.views)}</span><div class="bar"><i style="width:${h.views/l*100}%"></i></div></div>`).join("")}</div>`:At("Noch keine Seitenaufrufe."),`<a class="t-go" href="#website/besucher" aria-label="Besucher \xF6ffnen">${Ge("arrow")}</a>`)}`+vi("Zuletzt ver\xF6ffentlicht","report",jl(e.activity,["post"])||At("Noch kein Artikel online."),`<a class="t-go" href="#website/blog" aria-label="Blog \xF6ffnen">${Ge("arrow")}</a>`)+"</div>",Ca(j(".spk",Qe),(t.series||[]).slice(-30).map(h=>h.visitors),7)}async function ub(){Qe.innerHTML=gs("Kunden \xB7 Anfragen und Checks","Kunden","Checks und Nachrichten")+'<div class="ld">Daten werden geladen \u2026</div>';let n,e;try{[n,e]=await Promise.all([ct("overview"),ct("messages")])}catch(s){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(s)}</section>`;return}if(Ft!=="kunden")return;let t=n.kpi;Sa(t);let i=e.messages||[],r=i[0];Qe.innerHTML=gs("Kunden \xB7 Anfragen und Checks","Kunden","Checks und Nachrichten",`<a class="btn btn--w" href="../#check" target="_blank" rel="noopener">${Mn("rating","gi")}Schnell-Check \xF6ffnen</a>`)+`<div class="hubs">${xs({href:"#kunden/checks",icon:"rating",title:"Checks & Leads",desc:"Jeder Schnell-Check auf noxsecure.com, mit Note und E-Mail, falls angegeben.",value:We(t.checks_7d),unit:"Checks \xB7 7 Tage",viz:bi(t.checks_7d?t.leads_7d/t.checks_7d:0),foot:`${We(t.leads_7d)} Leads ${Mr(t.leads_7d,t.leads_prev_7d)}`})}`+xs({href:"#kunden/nachrichten",icon:"mail",title:"Nachrichten",desc:"Anfragen aus dem Kontaktformular, direkt per E-Mail beantworten.",value:We(i.length),unit:i.length===1?"Nachricht":"Nachrichten",foot:r?`Letzte ${Xi(r.created_at)}`:"Noch keine Nachricht"})+`</div><div class="hub-more">${vi("Zuletzt","flag",jl(n.activity,["check","lead"])||At("Noch keine Checks."),`<a class="t-go" href="#kunden/checks" aria-label="Checks \xF6ffnen">${Ge("arrow")}</a>`)}`+vi("Neueste Nachrichten","mail",jl(n.activity,["message"])||At("Keine Nachrichten."),`<a class="t-go" href="#kunden/nachrichten" aria-label="Nachrichten \xF6ffnen">${Ge("arrow")}</a>`)+"</div>"}async function db(){Qe.innerHTML=gs("Team \xB7 Zugang und Karriere","Team","Mitglieder und Bewerbungen")+'<div class="ld">Daten werden geladen \u2026</div>';let n,e,t;try{[n,e,t]=await Promise.all([ct("overview"),ct("team"),ct("applications")])}catch(a){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(a)}</section>`;return}if(Ft!=="team")return;let i=n.kpi;Sa(i);let r=e.members||[],s=t.applications||[];Qe.innerHTML=gs("Team \xB7 Zugang und Karriere","Team","Mitglieder und Bewerbungen",qt?.owner?`<a class="btn btn--p" href="#team/mitglieder" data-metal>${Ge("plus")}Person eintragen</a>`:"")+`<div class="hubs">${xs({href:"#team/mitglieder",icon:"users",title:"Mitglieder",desc:"Wer eingetragen ist, meldet sich mit der E-Mail an und kommt direkt ins Dashboard.",value:We(r.length),unit:r.length===1?"Person":"Personen",viz:`<div class="avs">${r.slice(0,8).map(a=>`<span class="av" title="${oe(a.name)}">${oe(Ma(a.name))}</span>`).join("")}</div>`,foot:qt?.owner?"Du verwaltest das Team":"Verwaltet vom Gr\xFCnder"})}`+xs({href:"#team/bewerbungen",icon:"cap",title:"Bewerbungen",desc:"Bewerbungen aus der Karriere-Seite, mit Unterlagen und Status.",value:We(i.applications_new),unit:"neu",foot:`${We(s.length)} insgesamt`})+`</div><div class="hub-more">${vi("Mitglieder","users",r.length?`<div class="feed">${r.map(a=>`<div class="ev"><span class="av">${oe(Ma(a.name))}</span><div><b>${oe(a.name)}</b><span>${oe(a.function||"\u2013")}</span></div><time>${a.last_login?Xi(a.last_login):"noch nie"}</time></div>`).join("")}</div>`:At("Noch niemand eingetragen."),`<a class="t-go" href="#team/mitglieder" aria-label="Mitglieder \xF6ffnen">${Ge("arrow")}</a>`)}`+vi("Neueste Bewerbungen","cap",jl(n.activity,["application"])||At("Keine Bewerbungen."),`<a class="t-go" href="#team/bewerbungen" aria-label="Bewerbungen \xF6ffnen">${Ge("arrow")}</a>`)+"</div>"}var mu=["Gr\xFCnder","Security Engineer","Frontend-Entwicklung","Partner und Vertrieb"];async function xu(){Qe.innerHTML=hn("Team \xB7 Zugang zum Dashboard","Mitglieder")+'<div class="ld">Mitglieder werden geladen \u2026</div>';let n;try{n=await ct("team")}catch(c){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(c)}</section>`;return}if(Ft!=="team/mitglieder")return;let e=n.members||[],t=!!qt?.owner,i=(c="")=>{let l=!c||mu.includes(c);return`<label>Funktion<select name="fn" required>${c?"":'<option value="" selected disabled>Funktion w\xE4hlen</option>'}${mu.map(h=>`<option ${h===c?"selected":""}>${h}</option>`).join("")}<option value="__" ${l?"":"selected"}>Anderes \u2026</option></select></label><label class="fn-other" ${l?"hidden":""}>Andere Funktion<input name="fn_other" maxlength="60" value="${l?"":oe(c)}" placeholder="z. B. Buchhaltung"></label>`};if(Qe.innerHTML=hn("Team \xB7 Zugang zum Dashboard","Mitglieder",`<span class="chipd">${Mn("users","gi")}${We(e.length)} ${e.length===1?"Person":"Personen"}</span>`)+`<p class="lead-t">Eingetragene Personen k\xF6nnen sich mit ihrer E-Mail anmelden und kommen direkt ins Dashboard.${t?"":" Personen eintragen und entfernen kann nur der Gr\xFCnder."}</p><div class="mem-g"><section class="t">${e.length?`<div class="scroll"><table class="tbl mtbl"><thead><tr><th>Name</th><th>E-Mail</th><th>Funktion</th><th>Seit</th><th>Letzte Anmeldung</th>${t?"<th></th>":""}</tr></thead><tbody>${e.map(c=>`<tr><td class="w"><span class="nm"><span class="av">${oe(Ma(c.name))}</span>${oe(c.name)}${c.owner?' <span class="tag">Inhaber</span>':""}</span></td><td data-l="E-Mail">${oe(c.email)}</td><td data-l="Funktion">${oe(c.function||"\u2013")}</td><td data-l="Seit" style="white-space:nowrap">${c.created_at?vu(c.created_at):"\u2013"}</td><td data-l="Letzte Anmeldung" style="white-space:nowrap">${c.last_login?Xi(c.last_login):"noch nie"}</td>${t?`<td class="r" style="white-space:nowrap"><button class="ib" data-edit="${oe(c.email)}" title="Bearbeiten" aria-label="${oe(c.name)} bearbeiten">${Ge("pen")}</button>${c.owner?"":`<button class="ib ib-d" data-rm="${oe(c.email)}" title="Entfernen" aria-label="${oe(c.name)} entfernen">${Ge("trash")}</button>`}</td>`:""}</tr>`).join("")}</tbody></table></div>`:At("Noch niemand eingetragen.")}</section>`+(t?`<section class="t"><header class="t-h"><span class="t-l">${Mn("users","gi")}<span id="mfT">Person eintragen</span></span></header><form class="form" id="mf" novalidate><label>Name<input name="name" maxlength="80" required autocomplete="off" placeholder="Vorname Nachname"></label><label>E-Mail<input name="email" type="email" maxlength="200" required autocomplete="off" placeholder="name@noxsecure.com"></label>${i()}<p class="form-msg" hidden></p><div class="acts"><button class="btn btn--p" type="submit" data-metal>Eintragen</button><button class="btn btn--g" type="button" id="mfX" hidden>Abbrechen</button></div></form></section>`:"")+"</div>",!t)return;let r=j("#mf"),s=(c,l)=>{let h=j(".form-msg",r);h.textContent=c,h.hidden=!c,h.classList.toggle("bad",!!l)};(()=>{let c=r.fn,l=j(".fn-other",r);c.onchange=()=>{l.hidden=c.value!=="__",l.hidden||r.fn_other.focus()}})();let o=()=>{r.reset(),r.fn.value="",r.email.readOnly=!1,j("#mfT").textContent="Person eintragen",j("button[type=submit]",r).textContent="Eintragen",j("#mfX").hidden=!0,j(".fn-other",r).hidden=!0,s("")};j("#mfX").onclick=o,Qe.querySelectorAll("[data-edit]").forEach(c=>c.onclick=()=>{let l=e.find(u=>u.email===c.dataset.edit);if(!l)return;r.name.value=l.name,r.email.value=l.email,r.email.readOnly=!0;let h=mu.includes(l.function);r.fn.value=h?l.function:"__",j(".fn-other",r).hidden=h,r.fn_other.value=h?"":l.function||"",j("#mfT").textContent=`${l.name} bearbeiten`,j("button[type=submit]",r).textContent="Speichern",j("#mfX").hidden=!1,s(""),r.name.focus(),r.scrollIntoView({block:"nearest",behavior:"smooth"})}),Qe.querySelectorAll("[data-rm]").forEach(c=>c.onclick=async()=>{if(!c.dataset.sure){c.dataset.sure="1",c.classList.add("sure"),c.title="Nochmals klicken zum Entfernen",xi("Nochmals klicken, um die Person zu entfernen"),setTimeout(()=>{c.isConnected&&(delete c.dataset.sure,c.classList.remove("sure"),c.title="Entfernen")},4e3);return}try{await ct("team_remove",{email:c.dataset.rm}),xi("Entfernt"),xu()}catch(l){xi(l.code==="forbidden"?"Nur der Gr\xFCnder darf Personen entfernen":"Entfernen hat nicht geklappt")}}),r.addEventListener("submit",async c=>{c.preventDefault();let l=r.name.value.trim(),h=r.email.value.trim().toLowerCase(),u=r.fn.value==="__"?r.fn_other.value.trim():r.fn.value;if(l.length<2){s("Bitte einen Namen eingeben.",!0),r.name.focus();return}if(!/^\S+@\S+\.\S+$/.test(h)){s("Bitte eine g\xFCltige E-Mail-Adresse eingeben.",!0),r.email.focus();return}if(!u){s("Bitte eine Funktion angeben.",!0),(r.fn.value==="__"?r.fn_other:r.fn).focus();return}let d=j("button[type=submit]",r);d.disabled=!0;try{await ct("team_save",{email:h,name:l,function:u}),xi(r.email.readOnly?"Gespeichert":`${l} ist eingetragen`),xu()}catch(m){s(m.code==="forbidden"?"Nur der Gr\xFCnder darf Personen eintragen.":m.code==="invalid"?"Diese Angaben passen nicht. Bitte pr\xFCfen.":"Speichern hat nicht geklappt. Bitte nochmals versuchen.",!0),d.disabled=!1}})}async function fb(){Qe.innerHTML=hn("Konto und Zugang","Einstellungen")+`<div class="set-g">${vi("Konto","lock",`<div class="kv"><span>Name</span><b>${oe(qt?.name||"\u2013")}</b><span>Funktion</span><b>${oe(qt?.function||"\u2013")}</b><span>E-Mail</span><b>${oe(qt?.email||"\u2013")}</b><span>Rolle</span><b>${qt?.owner?"Inhaber, verwaltet das Team":"Mitglied"}</b></div>`)}`+vi("Anmeldung","clock",`<p class="note" style="margin-bottom:18px">Die Anmeldung gilt 30 Tage auf diesem Ger\xE4t. Danach kommt ein neuer Login-Link per E-Mail.</p><div class="acts"><button class="btn btn--p" id="logout" data-metal>${Ge("out")}Abmelden</button><a class="btn btn--w" href="../" >${Mn("globe","gi")}Zur Website</a></div>`)+vi("Team","users",`<p class="note" style="margin-bottom:18px">${qt?.owner?"Personen eintragen, Funktionen \xE4ndern und entfernen.":"Wer Zugang hat und mit welcher Funktion."}</p><div class="acts"><a class="btn btn--w" href="#team/mitglieder">${Mn("users","gi")}Mitglieder</a></div>`)+"</div>",j("#logout").onclick=lb}var sn=null;async function Zp(){Qe.innerHTML=hn(`Live \xB7 ${cb()}`,"\xDCbersicht",`<div class="seg" id="ovr"><button data-d="7" class="on">7 Tage</button><button data-d="30">30 Tage</button><button data-d="90">90 Tage</button></div><span class="chipd">${Ge("cal")}<span id="ovRange"></span></span>`)+'<div class="g" id="ov"><div class="c3 col" id="ovL"></div><div class="c6" id="ovG"></div><div class="c3 col" id="ovR"></div><div class="c8" id="ovC"></div><div class="c4" id="ovA"></div><div class="c4" id="ov1"></div><div class="c4" id="ov2"></div><div class="c4" id="ov3"></div></div>',sn||(sn=document.createElement("section"),sn.className="t gt",sn.innerHTML=`<header class="t-h"><span class="t-l">${ni("globe")}Besucher nach Land</span><span class="live"><i></i>Live</span></header><div class="g-hd"><div class="big" id="gBig">\u2013</div><div class="sub">Seitenaufrufe aus <span id="gN">0</span> L\xE4ndern \xB7 30 Tage</div></div><div class="g-host" data-g="host"></div><div class="g-tip" data-g="tip"></div><div class="g-chip" data-g="chip"></div><div class="g-state" data-g="state">Weltkugel wird geladen \u2026</div><div class="g-leg"><div class="cl" id="gTop"></div><div class="sc">wenige<i></i>viele</div></div>`,Op(sn,{base:"../",full:!0,accent:"#0b0d0e",name:t=>Vp(t.id)||t.properties.n,chip:t=>`<span>${oe(t)}</span>`}),new MutationObserver(()=>{sn.dataset.state==="nogl"&&(j("[data-g=state]",sn).textContent="Die Weltkugel braucht WebGL. In diesem Browser ist es ausgeschaltet.")}).observe(sn,{attributes:!0,attributeFilter:["data-state"]})),j("#ovG").appendChild(sn);let n=7,e=async()=>{let t=new Date;t.setDate(t.getDate()-n+1),j("#ovRange").textContent=`${t.toLocaleDateString("de-CH",{day:"numeric",month:"short"})} \u2013 ${new Date().toLocaleDateString("de-CH",{day:"numeric",month:"short"})}`;let i,r;try{[i,r]=await Promise.all([ct("overview"),ct("traffic",{days:Math.max(n*2,30)})])}catch(w){j("#ovL").innerHTML=`<section class="t">${Un(w)}</section>`;return}if(Ft!=="uebersicht")return;let s=i.kpi;Sa(s);let a=r.series||[],o=a.slice(-n),c=a.slice(-2*n,-n),l=(w,R)=>w.reduce((P,v)=>P+(v[R]||0),0),h=n===7?s.views_7d:l(o,"views"),u=n===7?s.views_prev_7d:l(c,"views"),d=n===7?s.visitors_7d:l(o,"visitors"),m=n===7?s.visitors_prev_7d:l(c,"visitors"),g=s.checks_7d?s.leads_7d/s.checks_7d*100:0;j("#ovL").innerHTML=cn("Besucher heute","user",`<div class="big">${We(s.visitors_today)}</div><div class="spk" style="height:46px;margin-top:18px"></div><div class="pair"><div><b>${We(s.views_today)}</b><span>Seitenaufrufe heute</span></div><div><b>${Mr(d,m)}</b><span>Besucher gg\xFC. Vorperiode</span></div></div>`,{go:"website/besucher"})+cn(`Seitenaufrufe \xB7 ${n} Tage`,"eye",`<div class="big">${We(h)}</div><div class="spk2" style="height:46px;margin-top:18px"></div><div class="pair"><div><b>${We(d)}</b><span>Besucher</span></div><div><b>${Mr(h,u)}</b><span>gg\xFC. Vorperiode</span></div></div>`,{go:"website/besucher"}),Ca(j(".spk",j("#ovL")),a.slice(-30).map(w=>w.visitors),1),Ca(j(".spk2",j("#ovL")),a.slice(-30).map(w=>w.views),Math.min(n,30)),j("#ovR").innerHTML=cn("Schnell-Checks \xB7 7 Tage","shield",`<div class="big">${We(s.checks_7d)}</div><div style="margin-top:22px">${bi(s.checks_7d?s.leads_7d/s.checks_7d:0)}</div><div class="sub" style="margin-top:6px">Anteil mit E-Mail</div><div class="pair"><div><b>${We(s.leads_7d)}</b><span>davon Leads</span></div><div><b>${Mr(s.checks_7d,s.checks_prev_7d)}</b><span>gg\xFC. Vorwoche</span></div></div>`,{go:"kunden/checks"})+cn("Lead-Quote \xB7 7 Tage","bolt",`<div class="gaugeh"><div><b>${We(s.checks_7d)}</b><span>Checks</span></div><div><b>${We(s.leads_7d)}</b><span>Leads</span></div></div><div class="gauge">${Pu(g/100)}<div class="gv"><div class="big">${gi(g)}<sup>%</sup></div></div></div><div class="pair" style="padding-top:10px"><div><span>Leads gg\xFC. Vorwoche</span></div><div>${Mr(s.leads_7d,s.leads_prev_7d)}</div></div>`,{go:"kunden/checks"});let x=(i.countries||[]).filter(w=>w.country),f=x.reduce((w,R)=>w+R.views,0),p=Math.max(1,...x.map(w=>w.views));j("#gBig",sn).textContent=We(f),j("#gN",sn).textContent=x.length,j("#gTop",sn).innerHTML=x.length?x.slice(0,4).map(w=>`<div><span>${oe(Vp(w.country))}</span><em>${gi(w.views/f*100,0)} %</em></div>`).join(""):"<div><em>Noch keine Besucher erfasst</em></div>";let b=new Map(x.map(w=>[w.country,Math.sqrt(w.views/p)]));sn.__globe?sn.__globe.setMarks(b):sn.__pendingMarks=b,j("#ovC").innerHTML=`<section class="t"><header class="t-h"><span class="t-l">${ni("bars")}Seitenaufrufe und Besucher \xB7 30 Tage</span><a class="t-go" href="#website/besucher" aria-label="Webseite \xF6ffnen">${Ge("arrow")}</a></header><div class="chead"><div><div class="big">${We(l(a.slice(-30),"views"))}</div><div class="sub" style="margin-top:6px">Seitenaufrufe in 30 Tagen \xB7 die letzten 7 Tage dunkel</div></div><div class="legend"><span><i></i>Seitenaufrufe</span><span><i class="o"></i>Besucher (Linie)</span></div></div><div id="ovChart" style="margin-top:18px"></div></section>`,a.length?Aa(j("#ovChart"),a.slice(-30),{hi:7,h:300}):j("#ovChart").innerHTML=At("Noch keine Seitenaufrufe.","Sobald jemand die Website besucht, erscheint hier der Verlauf.");let S={check:"shield",lead:"bolt",message:"mail",application:"cap",post:"doc"},y=i.activity||[];j("#ovA").innerHTML=`<section class="t" style="height:100%"><header class="t-h"><span class="t-l">${ni("bolt")}Live-Aktivit\xE4t</span><span class="live"><i></i>aktualisiert ${new Date().toLocaleTimeString("de-CH",{hour:"2-digit",minute:"2-digit"})}</span></header><div class="feed">${y.length?y.slice(0,8).map(w=>`<div class="ev" data-q="${oe(w.title+" "+w.sub)}"><span class="ic">${Ge(S[w.type]||"bolt")}</span><div><b>${oe(w.title)}</b><span>${oe(w.sub)}</span></div><time>${Xi(w.at)}</time></div>`).join(""):At("Noch nichts passiert.","Checks, Leads, Nachrichten und Bewerbungen erscheinen hier, sobald sie eingehen.")}</div></section>`;let T=s.next_post;j("#ov1").innerHTML=cn("N\xE4chster Artikel","doc",T?`<div class="mid" style="font-size:22px;line-height:1.2">${oe(T.title)}</div><div class="pair"><div><b>${$i(T.publish_at)}</b><span>geht automatisch online</span></div><div><b>${We(s.posts_scheduled)}</b><span>Artikel geplant</span></div></div>`:At("Kein Artikel geplant.","Der Wochenauftrag f\xFCllt den Plan jeden Sonntag auf."),{go:"website/blog"}),j("#ov2").innerHTML=cn("Nachrichten","mail",`<div class="big">${We(s.messages_open)}</div><div class="sub" style="margin-top:8px">${s.messages_open?"Nachrichten im Posteingang":"Keine Nachrichten"}</div>`,{go:"kunden/nachrichten"}),j("#ov3").innerHTML=cn("Neue Bewerbungen","cap",`<div class="big">${We(s.applications_new)}</div><div class="sub" style="margin-top:8px">${s.applications_new?"warten auf eine Antwort":"Keine neuen Bewerbungen"}</div>`,{go:"team/bewerbungen"})};j("#ovr").addEventListener("click",t=>{let i=t.target.closest("button");i&&(Ql("#ovr button").forEach(r=>r.classList.toggle("on",r===i)),n=+i.dataset.d,e())}),await e()}var Jl=[["T",1,"Heute"],["W",7,"7 Tage"],["M",30,"30 Tage"],["Q",90,"90 Tage"],["J",365,"12 Monate"]];async function pb(){Qe.innerHTML=hn("Website \xB7 ohne Cookies gez\xE4hlt","Besucher",`<span class="chipd">${Ge("cal")}<span id="wRange"></span></span>`)+'<div class="ld">Daten werden geladen \u2026</div>';let n,e;try{[n,e]=await Promise.all([ct("traffic",{days:365}),ct("checks")])}catch(b){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(b)}</section>`;return}if(Ft!=="website/besucher")return;let t=n.series||[],i=new Map(t.map(b=>[b.day,{...b,checks:0,leads:0}]));for(let b of e.checks||[]){let S=ms(new Date(b.created_at)),y=i.get(S);y&&(y.checks++,b.lead_email&&y.leads++)}let r=[...i.values()],s={views:["Seitenaufrufe","eye"],visitors:["Besucher","user"],checks:["Schnell-Checks","shield"],leads:["Leads","bolt"]},a={pages:["Seiten","doc"],refs:["Herkunft","link"],devices:["Ger\xE4te","device"],funnel:["Trichter","filter"]},o="views",c=30,l="bars",h=null,u=null,d="",m=(b,S)=>b.reduce((y,T)=>y+(T[S]||0),0);Qe.innerHTML=hn("Website \xB7 ohne Cookies gez\xE4hlt","Besucher",`<span class="chipd">${Ge("cal")}<span id="wRange"></span></span>`)+'<div class="an"><aside class="side"><div class="seg" id="wMode"><button class="on" data-m="v">Verlauf</button><button data-m="b">Quellen</button></div><div class="mlist" id="wList"></div></aside><div class="ctr" id="wCtr"></div><aside class="figs" id="wFigs"></aside></div><section class="dtab" id="wTab"></section>';let g=()=>{let b=h?"b":"v";Ql("#wMode button").forEach(S=>S.classList.toggle("on",S.dataset.m===b)),j("#wList").innerHTML=`<h4>Verkehr</h4>${["views","visitors"].map(S=>`<button data-k="${S}" class="${!h&&o===S?"on":""}">${s[S][0]}</button>`).join("")}<hr><h4>Wirkung</h4>${["checks","leads"].map(S=>`<button data-k="${S}" class="${!h&&o===S?"on":""}">${s[S][0]}</button>`).join("")}<hr><h4>Aufschl\xFCsselung</h4>${Object.keys(a).map(S=>`<button data-b="${S}" class="${h===S?"on":""}">${a[S][0]}</button>`).join("")}`},x=()=>{let b=new Date;b.setDate(b.getDate()-c+1),j("#wRange").textContent=c===1?"Heute":`${b.toLocaleDateString("de-CH",{day:"numeric",month:"short",year:c>90?"numeric":void 0})} \u2013 heute`},f=()=>{let b=(y,T=0)=>r.slice(r.length-y-T,r.length-T),S=[["Heute",1],["Letzte 7 Tage",7],["Letzte 30 Tage",30],["Letzte 90 Tage",90]];j("#wFigs").innerHTML=S.map(([y,T])=>{let w=m(b(T),o),R=m(b(T,T),o);return`<div class="fig"><span>${y}</span><div class="mid">${We(w)} ${Mr(w,R)}</div></div>`}).join("")+`<div class="fig"><span>${s[o][0]} pro Tag (30 T.)</span><div class="mid">${gi(m(b(30),o)/30,1)}</div></div>`},p=async()=>{if(x(),h){if(d!==`${h}:${c}`)try{u=await ct("traffic",{days:Math.max(c,1)}),d=`${h}:${c}`}catch(w){j("#wCtr").innerHTML=Un(w);return}let b=h==="pages"?(u.pages||[]).map(w=>[w.path,w.views]):h==="refs"?(u.refs||[]).map(w=>[w.host||"Direkt",w.views]):h==="devices"?(u.devices||[]).map(w=>[{desktop:"Computer",mobile:"Handy",tablet:"Tablet"}[w.device]||w.device,w.views]):null,S=b?b.reduce((w,R)=>w+R[1],0):0,y=b?Math.max(1,...b.map(w=>w[1])):1,T;if(h==="funnel"){let w=u.funnel||{visitors:0,checks:0,leads:0},R=[["Besucher",w.visitors,""],["Schnell-Check",w.checks,w.visitors?`${gi(w.checks/w.visitors*100)} % der Besucher`:""],["Lead (E-Mail)",w.leads,w.checks?`${gi(w.leads/w.checks*100)} % der Checks`:""]];T=w.visitors?`<div class="fun" style="margin-top:8px">${R.map(([P,v,_])=>`<div class="st"><div>${P}<small>${_}</small></div><div class="b"><i style="width:${v/Math.max(1,w.visitors)*100}%"></i></div><em>${We(v)}</em></div>`).join("")}</div>`:At("Noch keine Daten.","Der Trichter f\xFCllt sich mit den ersten Besuchen.")}else T=b&&b.length?`<div class="rows">${b.map(([w,R])=>`<div class="row" data-q="${oe(w)}"><span>${oe(w)}</span><span>${We(R)}<em>${gi(R/S*100,0)} %</em></span><div class="bar"><i style="width:${R/y*100}%"></i></div></div>`).join("")}</div>`:At("Noch keine Daten in diesem Zeitraum.");j("#wCtr").innerHTML=`<h2>${a[h][0]}</h2><div class="rule"></div><div class="tools"><span class="sub">${c===1?"Heute":`Letzte ${Jl.find(w=>w[1]===c)[2]}`}</span><div class="seg sm" id="wPer">${Jl.map(([w,R])=>`<button data-p="${R}" class="${R===c?"on":""}" title="${Jl.find(P=>P[1]===R)[2]}">${w}</button>`).join("")}</div></div>${T}`,j("#wTab").innerHTML="",j("#wTab").hidden=!0}else{let b=r.slice(-Math.max(c,7));j("#wCtr").innerHTML=`<h2>${s[o][0]}</h2><div class="rule"></div><div class="tools"><div class="ibs"><button class="ib ${l==="bars"?"on":""}" data-t="bars" title="Balken" aria-label="Balken">${Ge("bars")}</button><button class="ib ${l==="line"?"on":""}" data-t="line" title="Linie" aria-label="Linie">${Ge("line")}</button></div><div class="seg sm" id="wPer">${Jl.map(([v,_,A])=>`<button data-p="${_}" class="${_===c?"on":""}" title="${A}">${v}</button>`).join("")}</div></div><div id="wChart"></div><div class="legend" style="margin-top:12px"><span><i></i>${s[o][0]}</span>${o==="views"?'<span><i class="o"></i>Besucher</span>':o==="checks"?'<span><i class="o"></i>Leads</span>':""}<span><i class="l"></i>fr\xFChere Tage</span></div>`;let S=o==="views"?"visitors":o==="checks"?"leads":null;m(b,o)||S&&m(b,S)?Aa(j("#wChart"),b,{hi:Math.min(7,b.length),h:300,type:l,key:o,line:S,labels:{views:"Seitenaufrufe",visitors:"Besucher",checks:"Checks",leads:"Leads"}}):j("#wChart").innerHTML=`<div style="height:300px;display:grid;place-items:center">${At("Noch keine Daten in diesem Zeitraum.","Der Z\xE4hler l\xE4uft seit dem Start des Dashboards.")}</div>`;let y=Math.max(c,7),T=r.slice(-y),w=Math.max(1,Math.ceil(y/7)),R=[];for(let v=0;v<T.length;v+=w)R.push(T.slice(v,v+w));let P=v=>w===1?new Date(v[0].day+"T00:00:00").toLocaleDateString("de-CH",{weekday:"short",day:"numeric",month:"short"}):`${new Date(v[0].day+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"})} \u2013 ${new Date(v.at(-1).day+"T00:00:00").toLocaleDateString("de-CH",{day:"numeric",month:"short"})}`;j("#wTab").hidden=!1,j("#wTab").innerHTML=`<div class="chead"><h3>Diagrammdaten</h3><span class="sub">${w===1?"pro Tag":`je ${w} Tage`}</span></div><div class="rule"></div><div class="scroll"><table class="tbl"><thead><tr><th></th>${R.map(v=>`<th class="r">${P(v)}</th>`).join("")}</tr></thead><tbody>${Object.keys(s).map(v=>`<tr><td class="w">${s[v][0]}</td>${R.map(_=>`<td class="r">${We(m(_,v))}</td>`).join("")}</tr>`).join("")}<tr><td class="w">Lead-Quote</td>${R.map(v=>{let _=m(v,"checks");return`<td class="r">${_?gi(m(v,"leads")/_*100)+" %":"\u2013"}</td>`}).join("")}</tr></tbody></table></div>`}f()};j("#wMode").addEventListener("click",b=>{let S=b.target.closest("button");S&&(h=S.dataset.m==="b"?h||"pages":null,g(),p())}),j("#wList").addEventListener("click",b=>{let S=b.target.closest("button");S&&(S.dataset.k?(o=S.dataset.k,h=null):h=S.dataset.b,g(),p())}),j("#wCtr").addEventListener("click",b=>{let S=b.target.closest("[data-p]"),y=b.target.closest("[data-t]");S&&(c=+S.dataset.p,p()),y&&(l=y.dataset.t,p())}),g(),p()}var Xp=n=>n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70),Kp=n=>(n||"").replace(/[#>*_`\[\]()!-]/g," ").split(/\s+/).filter(Boolean).length;function mb(n){let e=r=>oe(r).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/`(.+?)`/g,"<code>$1</code>").replace(/\[(.+?)\]\((.+?)\)/g,(s,a,o)=>`<a href="${/^(https?:|\/|#)/.test(o.replace(/&amp;/g,"&"))?o:"#"}" target="_blank" rel="noopener">${a}</a>`),t=[],i=null;for(let r of(n||"").split(/\n/)){let s=r.trimEnd(),a=s.match(/^\s*(?:[-*]|\d+\.)\s+(.*)/);if(a){let c=/^\s*\d+\./.test(s)?"ol":"ul";(!i||i.t!==c)&&(i&&t.push(`</${i.t}>`),i={t:c},t.push(`<${c}>`)),t.push(`<li>${e(a[1])}</li>`);continue}i&&(t.push(`</${i.t}>`),i=null);let o=s.match(/^(#{1,3})\s+(.*)/);o?t.push(`<h${o[1].length}>${e(o[2])}</h${o[1].length}>`):s.trim()&&t.push(`<p>${e(s)}</p>`)}return i&&t.push(`</${i.t}>`),t.join("")}function gb(n){let e=((n.keywords||[])[0]||"").toLowerCase().trim(),t=n.body_md||"",i=(n.title||"").toLowerCase(),r=[...t.matchAll(/^#{2,3}\s+(.*)$/gm)].map(l=>l[1].toLowerCase()),s=(t.split(/\n\s*\n/).find(l=>l.trim()&&!/^#/.test(l.trim()))||"").toLowerCase(),a=Kp(t),o=(n.title||"").length,c=(n.description||"").length;return[[o>=30&&o<=60,`Titel 30\u201360 Zeichen (${o})`],[c>=120&&c<=160,`Beschreibung 120\u2013160 Zeichen (${c})`],[!!e,"Hauptkeyword gesetzt"],[!!e&&i.includes(e),"Keyword im Titel"],[!!e&&r.some(l=>l.includes(e)),"Keyword in einer Zwischen\xFCberschrift"],[!!e&&s.includes(e),"Keyword im ersten Absatz"],[r.length>=2,`Mindestens zwei Zwischen\xFCberschriften (${r.length})`],[a>=800,`Mindestens 800 W\xF6rter (${a})`],[!!n.image_url&&!!(n.image_alt||"").trim(),"Bild mit Alt-Text"],[/\]\((\/|#|https?:\/\/(www\.)?noxsecure\.com)/.test(t),"Interner Link zu noxsecure.com"],[!!n.slug&&n.slug.length<=60&&/^[a-z0-9-]+$/.test(n.slug),"Kurzer, sauberer Slug"]]}var xb=n=>{let e=(n.title||"").length,t=(n.description||"").length,i=[e>=30&&e<=60,t>=120&&t<=160,!!n.image_url&&!!n.image_alt,!!(n.keywords||[]).length,(n.slug||"").length<=60];return i.filter(Boolean).length/i.length},qp=n=>n.status==="paused"?["Pausiert","pa","d"]:n.status==="draft"?["Entwurf","pa","d"]:Date.parse(n.publish_at)<=Date.now()?["Online","pub",""]:["Geplant","","p"];async function vb(){Qe.innerHTML=hn("Blog \xB7 t\xE4glich 07:30 Uhr","Blog",`<a class="btn btn--p" href="#website/blog/neu" data-metal>${Ge("plus")}Neuer Artikel</a>`)+'<div class="ld">Artikel werden geladen \u2026</div>';let n;try{n=await ct("posts")}catch(f){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(f)}</section>`;return}if(Ft!=="website/blog")return;let e=(n.posts||[]).sort((f,p)=>Date.parse(f.publish_at)-Date.parse(p.publish_at)),t=Date.now(),i=e.filter(f=>f.status==="scheduled"&&Date.parse(f.publish_at)>t),r=e.filter(f=>f.status==="scheduled"&&Date.parse(f.publish_at)<=t),s=i[0],a=i.at(-1),o=a?Math.ceil((Date.parse(a.publish_at)-t)/864e5):0,c=new Date;c.setHours(0,0,0,0),c.setDate(c.getDate()-2);let l=14,h=Array.from({length:l},(f,p)=>{let b=new Date(c);return b.setDate(b.getDate()+p),b}),u=f=>Math.floor((Date.parse(f.publish_at)-c.getTime())/864e5),d=e.filter(f=>u(f)>=0&&u(f)<l),m=new Map,g=d.map(f=>{let p=u(f),b=(m.get(p)||0)+1;m.set(p,b);let[S,y]=qp(f);return`<button class="tl-bar ${y}" style="grid-column:${p+1};grid-row:${b}" data-id="${oe(f.id)}" title="${oe(f.title)} \xB7 ${S} \xB7 ${$i(f.publish_at)}"><span>${oe(f.title)}</span></button>`}).join("")+h.map((f,p)=>p>=2&&!m.has(p)?`<a class="tl-bar gap" style="grid-column:${p+1};grid-row:1" href="#website/blog/neu?d=${ms(f)}">+ planen</a>`:"").join(""),x=(t-c.getTime())/(l*864e5)*100;Qe.innerHTML=hn("Blog \xB7 t\xE4glich 07:30 Uhr","Blog",`<a class="btn btn--p" href="#website/blog/neu" data-metal>${Ge("plus")}Neuer Artikel</a>`)+`<div class="g">${cn("Geplant","cal",`<div class="big">${We(i.length)}</div><div class="pair"><div><b>${o?`${o} Tage`:"\u2013"}</b><span>Plan reicht bis</span></div><div><b>${a?vu(a.publish_at):"\u2013"}</b><span>letzter Termin</span></div></div>`,{cls:"c3"})}`+cn("N\xE4chster Artikel","doc",s?`<div class="mid" style="font-size:20px;line-height:1.25">${oe(s.title)}</div><div class="pair"><div><b>${$i(s.publish_at)}</b><span>automatisch</span></div><div><b>${oe(s.category||"")}</b><span>Kategorie</span></div></div>`:At("Nichts geplant.","Der Wochenauftrag f\xFCllt den Plan jeden Sonntag auf."),{cls:"c6"})+cn("Online","globe",`<div class="big">${We(r.length)}</div><div class="pair"><div><b>${We(e.filter(f=>f.status!=="scheduled").length)}</b><span>pausiert oder Entwurf</span></div><div><a class="sub" href="../blog/" style="text-decoration:underline">Blog ansehen</a></div></div>`,{cls:"c3"})+`<section class="t c12"><header class="t-h"><span class="t-l">${ni("cal")}Redaktionsplan \xB7 14 Tage</span><div class="legend"><span><i></i>online</span><span><i class="l"></i>geplant</span><span><i class="pa"></i>pausiert</span></div></header><div class="tl-wrap"><div class="tl" style="--n:${l}"><div class="tl-axis">${h.map((f,p)=>`<div class="${p===2?"today":""} ${f.getDay()%6===0?"we":""}"><b>${f.getDate()}</b>${f.toLocaleDateString("de-CH",{weekday:"short",month:p===0||f.getDate()===1?"short":void 0})}</div>`).join("")}</div><div class="tl-body">${g}</div>${x>=0&&x<=100?`<div class="tl-now" style="left:${x}%"></div>`:""}</div></div></section><section class="t c12"><header class="t-h"><span class="t-l">${ni("table")}Alle Artikel</span><span class="sub">${e.length} insgesamt</span></header>${e.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Ver\xF6ffentlichung</th><th>Titel</th><th>Kategorie</th><th>Status</th><th style="width:160px">SEO (Meta)</th><th></th></tr></thead><tbody>${[...e].reverse().map(f=>{let[p,,b]=qp(f),S=xb(f);return`<tr class="cl" data-id="${oe(f.id)}" data-q="${oe(f.title+" "+(f.category||"")+" "+f.slug)}"><td style="white-space:nowrap">${$i(f.publish_at)}</td><td class="w">${oe(f.title)}</td><td>${oe(f.category||"\u2013")}</td><td style="white-space:nowrap"><span class="dot ${b}"></span>${p}</td><td>${bi(S)}</td><td class="r">${Ge("arrow").replace("<svg",'<svg style="width:14px;height:14px;display:inline"')}</td></tr>`}).join("")}</tbody></table></div>`:At("Noch keine Artikel.","Lege einen an oder warte auf den Wochenauftrag.")}</section></div>`}async function _b(n,e){Qe.innerHTML='<div class="ld">Artikel wird geladen \u2026</div>';let t;if(n==="neu"){let x=e?new Date(e+"T07:30:00"):(()=>{let f=new Date;return f.setDate(f.getDate()+1),f.setHours(7,30,0,0),f})();t={id:null,title:"",slug:"",description:"",keywords:[],category:"E-Mail",body_md:"",image_url:"",image_alt:"",publish_at:x.toISOString(),status:"scheduled"}}else{try{t=(await ct("post",{id:n})).post}catch(x){Qe.innerHTML=`<section class="t">${Un(x)}</section>`;return}if(!t){Qe.innerHTML=`<section class="t">${At("Artikel nicht gefunden.")}</section>`;return}}if(!Ft.startsWith("website/blog/"))return;let i=!!t.slug,r=!1,s=new Date(t.publish_at),a=ms(s),o=`${String(s.getHours()).padStart(2,"0")}:${String(s.getMinutes()).padStart(2,"0")}`;Qe.innerHTML=`<div class="phead" style="padding-bottom:16px"><div><a class="back" href="#website/blog">${Ge("left")}Alle Artikel</a><h1 style="font-size:clamp(30px,3.6vw,46px);margin-top:12px" id="eTitle">${oe(t.title)||"Neuer Artikel"}</h1></div><div class="ctrl">${t.id?`<button class="btn btn--w btn--s" id="ePause">${t.status==="paused"?Ge("play")+"Fortsetzen":Ge("pause")+"Pausieren"}</button><button class="btn btn--w btn--s btn--d" id="eDel">${Ge("trash")}L\xF6schen</button>`:""}<button class="btn btn--p" id="eSave" data-metal>Speichern</button></div></div>
  <div class="ed"><form class="t form" id="eForm" novalidate>
    <label><span class="lbl">Titel <span class="cnt" data-c="title"></span></span><input name="title" value="${oe(t.title)}" maxlength="120" required placeholder="Worum geht es, in einem klaren Satz?"></label>
    <div class="two"><label>Slug<input name="slug" value="${oe(t.slug)}" maxlength="80" placeholder="wird aus dem Titel gebildet"></label><label>Kategorie<select name="category">${rb.map(x=>`<option ${x===t.category?"selected":""}>${x}</option>`).join("")}</select></label></div>
    <label><span class="lbl">Beschreibung f\xFCr Google <span class="cnt" data-c="description"></span></span><textarea name="description" rows="2" maxlength="200" placeholder="120 bis 160 Zeichen, mit dem Hauptkeyword">${oe(t.description)}</textarea></label>
    <label>Keywords <span class="note" style="font-weight:400">\xB7 das erste ist das Hauptkeyword, mit Komma trennen</span><input name="keywords" value="${oe((t.keywords||[]).join(", "))}" placeholder="DMARC, E-Mail-Sicherheit, KMU"></label>
    <div class="lbl" style="align-items:center"><span style="font-size:12.5px;font-weight:500">Text (Markdown)</span><div class="seg sm" id="eView"><button type="button" data-v="w" class="on">Schreiben</button><button type="button" data-v="s">Geteilt</button><button type="button" data-v="p">Vorschau</button></div></div>
    <div class="two" id="eBody" style="grid-template-columns:1fr"><textarea class="md" name="body_md" spellcheck="true" placeholder="## Zwischen\xFCberschrift&#10;&#10;Text \u2026">${oe(t.body_md)}</textarea><div class="pv" id="ePv" hidden></div></div>
  </form>
  <aside class="side-col">
    <section class="t"><header class="t-h"><span class="t-l">${ni("cal")}Ver\xF6ffentlichung</span></header><div class="form"><div class="two"><label>Datum<input type="date" id="eDate" value="${a}"></label><label>Uhrzeit<input type="time" id="eTime" value="${o}"></label></div><label>Status<select id="eStatus">${[["scheduled","Geplant (geht automatisch online)"],["paused","Pausiert"],["draft","Entwurf"]].map(([x,f])=>`<option value="${x}" ${t.status===x?"selected":""}>${f}</option>`).join("")}</select></label><p class="note" id="eWhen"></p></div></section>
    <section class="t"><header class="t-h"><span class="t-l">${ni("img")}Titelbild</span></header><label class="img-drop" id="eDrop">${t.image_url?`<img src="${oe(t.image_url)}" alt="">`:"<span>Bild hierher ziehen oder klicken<br>JPG, PNG oder WebP, max. 5 MB, 16:9</span>"}<input type="file" accept="image/jpeg,image/png,image/webp"></label><div class="form" style="margin-top:12px"><label>Alt-Text<input id="eAlt" value="${oe(t.image_alt)}" placeholder="Was ist auf dem Bild zu sehen?"></label></div></section>
    <section class="t"><header class="t-h"><span class="t-l">${ni("search")}SEO-Check</span><b id="eScore" style="font-weight:500"></b></header><div id="eTick"></div><div class="seo" id="eSeo" style="margin-top:10px"></div></section>
    <p class="msg" id="eMsg" hidden></p>
  </aside></div>`;let c=j("#eForm"),l=()=>{let x=j("#eDate").value,f=j("#eTime").value||"07:30";return{...t,title:c.title.value.trim(),slug:Xp(c.slug.value||c.title.value),category:c.category.value,description:c.description.value.trim(),keywords:c.keywords.value.split(",").map(p=>p.trim()).filter(Boolean),body_md:c.body_md.value,image_alt:j("#eAlt").value.trim(),publish_at:x?new Date(`${x}T${f}:00`).toISOString():t.publish_at,status:j("#eStatus").value,reading_min:Math.max(1,Math.round(Kp(c.body_md.value)/200))}},h=()=>{let x=l(),f=(y,T,w)=>{let R=j(`[data-c="${y}"]`),P=(x[y]||"").length;R.textContent=`${P} / ${T}\u2013${w}`,R.className=`cnt ${P>=T&&P<=w?"ok":P?"bad":""}`};f("title",30,60),f("description",120,160),j("#eTitle").textContent=x.title||"Neuer Artikel";let p=gb(x),b=p.filter(y=>y[0]).length;j("#eScore").textContent=`${Math.round(b/p.length*100)} %`,j("#eTick").innerHTML=bi(b/p.length),j("#eSeo").innerHTML=p.map(([y,T])=>`<div class="${y?"":"no"}">${Ge(y?"check":"x")}<span>${oe(T)}</span></div>`).join("");let S=new Date(x.publish_at);j("#eWhen").textContent=x.status==="scheduled"?S>new Date?`Geht am ${S.toLocaleString("de-CH",{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})} online.`:"Ist online (Zeitpunkt liegt in der Vergangenheit).":x.status==="paused"?"Pausiert: geht nicht online, bis du fortsetzt.":"Entwurf: nur hier sichtbar.",j("#ePv").hidden||(j("#ePv").innerHTML=(t.image_url?`<img class="cover" src="${oe(t.image_url)}" alt="">`:"")+`<h1>${oe(x.title)}</h1>`+mb(x.body_md))};c.addEventListener("input",x=>{r=!0,x.target.name==="slug"&&(i=!0),x.target.name==="title"&&!i&&(c.slug.value=Xp(c.title.value)),h()}),["eDate","eTime","eStatus","eAlt"].forEach(x=>j("#"+x).addEventListener("input",()=>{r=!0,h()})),j("#eView").addEventListener("click",x=>{let f=x.target.closest("button");if(!f)return;Ql("#eView button").forEach(b=>b.classList.toggle("on",b===f));let p=f.dataset.v;c.body_md.hidden=p==="p",j("#ePv").hidden=p==="w",j("#eBody").style.gridTemplateColumns=p==="s"?"":"1fr",h()});let u=j("#eDrop"),d=j("input",u),m=async x=>{if(!x)return;if(!/^image\/(jpeg|png|webp)$/.test(x.type))return g("Nur JPG, PNG oder WebP.",!0);if(x.size>5*1024*1024)return g("Das Bild ist gr\xF6sser als 5 MB.",!0);u.innerHTML="<span>Wird hochgeladen \u2026</span>",u.appendChild(d);let f=await new Promise(p=>{let b=new FileReader;b.onload=()=>p(String(b.result).split(",")[1]),b.readAsDataURL(x)});try{let p=await ct("upload_image",{filename:x.name,content_type:x.type,base64:f});t.image_url=p.url,r=!0,u.innerHTML=`<img src="${oe(p.url)}" alt="">`,u.appendChild(d),j("#eAlt").value||j("#eAlt").focus(),h()}catch{u.innerHTML="<span>Hochladen fehlgeschlagen. Nochmals versuchen.</span>",u.appendChild(d)}};d.addEventListener("change",()=>m(d.files[0])),u.addEventListener("dragover",x=>{x.preventDefault(),u.classList.add("over")}),u.addEventListener("dragleave",()=>u.classList.remove("over")),u.addEventListener("drop",x=>{x.preventDefault(),u.classList.remove("over"),m(x.dataTransfer.files[0])});let g=(x,f=!1)=>{let p=j("#eMsg");p.textContent=x,p.hidden=!1,p.classList.toggle("bad",f)};j("#eSave").addEventListener("click",async()=>{let x=l();if(x.title.length<5)return c.title.focus(),g("Bitte einen Titel setzen.",!0);if(!x.body_md.trim()&&x.status==="scheduled")return g("Ein geplanter Artikel braucht Text.",!0);j("#eSave").disabled=!0;try{let f=await ct("save_post",{post:x});r=!1,xi("Gespeichert"),!t.id&&f.post?.id&&(history.replaceState(null,"",`#website/blog/${f.post.id}`),Ft=`blog/${f.post.id}`),t={...x,...f.post||{}},h()}catch(f){g(f.code==="invalid"?"Der Slug ist schon vergeben oder ein Feld ist ung\xFCltig.":"Speichern hat nicht geklappt.",!0)}finally{j("#eSave").disabled=!1}}),j("#ePause")?.addEventListener("click",async()=>{let x=t.status==="paused"?"scheduled":"paused";try{await ct("set_post_status",{id:t.id,status:x}),t.status=x,j("#eStatus").value=x,j("#ePause").innerHTML=x==="paused"?Ge("play")+"Fortsetzen":Ge("pause")+"Pausieren",xi(x==="paused"?"Pausiert":"Wieder geplant"),h()}catch{g("Das hat nicht geklappt.",!0)}}),j("#eDel")?.addEventListener("click",async x=>{let f=x.currentTarget;if(!f.dataset.sure){f.dataset.sure="1",f.innerHTML=`${Ge("trash")}Wirklich l\xF6schen?`,setTimeout(()=>{f.isConnected&&(delete f.dataset.sure,f.innerHTML=`${Ge("trash")}L\xF6schen`)},4e3);return}try{await ct("delete_post",{id:t.id}),xi("Gel\xF6scht"),location.hash="website/blog"}catch{g("L\xF6schen hat nicht geklappt.",!0)}}),addEventListener("beforeunload",x=>{r&&Ft.startsWith("website/blog/")&&x.preventDefault()}),h()}async function yb(){Qe.innerHTML=hn("Schnell-Checks auf noxsecure.com","Checks & Leads")+'<div class="ld">Checks werden geladen \u2026</div>';let n;try{n=await ct("checks")}catch(l){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(l)}</section>`;return}if(Ft!=="kunden/checks")return;let e=[...n.checks||[]].sort((l,h)=>Date.parse(h.created_at)-Date.parse(l.created_at)),t=Date.now(),i=e.filter(l=>t-Date.parse(l.created_at)<30*864e5),r=e.filter(l=>l.lead_email),s=new Map;for(let l=29;l>=0;l--){let h=new Date;h.setDate(h.getDate()-l),s.set(ms(h),{day:ms(h),checks:0,leads:0})}for(let l of i){let h=s.get(ms(new Date(l.created_at)));h&&(h.checks++,l.lead_email&&h.leads++)}let a=e.length?e.reduce((l,h)=>l+(h.score||0),0)/e.length:0,o=i.filter(l=>l.lead_email).length;Qe.innerHTML=hn("Schnell-Checks auf noxsecure.com","Checks & Leads",`<span class="chipd">${Ge("cal")}Letzte 30 Tage</span>`)+`<section class="t" style="padding:28px 26px 24px"><div class="chead"><div class="legend"><span><i></i>Checks</span><span><i class="o"></i>Leads (Linie)</span></div><div class="seg sm"><button class="on">30 Tage</button></div></div><div class="hero-n" style="margin-top:6px">${We(i.length)}</div><div class="hero-l">Schnell-Checks \xB7 davon ${We(o)} mit E-Mail (${i.length?gi(o/i.length*100):"0,0"} %)</div><div id="cChart" style="margin-top:24px"></div></section><div class="g" style="margin-top:var(--gap)">${cn("Leads insgesamt","bolt",`<div class="big">${We(r.length)}</div><div style="margin-top:auto;padding-top:22px">${bi(e.length?r.length/e.length:0)}</div><div class="pair" style="padding-top:8px"><div><span>Anteil aller Checks</span></div><div><b>${e.length?gi(r.length/e.length*100):"0.0"} %</b></div></div>`,{cls:"c4"})}${cn("Durchschnittliche Note","shield",e.length?`<div class="big" style="color:${du[ya(a)]}">${ya(a)}<sup>${We(a)}</sup></div><div style="margin-top:auto;padding-top:22px">${bi(a/1e3)}</div><div class="pair" style="padding-top:8px"><div><span>Durchschnitt \xFCber ${We(e.length)} Checks</span></div><div><b>${We(a)} / 1000</b></div></div>`:At("Noch keine Checks."),{cls:"c4"})}${cn("H\xE4ufigste Note","bars",e.length?(()=>{let l={};return e.forEach(h=>l[h.grade||ya(h.score)]=(l[h.grade||ya(h.score)]||0)+1),`<div class="rows">${"ABCDEF".split("").map(h=>`<div class="row"><span><span class="grade" style="color:${du[h]};width:20px;height:20px;font-size:10.5px;margin-right:8px">${h}</span></span><span>${We(l[h]||0)}</span><div class="bar"><i style="width:${(l[h]||0)/e.length*100}%"></i></div></div>`).join("")}</div>`})():At("Noch keine Checks."),{cls:"c4"})}<section class="t c12"><header class="t-h"><span class="t-l">${ni("table")}Alle Checks</span><span class="sub">${We(e.length)} \xB7 neueste zuerst</span></header>${e.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Domain</th><th>Note</th><th class="r">Punkte</th><th>Lead</th><th>Zeitpunkt</th><th></th></tr></thead><tbody>${e.map(l=>{let h=l.grade||ya(l.score);return`<tr data-q="${oe(l.domain+" "+(l.lead_email||""))}"><td class="w">${oe(l.domain)}</td><td><span class="grade" style="color:${du[h]||"#666"}">${oe(h)}</span></td><td class="r">${We(l.score)}</td><td>${l.lead_email?`<a href="mailto:${oe(l.lead_email)}" style="text-decoration:underline">${oe(l.lead_email)}</a>`:'<span class="sub">\u2013</span>'}</td><td style="white-space:nowrap">${Xi(l.created_at)}</td><td class="r"><a class="t-go" style="display:inline-grid" href="../#ergebnis/${encodeURIComponent(l.id)}" target="_blank" rel="noopener" aria-label="Ergebnis \xF6ffnen">${Ge("arrow")}</a></td></tr>`}).join("")}</tbody></table></div>`:At("Noch keine Checks.","Sobald jemand auf noxsecure.com eine Domain pr\xFCft, steht sie hier.")}</section></div>`;let c=[...s.values()];i.length?Aa(j("#cChart"),c,{hi:7,h:230,key:"checks",line:"leads",labels:{checks:"Checks",leads:"Leads"}}):j("#cChart").innerHTML=""}async function bb(){Qe.innerHTML=hn("Kontaktformular und Anfragen","Nachrichten")+'<div class="ld">Nachrichten werden geladen \u2026</div>';let n;try{n=await ct("messages")}catch(t){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(t)}</section>`;return}if(Ft!=="kunden/nachrichten")return;let e=n.messages||[];Qe.innerHTML=hn("Kontaktformular und Anfragen","Nachrichten",`<span class="chipd">${Ge("mail")}${We(e.length)} insgesamt</span>`)+`<section class="t">${e.length?e.map((t,i)=>`<details class="it" ${i===0?"open":""} data-q="${oe(t.email+" "+t.topic+" "+t.message)}"><summary><b>${oe(t.topic||"Nachricht")}</b><span>${oe(t.email)}</span><time>${Xi(t.created_at)}</time>${Ge("arrow").replace("<svg",'<svg style="width:14px;height:14px"')}</summary><div class="body"><p>${oe(t.message)}</p><div class="acts"><a class="btn btn--p btn--s" href="mailto:${oe(t.email)}?subject=${encodeURIComponent("Re: "+(t.topic||"Ihre Nachricht an Nox"))}">${Ge("mail")}Antworten</a><span class="note" style="align-self:center">${$i(t.created_at)}</span></div></div></details>`).join(""):At("Keine Nachrichten.","Nachrichten aus dem Kontaktformular erscheinen hier.")}</section>`}async function Mb(){Qe.innerHTML=hn("Karriere auf noxsecure.com","Bewerbungen")+'<div class="ld">Bewerbungen werden geladen \u2026</div>';let n;try{n=await ct("applications")}catch(i){Qe.querySelector(".ld").outerHTML=`<section class="t">${Un(i)}</section>`;return}if(Ft!=="team/bewerbungen")return;let e=n.applications||[],t=i=>e.filter(r=>(r.status||"neu")===i).length;Qe.innerHTML=hn("Karriere auf noxsecure.com","Bewerbungen",`<span class="chipd">${Ge("cap")}${We(e.length)} insgesamt</span>`)+`<div class="g">${Wp.map(i=>cn(i[0].toUpperCase()+i.slice(1),i==="neu"?"bolt":i==="Zusage"?"check":i==="Absage"?"x":"user",`<div class="big">${We(t(i))}</div>`,{cls:"c2x"})).join("")}</div><section class="t" style="margin-top:var(--gap)">${e.length?e.map((i,r)=>`<details class="it" ${r===0?"open":""} data-q="${oe(i.name+" "+i.email+" "+(fu[i.job]||i.job))}"><summary><b>${oe(i.name)}</b><span>${oe(fu[i.job]||i.job)}</span><time>${Xi(i.created_at)}</time><span class="st-chip" style="background:var(--bg3);color:var(--ink)">${oe(i.status||"neu")}</span></summary><div class="body"><div class="kv"><span>Stelle</span><b style="font-weight:500">${oe(fu[i.job]||i.job)}</b><span>E-Mail</span><a href="mailto:${oe(i.email)}" style="text-decoration:underline">${oe(i.email)}</a>${i.links?`<span>Links</span><span style="color:var(--ink)">${oe(i.links)}</span>`:""}<span>Eingang</span><span style="color:var(--ink)">${$i(i.created_at)}</span></div>${i.message?`<p>${oe(i.message)}</p>`:""}${(i.files||[]).length?`<div class="files">${i.files.map(s=>`<a href="${oe(s.url)}" target="_blank" rel="noopener">${Ge("file")}${oe(s.name)}</a>`).join("")}</div>`:'<span class="note">Keine Dateien angeh\xE4ngt.</span>'}<div class="acts"><select class="sel" data-app="${oe(i.id)}" aria-label="Status">${Wp.map(s=>`<option ${s===(i.status||"neu")?"selected":""}>${s}</option>`).join("")}</select><a class="btn btn--p btn--s" href="mailto:${oe(i.email)}?subject=${encodeURIComponent("Ihre Bewerbung bei Nox")}">${Ge("mail")}Antworten</a></div></div></details>`).join(""):At("Keine Bewerbungen.","Bewerbungen aus der Karriere-Seite erscheinen hier.")}</section>`,Qe.querySelector(".g").style.gridTemplateColumns="repeat(auto-fit,minmax(150px,1fr))",Ql("[data-app]",Qe).forEach(i=>i.addEventListener("change",async()=>{try{await ct("set_status",{table:"job_applications",id:i.dataset.app,status:i.value}),xi("Status gespeichert"),i.closest("details").querySelector(".st-chip").textContent=i.value}catch{xi("Das hat nicht geklappt")}}))}var Ft="";async function Jp(){let n=decodeURIComponent(location.hash.slice(1))||"uebersicht",[e,t]=n.split("?");$p[e]?e=$p[e]:/^blog\//.test(e)&&(e="website/"+e),`${e}${t?"?"+t:""}`!==n&&history.replaceState(null,"",`#${e}${t?"?"+t:""}`);let[i,r]=e.split("/"),s=ps.find(a=>a.key===i);if(!s||r&&!s.items.some(a=>a[0]===r)){location.hash="uebersicht";return}Ft=e,Yp(e),scrollTo(0,0),e==="uebersicht"?await Zp():e==="website"?await hb():e==="website/besucher"?await pb():e==="website/blog"?await vb():e.startsWith("website/blog/")?await _b(e.slice(13),new URLSearchParams(t||"").get("d")):e==="kunden"?await ub():e==="kunden/checks"?await yb():e==="kunden/nachrichten"?await bb():e==="team"?await db():e==="team/mitglieder"?await xu():e==="team/bewerbungen"?await Mb():e==="einstellungen"&&await fb()}addEventListener("hashchange",Jp);(Ki||Ms())&&(async()=>{try{qt=await ct("whoami")}catch{qt=null}j("#meName").textContent=qt?.name||qt?.email||"",j("#meFn").textContent=qt?.function||"",j("#meAv").textContent=Ma(qt?.name),await Jp(),Ft!=="uebersicht"&&ct("overview").then(n=>Sa(n.kpi)).catch(()=>{}),setInterval(()=>{Ft==="uebersicht"&&!document.hidden&&Zp()},12e4)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
