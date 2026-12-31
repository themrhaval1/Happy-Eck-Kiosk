(()=>{
 const endpoint="https://jhoueubxgwerbwxyfhml.supabase.co";
const KEY="sb_publishable_5NWg7hn7iNYqYx_Kvg9dQw_pNxquHJv";

 let session
 try{session=JSON.parse(sessionStorage.getItem('eckSession'))}catch{}

 const signed=!!(session?.access_token&&session.uid&&session.expires_at>Date.now()/1000)
 const pref='happyActivity2:'+(signed?session.uid:'guest')
 const section=location.pathname.replace(/^\//,'').replace(/index\.html$/,'').replace(/\.html$|\/$/,'')||'home'
 let choice,tab,page,ready
 try{choice=JSON.parse(sessionStorage.getItem(pref))}catch{}
 async function post(fn,body,named=false){
  const headers={apikey:KEY,'Content-Type':'application/json'}
  if(named)headers.Authorization='Bearer '+session.access_token
  try{
   const r=await fetch(endpoint+'/rest/v1/rpc/'+fn,{method:'POST',headers,body:JSON.stringify(body),keepalive:true,referrerPolicy:'no-referrer'})
   return r.ok
  }catch{return false}
 }

 let aggregate
 function countViews(signal){
  const BASE="https://jhoueubxgwerbwxyfhml.supabase.co/functions/v1/happy-eck-track";
 const pages={"":"startseite","index.html":"startseite","kontakt.html":"kontakt","jobs.html":"jobs","gls.html":"gls","guthaben.html":"guthaben","oeffnungszeiten.html":"oeffnungszeiten","kontakt-erfolg.html":"kontakt_erfolg","bewerbung-erfolg.html":"bewerbung_erfolg"};
 const key=location.pathname.split("/").filter(Boolean).pop()||"";
 if(!(key in pages))return;
 const post=(kind,eventKey)=>{if(signal.aborted)return;try{fetch(BASE,{method:"POST",mode:"cors",keepalive:true,headers:{"Content-Type":"application/json"},body:JSON.stringify({kind,key:eventKey})}).catch(()=>{});}catch{}};
 post("page",pages[key]);
 const external=link=>{try{return new URL(link,location.href)}catch{return null}};
 const classify=a=>{
  const href=(a.getAttribute("href")||"").trim();const u=external(href);
  const title=((a.textContent||"")+" "+(a.getAttribute("aria-label")||"")+" "+(a.getAttribute("title")||"")).toLowerCase();
  const dest=(u?.hostname||"").toLowerCase(),path=(u?.pathname||"").toLowerCase();
  if(href.startsWith("tel:"))return"anrufen";
  if(dest.includes("instagram.com"))return"instagram";
  if(dest.includes("tiktok.com"))return"tiktok";
  if(dest.includes("wa.me")||dest.includes("whatsapp.com")||title.includes("whatsapp"))return"whatsapp";
  if(dest.includes("lieferando."))return"lieferando";
  if(dest.includes("maps.apple.com")||title.includes("apple karten"))return"apple_karten";
  if(dest.includes("google.")&&path.includes("maps")||dest.includes("maps.google."))return"google_maps";
  if(dest.includes("gls-")||dest.includes("gls-group.")){
    if(title.includes("verfol")||title.includes("tracking")||path.includes("tracking"))return"sendung_verfolgen";
    if(title.includes("versend")||title.includes("paketmarke")||title.includes("frankier"))return"paket_versenden";
    return"gls";
  }
  if(href.includes("guthaben.html"))return"guthaben";
  if(href.includes("gls.html"))return"gls";
  if(href.includes("jobs.html")||href.includes("bewerbung.html"))return"jobs";
  if(href.includes("kontakt.html"))return"kontakt";
  if(href.includes("oeffnungszeiten.html"))return"oeffnungszeiten";
  if(a.closest("nav"))return"navigation";
  return null;
 };
 document.addEventListener("click",e=>{
  const a=e.target.closest?.("a[href]");
  if(a){const category=classify(a);if(category)post("click",category);return;}
  const b=e.target.closest?.("button");
  if(!b)return;
  const t=((b.textContent||"")+" "+(b.getAttribute("aria-label")||"")).toLowerCase();
  if(t.includes("google maps"))post("click","google_maps");
  else if(t.includes("apple karten"))post("click","apple_karten");
 },{capture:true,passive:true,signal});
 document.addEventListener("submit",e=>{
  const form=e.target;if(!(form instanceof HTMLFormElement))return;
  if(key==="kontakt.html")post("click","kontaktformular");
  if(key==="jobs.html")post("click","bewerbung");
 },{capture:true,signal});

 }
 function apply(){
  aggregate?.abort()
  tab=null;page=null
  if(!choice?.allow)return
  aggregate=new AbortController()
  countViews(aggregate.signal)
  if(['kontakt-erfolg','bewerbung-erfolg'].includes(section))return
  tab=choice.id;page=crypto.randomUUID()
  ready=post('eck_path_start',{tab_id:tab,page_id:page,section,with_name:signed},signed)
 }
 const panel=document.createElement('dialog'),link=document.createElement('button')
 panel.id='privacy36'
 panel.setAttribute('aria-label','Cookies und Datenschutz')
 panel.style.cssText='inset:auto 0 0;width:100%;margin:0;max-height:100dvh;padding:0;border-radius:0;background:#000;color:white;box-shadow:0 -10px 38px #0002'
 const backdrop=document.createElement('style')
 backdrop.textContent='dialog#privacy36::backdrop{background:transparent;backdrop-filter:none}'
 document.head.append(backdrop)
 const root=panel.appendChild(document.createElement('div')).attachShadow({mode:'open'})
 const policy='<a href="/#datenschutz" target="_blank" rel="noopener noreferrer">Datenschutzhinweise</a>'
 const nameNote=signed?' Unser Team sieht dabei auch deinen Profilnamen.':''
 const categories=[
  ['Notwendige Cookies','Damit speichern wir deine Auswahl für diesen Tab. Auch die Anmeldung und der Warenkorb benötigen Speicherplatz im Browser.'],
  ['Analyse-Cookies','Wir verknüpfen Seitenaufrufe und ausgewählte Klicks über eine zufällige Nummer in diesem Tab. Unser Team sieht den Verlauf mit Uhrzeit bis zu 24 Stunden.'+nameNote+' Zusammengefasste Zahlen bleiben erhalten. Eingaben und Nachrichten zählen wir nicht mit.'],
  ['Werbe-Cookies','Wir verwenden derzeit keine Werbe-Cookies. Deine Auswahl wird nur für diesen Tab gespeichert.']
 ]
 root.innerHTML=`
 <style>
 :host{display:block;color:white;text-align:left;font:400 14px/1.2 -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;letter-spacing:normal}
 *{box-sizing:border-box}
 [hidden]{display:none!important}
 button{background:white;color:black;border:0;border-radius:99px;cursor:pointer;line-height:1.15;font-family:inherit;font-weight:700;font-size:14px;letter-spacing:-.35px;padding:7px 18px;min-height:32px}
 button:active{opacity:.8}
 :focus-visible{outline:2px solid #9adb7c;outline-offset:3px}
 a{color:inherit;text-underline-offset:2px}
 p{margin:0;font-weight:300;color:#eee}
 .bar,.sheet{margin:auto;padding:16px 16px calc(22px + env(safe-area-inset-bottom))}
 .bar{max-width:760px}
 .actions,header,.row,.end{display:flex;align-items:center}
 .actions,header{justify-content:space-between}
 .actions{max-width:470px;margin:auto}
 .bar p{margin:9px auto 0;text-align:center;font-size:clamp(11px,1.3vw,13px);line-height:1.2}
 .gear{display:grid;place-items:center;width:32px;padding:0}
 .sheet{max-width:640px;display:flex;flex-direction:column;max-height:93dvh;padding-top:24px}
 header{margin:0 0 12px 8px}
 h2{margin:0;font-size:20px;letter-spacing:-.4px}
 .close,.label{background:none;color:white;padding:0}
 .close{font-size:29px;font-weight:300;line-height:1;width:32px}
 .scroll{overflow:auto;overscroll-behavior:contain}
 .scroll>p{margin:0 8px 24px;line-height:1.18}
 .box{background:#27272a;border-radius:10px 10px 0 0;padding:16px clamp(12px,5.58vw,24px) 42px}
 section{border-bottom:2px solid #48494b;padding:13px 0}
 .row{gap:4px}
 .label{display:flex;align-items:center;text-align:left;gap:12px;flex:1;min-width:0}
 .label:before{content:'+';display:grid;place-items:center;border:1px solid;border-radius:50%;font:300 21px/1 Arial;flex:none;width:22px;height:22px}
 .label[aria-expanded=true]:before{content:'−'}
 small{display:inline-block;font-size:10px;font-weight:400;color:#83ce77;margin-left:4px}
 section p{margin:4px 0 4px 36px;font-size:12.5px;line-height:1.3;font-weight:400}
 [role=switch]{background:#555;border:2px solid #eee;width:48px;min-height:24px;height:24px;padding:1px;flex:none}
 [role=switch]:before{content:'';display:grid;place-items:center;background:white;width:18px;height:18px;border-radius:50%}
 [aria-checked=true]{background:linear-gradient(90deg,#91cc69,#3da04c)}
 [aria-checked=true]:before{content:'✓';margin-left:auto;font-size:12px}
 button:disabled{opacity:.33;cursor:default}
 .end{justify-content:flex-end;gap:8px;padding-top:24px}
 @media(max-width:390px){button{padding-inline:12px;font-size:13px}.label{gap:7px}.box{padding-inline:12px}section p{margin-left:31px}}
 @media(max-width:350px){.bar,.sheet{padding-inline:10px}button{padding-inline:9px;font-size:12px}}
 </style>
 <div class="bar">
 <div class="actions">
 <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path fill="white" fill-rule="evenodd" d="M3 15A13.3 13.3 0 1 1 12 29Q15 23 9 22Q9 17 3 15 M10 10a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0 M17 7a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0 M22 13a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0 M14 16a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0 M19 22a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0"/></svg>
 <button value="yes">Alle akzeptieren</button><button value="no">Ablehnen</button>
 <button class="gear" aria-label="Cookie-Einstellungen"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4l.6 3 2 .9 2.8-1.3 2 3.5-2.3 2.1v3.6l2.3 2.1-2 3.5-2.8-1.3-2 .9-.6 3h-4l-.6-3-2-.9-2.8 1.3-2-3.5 2.3-2.1v-3.6L2.6 8.1l2-3.5 2.8 1.3 2-.9Z"/><circle cx="12" cy="12" r="3.1"/></svg></button>
 </div>
 <p>Happy Eck Kiosk speichert deine Auswahl in diesem Tab. Mit deiner Zustimmung werten wir Seitenaufrufe und Klicks aus, um die Website zu verbessern.${nameNote} Mehr dazu in unseren ${policy}.</p>
 </div>
 <div class="sheet" hidden>
 <header><h2 tabindex="-1">Cookies</h2><button class="close" aria-label="Schließen">×</button></header>
 <div class="scroll"><p>Happy Eck Kiosk nutzt den Browserspeicher für Grundfunktionen und mit deiner Zustimmung für Analysen.${nameNote} Du kannst deine Auswahl für diesen Tab jederzeit unter „Datenschutzeinstellungen“ ändern. Mehr dazu in unseren ${policy}.</p>
 <div class="box">${categories.map(([label,info],i)=>`
 <section><div class="row"><button class="label" aria-controls="info${i}" aria-expanded="false"><span>${label}${i?'':' <small>Erforderlich</small>'}</span></button>
 <button role="switch" aria-label="${label}" aria-checked="${!i}" ${i?'':'disabled'}></button></div><p id="info${i}" hidden>${info}</p></section>`).join('')}</div>
 </div>
 <div class="end"><button value="yes">Alle akzeptieren</button><button value="save">Speichern</button></div>
 </div>`
 link.type='button';link.id='privacy36-link';link.textContent='Datenschutzeinstellungen'
 document.body.append(panel)
 ;(document.querySelector('footer .wrap')||document.querySelector('footer')||document.body).append(link)
 const get=s=>root.querySelector(s)
 const [,analysis,ads]=root.querySelectorAll('[role=switch]')
 const checked=b=>b.getAttribute('aria-checked')==='true'
 const set=(b,on)=>b.setAttribute('aria-checked',String(!!on))
 for(const b of [analysis,ads])b.onclick=()=>set(b,!checked(b))
 for(const b of root.querySelectorAll('.label'))b.onclick=()=>{
  const info=root.getElementById(b.getAttribute('aria-controls'))
  info.hidden=!info.hidden
  b.setAttribute('aria-expanded',String(!info.hidden))
 }
 function show(settings=false){
  get('.bar').hidden=settings
  get('.sheet').hidden=!settings
  set(analysis,choice?.allow);set(ads,choice?.ads)
  if(!panel.open)panel.showModal()
  root.querySelectorAll('.label').forEach((button,i)=>{
   button.setAttribute('aria-expanded',String(i===0))
   root.getElementById('info'+i).hidden=i!==0
  })
  get('.scroll').scrollTop=0
  if(settings)get('h2').focus({preventScroll:true})
  else get('.gear').focus({preventScroll:true})
 }
 link.onclick=get('.gear').onclick=()=>show(true)
 function decide(allow,ads){
  panel.close()
  const changed=choice?.allow!==allow
  choice={allow,ads,id:allow?(choice?.id||crypto.randomUUID()):null}
  try{sessionStorage.setItem(pref,JSON.stringify(choice))}catch{}
  if(changed)apply()
 }
 for(const b of root.querySelectorAll('button[value="yes"]'))b.onclick=()=>decide(true,true)
 get('[value=no]').onclick=()=>decide(false,false)
 get('[value=save]').onclick=()=>decide(checked(analysis),checked(ads))
 function dismiss(){
  if(choice)panel.close()
  else if(!get('.sheet').hidden)show()
  else decide(false,false)
 }
 get('.close').onclick=dismiss
 panel.oncancel=e=>{e.preventDefault();dismiss()}
 function revealPolicy(){
  if(location.hash!=='#datenschutz')return
  const details=document.getElementById('datenschutz')
  if(details){details.open=true;details.scrollIntoView()}
 }
 window.addEventListener('hashchange',revealPolicy)
 revealPolicy()
 function init(){
  if(choice)apply()
  else if(location.hash!=='#datenschutz'&&location.hash!=='#impressum')show()
 }
 init()
 window.addEventListener('pageshow',e=>{
  if(!e.persisted)return
  try{
   if(JSON.parse(sessionStorage.getItem('eckSession'))?.uid!==session?.uid){location.reload();return}
   choice=JSON.parse(sessionStorage.getItem(pref))
  }catch{choice=null}
  aggregate?.abort();tab=null;panel.close();init()
 })
 function classify(a){
  if(panel.contains(a)||a===link)return
  if(a.id==='open-directions')return 'route'
  if(a.matches('#faq summary'))return 'faq'
  if(a.closest('.photos29')||a.getAttribute('href')==='#galerie')return 'fotos'
  if(!a.href)return
  const u=new URL(a.href)
  if(u.protocol==='tel:')return 'telefon'
  if(u.protocol==='mailto:')return 'email'
  if(u.origin===location.origin){
   const anchors={bestellen:'bestellen',services:'gls',gls:'gls',guthaben:'guthaben',kontakt:'kontakt',jobs:'jobs',anfahrt:'anfahrt',oeffnungszeiten:'oeffnungszeiten',liefergebiet:'liefergebiet'};
   if(u.pathname==='/'&&anchors[u.hash.slice(1)])return anchors[u.hash.slice(1)];
   const slug=u.pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/,'')||'home'
   if(slug==='index')return 'home'
   if(['bestellen','kontakt','jobs','gls','guthaben','anfahrt','oeffnungszeiten','liefergebiet','abholen','versenden','retouren','sendungsverfolgung'].includes(slug))return slug
   return
  }
  if(u.hostname==='search.google.com')return 'bewertung'
  for(const [host,k] of Object.entries({'wa.me':'whatsapp','whatsapp.com':'whatsapp','lieferando.de':'lieferando','wolt.com':'wolt','google.com':'google','google.de':'google','maps.apple.com':'apple','instagram.com':'instagram','tiktok.com':'tiktok','gls-group.com':'paketdienst'}))
   if(u.hostname===host||u.hostname.endsWith('.'+host))return k
 }
 document.addEventListener('click',e=>{
  if(!tab||!e.isTrusted||panel.open)return
  const a=e.target.closest('a,button,summary')
  if(!a)return
  const action_key=classify(a)
  if(!action_key)return
  const args={tab_id:tab,page_id:page,action_key}
  ready.then(ok=>{if(ok&&tab===args.tab_id)post('eck_path_click',args)})
 },true)
})()

