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
 panel.setAttribute('aria-labelledby','privacy36-title')
 panel.innerHTML=`
 <div class="p36-brand"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 018 0v3M12 14v3"/></svg></span><h2 id="privacy36-title" tabindex="-1" autofocus>Datenschutz</h2></div>
 <p>Dürfen wir deine Seitenaufrufe und Klicks auswerten, um Happy Eck zu verbessern?${signed?' Dein Profilname wird dabei für unser Team sichtbar.':''}</p>
 <details><summary>Mehr erfahren</summary>
 <p>Nur mit deiner Zustimmung verbinden wir Seitenaufrufe und ausgewählte Klicks in diesem Tab über eine zufällige Nummer. Unser Team sieht den Verlauf mit Uhrzeit für bis zu 24 Stunden. Zusammengefasste Zahlen bleiben erhalten. Wir erfassen keine Eingaben oder Nachrichten für die Statistik.</p>
 <p>Deine Auswahl gilt für diesen Tab. Du kannst sie unten unter „Datenschutzeinstellungen“ jederzeit ändern.</p>
 <a href="/#datenschutz" target="_blank" rel="noopener noreferrer">Datenschutzhinweise ansehen ↗</a></details>
 <div class="p36-buttons"><button type="button" value="no">Alle ablehnen</button><button type="button" value="yes">Alle akzeptieren</button></div>`
 link.type='button';link.id='privacy36-link';link.textContent='Datenschutzeinstellungen'
 document.body.append(panel)
 ;(document.querySelector('footer .wrap')||document.querySelector('footer')||document.body).append(link)
 function show(){
  panel.querySelector('details').open=false
  if(!panel.open)panel.showModal()
 }
 link.onclick=show
 function decide(allow){
  panel.close()
  if(choice?.allow===allow)return
  choice={allow,id:allow?crypto.randomUUID():null}
  try{sessionStorage.setItem(pref,JSON.stringify(choice))}catch{}
  apply()
 }
 for(const button of panel.querySelectorAll('button'))button.onclick=()=>decide(button.value==='yes')
 panel.oncancel=e=>{e.preventDefault();if(choice)panel.close();else decide(false)}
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
   const slug=u.pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/,'')||'home'
   if(slug==='index')return 'home'
   if(['bestellen','kontakt','jobs','gls','dpd','guthaben','anfahrt','oeffnungszeiten','liefergebiet','abholen','versenden','retouren','sendungsverfolgung'].includes(slug))return slug
   return
  }
  if(u.hostname==='search.google.com')return 'bewertung'
  for(const [host,k] of Object.entries({'wa.me':'whatsapp','whatsapp.com':'whatsapp','lieferando.de':'lieferando','wolt.com':'wolt','google.com':'google','google.de':'google','maps.apple.com':'apple','instagram.com':'instagram','tiktok.com':'tiktok','gls-group.com':'paketdienst','dpd.de':'paketdienst','dpd.com':'paketdienst'}))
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

