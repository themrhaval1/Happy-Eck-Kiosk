"use strict";
let pairSession=null
const URL="https://jhoueubxgwerbwxyfhml.supabase.co";
const KEY="sb_publishable_5NWg7hn7iNYqYx_Kvg9dQw_pNxquHJv";
const el=id=>document.getElementById(id);

let token='', offset=0, busy=false, version=0, last=''
let selected='today', periods=null
const filters=document.querySelectorAll('#ranges button')
for(const button of filters)button.onclick=()=>{
 selected=button.dataset.period
 last=''
 renderPeriod()
}
const pairing=location.hash==='#geraet'
if(pairing)el('login-title').nextElementSibling.textContent='Melde dich an, um dieses Teamgerät freizugeben.'
function showLogin(msg=''){
 periods=null;paths={};selected='today'
 for(const button of filters)button.querySelector('strong').textContent='–'
 el('older').textContent='';el('rangeText').textContent=''
 version++;token='';pairSession=null;last='';busy=false
 el('list').replaceChildren();el('info').textContent=''
 el('setup20').reset();el('login-view').hidden=false
 el('dashboard-view').hidden=true;el('reset-view').hidden=true
 el('login-error').textContent=msg;el('login-error').hidden=!msg
}
function showDashboard(){
 el('login-view').hidden=true;el('dashboard-view').hidden=false
 el('admin-password').value=''
 el('pin20').hidden=!pairing;el('feed').hidden=pairing
 if(pairing)document.querySelector('.commands h1').textContent='Teamgerät'
}
function tick(){
 const now=Date.now()+offset
 for(const t of el('list').querySelectorAll('time')){
  if(selected!=='today')continue
  let s=Math.max(0,Math.floor((now-Date.parse(t.dateTime))/1000))
  const [n,unit]=s<60?[s,'Sekunde']:s<3600?[Math.floor(s/60),'Minute']:[Math.floor(s/3600),'Stunde']
  t.textContent=s?'vor '+n+' '+unit+(n===1?'':'n'):'gerade eben'
 }
}
async function fetchStats(){
 if(busy||!token)return
 const mine=version;busy=true
 try{
 const r=await fetch(URL+'/rest/v1/rpc/eck_activity_periods',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:'{}',cache:'no-store',signal:AbortSignal.timeout(10000)})
 if(mine!==version)return
 if(r.status===403||r.status===401){showLogin('Bitte mit einem berechtigten Admin-Konto anmelden.');throw Error('Nicht berechtigt')}
 if(!r.ok)throw Error('Besuche sind momentan nicht abrufbar.')
 const data=await r.json()
 if(mine!==version)return
 offset=Date.parse(data.now)-Date.now()
 periods=data.periods
 paths=data.paths||{}
 renderPeriod()
 }finally{if(mine===version)busy=false}
}
let paths={}
const labels={home:'Startseite',bestellen:'Bestellen',kontakt:'Kontakt',jobs:'Jobs',gls:'GLS',dpd:'DPD',guthaben:'Guthaben',anfahrt:'Anfahrt',oeffnungszeiten:'Öffnungszeiten',liefergebiet:'Liefergebiet',whatsapp:'WhatsApp',lieferando:'Lieferando',wolt:'Wolt',telefon:'Anrufen',email:'E-Mail',google:'Google Maps',apple:'Apple Karten',instagram:'Instagram',tiktok:'TikTok',fotos:'Fotos',route:'Route',faq:'Häufige Fragen',abholen:'Abholen',versenden:'Versenden',retouren:'Retouren',sendungsverfolgung:'Sendungsverfolgung',bewertung:'Google-Bewertung',paketdienst:'Paketdienst'}
const fmt=new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function grouped(rows){
 const groups=new Map()
 for(const v of rows){
  const path=paths[v.id],id=path?.group||v.id
  if(!groups.has(id))groups.set(id,{...v,id,steps:[]})
  if(!path)continue
  const g=groups.get(id)
  g.steps.push({at:v.at,label:path.page.split('/').map(k=>labels[k]).join(' / ')})
  for(const click of path.clicks){
   g.steps.push({at:click.at,action:true,label:'Klick auf '+labels[click.key]})
   if(Date.parse(click.at)>Date.parse(g.at))g.at=click.at
  }
 }
 return [...groups.values()].sort((a,b)=>Date.parse(b.at)-Date.parse(a.at))
}
function renderPeriod(){
 if(!periods)return
 for(const button of filters){
  const k=button.dataset.period, row=periods[k]
  button.setAttribute('aria-pressed',String(k===selected))
  button.querySelector('strong').textContent=(row.count+row.older).toLocaleString('de-DE')
 }
 const data=periods[selected]
 el('rangeText').textContent=selected==='month'?'Aufrufe seit Monatsbeginn · täglich 00:00 bis 00:00 Uhr':'Seitenaufrufe · 00:00 bis 00:00 Uhr · deutsche Zeit'
 el('older').textContent=[data.older?data.older+' frühere Aufrufe sind nur in der Summe enthalten.':'',data.count>500?'Die Liste zeigt die neuesten 500 Aufrufe.':''].filter(Boolean).join(' ')
 const rows=grouped(data.visits)
 const key=JSON.stringify(rows)
 if(last!==key){
 const opened=new Set([...el('list').querySelectorAll('details[open]')].map(d=>d.dataset.visit))
 const focused=document.activeElement?.closest('#list details')?.dataset.visit
 const nodes=rows.map(v=>{
 const li=document.createElement('li'),name=document.createElement('bdi'),time=document.createElement('time')
 name.textContent=v.name||'User '+v.id
 if(v.name)name.className='known'
 time.dateTime=v.at;time.title=new Date(v.at).toLocaleString('de-DE',{timeZone:'Europe/Berlin'})
 if(selected!=='today')time.textContent=new Date(v.at).toLocaleString('de-DE',{timeZone:'Europe/Berlin',...(selected==='month'?{weekday:'short',day:'2-digit',month:'2-digit'}:{}),hour:'2-digit',minute:'2-digit',second:'2-digit'})+' Uhr'
 if(!v.steps.length){li.append(name,time);return li}
 li.className='activity'
 const details=document.createElement('details'),summary=document.createElement('summary')
 const identity=document.createElement('span'),entry=document.createElement('small'),steps=document.createElement('div')
 details.dataset.visit=String(v.id)
 details.open=opened.has(String(v.id))
 const events=v.steps.sort((a,b)=>Date.parse(a.at)-Date.parse(b.at))
 entry.textContent=events.find(e=>!e.action)?.label||'Besuch'
 identity.append(name,entry)
 summary.append(identity,time)
 steps.className='steps'
 for(const event of events){
  const item=document.createElement('div'),clock=document.createElement('span')
  clock.textContent=fmt.format(new Date(event.at))
  if(event.action)item.className='action'
  item.append(clock,event.label);steps.append(item)
 }
 details.append(summary,steps);li.append(details);return li
 })
 el('list').replaceChildren(...nodes);last=key
 if(focused)el('list').querySelector('details[data-visit="'+focused+'"] summary')?.focus({preventScroll:true})
 }
 el('info').textContent=data.visits.length?'Live · Aktualisierung alle 5 Sekunden':(data.older?'Keine Einzelbesuche verfügbar.':'Keine Aufrufe in diesem Zeitraum.')
 tick()
}
function refresh(){
 if(token&&!pairing&&!document.hidden&&!el('dashboard-view').hidden)fetchStats().catch(()=>{if(token)el('info').textContent='Verbindung unterbrochen. Neuer Versuch in 5 Sekunden.'})
}
setInterval(tick,1000);setInterval(refresh,5000)
document.addEventListener('visibilitychange',refresh)
window.addEventListener('pagehide',()=>showLogin())
el('login-form').addEventListener('submit',login)
el('logout').addEventListener('click',()=>showLogin())
function setBusy(b){el("login-submit").disabled=b;el("login-label").textContent=b?"Anmeldung läuft …":"Sicher anmelden";}
function errorMessage(e){return e?.message||"Bitte versuche es erneut.";}
async function login(event){
 event.preventDefault();el("login-error").hidden=true;setBusy(true);
 try{
 const res=await fetch(URL+"/auth/v1/token?grant_type=password",{method:"POST",headers:{"Content-Type":"application/json",apikey:KEY},body:JSON.stringify({email:el("admin-email").value.trim(),password:el("admin-password").value})});
 const data=await res.json();if(!res.ok||!data.access_token)throw new Error("E-Mail oder Passwort ist nicht richtig.");
 token=data.access_token;
 await fetchStats();pairSession=data;showDashboard();
 if(location.hash==='#geraet'){el('pin20').open=true;el('pin20').scrollIntoView();el('new20').focus()}
 }catch(e){showLogin(e.message==="Nicht berechtigt"?"Dieses Konto hat keine Admin-Berechtigung.":errorMessage(e));}
 finally{setBusy(false);}
}
function showRecoveryStatus(message,isError=false){
 const node=el("recovery-request-status");node.textContent=message;node.hidden=!message;
 node.style.color=isError?"#923e38":"#285b3d";
}
el("forgot-password").addEventListener("click",async()=>{
 const address=el("admin-email").value.trim();
 if(!address||!el("admin-email").checkValidity()){
  showRecoveryStatus("Bitte gib zuerst deine Admin-E-Mail-Adresse ein.",true);el("admin-email").focus();return;
 }
 const btn=el("forgot-password");btn.disabled=true;showRecoveryStatus("Einen Moment, wir senden den Link …");
 try{
  const redirect=location.origin+"/admin/";
  const res=await fetch(URL+"/auth/v1/recover?redirect_to="+encodeURIComponent(redirect),{
   method:"POST",headers:{"Content-Type":"application/json",apikey:KEY},
   body:JSON.stringify({email:address})
  });
  if(!res.ok)throw new Error(res.status===429?"Bitte warte etwas, bevor du erneut einen Link anforderst.":"Der Link konnte gerade nicht versendet werden. Bitte versuche es später erneut.");
  showRecoveryStatus("Wenn die E-Mail registriert ist, erhältst du einen Link zum Zurücksetzen. Prüfe auch deinen Spam-Ordner.");
 }catch(e){showRecoveryStatus(errorMessage(e),true)}
 finally{btn.disabled=false;}
});
function openReset(tokenFromLink){
 token=tokenFromLink;el("login-view").hidden=true;el("dashboard-view").hidden=true;el("reset-view").hidden=false;
 el("reset-status").hidden=true;
}
async function handleRecoveryLink(){
 const hash=new URLSearchParams(location.hash.slice(1));
 const query=new URLSearchParams(location.search);
 const type=hash.get("type")||query.get("type");
 const access=hash.get("access_token");
 const refresh=hash.get("refresh_token");
 const code=query.get("code");
 const error=hash.get("error_description")||query.get("error_description")||hash.get("error")||query.get("error");
 // Remove sensitive tokens immediately, including browser history.
 if((location.hash&&location.hash!=='#geraet')||query.has("code")||query.has("error"))history.replaceState(null,"",location.pathname);
 if(error){showLogin("Der Link ist abgelaufen oder ungültig. Fordere bitte einen neuen Link an.");return;}
 if(type==="recovery"&&access){openReset(access);return;}
 // PKCE recovery links may return an authorization code rather than a hash.
 if(code){
  try{
   const verifier=sessionStorage.getItem("happy_eck_recovery_verifier");
   if(!verifier)throw new Error("Bitte fordere auf diesem Gerät einen neuen Passwort-Link an.");
   sessionStorage.removeItem("happy_eck_recovery_verifier");
   const res=await fetch(URL+"/auth/v1/token?grant_type=pkce",{method:"POST",headers:{"Content-Type":"application/json",apikey:KEY},body:JSON.stringify({auth_code:code,code_verifier:verifier})});
   const data=await res.json();if(!res.ok||!data.access_token)throw new Error("Der Link konnte nicht bestätigt werden.");
   openReset(data.access_token);
  }catch(e){showLogin(errorMessage(e));}
  return;
 }
 showLogin();
}
el("reset-form").addEventListener("submit",async event=>{
 event.preventDefault();const a=el("new-password").value,b=el("confirm-password").value,node=el("reset-status");
 node.hidden=false;
 if(a.length<12){node.textContent="Bitte mindestens 12 Zeichen verwenden.";return;}
 if(a!==b){node.textContent="Die beiden Passwörter stimmen nicht überein.";return;}
 if(!token){node.textContent="Der Link ist ungültig. Fordere bitte einen neuen an.";return;}
 const btn=el("reset-submit");btn.disabled=true;node.textContent="Passwort wird gespeichert …";
 try{
  const res=await fetch(URL+"/auth/v1/user",{method:"PUT",headers:{"Content-Type":"application/json",apikey:KEY,Authorization:"Bearer "+token},body:JSON.stringify({password:a})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok)throw new Error(data.msg||data.message||"Das Passwort konnte nicht gespeichert werden. Bitte fordere einen neuen Link an.");
  el("new-password").value="";el("confirm-password").value="";
  showLogin();
  el("login-error").hidden=false;el("login-error").textContent="Dein Passwort wurde geändert. Du kannst dich jetzt mit dem neuen Passwort anmelden.";
  el("login-error").style.color="#285b3d";
  el("login-error").style.background="#e8f3e9";
 }catch(e){node.textContent=errorMessage(e)}
 finally{btn.disabled=false;}
});

handleRecoveryLink();;(()=>{
let database
const bytes=n=>crypto.getRandomValues(new Uint8Array(n))
async function device(value){
 if(!database)database=await new Promise((ok,no)=>{
  const r=indexedDB.open('happy-team-device',1)
  r.onupgradeneeded=()=>r.result.createObjectStore('vault')
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
 })
 return new Promise((ok,no)=>{
  const t=database.transaction('vault',value===undefined?'readonly':'readwrite'),o=t.objectStore('vault')
  const r=value===undefined?o.get('desk'):value===null?o.delete('desk'):o.put(value,'desk')
  t.oncomplete=()=>ok(r.result);t.onabort=()=>no(t.error)
 })
}
function exclusive(fn){return navigator.locks.request('happy-team-pin',fn)}
async function derivePin(pin,v){
 const sig=await crypto.subtle.sign('HMAC',v.deviceKey,new TextEncoder().encode(pin))
 const k=await crypto.subtle.importKey('raw',sig,'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:v.salt},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function seal(v,k,token){
 const iv=bytes(12),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(token))
 await device({...v,iv,cipher,tries:0})
}

el('setup20').onsubmit=async e=>{
 e.preventDefault()
 const form=e.currentTarget,button=form.querySelector('button'),note=el('note20'),p=el('new20').value,s=pairSession
 if(button.disabled)return
 if(!s?.refresh_token||!s.user?.id||!token){note.textContent='Bitte erneut im Adminbereich anmelden.';return}
 if(!/^[0-9]{4}$/.test(p)||p!==el('repeat20').value){note.textContent='Bitte zweimal dieselbe vierstellige PIN eingeben.';return}
 button.disabled=true;note.textContent='Freigabe wird geprüft …'
 try{
  const r=await fetch(URL+'/rest/v1/admin_users?select=user_id&user_id=eq.'+encodeURIComponent(s.user.id)+'&limit=1',{headers:{apikey:KEY,Authorization:'Bearer '+token},cache:'no-store'})
  if(!r.ok||!(await r.json()).some(row=>row.user_id===s.user.id)){note.textContent='Teamzugriff fehlt. Bitte Anmeldung prüfen.';return}
  const v={deviceKey:await crypto.subtle.generateKey({name:'HMAC',hash:'SHA-256'},false,['sign']),salt:bytes(16),id:crypto.randomUUID()}
  const k=await derivePin(p,v)
  await exclusive(async()=>{if(pairSession!==s||token!==s.access_token)throw Error();await seal(v,k,s.refresh_token)})
  form.reset();showLogin();location.replace('/live-orders.html')
 }catch{note.textContent='Freigabe fehlgeschlagen. Bitte Verbindung und Gerätespeicher prüfen.'}
 finally{button.disabled=false}
}
})()

