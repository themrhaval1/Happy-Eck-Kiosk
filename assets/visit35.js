(()=>{
 const endpoint="https://jhoueubxgwerbwxyfhml.supabase.co";
const KEY="sb_publishable_5NWg7hn7iNYqYx_Kvg9dQw_pNxquHJv";

 let session
 try{session=JSON.parse(sessionStorage.getItem('eckSession'))}catch{}

 const signed=!!(session?.access_token&&session.uid&&session.expires_at>Date.now()/1000)
 const pref='happyActivity1:'+(signed?session.uid:'guest')
 const section=location.pathname.replace(/^\//,'').replace(/index\.html$/,'').replace(/\.html$|\/$/,'')||'home'
 let choice,tab,page,ready,recorded=false
 try{choice=JSON.parse(sessionStorage.getItem(pref))}catch{}
 async function post(fn,body,named=false){
  const headers={apikey:KEY,'Content-Type':'application/json'}
  if(named)headers.Authorization='Bearer '+session.access_token
  try{
   const r=await fetch(endpoint+'/rest/v1/rpc/'+fn,{method:'POST',headers,body:JSON.stringify(body),keepalive:true,referrerPolicy:'no-referrer'})
   return r.ok
  }catch{return false}
 }
 function anonymous(){
  if(!recorded){recorded=true;post('eck_visit_add',{share_name:false})}
 }
 function start(){
  if(!choice?.allow){anonymous();return}
  tab=choice.id;page=crypto.randomUUID();recorded=true
  ready=post('eck_path_start',{tab_id:tab,page_id:page,section,with_name:signed&&choice.named},signed&&choice.named)
 }
 const panel=document.createElement('aside'),link=document.createElement('button')
 panel.setAttribute('aria-label','Freiwillige Besuchsstatistik')
 panel.style.cssText='background:#181632;color:white;padding:14px 18px;text-align:center;font:14px/1.5 system-ui'
 panel.innerHTML='<div style="max-width:680px;margin:auto">Dürfen wir in diesem Tab besuchte Seiten und ausgewählte Klicks mit Uhrzeit verbinden? Nur für Happy Eck sichtbar, bis zu 24 Stunden. Ohne Zustimmung zählen wir Aufrufe einzeln. Unten jederzeit änderbar. <a style="color:#ffdc81" href="/#datenschutz">Datenschutz</a></div>'
 const box=document.createElement('input');box.type='checkbox'
 if(signed){
  const label=document.createElement('label')
  label.style.cssText='display:block;color:white;margin:6px'
  label.append(box,' Auch meinen Profilnamen anzeigen');panel.append(label)
 }
 function update(){
  link.textContent='Besuchsstatistik ändern · '+(choice?.allow?'Verlauf an':'Verlauf aus')
 }
 for(const allow of [false,true]){
  const b=document.createElement('button')
  b.type='button';b.textContent=allow?'Verlauf erlauben':'Ohne Verlauf'
  b.style.cssText='padding:11px 14px;margin:6px 3px;border:0;border-radius:20px;background:white;color:#181632;font:600 14px system-ui;cursor:pointer'
  b.onclick=()=>{
   choice={allow,named:allow&&box.checked,id:allow?crypto.randomUUID():null}
   try{sessionStorage.setItem(pref,JSON.stringify(choice))}catch{}
   panel.remove();update()
   if(!recorded)start()
   else if(!allow){tab=null;page=null}
   else location.reload()
  }
  panel.append(b)
 }
 link.type='button';link.style.cssText='font:inherit;text-decoration:underline;color:inherit;background:transparent;border:none;padding:12px 0;cursor:pointer'
 link.onclick=()=>{box.checked=!!choice?.named;document.body.prepend(panel);window.scrollTo(0,0)}
 ;(document.querySelector('footer .wrap')||document.querySelector('footer')||document.body).append(link)
 update()
 if(choice)start()
 else document.body.prepend(panel)
 window.addEventListener('pagehide',anonymous)
 window.addEventListener('pageshow',e=>{
  if(!e.persisted)return
  try{if(JSON.parse(sessionStorage.getItem("eckSession"))?.uid!==session?.uid){location.reload();return}}catch{}
  try{choice=JSON.parse(sessionStorage.getItem(pref))}catch{choice=null}
  tab=null;recorded=false;update()
  if(choice){panel.remove();start()}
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
  if(!tab||!e.isTrusted)return
  const a=e.target.closest('a,button,summary')
  if(!a)return
  const action_key=classify(a)
  if(!action_key)return
  const args={tab_id:tab,page_id:page,action_key}
  ready.then(ok=>{if(ok&&tab===args.tab_id)post('eck_path_click',args)})
 },true)
})()
