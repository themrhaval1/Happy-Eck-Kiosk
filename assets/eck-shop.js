'use strict';
if(location.hash.includes('access_token='))history.replaceState(null,'',location.pathname);
const key='sb_publishable_5NWg7hn7iNYqYx_Kvg9dQw_pNxquHJv',base='https://jhoueubxgwerbwxyfhml.supabase.co/',staff=location.pathname.includes('live-orders'),$=id=>document.getElementById(id),app=$('app'),modal=$('modal'),esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),eur=v=>(v/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'});
let session=staff?null:JSON.parse(sessionStorage.eckSession||'null'),products=[],cart=JSON.parse(localStorage.eckBasket||'{}'),limit=32,group='Alle',ticket=sessionStorage.ticket,refreshing;
function save(s){if(session&&session.uid!==s?.user?.id)orderDraft=null;session=s?{access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at||Date.now()/1000+s.expires_in,uid:s.user.id}:null;if(!staff)sessionStorage.eckSession=JSON.stringify(session);$('account').textContent=session?'Mein Konto':'Anmelden'}
async function api(path,data,method=data?'POST':'GET',priv=true){
 if(priv&&session&&session.expires_at<Date.now()/1000+60){
 refreshing??=api('auth/v1/token?grant_type=refresh_token',{refresh_token:session.refresh_token},'POST',false).then(staff?renewDesk:save).catch(e=>{save(null);throw Error('Bitte erneut anmelden.')}).finally(()=>refreshing=null);await refreshing}
 let r=await fetch(base+path,{method,headers:{apikey:key,...(priv&&session?{Authorization:'Bearer '+session.access_token}:{}),'Content-Type':'application/json',...(method==='PATCH'?{Prefer:'return=representation'}:{})},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(16000)});
 let t=await r.text(),x=t?JSON.parse(t):null;
 if(!r.ok&&path.startsWith('auth/')){
 const code=x?.error_code||x?.code;
 const messages={invalid_credentials:'E-Mail-Adresse oder Passwort ist falsch. Nutze bei Bedarf „Passwort vergessen?“.',email_not_confirmed:'Bitte bestätige zuerst deine E-Mail-Adresse.',weak_password:'Bitte wähle ein stärkeres Passwort mit mindestens 10 Zeichen.',user_already_exists:'Anmeldung oder Passwort zurücksetzen versuchen.',email_address_invalid:'Bitte prüfe deine E-Mail-Adresse.',email_address_not_authorized:'Der E-Mail-Versand ist für diese Adresse derzeit nicht verfügbar.',signup_disabled:'Die Registrierung ist momentan nicht verfügbar.'};
 throw Object.assign(Error(r.status===429?'Zu viele Versuche. Bitte warte etwas und versuche es erneut.':messages[code]||(path.includes('signup')?'Registrierung fehlgeschlagen. Prüfe deine Angaben oder nutze die Anmeldung.':'Anmeldung fehlgeschlagen. Bitte versuche es erneut.')),{code})
 }
 if(!r.ok)throw Error(({quote:'Bitte prüfe die Lieferadresse und berechne die Gebühr erneut.',slow:'Bitte warte 30 Sekunden.',catalog:'Ein Artikel ist nicht mehr verfügbar oder der Preis hat sich geändert. Bitte öffne den Warenkorb erneut.',invalid:'Prüfe Name, Telefonnummer, Adresse und Warenkorb (max. 100 Positionen).',confirm:'Bitte bestätige zuerst deine E-Mail.'})[x?.message]|| (r.status===429?'Zu viele Versuche. Bitte später erneut versuchen.':'Verbindung fehlgeschlagen. Bitte neu anmelden und erneut versuchen.'));return x}
function show(title,html){modal.classList.toggle('cart16',title==='Warenkorb');modal.classList.toggle('pay16',title==='Deine Bestellung');modal.classList.toggle('authDialog',html.includes('id="auth"'));modal.classList.toggle('memberDialog',title==='Mein Konto'&&!html.includes('id="auth"'));modal.classList.toggle('receiptDialog',title==='Beleg');$('heading').textContent=title;$('body').innerHTML=html;$('error').textContent='';if(!modal.open)modal.showModal();modal.scrollTop=0}
$('close').onclick=()=>modal.close();
function handle(fn){return async e=>{e.preventDefault();let b=e.submitter||e.currentTarget;b.disabled=true;try{await fn(e)}catch(err){$('error').textContent=err.message;$('error').scrollIntoView()}finally{b.disabled=false}}}
const auth18Key='happy-eck-social-v1';
const icons18={apple:'data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+QXBwbGU8L3RpdGxlPjxwYXRoIGQ9Ik0xMi4xNTIgNi44OTZjLS45NDggMC0yLjQxNS0xLjA3OC0zLjk2LTEuMDQtMi4wNC4wMjctMy45MSAxLjE4My00Ljk2MSAzLjAxNC0yLjExNyAzLjY3NS0uNTQ2IDkuMTAzIDEuNTE5IDEyLjA5IDEuMDEzIDEuNDU0IDIuMjA4IDMuMDkgMy43OTIgMy4wMzkgMS41Mi0uMDY1IDIuMDktLjk4NyAzLjkzNS0uOTg3IDEuODMxIDAgMi4zNS45ODcgMy45Ni45NDggMS42MzctLjAyNiAyLjY3Ni0xLjQ4IDMuNjc2LTIuOTQ4IDEuMTU2LTEuNjg4IDEuNjM2LTMuMzI1IDEuNjYyLTMuNDE1LS4wMzktLjAxMy0zLjE4Mi0xLjIyMS0zLjIyLTQuODU3LS4wMjYtMy4wNCAyLjQ4LTQuNDk0IDIuNTk3LTQuNTU5LTEuNDI5LTIuMDktMy42MjMtMi4zMjQtNC4zOS0yLjM3Ni0yLS4xNTYtMy42NzUgMS4wOS00LjYxIDEuMDl6TTE1LjUzIDMuODNjLjg0My0xLjAxMiAxLjQtMi40MjcgMS4yNDUtMy44My0xLjIwNy4wNTItMi42NjIuODA1LTMuNTMyIDEuODE4LS43OC44OTYtMS40NTQgMi4zMzgtMS4yNzMgMy43MTQgMS4zMzguMTA0IDIuNzE1LS42ODggMy41NTktMS43MDEiLz48L3N2Zz4=',google:'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhLS0gQ29weXJpZ2h0IChjKSAyMDE2IEdvb2dsZSBJbmMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuIC0tPgo8c3ZnIHdpZHRoPSIxMThweCIgaGVpZ2h0PSIxMjBweCIgdmlld0JveD0iMCAwIDExOCAxMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDMuNiAoMjYzMDQpIC0gaHR0cDovL3d3dy5ib2hlbWlhbmNvZGluZy5jb20vc2tldGNoIC0tPgogICAgPHRpdGxlPmdvb2dsZV9idXR0bjwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJBcnRib2FyZC0xIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzMyLjAwMDAwMCwgLTYzOS4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Imdvb2dsZV9idXR0biIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzMyLjAwMDAwMCwgNjM5LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9ImxvZ29fZ29vZ2xlZ180OGRwIj4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMTE3LjYsNjEuMzYzNjM2NCBDMTE3LjYsNTcuMTA5MDkwOSAxMTcuMjE4MTgyLDUzLjAxODE4MTggMTE2LjUwOTA5MSw0OS4wOTA5MDkxIEw2MCw0OS4wOTA5MDkxIEw2MCw3Mi4zIEw5Mi4yOTA5MDkxLDcyLjMgQzkwLjksNzkuOCA4Ni42NzI3MjczLDg2LjE1NDU0NTUgODAuMzE4MTgxOCw5MC40MDkwOTA5IEw4MC4zMTgxODE4LDEwNS40NjM2MzYgTDk5LjcwOTA5MDksMTA1LjQ2MzYzNiBDMTExLjA1NDU0NSw5NS4wMTgxODE4IDExNy42LDc5LjYzNjM2MzYgMTE3LjYsNjEuMzYzNjM2NCBMMTE3LjYsNjEuMzYzNjM2NCBaIiBpZD0iU2hhcGUiIGZpbGw9IiM0Mjg1RjQiPjwvcGF0aD4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNNjAsMTIwIEM3Ni4yLDEyMCA4OS43ODE4MTgyLDExNC42MjcyNzMgOTkuNzA5MDkwOSwxMDUuNDYzNjM2IEw4MC4zMTgxODE4LDkwLjQwOTA5MDkgQzc0Ljk0NTQ1NDUsOTQuMDA5MDkwOSA2OC4wNzI3MjczLDk2LjEzNjM2MzYgNjAsOTYuMTM2MzYzNiBDNDQuMzcyNzI3Myw5Ni4xMzYzNjM2IDMxLjE0NTQ1NDUsODUuNTgxODE4MiAyNi40MjcyNzI3LDcxLjQgTDYuMzgxODE4MTgsNzEuNCBMNi4zODE4MTgxOCw4Ni45NDU0NTQ1IEMxNi4yNTQ1NDU1LDEwNi41NTQ1NDUgMzYuNTQ1NDU0NSwxMjAgNjAsMTIwIEw2MCwxMjAgWiIgaWQ9IlNoYXBlIiBmaWxsPSIjMzRBODUzIj48L3BhdGg+CiAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTI2LjQyNzI3MjcsNzEuNCBDMjUuMjI3MjcyNyw2Ny44IDI0LjU0NTQ1NDUsNjMuOTU0NTQ1NSAyNC41NDU0NTQ1LDYwIEMyNC41NDU0NTQ1LDU2LjA0NTQ1NDUgMjUuMjI3MjcyNyw1Mi4yIDI2LjQyNzI3MjcsNDguNiBMMjYuNDI3MjcyNywzMy4wNTQ1NDU1IEw2LjM4MTgxODE4LDMzLjA1NDU0NTUgQzIuMzE4MTgxODIsNDEuMTU0NTQ1NSAwLDUwLjMxODE4MTggMCw2MCBDMCw2OS42ODE4MTgyIDIuMzE4MTgxODIsNzguODQ1NDU0NSA2LjM4MTgxODE4LDg2Ljk0NTQ1NDUgTDI2LjQyNzI3MjcsNzEuNCBMMjYuNDI3MjcyNyw3MS40IFoiIGlkPSJTaGFwZSIgZmlsbD0iI0ZCQkMwNSI+PC9wYXRoPgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik02MCwyMy44NjM2MzY0IEM2OC44MDkwOTA5LDIzLjg2MzYzNjQgNzYuNzE4MTgxOCwyNi44OTA5MDkxIDgyLjkzNjM2MzYsMzIuODM2MzYzNiBMMTAwLjE0NTQ1NSwxNS42MjcyNzI3IEM4OS43NTQ1NDU1LDUuOTQ1NDU0NTUgNzYuMTcyNzI3MywwIDYwLDAgQzM2LjU0NTQ1NDUsMCAxNi4yNTQ1NDU1LDEzLjQ0NTQ1NDUgNi4zODE4MTgxOCwzMy4wNTQ1NDU1IEwyNi40MjcyNzI3LDQ4LjYgQzMxLjE0NTQ1NDUsMzQuNDE4MTgxOCA0NC4zNzI3MjczLDIzLjg2MzYzNjQgNjAsMjMuODYzNjM2NCBMNjAsMjMuODYzNjM2NCBaIiBpZD0iU2hhcGUiIGZpbGw9IiNFQTQzMzUiPjwvcGF0aD4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMCwwIEwxMjAsMCBMMTIwLDEyMCBMMCwxMjAgTDAsMCBaIiBpZD0iU2hhcGUiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+Cg=='};
let providers18;
async function setup18(container,after){
 if(staff||!container)return
 try{
  providers18??=api('auth/v1/settings',null,'GET',false).then(r=>r.external).catch(()=>{providers18=null;return null});
  const enabled=await providers18
  if(!container.isConnected||!enabled)return
  const names={apple:'Apple',google:'Google'}
  for(const provider of ['apple','google']){
   if(enabled[provider]!==true)continue
   const b=document.createElement('button');b.type='button';b.dataset.provider=provider
   b.innerHTML='<img width="21" height="21" src="'+icons18[provider]+'" alt=""><span>Mit '+names[provider]+' fortfahren</span>'
   b.onclick=async()=>{
    for(const button of container.querySelectorAll('button'))button.disabled=true
    const note=$('authNotice');note.textContent=''
    try{await start18(provider,after)}
    catch{if(note.isConnected)note.textContent='Anmeldung gerade nicht möglich. Bitte versuche es erneut oder nutze deine E-Mail.'}
    finally{for(const button of container.querySelectorAll('button'))button.disabled=false}
   }
   container.append(b)
  }
  if(container.childElementCount)container.insertAdjacentHTML('beforeend','<div class="or18">oder mit E-Mail</div>')
 }catch{}
}
function b64u18(a){return btoa(String.fromCharCode(...new Uint8Array(a))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')}
async function start18(provider,after){
 if(!['apple','google'].includes(provider)||staff||location.origin!=='https://happyeck.de')throw Error()
 const verifier=b64u18(crypto.getRandomValues(new Uint8Array(48)))
 const challenge=b64u18(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)))
 const action=after===checkout?{kind:'checkout'}:after?.resume18||{kind:'account'}
 const intent={verifier,action,ts:Date.now(),delivery:wantDelivery,group,query:$('search')?.value?.slice(0,120)||''}
 sessionStorage.setItem(auth18Key,JSON.stringify(intent))
 const url=new URL('auth/v1/authorize',base)
 url.search=new URLSearchParams({provider,redirect_to:'https://happyeck.de/sortiment.html',code_challenge:challenge,code_challenge_method:'s256',...(provider==='google'?{scopes:'openid email profile'}:{})})
 location.assign(url.href)
}
function resume18(fn,id,amount,open){return Object.assign(fn,{resume18:{kind:'add',id,amount,open}})}
async function customerShop18(){
 const params=new URLSearchParams(location.search),hash=new URLSearchParams(location.hash.slice(1))
 const code=params.get('code'),error=params.get('error')||hash.get('error')
 if(!code&&!error)return shop()
 let intent
 try{intent=JSON.parse(sessionStorage.getItem(auth18Key))}catch{}
 sessionStorage.removeItem(auth18Key)
 history.replaceState(null,'',location.pathname)
 if(!intent||!code||error||Date.now()-intent.ts>900000||!intent.verifier){
  await shop();login();$('authNotice').textContent=error?'Anmeldung abgebrochen. Du kannst es erneut versuchen.':'Anmeldung abgelaufen. Bitte starte sie erneut.';return
 }
 try{
  const result=await api('auth/v1/token?grant_type=pkce',{auth_code:code,code_verifier:intent.verifier},'POST',false)
  if(!result?.access_token||!result.user?.id)throw Error()
  save(result);verifiedSession=session
 }catch{await shop();login();$('authNotice').textContent='Anmeldung nicht abgeschlossen. Bitte versuche es erneut.';return}
 wantDelivery=!!intent.delivery
 await shop()
 if($('cartBtn').disabled){account();return}
 if(intent.query||intent.group!=='Alle'){$('search').value=intent.query||'';filter(intent.group)}
 const a=intent.action
 if(a?.kind==='add'){
  const product=products.find(p=>String(p.id)===String(a.id))
  if(product&&!product.ask&&Number.isInteger(a.amount)&&a.amount>0&&a.amount<=50){
   changeQuantity(product.id,a.amount)
   if(a.open)basket()
   else $('list').querySelector('[data-id="'+product.id+'"]')?.scrollIntoView({block:'center'})
  }else show('Artikel nicht verfügbar','<p>Du bist angemeldet. Der gewählte Artikel ist gerade nicht verfügbar.</p>')
 }else if(a?.kind==='checkout'&&chosen().length)checkout()
 else account()
}

function login(join=false,after=null,email=''){
 if(staff)return pinForm();
 const tabs=staff?'':`<div class="authTabs" role="group" aria-label="Kundenzugang"><button type="button" aria-pressed="${!join}" id="signIn">Anmelden</button><button type="button" aria-pressed="${join}" id="signUp">Registrieren</button></div>`;
 show(staff?'Team-Anmeldung':'Mein Konto',`
 <div class="welcome"><img src="/assets/logo.jpg" alt="" width="50"><span><b>Happy Eck Kiosk</b><small>${staff?'Bestellzentrale':join?'Dein persönliches Kundenkonto':'Dein Kundenkonto'}</small></span></div>
 <div class="authFields">${tabs}${staff?'':'<div id="providers18"></div>'}
 
 <div id="authNotice" role="alert"></div>
 <form id="auth"><label>E-Mail<input type="email" name="email" required autocomplete="username"></label>
 <label>Passwort<input type="password" name="password" required autocomplete="${join?'new':'current'}-password" ${join?'minlength="10" placeholder="Mindestens 10 Zeichen"':''}></label>
 <button class="gold">${join?'Registrieren':'Anmelden'}</button></form><button type="button" class="eye17" aria-pressed="false">Passwort anzeigen</button>
 ${join?'':'<button type="button" class="authHelp" id="forgot">Passwort vergessen?</button>'}
 <small>Konto und Bestellungen werden über Supabase verwaltet. <a href="/#datenschutz" target="_blank">Datenschutzhinweise</a></small></div>`);
 const form=$('auth');
 form.elements.email.value=email;
 if(!staff)setup18($('providers18'),after);
 if(!join)$('forgot').onclick=()=>requestLink(form.elements.email.value,after,false);
 if(!staff)(join?$('signIn'):$('signUp')).onclick=()=>login(!join,after,form.elements.email.value);
 form.onsubmit=handle(async e=>{
  const data=Object.fromEntries(new FormData(form));
  let s;
  try{s=await api('auth/v1/'+(join?'signup?redirect_to=https%3A%2F%2Fhappyeck.de%2Fsortiment.html':'token?grant_type=password'),data,'POST',false)}
  catch(err){if(modal.open&&form===$('auth')){$('authNotice').textContent=err.message;
 if(err.code==='email_not_confirmed')offerResend(data.email,after);$('authNotice').scrollIntoView({block:'nearest'})}return}
  if(!modal.open||form!==$('auth'))return;
  if(!s.access_token){login(false,after,data.email);$('authNotice').textContent='Bei einer neuen Registrierung erhältst du eine Bestätigungsmail. Hast du schon ein Konto? Melde dich an oder setze dein Passwort zurück.';offerResend(data.email,after);return}
  save(s);verifiedSession=session;modal.close();if(staff)board();else if(after)after();else account()
 })
}
function offerResend(email,after){
 const b=document.createElement('button');b.type='button';b.className='authHelp';b.textContent='Bestätigung erneut anfordern';b.onclick=()=>requestLink(email,after,true);$('authNotice').append(b)
}
function requestLink(email='',after=null,resend=false){
 show(resend?'E-Mail bestätigen':'Passwort vergessen?',`
 <div class="welcome"><img src="/assets/logo.jpg" alt="" width="50"><b>Happy Eck Kiosk</b></div>
 <div class="authFields"><p>${resend?'Fordere eine neue Bestätigung für deine Registrierung an.':'Gib deine E-Mail-Adresse ein, um einen Link für ein neues Passwort anzufordern.'}</p>
 <form id="auth"><label>E-Mail<input type="email" name="email" required autocomplete="email"></label>
 <button class="gold">${resend?'Bestätigung anfordern':'Link anfordern'}</button></form>
 <div role="status" id="authNotice"></div><button id="backLogin" type="button" class="authHelp">Zur Anmeldung</button></div>`);
 const form=$('auth'),note=$('authNotice');
 form.elements.email.value=email;
 $('backLogin').onclick=()=>login(false,after,form.elements.email.value);
 form.onsubmit=handle(async()=>{
  const address=form.elements.email.value.trim();
  note.textContent='Anfrage läuft …';
  try{
   await api('auth/v1/'+(resend?'resend':'recover')+'?redirect_to='+encodeURIComponent(location.origin+'/sortiment.html'),resend?{email:address,type:'signup'}:{email:address},'POST',false);
   note.textContent=resend?'Wenn die Bestätigung noch aussteht, erhältst du eine E-Mail. Prüfe auch den Spamordner.':'Wenn ein Konto zu dieser Adresse besteht, erhältst du einen Link. Prüfe auch den Spamordner.';
   form.hidden=true
  }catch(e){note.textContent=e.message.includes('Zu viele')?e.message:'Die E-Mail konnte nicht angefordert werden. Bitte versuche es später erneut.'}
 })
}
let verifiedSession=null;
if(location.hash==='#passwort'){history.replaceState(null,'',location.pathname);requestLink()}
let member=null,personalOrders=[],accountTab='orders';
const cancelPhone='<a class="callShop" href="tel:+4917661020308">Stornierung nur telefonisch · 0176 61020308</a>';
const profileFields=[['client_name','Vor- und Nachname','name',80],['telephone','Telefon','tel',30],['street','Straße','address-line1',70],['house','Hausnummer','address-line2',12],['zip','PLZ','postal-code',5],['town','Ort','address-level2',40],['bell','Klingel oder Etage','off',70]];
function clearAccount(){member=null;personalOrders=[];clearInterval(customerTimer)}
async function getMember(){
 if(member?.id===session?.uid&&member)return member;
 const user=await api('auth/v1/user');
 if(user.id!==session?.uid)throw Error('Bitte neu anmelden.');
 member=user;return user
}
function account(){
 if(!session)return login();
 clearInterval(customerTimer);accountTab='orders';
 show('Mein Konto',`<section class="member"><div class="memberSide"><div class="identity"><b id="initial">HE</b><div><strong id="who">Happy Eck Kiosk</strong><small id="mail">Kundenkonto</small></div><button id="out">Abmelden</button></div>
 <div class="memberTabs"><button data-pane="orders" aria-pressed="true">Bestellungen</button><button data-pane="profile">Mein Profil</button><button data-pane="saved">Favoriten</button></div></div>
 <section id="accountArea"></section></section>`);
 $('out').onclick=handle(async()=>{clearAccount();try{await api('auth/v1/logout?scope=local',{})}catch{}save(null);localStorage.removeItem('eckBasket');sessionStorage.removeItem('ticket');location.reload()});
 getMember().then(identity).catch(()=>{if($('mail'))$('mail').textContent='Profil nicht geladen'});
 document.querySelectorAll('[data-pane]').forEach(b=>b.onclick=()=>pane(b.dataset.pane));pane('orders')
}
function identity(user){
 if(!$('who')||user.id!==session?.uid)return;
 let name=user.user_metadata?.happy_eck?.client_name||user.email?.split('@')[0]||'Gast';
 $('who').textContent=name;$('mail').textContent=user.email;
 $('initial').textContent=String(name).split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()
}
async function pane(key){
 clearInterval(customerTimer);accountTab=key;
 document.querySelectorAll('[data-pane]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pane===key)));
 let area=$('accountArea');$('error').textContent='';
 if(key==='orders'){
 area.innerHTML='<div class="ordersHead"><h3>Meine Bestellungen</h3><small id="lastSync"></small></div><div id="mine">Bestellungen werden geladen …</div>';
 watchMine($('mine'));return
 }
 if(key==='saved'){
 const favs=products.filter(p=>saved.has(p.id));
 area.innerHTML='<h3>Deine Favoriten</h3>'+(favs.length?favs.map(p=>'<div class="saved17">'+thumb(p)+'<b>'+esc(p.title)+'</b><strong>'+(p.ask?'Auf Anfrage':eur(p.cents))+'</strong></div>').join(''):'<p>Speichere Produkte mit dem Herz im Shop.</p>')+'<a class="btn gold" href="/sortiment.html?k=Favoriten">Im Shop öffnen</a>';return
 }
 area.innerHTML='<p>Profil wird geladen …</p>';
 try{
 let user=await getMember();if(!area.isConnected||accountTab!==key)return;
 let profile=user.user_metadata?.happy_eck||{};
 area.innerHTML=`<h3>Kontakt & Lieferadresse</h3><p class="muted">Optional im Konto speichern und beim nächsten Einkauf übernehmen.</p><form id="profileForm">${profileFields.map(([id,label,auto,max])=>'<label>'+label+'<input autocomplete="'+auto+'" name="'+id+'" maxlength="'+max+'" value="'+esc(profile[id]||'')+'" '+(id==='zip'?'inputmode="numeric" pattern="[0-9]{5}"':id==='telephone'?'type="tel"':'')+'></label>').join('')}<button class="gold">Profil speichern</button><output role="status" id="savedInfo"></output></form>`;
 $('profileForm').onsubmit=handle(async e=>{
 let profile=Object.fromEntries(new FormData(e.target));let user=await api('auth/v1/user',{data:{happy_eck:profile}},'PUT');
 if(user.id===session?.uid){member=user;identity(user);if($('savedInfo'))$('savedInfo').textContent='Gespeichert.'}
 })
 }catch{area.textContent='Profil konnte nicht geladen werden. Bitte erneut anmelden.'}
}
function totals(o){
 let pickupOrder=pickup(o),fee=pickupOrder?0:o.delivery_fee;
 return '<div class="costs"><div>Warenwert <b>'+eur(o.total)+'</b></div><div>'+(pickupOrder?'Abholung':'Liefergebühr'+(o.distance_m!=null?' · '+distance(o.distance_m):''))+'<b>'+(fee==null?'nicht erfasst':eur(fee))+'</b></div>'+(fee==null?'':'<div>Gesamt <strong>'+eur(o.total+fee)+'</strong></div>')+'</div>'
}
function receipt(o){
 let label=o.state==='Abgelehnt'?'Anfrage abgelehnt':o.state==='Neu'?'Anfrage eingegangen':'Bestellbeleg';
 show('Beleg',`<section id="slip"><div class="slipHead"><b>HAPPY ECK KIOSK</b><br>Caldenhofer Weg 207 · 59063 Hamm<br>0176 61020308</div>
 <h3>${label} #${esc(o.id.slice(0,8))}</h3>
 <p>${new Date(o.placed).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Berlin'})} Uhr · ${pickup(o)?'Abholung':'Lieferung'}<br>${esc(caption(o))}</p>
 ${!pickup(o)?'<p>'+esc(o.destination.replace(/^Lieferung · /,''))+'</p>':''}
 ${o.eta&&!done(o)?'<p>Voraussichtlich '+timeDE(o.eta,true)+' Uhr</p>':''}
 ${o.items.map(x=>'<div class="item"><span>'+x.qty+' × '+esc(pretty(x.name))+'</span><b>'+eur(x.price*x.qty)+'</b></div>').join('')}
 ${totals(o)}
 <p><b>Öffnungszeiten</b><br>Mo–Do & So · 08:30–00:00 Uhr<br>Fr & Sa · 08:30–01:00 Uhr</p>
 ${!done(o)?cancelPhone:''}
 <small>Bestellübersicht · Kein Zahlungsnachweis<br>www.happyeck.de</small></section>
 <div class="slipActions"><button class="gold" id="printReceipt">Drucken / als PDF speichern</button><button id="goOrders">Zurück zu Bestellungen</button></div>`);
 $('goOrders').onclick=account;$('printReceipt').onclick=()=>window.print()
}
function orderRow(o){
 let end=done(o),kind=pickup(o)?'Abholung':'Lieferung',price=pickup(o)||o.delivery_fee!=null?eur(o.total+(o.delivery_fee||0)):eur(o.total)+' Warenwert';
 let when=o.state==='Abholbereit'?'Jetzt abholbereit':o.eta?kind+' ca. '+timeDE(o.eta,true)+' Uhr':'Uhrzeit folgt nach Annahme';
 return `<details class="orderRow" data-key="${o.id}" data-state="${esc(o.state)}" ${end?'':'open'}>
 <summary><span class="orderTop"><strong>${kind} · #${esc(o.id.slice(0,8))}</strong><b>${price}</b></span>
 <span class="orderMeta"><small>${timeDE(o.placed,true)} Uhr</small><span class="state">${esc(caption(o))}</span></span>
 ${end?'':'<span class="estimate">'+when+'</span>'}</summary>
 <div class="insideOrder">${card(o,false)}${end?'':cancelPhone}</div>
 </details><button class="receiptBtn" data-slip="${o.id}">Beleg ansehen</button>`
}
function watchMine(target){
 clearInterval(customerTimer);let loading=false,last='',owner=session.uid;
 target.onclick=e=>{let b=e.target.closest('[data-slip]');if(!b)return;let o=personalOrders.find(x=>x.id===b.dataset.slip);if(o){clearInterval(customerTimer);receipt(o)}};
 async function refresh(){
 if(!target.isConnected||!modal.open||owner!==session?.uid||loading)return;
 loading=true;
 try{
 const rows=await api('rest/v1/eck_orders?customer=eq.'+encodeURIComponent(owner)+'&order=placed.desc&limit=1000');
 if(!target.isConnected||!modal.open||owner!==session?.uid)return;
 const sig=JSON.stringify(rows);
 if(last!==sig){
 let open=new Map([...target.querySelectorAll('details')].map(e=>[e.dataset.key,e.open]));
 last=sig;personalOrders=rows;
 const active=rows.filter(o=>!done(o)),past=rows.filter(done);
 target.innerHTML=rows.length?(active.length?'<h4>Aktuell</h4>'+active.map(orderRow).join(''):'')+(past.length?'<h4>Verlauf</h4>'+past.map(orderRow).join(''):''):'<div class="emptyOrders"><b>Noch keine Bestellungen</b><p>Hier siehst du später den Status und deine Belege.</p><button id="discover">Sortiment entdecken</button></div>';
 if($('discover'))$('discover').onclick=()=>modal.close();
 for(let d of target.querySelectorAll('details'))if(open.has(d.dataset.key))d.open=open.get(d.dataset.key)
 }
 $('lastSync').textContent='Aktuell · '+timeDE(Date.now())
 }catch{if(target.isConnected)$('lastSync').textContent='Verbindung prüfen'}finally{loading=false}}
 refresh();customerTimer=setInterval(refresh,7000)
}
modal.addEventListener('close',()=>{if(!modal.open){clearInterval(customerTimer);personalOrders=[]}})

$('account').onclick=account;if(session)$('account').textContent='Mein Konto';if(!staff&&!new URLSearchParams(location.search).has('code')&&location.hash==='#konto'){history.replaceState(null,'',location.pathname+location.search);account()}
const groups={'Getränke':['Softdrinks','Getränke','Wasser','Eistee & Säfte','Kaffee & Tee','Alkoholfreies Bier'],'Snacks':['Chips','Pringles Chips','Salzige Snacks','Kerne, Nüsse & Co.','Snacks'],'Süßes':['Schokolade','Haribo & Co.','Kaugummi','Kekse & Gebäck','Bonbons & Kaugummi'],'Eis':['Eis'],'Vorräte':['Lebensmittel','Haushalt','Fertiggerichte'],'Bier & Spirituosen':[],'Tabak & Zubehör':['IQOS','Zigaretten','Tabak','Raucherwaren'],'Vapes & Pods':[],'Energy':['Red Bull','Energy Drinks'],'Weitere':[]};
const groupNames=['Getränke','Energy','Snacks','Süßes','Eis','Vorräte','Bier & Spirituosen','Tabak & Zubehör','Vapes & Pods','Weitere'];
const norm=s=>s.toLowerCase().replaceAll('ß','ss').normalize('NFD').replace(/[^a-z0-9]/g,''),qty=p=>'<div class="qty">'+(cart[p.id]?'<button aria-label="Weniger" data-step="-1" data-id="'+p.id+'">−</button>'+cart[p.id]:'')+'<button class="gold" aria-label="'+esc(p.title)+' hinzufügen" data-step="1" data-id="'+p.id+'">+</button></div>',chosen=()=>products.filter(p=>cart[p.id]),sum=()=>chosen().reduce((s,p)=>s+p.cents*cart[p.id],0);
const saved=new Set(JSON.parse(localStorage.eckSaved||'[]'));
const photoIndex={"1":"Oettinger Mixed Bier/Cola|0,5l","2":"Oettinger Radler|0,5l","3":"Paderborner Export 0,5 l Flasche|0,5l","4":"Paderborner Pilsener 0,5 l Flasche|0,5l","5":"Salitos Mojito Flav. Beer 0,33 l|0,33l","6":"Salitos Pink Flav. Beer 0,33 l|0,33l","7":"Salitos Original 0,33 l Flasche|0,33l","8":"Veltins V+ Lemon 0,33 l|0,33l","9":"Veltins V+ Curuba 0,33 l|0,33l","10":"Veltins V+ Energy 0,33 l|0,33l","11":"Tyskie Pils Flasche 0,5 l|0,5l","12":"Veltins Pilsener Flasche 0,5 l|0,5l","13":"Veltins V+ Berry-x 0,33 l|0,33l","14":"Gösser NaturRadler 0,5 l Flasche vol. 2%|0,5l","15":"Heineken 0,4 l Flasche vol. 5%|0,4l","16":"Heineken 0,5 l Dose vol. 5%|0,5l","17":"Krombacher Pils 0,5 l|0,5l","18":"Beck's Gold 0,5 l|0,5l","19":"Beck’s Pils 0,5 l|0,5l","20":"Corona Extra 0,355 l|0,36l","21":"Desperados Original 0,33 l Flasche vol. 5,9%|0,33l","22":"Salitos Blue Flav. Beer 0,33 l|0,33l","23":"Salitos, Original 0,33 l|","24":"Paderborner Pilsener 0,5 l Dose (Alu)|0,5l","25":"MiXery Iced blue 0,50 l DS|0,5l","26":"MiXery Iced Yellow 0,50 l DS|0,5l","27":"Tuborg Pilsener Ds.0,5 l|0,5l","28":"Tyskie Pils Dose 0,5 l|0,5l","29":"Veltins Pilsener Dose 0,5 l|0,5l","30":"Veltins V+ Energy 0,5 l Dose|0,5l","31":"Veltins V+ Lemon 0,5 l Dose|0,5l","32":"Warsteiner Pilsener 0,5 l Dose|0,5l","33":"Veltins V+ Berry-X 0,5 l Dose|0,5l","34":"Gösser NaturRadler 0,5 l Dose vol. 2%|0,5l","35":"Krombacher Pils 0,5 l Dose|0,5l","36":"Krombacher Pils A-frei 0,5 l Dose|0,5l","37":"Krombacher Radler 0,5 l Dose|0,5l","38":"MiXery Bier X Cola 0,50 l DS|0,5l","39":"Beck’s Dose 0,5 l|0,5l","40":"Brinkhoffs No1 Ds 0,50|0,5l","41":"Carlsberg Elephant DS 0,50|0,5l","42":"Carlsberg Eleph Ex Str 0,50 l DS|0,5l","43":"Desperados Original 0,5 l Dose vol. 5,9%|0,5l","44":"Jim Beam Black Cherry 0,33 l|0,33l","45":"Jim Beam White & Cola 10% 0,33 l|0,33l","46":"Jack Daniel's & Coke Zero 0,33 l|0,33l","47":"Gentleman Jack & Coca-Cola .330 l|0,33l","48":"Wodka Gorbatschow & Lemon 0,33 l|0,33l","49":"Jack Daniel’s & Berry 330 ml|0,33l","50":"Jack Daniel’s Lynchburg Lemonade 330 ml|0,33l","51":"Jack Daniel’s & Cola 330 ml|0,33l","52":"Bacardi & Coca Cola 10% 0,33 l Dose|0,33l","53":"Captain Morgan Original Spiced Gold & Cola 0,25 l Dosen Einweg|0,25l","54":"Gorbatschow & Maracuja 0,33 l|0,33l","55":"Three Sixty Vodka Dark Berry 0,33 l|0,33l","56":"Three Sixty Maracuja 10% 0,33|0,33l","57":"Smirnoff Ice Black Guarana 0,25 l|0,25l","58":"Smirnoff Ice 0,25 l 10% Dose|0,25l","59":"Lipton Ice Tea Pfirsich 0,33 l|0,33l","60":"Mezzo Mix Dose 0,33 l|0,33l","61":"Mezzo Mix Orange 0,5 l|0,5l","62":"Mezzo Mix Orange 1 l|1,0l","63":"Moloko Citrus & Elderflower 250 ml|0,25l","64":"Pepsi 0,33 l|0,33l","65":"Pepsi 0,5 l|","66":"Rauch Eistee Berries 330 ml|0,33l","67":"Rauch Eistee Lemon 330 ml|0,33l","68":"Sprite Zitrone-Limette Dose 0,33 l|0,33l","69":"Sprite Zitrone-Limette 0,5 l|0,5l","70":"Sprite Zitrone-Limette 1 l|1,0l","71":"Uludag Gazoz 0,33 l|0,33l","72":"Uludag Gazoz 0,5 l|0,5l","73":"Uludag Orange 0,33 l|0,33l","74":"Fanta Cassis Dose 0,33 l|0,33l","75":"Fanta Exotic 2 Dose 0,33 l|0,33l","76":"Fanta Lemon & Elderflower Dose 0,33 l|0,33l","77":"Fanta Lemon Dose 0,33 l|0,33l","78":"Fanta Mango Dragonfruit Dose 0,33 l|0,33l","79":"Fanta Orange Dose 0,33 l|0,33l","80":"Fanta Orange 0,5 l|0,5l","81":"Fanta Orange 1 l|1,0l","82":"Coca-Cola Light 0,5 l|0,5l","83":"Coca-Cola Vanilla Dose 0,33 l|0,33l","84":"Coca-Cola Original Taste Dose 0,33 l|0,33l","85":"Coca-Cola Original Taste Dose 0,5 l|0,5l","86":"Coca-Cola Original Taste 1 l|1,0l","87":"Coca-Cola Zero Sugar Dose 0,33 l|0,33l","88":"Coca-Cola Zero Sugar 0,5 l|0,5l","89":"Coca-Cola Zero Sugar 1 l|1,0l","90":"Coca-Cola Vanilla 0,5 l|0,5l","91":"Lift Apfelschorle 0,5 l|0,5l","92":"Lift Apfelschorle 1 l|1,0l","93":"Coca-Cola Vanilla 1 l|1,0l","94":"Fanta Ohne Zucker Orange 1 l|1,0l","95":"Coca-Cola Cherry 0,5 l|0,5l","96":"Tymbark Kiwi 0,25 l|0,25l","97":"Tymbark Mango 0,25 l|0,25l","98":"Powerade Golden Mango 0,5 l|0,5l","99":"Tymbark Getränk Apfel-Kirsche 0,25 l|0,25l","100":"Aloe vera king lychee 0,5 l|0,5l","101":"Powerade Wild Cherry 0,5 l|0,5l","102":"Powerade Mountain Blast 0,5 l|0,5l","103":"Powerade Sports Zero Mountainblast 0,5 l|0,5l","104":"Aloe Vera King Ananas 0,5 l|0,5l","105":"Aloe Vera King Original 0,5 l|0,5l","106":"Aloe Vera King Kiwi 0,5 l|0,5l","107":"Aloe vera King Mango 0,5 l|0,5l","108":"Aloe Vera King Blueberry 0,5 l|0,5l","109":"Aloe vera King Granatapfel 0,5 l|0,5l","110":"Aloe vera King Peach 0,5 l|0,5l","111":"hot blood Apfel Schorle Dose 0,33 l|0,33l","112":"Hot Blood Eistee Pfirsich 0,33 l|0,33l","113":"Hot Blood Ice Tea Zitrone 0,33 l|0,33l","114":"Hot Blood Eistee Watermelon 0,33 l|0,33l","115":"Hot Blood Lemonaid Tropical 0,33 l|0,33l","116":"Hot Blood Energy Ice Tea Waldfrucht 0,33 l|0,33l","117":"Lipton Ice Tea Sparkling Pfirsich 0,33 l|0,33l","118":"Lipton Ice Tea Sparkling Zitrone 0,33 l|0,33l","119":"Mogu Mogu Limonade Litschi|0,32l","120":"Mogu Mogu Limonade Melonen|0,32l","121":"Mogu Mogu Limonade mit Passionsfruitgeschmack|0,32l","122":"Mogu Mogu Limonade Johannisbeeren|0,32l","123":"Pfanner Eistee Zitrone 2,0 l Tetra|2,0l","124":"Pfanner Eistee Waldbeere 2,0 l Tetra|2,0l","125":"Pfanner Eistee Wildkirsche 2,0 l Tetra|2,0l","126":"Rauch Eistee Peach 330 ml|0,33l","127":"Pfanner Eistee Pfirsich 2,0 l Tetra|2,0l","128":"Pfanner Eistee Wassermelone 2,0 l|2,0l","129":"Durstlöscher Eistee Pfirsisch 0,5 l|0,5l","130":"Durstlöscher Eistee Wassermelone 0,5 l|0,5l","131":"Durstlöscher Eistee Zitrone 0,5 l|0,5l","132":"Durstlöscher Multivitamin 0,5 l|0,5l","133":"Active Eistee Pfirsich 0,75|0,75l","134":"1,00 Hohes C Multivitamin Rot|1,0l","135":"1,0 l Elo AL Apfelsaft klar|1,0l","136":"1,0 l Elo AL Kirsch-Bananen-Nektar|1,0l","137":"1,0 l Elo AL Mango-Maracuja-Nektar|1,0l","138":"Albi Mehrfruchtsaft+Eisen 1,0 l|1,0l","139":"Christ. Multi-Vitamin 0,5 l|0,5l","140":"Durstlösche Granatapfel Zitrone 0,5 l|0,5l","141":"Durstlöscher Eistee Mango 0,5 l|0,5l","142":"Red Bull SF Lilac Edition|0,25l","143":"Red Bull Peach Edition White Peach|0,25l","144":"Red Bull Sugarfree Dose 250 ml|0,25l","145":"Red Bull Green Edition Kaktusfrucht 250 ml|0,25l","146":"Red Bull Apricot Edition 250 ml|0,25l","147":"Red Bull The Cherry Edition Sugarfree – Kirsche & Sakura|0,25l","148":"Red Bull Blue Edition|0,25l","149":"Red Bull Peach Edition SF|0,25l","150":"Red Bull SF Pink Edition Can 250 ml|0,25l","151":"Red Bull White Edition Kokos-Blaubeere 250 ml|0,25l","152":"Red Bull Sea Blue Edition Juneberry 250 ml|0,25l","153":"Red Bull Energy Drink 250 ml|0,25l","154":"Red Bull Zero 250 ml|0,25l","155":"Red Bull Winter Edition Fuji-Apfel & Ingwer 250 ml|0,25l","156":"Red Bull Pistachio & Berries 250 ml|0,25l","157":"Red Bull sugarfree Pistachio & Berries 250 ml|0,25l","158":"Red Bull Sugarfree Sudachi-Lime 250 ml|0,25l","159":"Red Bull Sudachi Lime 250 ml|0,25l","160":"Rockstar Original 0,5 l|0,5l","161":"Rockstar Punched Guave|0,5l","162":"Rockstar Super Sours Blue Raspberry|0,5l","163":"Rockstar Super Sours Green Apple|0,5l","164":"Rockstar Blueberry Pomegranate Acai|0,5l","165":"Rockstar Energy Drink Wassermelone Kiwi Zero 0,5 l|","166":"Monster Energy Zero Sugar Dose 0,5 l|0,5l","167":"Monster Energy Top Speed Zero Sugar Dose 0,5 l|0,5l","168":"Booster Original Energydrinks 1,5 l|","169":"ACT!ON Regular 1,5 l|1,5l","170":"Monster Energy Assault Dose 0,5 l|0,5l","171":"Monster Energy Pipeline Punch Dose 0,5 l|0,5l","172":"Monster Energy Ultra Dose 0,5 l|0,5l","173":"Monster Energy Mango Loco 0,5 l|0,5l","174":"Hot Blood Energy Drink Pfirsich 250 ml|0,25l","175":"Action Energy Regular 250 ml|","176":"Hot Blood Energy Drink 250 ml|0,25l","177":"Action Energy Green Apple 250 ml|","178":"Golden Eagle Energydrinks 0,25 l|0,25l","179":"Action Energy Purple 250 ml|","180":"effect Grape Mint 0,33 l Dose|0,33l","181":"effect 0,33 l Dose|0,33l","182":"effect Black Acai 0,33 l Dose|0,33l","183":"effect Habibi Berry 0,33 l|0,33l","184":"effect Coconut Blueb 0,33 l Dose|0,33l","185":"Active Fresh Kirsch Zitrone 0,75|0,75l","186":"Active O2 Lemon 0,75|0,75l","187":"Active O2 Cherry 0,75|0,75l","188":"Active O2 Apfel Kiwi 0,75|0,75l","189":"Salvus Mineralwasser Classic 0,5 l|","190":"Salvus Stilles Wasser 0,5 l|","191":"Erikli Quellwasser 0,5 l|","192":"Volvic Natürliches Mineralwasser 1,5 l|1,5l","193":"Salvus Stilles Wasser Naturell 1,5 l|","194":"Salvus Classic Wasser 1,5 l|","195":"Pinar Geröstete Mandeln mit Salz 70 g|70,0g","196":"Pinar Gesalzene gemischte geröstete Nüsse 70 g|70,0g","197":"Pinar Sonnenblumenkernen extra gesalzene 225 g|70,0g","198":"Pinar Sonnenblumenkerne extra gesalzene 120 g|120,0g","199":"Pinar Sonnenblumenkerne ohne Salz 180 g|180,0g","200":"Pin Dakota Sonnenblumenkerne 200 g|200,0g","201":"Pinar Sonnenblumenkerne extra gesalzene 180 g|180,0g","202":"Pinar Cashew geröstet gesalzen 70 g|70,0g","203":"Pinar Geröstete gesalzene Pistazien 70 g|70,0g","204":"Erdnüsse Geröstet & Gesalzen 200 g|200,0g","205":"Pinar Sonnenblumenkerne salzig 225 g|","206":"Pinar Sonnenblumenkerne salzig 120 g|","207":"Pinar Kürbiskerne 100 g|","208":"NicNac's Original 110 g|110,0g","209":"NicNac's BBQ 110 g|110,0g","210":"Lay´s Sour Cream & Onion 150 g|150,0g","211":"Lays KFC Chicken 150 g|150,0g","212":"Lay's Subway Teriyaki 150 g|150,0g","213":"Crunchips Paprika 150 g|150,0g","214":"Pom-Bär Original 75 g|75,0g","215":"Tortillas Wild Paprika 110 g|110,0g","216":"Takis Maischips Blue Heat 100 g|100,0g","217":"Chipsfrisch Currywurst 150 g|150,0g","218":"Lay's Bugles Paprika 75 g|75,0g","219":"Lay´s Gesalzen 150 g|150,0g","220":"Lay's Red Paprika 150 g|150,0g","221":"Lay´s Salt & Vinegar 150 g|150,0g","222":"Tortillas Hot Chili 110 g|110,0g","223":"Tortillas Nacho Cheese 110 g|110,0g","224":"Lay's Bugles Nacho Cheese 95 g|95,0g","225":"Crunchips Western Style 150 g|150,0g","226":"Dip! Hot Cheese 200 ml|0,2l","227":"Dip! Hot Salsa 200 ml|0,2l","228":"funny-frisch Chipsfrisch Chili Cheese Fries Style 150 g|150,0g","229":"Funny-frisch Chipsfrisch ungarisch 175 g|175,0g","230":"Tortillas Mexican BBQ Style 110 g|","231":"Pringles HOT & Spicy 165 g|165,0g","232":"Pringles Sour Cream & Onion 40 g|40,0g","233":"Pringles Hot & Spicy 40 g|40,0g","234":"Pringles Classic Paprika 185 g|185,0g","235":"Pringles Original 185 g|185,0g","236":"Pringles Barbecue BBQ 185 g|185,0g","237":"Pringles Sour Cream & Onion 185 g|185,0g","238":"Pringles Mystery CGN 165 g|165,0g","239":"Pringles Italian Pesto ITP 165 g|165,0g","240":"Pringles Mexican Spicy Salsa MSS 165 g|165,0g","241":"Pringles Sweet Paprika 185 g|185,0g","242":"Pringles HOT Smokin' BBQ Ribs 160 g|160,0g","243":"Pringles Original 40 g|40,0g","244":"Haribo Goldbären 175 g|175,0g","245":"kinder Schoko-Bons 225 g|225,0g","246":"Haribo Berries 175 g|175,0g","247":"Haribo Quaxi 175 g|175,0g","248":"Rote Früchte Mini-Ringe 150 g|150,0g","249":"Apfelringe 150 g|150,0g","250":"Haribo Pfirsiche 175 g|175,0g","251":"Haribo Lakritz Parade 175 g|175,0g","252":"Haribo Happy-Cola 175 g|175,0g","253":"Katjes Sheroes Mix 210 g|210,0g","254":"Haribo Saft Goldbären 160 g|160,0g","255":"Haribo Wassermelonen 160 g|160,0g","256":"Haribo Pasta Frutta Sauer 160 g|160,0g","257":"Haribo Super Gurken 175 g|175,0g","258":"Haribo Beerentraum 160 g|160,0g","259":"Haribo Happy-Cola Sauer 175 g|175,0g","260":"Haribo Goldbären Die Sauren 160 g|160,0g","261":"Katjes Pop Mix 210 g|","262":"Katjes Red List Edition 210 g|","263":"Katjes Yoghurt-Gums 210 g|210,0g","264":"Katjes Wunderland Pink 210 g|210,0g","265":"Katjes Sauer Yoghurt Gums 210 g|210,0g","266":"Haribo Schlümpfe 175 g|175,0g","267":"Rich Ketchup 0,5 l|0,5l","268":"Le Gusto Jodiertes Speisesalz 500 g|500,0g","269":"Zucker - Diadem - 1000 g|1.000,0g","270":"Buldak CUP Ramen Original 70 g|70,0g","271":"BAR. Classic Fusilli No. 98 500 g|500,0g","272":"BRH AlpenSalz Paket 500 g|500,0g","273":"Belbake Weizenmehl Type 405 1000 g|1.000,0g","274":"Jacobs Löslicher Kaffee Gold 200 g|200,0g","275":"Hot Blood Coffee Latte 0,25 l|0,25l","276":"Hochwald Eiskaffee 250 ml|0,25l","277":"Extra Professional Fresh Melon Mint 10 Dragees|","278":"Extra Professional Fresh Spearmint 10 Dragees|","279":"Extra Professional Fresh Strong Mint 10 Dragees|","280":"Extra Professional White 10 Dragees|","281":"Extra Professional White Bubblemint 10 Dragees|","282":"Extra Professional White Citrus Dragee 14 g|14,0g","283":"Extra Professional White Himbeere Granatapfel 10 Dragees|","284":"Extra Professional White Dose 50 Dragees|","285":"Fisherman's Friend Mint 25 g|25,0g","286":"Mentos Fruit Kau-Bonbon 38 g|38,0g","287":"Mentos Mint 38 g|38,0g","288":"Airwaves Menthol Eucalyptus 10 Dragees|","289":"Airwaves Strong 10 Dragees|","290":"Extra Refreshers Strawberry Lemon 8 Stück|","291":"Extra Refreshers Dose Strawberry Lemon 35 Stück|","292":"Airwaves Cherry Menthol 10 Dragees|","293":"Airwaves Cool Cassis 10 Dragees|","294":"Airwaves Lime & Ginger 12 Dragees|","295":"Extra Professional Fresh Dose Strong Mint 50 Dragees|","296":"Extra Professional Fresh Erdbeere 10 Dragees|","297":"Chupa Chups Big Babol Tutti Frutti 27,6 g|27,6g","298":"Extra Refreshers Dose Tropical 35 Stück|","299":"Extra Refreshers Tropical 8 Stück|","300":"Hubba Bubba Apfel 5 Stück|","301":"Ugly Mouth Thekendisplay|15,0g","302":"Extra Professional Mints Dose Classic Mint 70 Dragees|","303":"Extra Refreshers Dose Bubblemint 35 Stück|","304":"LU Tuc Paprika 100 g|100,0g","305":"BiFi Roll Hot (45 g)|45,0g","306":"Tuc Sour Cream Onion 100 g|100,0g","307":"Tuc Cracker Original 100 g|100,0g","308":"Bifi Roll XXL 70 g|70,0g","309":"Bifi Original 20 g|","310":"Bifi Ranger – Beef, Beans & Bacon, 60 g.|","311":"Bifi Carazza Pizza-Snack 40 g|40,0g","312":"Milka Alpenmilch 90 g|90,0g","313":"M&M’S Chocolate 45 g|45,0g","314":"M&M’S Peanut 45 g|45,0g","315":"Oreo Golden 154 g|154,0g","316":"Mondelez Oreo Kekse 154 g|154,0g","317":"Snickers Riegel 2Pack 80 g|80,0g","318":"Snickers Duo Creamy Peanut Butter 2x18,25 g|36,5g","319":"Snickers Riegel 50 g|50,0g","320":"Toffifee 1x15er|125,0g","321":"Twix Doppelriegel 50 g|50,0g","322":"Unique Sweet Delights Mallow Pie Kokos 184 g|184,0g","323":"kinder Joy 1er 20 g|20,0g","324":"Kitkat 41,5 g|41,5g","325":"Knoppers Nussriegel 1x1er|40,0g","326":"M&M’S Crispy 36 g|36,0g","327":"7 Days Croissant mit Kakaocremefüllung 60 g|60,0g","328":"Balisto Riegel Yoberry 37 g|37,0g","329":"Balisto Riegel Korn 37 g|37,0g","330":"Bounty Riegel 57 g|57,0g","331":"7 Daya Croissant mit Cherry Cremefüllung 60 g|60,0g","332":"Mars Schokoriegel 51 g|51,0g","333":"Mars 2er-Pack 70 g (2 × 35 g)|70,0g","334":"kinder Überraschung Klassik-Ei 1er 20 g|20,0g","335":"kinder Riegel 10er 210 g|210,0g","336":"duplo White 10er 182 g|182,0g","337":"kinder bueno 6er 129 g|129,0g","338":"Kinder Bueno White 117 g (6 Riegel)|","339":"Yum Yum Instant Nudeln mit Huhngeschmack 60 g|60,0g","340":"Yum yum Instant Nudeln mit Garnelengeschmack 60 g|60,0g","341":"Buldak CUP Ramen Carbonara 80 g|80,0g","342":"Buldak Ramen Cheese 140 g|140,0g","343":"Buldak CUP Ramen Cheese 70 g|70,0g","344":"Buldak Ramen Original 140 g|140,0g","345":"Buldak Ramen Carbonara 130 g|130,0g","346":"Buldak Cup gebratene Ramen 70 g|","347":"Milka Oreo White 100 g|100,0g","348":"Milka Zartherb 90 g|90,0g","349":"Milka Tuc 87 g|87,0g","350":"Milka Luflée Alpenmilch 90 g|90,0g","351":"Milka Oreo 100 g|100,0g","352":"Milka Erdbeer 100 g|100,0g","353":"Milka Joghurt 100 g|100,0g","354":"Milka Biscoff 90 g|90,0g","355":"Milka Noisette 90 g|90,0g","356":"K.Schokolade 100 g+25|125,0g","357":"Yogurette 8er+2 125 g|125,0g","358":"Ferrero Rocher Original Haselnuss 90 g|90,0g","359":"Ferrero Rocher 70% Kakao Haselnuss 90 g|90,0g","360":"Raffaello Tafel Kokos & Mango 90 g|90,0g","361":"Raffaello Kokos & Mandelcreme 90 g|","362":"Schogetten Crunchy Peanut Butter|100,0g","363":"Schog. Black&White 1x100 g|100,0g","364":"Schogetten Edel-Zartbitter 1x100 g|100,0g","365":"Schogetten Weiße Schokolade 1x100 g|100,0g","366":"Schog. Stracciatella 100 g|100,0g","367":"GIZEH Feinfilter 100|","368":"GIZEH Black Filter Tips Slim 35|","369":"GIZEH Black King Size Slim 34 Blatt|","370":"Gizeh Joint Tube 15 g|15,0g","371":"GIZEH Black King Size Slim + Tips|","372":"GIZEH Black Papers King Site Slim + Active Filter 15 g|15,0g","373":"GIZEH Original 50 Blättchen|","374":"GIZEH Pink Active Filter 6mm|","375":"GIZEH Black Queen Size + Tips|","376":"GIZEH Pink King Size Slim Papers 5,0 g|5,0g","377":"GIZEH Black Rolls Slim + Tips|","378":"GIZEH Black Rolls Slim 1x 5m|","379":"Gizeh ProCell Active Filter Black 60Stk.|20,0g","380":"GIZEH Black XL Slim Filter 100 St.|","381":"Gizeh ProCell Active Filter Green 60Stk.|20,0g","382":"GIZEH Brown Active Filter 6mm 50er|","383":"GIZEH Slim Filter 120 Stück|","384":"GIZEH Brown Cones + Tip|","385":"GIZEH Brown King Size Slim + Tips|","386":"Clipper Printed or Soft Touch|","387":"GIZEH Pink Active Filter 6mm 50er|","388":"GIZEH All Pink King Size Slim+Tips|","389":"GIZEH Active Filter 8mm 10er|","390":"GIZEH Black Active Filter 6mm|","391":"GIZEH Extra Fine Magnet 100 Blatt|","392":"GIZEH Black Filter Tips Regular 35|","393":"GIZEH Special Magnet|","394":"GIZEH Fine Magnet 100 Blatt|","395":"Gizeh Black King Size Cones 3er 15 g|15,0g","396":"GIZEH Slim Filter Menthol 120 Stück|","397":"GIZEH Unbleached KingSize Slim+Tips|","398":"Marie|","399":"OCB Activ’Tips Slim 50 Stk.|","400":"OCB Schwarz Premium long slim 32 Bl|","401":"OCB Schwarz Prem. Slim + Tips|","402":"OCB Unbleached Slim Virgin + Tips|","403":"OCB Unbleached Virgin Paper Slim|","404":"Smoking - Deluxe - King Size Slim Papers 33 Stück 35 g|35,0g","405":"Smoking King Size Blättchen + Tips 33Stk 35 g|35,0g","406":"Flerbar M E-Shisha Cherry Cola 2 ml|","407":"Flerbar Watermelon Ice 2 ml|","408":"Flerbar Grape – Nikotinfrei|","409":"Flerbar Strawberry Ice 2 ml|","410":"Flerbar Grape 2 ml|","411":"Flerbar Peach Ice 2 ml|","412":"Flerbar Blueberry 2 ml|","413":"Flerbar Ice Mint 2 ml|","414":"Flerbar Cola Ice 2 ml|","415":"Flerbar Guava Ice 2 ml|","416":"Flerbar Pineapple Ice 2 ml|","417":"Flerbar Lychee Ice 2 ml|","418":"Flerbar Blue Razz 2 ml|","419":"Flerbar Pod Summer Fruit 2 × 2 ml|","420":"Flerbar Pod Lemon Mint 2 × 2 ml|","421":"Flerbar Pod Apple Ice 2 × 2 ml|","422":"Elfbar Elfa Pod Watermelon Mojito 20mg|","423":"Elfbar Elfa Pod Dragon Fruit Blackberry 20mg|","424":"Elfbar Elfliq Tropical Fruit Nikotinsalz 20mg 10 ml|0,01l","425":"Elfbar Elfliq Blackberry Lemon Nikotinsalz 20mg 10 ml|","426":"Elfbar Elfa Pod Mix Berries 20mg|","427":"Elfbar Elfa Pod Strawberry Raspberry 20mg|","428":"Elfbar Elfa Pod Peach Ice 20mg|100,0g","429":"Elfbar Elfa Pod Apple Peach 20mg|100,0g","430":"Elfbar Elfa Pod Blueberry 20mg|","431":"Elfbar Elfa Akku – Black|","432":"Elfbar Elfa Pod Cherry 20mg|","433":"Elfbar Elfliq Blueberry 10mg 10 ml|","434":"Elfbar Elfa Pod Grape Ice 20mg|","435":"Elfbar Elfa Pod Watermelon 20mg|","436":"Elfbar 800 Einweg Cherry 20mg|30,0g","437":"Elfbar 800 Einweg Frozen Berries 20mg|30,0g","438":"Elfbar 800 Einweg Pink Lemonade 20mg|30,0g","439":"Elfbar 800 Einweg Blueberry 20 mg|30,0g","440":"Elfbar 800 Einweg Lemon Lime 20mg|30,0g","442":"Elfbar 800 Apple Peach 2 ml|","443":"Vuse Go 1000 Watermelon Ice 20mg|","444":"Vuse Go 1000 Strawberry ice 20mg|","445":"Vuse Go 1000 Blueberry ice 20mg|","446":"Vuse pro one Blueberry ice Pods 20mg|","447":"Vuse Pro One Watermelon Ice Pods 20mg|","448":"Blu Pod Mint 18mg|","449":"Blu Pod Mango ice 18mg|","450":"Blu Pod Blueberry Ice 9mg|","451":"Blu Pod Cherry ice 18mg|","452":"Blu Pod Strawberry Ice 18mg|","453":"Blu Pod Watermelon ice 9mg|","454":"Blu Bar 1000 Watermelon Ice 18mg|","455":"Blu bar 1000 Blueberry Ice 18mg|","456":"Blu Bar 1000 Strawberry Ice 18mg|","457":"Blu bar 1000 Blueberry Sour Razz 18mg|","458":"Blu bar 1000 Apple Ice 18mg|","459":"Blu bar 1000 Berry Mix 18mg|","460":"Blu bar 1000 Kiwi Passionfruit 18mg|","461":"Blu bar 1000 Mint 18mg|","462":"Blu Bar 1000 Peach Ice 18mg|","463":"Blu bar Kit – 1 Device (ohne Liquidpod)|","464":"Blu Pod Kiwi Passionfruit 18mg|","465":"Jägermeister 0,04 l|0,04l","466":"Jägermeister 0,1 l|0,1l","467":"Jägermeister 0,35 l|0,35l","468":"Wodka Gorbatschow Taschenflasche 0,1 l|0,1l","469":"Zarewitsch Vodka 0,2 l|0,2l","470":"Primakov Vodka 0,1 l|0,1l","471":"Büchter Wodka Stepanoff 200 ml|0,2l","472":"Büchter Weinbrand 100 ml|0,1l","473":"Büchter Doppel-Weizenkorn 200 ml|0,2l","474":"Chantre 36%vol 0,10 l|0,1l","475":"Jägermeister 0,02 l|0,02l","477":"Braun Korn 0,2 l|0,2l","478":"Braun Weinbrand 0,2 l|0,2l","479":"Kleiner Feigling Tafla 0,1 l 20%|0,1l","480":"Le Patron Weißwein 1,0 l|1,0l","481":"Maybach Spätburgunder Rosé QbA tr.|0,75l","482":"Merlot Trocken Pays D’Oc IGP 0,75 l|0,75l","483":"Rotkäppchen 0,0% Weiss 0,75 l|0,75l","484":"Rotkaeppchen Halbtrocken 0,75 L|0,75l","485":"Vinetti Hugo 0,75 l|0,75l","486":"Vinetti Hugo Rose 0,75 l|0,75l","487":"Zonin Bardolino 0,75 l|0,75l","488":"Rotkaeppchen ROSÉ Trocken 0,75 L|0,75l","489":"Rotwild dt. Glühwein Weiss 0,75 l|0,75l","490":"Söhnlein Brillant Mild 0,75 l|0,75l","491":"Entrecote Merlot Cabernet Syrah 0,75 l|0,75l","492":"Light live 0,0% Sparkl. Rosé 0,75 l|0,75l","493":"Fürst von Metternich Chardonnay Tr.|0,75l","494":"Gracioso Hugo Green 0,75 l|0,75l","495":"Le Patron Rot 1,0 l|1,0l","496":"Blanchet Cabernet Sauvignon / Merlo|0,75l","497":"Bree Sauvignon Blanc Frankreich tr|0,75l","498":"Casal Garcia Vinho Verde 0,75 l|0,75l","499":"Doppio Passo Primitivo BIO|0,75l","500":"Doppio Passo Primitivo Puglia IGT|0,75l","501":"BacardÍ Spiced Rum 35% 0,70 l|0,7l","502":"Johnnie Walker Red 0,7 l|0,7l","503":"Dimple Golden Selection 0,7 l|0,7l","504":"Monkey Shoulder 0,7 l 40%|0,7l","505":"The Kraken Black Spiced Rum 0,7 l|0,7l","506":"Jameson Triple Distilled Irish Whiskey 0,7 l|0,75l","507":"0,70 l Bacardi RUM Carta Blanca|0,7l","508":"Gentleman Jack 0,7 l 40% Vol.|0,7l","509":"Jack Daniel´s Fire 0,7 l 35%|0,7l","510":"0,70 l Bacardi Razz|0,7l","511":"BacardÍ Carta Negra Rum 37,5% 0,70 l|0,7l","512":"0,70 Ballantine'S Finest|0,7l","513":"Johnnie Walker Black Label 0,7 l|0,7l","514":"Jim Beam Bourbon 0,7 l|0,7l","515":"Jack Daniel’s 0,7 l|0,7l","516":"Chivas Regal 12 Jahre 0,7 l|0,7l","517":"Grant’s Triple Wood Whisky 1,0 l|1,0l","518":"Bacardí Passionfruit 0,7 l|0,7l","519":"Drambuie SC.WH.LIQ. 0,7 L|0,7l","520":"Kaliskaya Wodka 0,7 l|0,7l","521":"Metaxa 7 Sterne 40% 0,7 l|0,7l","522":"Saure Kirsche Likör|","523":"Ouzo 12 0,7 l|0,7l","524":"Plomari Ouzo 0,7 L|0,7l","525":"Pott RUM 40% 0,7 l|0,7l","526":"Puschkin Vodka 37,5% 0,7 l|0,7l","527":"Three Sixty easy 0,7 L 20% Vol|0,7l","528":"Wodka Gorbatschow 37,5% 0,7|0,7l","529":"Wodka Gorbatschow Raspberry 37,5% 0,7 l|0,7l","530":"Yeni Raki 0,7 l|0,7l","531":"Zaranoff Vodka 0,7 l|0,7l","532":"Sierra Tequila Reposado|0,7l","533":"Skyy Vodka 0,7 l|0,7l","534":"Sierra Tequila Blanco 0,7 l|0,7l","535":"Three Sixty Vodka 37,5% 0,7 l|0,7l","536":"Bombay Sapphire Gin 40% 0,70 l|0,7l","537":"Braun Doppelkorn 0,7 l|0,7l","538":"Bulldog London Dry Gin 0,7 l|0,7l","539":"Captain Morgan Original Spiced Gold 0,7 l|0,7l","540":"Captain Morgan Original Spiced Gold Barrel bottle 1x1,5 l|1,5l","541":"Havana Club Especial 0,7 l|0,7l","542":"9 Mile Vodka 0,7 l|0,7l","543":"0,70 Absolut|0,7l","544":"Aperol 0,7 L 11 % Vol.|0,7l","545":"0,5 l Arktis Premium Vodka 40 %|0,5l","546":"Wodka Gorbatschow Citron 0,7 l|0,7l","547":"Adelholzener Active O2 Iced Berry, 0,75 l|750 ml","548":"Adelholzener Active O2 Orange Lemon, 0,75 l|750 ml","550":"Durstlöscher Orange, 500 ml|500 ml","551":"Durstlöscher QuickVit Erfrischungsgetränk Apfel Orange Zitrone, 500 ml|500 ml","552":"Durstlöscher QuickVit Erfrischungsgetränk Banane-Kirsch, 500 ml|500 ml","553":"Capri Sun Multivitamin, 200 ml|200 ml","554":"Capri-Sun Monster Alarm, 200 ml|200 ml","555":"Capri-Sun Elfentrank, 200 ml|200 ml","556":"Capri-Sun Safari Fruits, 200 ml|200 ml","557":"Capri-Sun Orange, 200 ml|200 ml","558":"Tymbark Apfel-Wassermelone Getränk|","559":"Hohes C Multivitamin Saft, 1 l|1 l","560":"Pfanner Ice Tea Mango-Maracuja, 2 l|2 l","561":"Durstlöscher QuickVit Eistee Kaugummi-Geschmack, 500 ml|500 ml","562":"Rauch Eistee Zero Pfirsich, 330 ml|330 ml","563":"Hochwald Eiskaffee, 262 ml|262 ml","564":"Durstlöscher Cola-Geschmack, 500 ml|500 ml","565":"Durstlöscher Wassermelonen-Geschmack 500 ml|500 ml","566":"Durstlöscher Sauerkirsche-Zitrone, 500 ml|500 ml","567":"Capri-Sun Cola 0,2 l TP|200 ml","568":"Sprite Zero, 1 l|1 l","569":"Pepsi Zero Zucker, 500 ml|500 ml","570":"Red Bull Energy Drink Glacier Edition, 250 ml|250 ml","571":"Booster Virgin Berry, 330 ml|330 ml","572":"Booster Virgin Colada, 330 ml|330 ml","573":"Monster Energy Original, 500 ml|500 ml","574":"Booster Energy Drink, 330 ml|330 ml","575":"Uludağ Gazoz, 1 l|1 l","576":"Mogo Mogu Pfirsichdrink mit Nata de Coco, 320 ml|320 ml","578":"Oettinger Pilsner Original 5,0%, 500 ml|500 ml","579":"Salitos Ice Biermischgetränk, 330 ml|330 ml","580":"Salitos Mojito Biermischgetränk 5%, 500 ml|500 ml","581":"Salitos Ice Biermischgetränk, 500 ml|500 ml","582":"Veltins V+ Curuba Biermischgetränk 5,0% vol., 0,56 l|568 ml","583":"Gösser NaturRadler Bier, alkoholfrei, 500 ml|500 ml","584":"Vitamalz Das Original alkoholfrei, 330 ml|330 ml","585":"Martin Schongauer Grauer Burgunder Trocken Deutschland 12,5%, 0,75 l|750 ml","586":"Bree Chardonnay Weisswein Deutschland 12%, 0,75 l|750 ml","587":"Riunite Lambrusco Emilia Italien 7,5%, 0,75 l|750 ml","588":"Cavino Griechischer Rotwein Imiglikos Griechischer 11%, 0,75 l|750 ml","589":"Blanchet Rosé de France trocken Frankreich 12%, 0,75 l|750 ml","590":"Bree Pinot Noir Rosé Deutschland 10,5%, 0,75 l|750 ml","591":"Gracioso Hugo Blue Deutschland 6,9%, 0,75 l|750 ml","592":"Gracioso Hugo Limone Mischgetränk mit Limone Deutschland 6,9%, 0,75 l|750 ml","593":"Gracioso Hugo Black Pre-mixed Spirits Deutschland 6,9%, 0,75 l|750 ml","594":"Landskrone Weinbrand, 36%, 200 ml|200 ml","595":"Braun Doppelkorn Kornbrand, 38%, 200 ml|200 ml","596":"Büchter Gold Spirituosen 36%, 200 ml|200 ml","597":"Jack Daniel’s Old No. 7 Miniatur · Größe auf Anfrage · Preis auf Anfrage|50 ml","599":"Gorbatschow Wodka 37,5 %, 200 ml|200 ml","600":"Grant's Blended Scotch Whisky The Family Reserve, 40%, 1 l|1 l","601":"Nordbrand Nordhausen Pfefferminzlikör 18%, 0,7 l|700 ml","602":"Martini Rosso 15%, 0,75 l|750 ml","603":"Frangelico Haselnusslikör 20%, 0,7 l|700 ml","604":"Linie Aquavit Original Schnaps 41,5%, 0,7 l|700 ml","605":"Three Sixty Vodka Energy Premium Mix 10%, 330 ml|330 ml","606":"Ritter Sport Pfefferminz, 100 g|100 g","607":"Ritter Sport Joghurt, 100 g|100 g","608":"Ritter Sport Nugat, 100 g|100 g","609":"Ritter Sport Erdbeer Joghurt, 100 g|100 g","610":"Milka Schokolade Haselnuss, 90 g|90 g","611":"Milka Lu, 87 g|87 g","612":"Milka Schokoriegel Oreo, 37 g|37 g","613":"Twix White Schokoriegel, 46 g|46 g","614":"Milky Way Doppelriegel, 43 g|43 g","615":"Ferrero Duplo, 18 g|18 g","616":"Ferrero Rocher Knusprige Nuss-Pralinen-Spezialität, 250 g|250 g","617":"Ferrero Küsschen Schokoladen, 267 g|267 g","618":"Ferrero Hanuta Haselnuss-Schnitte, 44 g|44 g","619":"Milka Mini Stars White Choco, 185 g|185 g","620":"Milka Biscuits Choco mini Stars, 185 g|185 g","621":"Milka Cake & Choc, 175 g|175 g","622":"7 Days Croissant Double Vanille & Sauerkirsch, 60 g|60 g","623":"Haribo Bunte Tüte vegetarisch, 175 g|175 g","624":"Haribo Milchbären, 160 g|160 g","625":"Fisherman's Friend Cherry, 25 g|25 g","626":"DOK Kaugummi-Sticks, 44 g|44 g","627":"Wrigley's Extra Professional Fresh Minze 10 Stück, 14 g|14 g","628":"Wrigley's Extra Professional White Citrus, 50 Dragees|14 g","629":"Trinkola 24er Display (1 UK = 6 VE à 24Stk.)|70 ml","630":"Sour Potty Funny Candy, 19 g|19 g","631":"Sweet Flash Gummy Noodle Cup, 65 g|65 g","632":"Trolli Gummi Burger, 50 g|50 g","633":"Haribo Dunkle Tüte, 175 g|175 g","634":"Trolli Rote Früchte Mini-Ringe, 180 g|180 g","635":"Haribo Wild Berries, 200 g|","636":"Katjes Salzige Heringe 210 g|210 g","637":"Haribo Rainbow sauer, 160 g|160 g","638":"Trolli Milch Kuu, 150 g|150 g","639":"Fini Mini Roller Strawberry & Cream, 20 g|20 g","640":"Fini Zombie Candy+Gum|5 g","641":"Fini Wassermelonen Kaugummi, 5 g|5 g","642":"Pipapo Knax Milky Strawberry Überzogener Maissnack mit Erdbeergeschmack, 70 g|70 g","643":"Pipapo Knax Flama Roja AMO, 70 g|70 g","644":"Lorenz Crunchips Thai Sweet Chili Style, 130 g|130 g","645":"Lay's Bugles Nacho Cheese, 75 g|75 g","646":"Funny-Frisch Chipsfrisch Oriental, 150 g|150 g","647":"Pringles Ketchup, 185 g|185 g","648":"Pinar Kuruyemiş Sonnenblumenkerne mit Schale, 200 g|200 g","649":"Pinar Kuruyemiş Sonnenblumenkerne, 200 g|200 g","651":"Golden Touch Rich White Cheese Chips, 70 g|70 g","652":"Golden Touch Maisstangen mit Käse, 70 g|70 g","653":"Golden Touch Chips Rings Pizza, 70 g|70 g","654":"Magnum Yoghurt & Raspberry, 100 ml|100 ml","655":"Magnum Mandel, 110 ml|110 ml","656":"Magnum Classic, 120 ml|110 ml","657":"Langnese Volcanix, 80 ml|80 ml","658":"Magnum La Pistache Stick, 90 ml|90 ml","659":"Langnese Twister Monstaahh Sour, 70 ml|70 ml","660":"Solero Ice Cream Stick Exotic, 90 ml|90 ml","661":"Langnese Minecraft Eis am Stiel, 75 ml|75 ml","662":"Langnese Super Twister, 110 ml|110 ml","663":"Langnese Dracula Cola, 54 ml|54 ml","664":"Langnese Calippo Lemon Lime Eis, 105 ml|105 ml","665":"Langnese Calippo Cola, 100 ml|105 ml","666":"Oreo Ice Cream, 90 ml|90 ml","667":"Langnese Nogger Original, 70 g|94 ml","668":"Langnese Nogger Choc, 90 ml|90 ml","669":"Haribo Push‑Up, 85 ml|85 ml","670":"Langnese Riesenhappen, 140 ml|140 ml","671":"Nestlé Pirulo Watermelon, 67 g|73 ml","672":"Langnese Domino, 90 ml|90 ml","673":"Langnese Flutsch Finger, 65 ml|64 ml","674":"Langnese Konfekt das Zeitlose Original, 100 ml|100 ml","675":"Bussy Mix Kratz Drink Pfirsich, 200 ml|200 ml","676":"Bussy Kratz Drink Waldmeister, 200 ml|200 ml","677":"Bussy Kratze Drink, 200 ml|200 ml","678":"Bussy Kratz Drink Kirsche, 200 ml|200 ml","679":"Bussy Kratz Drink Zitrone, 200 ml|200 ml","680":"Langnese Cornetto Haselnuss, 125 ml|125 ml","681":"Langnese Cornetto Erdbeer, 125 ml|125 ml","682":"Langnese Cornetto Buttermelk Lemon, 125 ml|125 ml","683":"Bärenmarke Die haltbare Alpenmilch 3,5%, 1 l|1 l","684":"Bärenstarke Halbare Milch 1,5% Fett, 1 l|1 l","685":"Papa Joe's Original Mayonnaise Sonderedition, 500 ml|500 ml","686":"YumYum Shrimp, 70 g|70 g","687":"YumYum Cup Noodles Tasty Chicken, 70 g|70 g","688":"Samyang Buldak Habanero Lime Noodles 135 g|135 g","689":"Ferrero Nutella, 450 g|450 g","690":"Barilla Pasta Penne Rigate, 500 g|500 g","691":"Fire Lion Grillanzünder flüssig transparent, 1 l|1 l","692":"Elfbar ELFA Banana Pod 20 mg/ml, 2 Stück|4 ml","693":"VEO Violet Click Nikotinsticks, 20 Stück|","694":"Terea Sienna für Iqos Tabaksticks, 20 Stück|","695":"Terea Russet Tabaksticks für Iqos Iluma, 20 Stück|","696":"IQOS Terea Amber Tabaksticks, 20 Stück|","697":"Delia Classic Gold für Iqos Iluma Tabaksticks, 20 Stück|","698":"IQOS Terea Turquoise Tabaksticks, 20 Stück|","699":"Terea Yellow Green Tabaksticks für Iqos Iluma, 20 Stück|","700":"Tawa Red Zigaretten, 35 Stück|","701":"The King King Blue 100's Long Size Zigaretten, 20 Stück|","702":"The King Original Red Zigaretten, 20 Stück|","703":"Las Vegas Red Zigaretten, 20 Stück|","704":"Camel Blue BP 6XL Zigaretten, 54 Stück|","705":"Camel Yellow Zigaretten, 54 Stück|","706":"Parliament Night Blue Long Zigaretten, 20 Stück|","707":"Pall Mall Red Hercules Zigaretten, 60 Stück|","708":"Fair Play Gold (Hercules) Zigaretten, 60 Stück|","709":"Fair Play Red Hercules Zigaretten, 60 Stück|","710":"Marlboro Red 7XL Zigaretten, 55 Stück|","711":"Marlboro Gold 7XL Zigaretten, 55 Stück|","712":"Fair Play Red King Zigaretten, 41 Stück|","713":"Fair Play Red Super Zigaretten, 28 Stück|","714":"Fair Play Gold (Super) Zigaretten, 28 Stück|","715":"FairPlay Gold XXL Zigaretten, 22 Stück|","716":"L&M Blue Label XL Zigaretten, 24 Stück|","717":"L&M Blue Label Zigaretten, 38 Stück|","718":"L&M Blue Label Zigaretten, 57 Stück|","719":"L&M Red Label Zigaretten, 57 Stück|","720":"L&M Red Label Zigaretten, 38 Stück|","721":"L&M RED Label XL Zigaretten, 24 Stück|","722":"Lucky Strike Red Super Zigaretten, 28 Stück|","723":"Lucky Strike Red Giga Zigaretten, 22 Stück|","724":"Lucky Strike Authentic Blue Zigaretten, 28 Stück|","725":"Lucky Strike Authentic Zigaretten, 22 Stück|","726":"Lucky Strike Authentic Red Zigaretten, 22 Stück|","727":"Lucky Strike Authentic Red Super Zigaretten, 28 Stück|","728":"Gauloises Blondes Blau Zigaretten, 22 Stück|","729":"Gauloises Blondes Rot Zigaretten, 22 Stück|","730":"HB Classic Blend Giga Zigaretten, 22 Stück|","731":"Pall Mall Blue Zigaretten, 26 Stück|","732":"Pall Mall Blue Super Zigaretten, 30 Stück|","733":"Pall Mall Red Zigaretten, 26 Stück|","734":"Pall Mall Red Super Zigaretten, 30 Stück|","735":"Paramount Blue Zigaretten, 28 Stück|","736":"Paramount Red Zigaretten, 28 Stück|","737":"Marlboro MIX 2XL Zigaretten, 28 Stück|","738":"Marlboro Red 3XL Zigaretten, 34 Stück|","739":"Marlboro Red XL-Box Zigaretten, 28 Stück|","740":"Marlboro Red XL-Box Zigaretten, 22 Stück|","741":"Marlboro Gold 4XL Zigaretten, 34 Stück|","742":"Marlboro Gold 2XL-Box Zigaretten, 28 Stück|","743":"Marlboro Gold Zigaretten, 22 Stück|","744":"Marlboro Gold OP Box Zigaretten, 20 Stück|","745":"Lord Extra Giga Red Filter Zigaretten, 22 Stück|","746":"West Original Zigaretten, 20 Stück|","747":"West Red Original Zigaretten, 24 Stück|","748":"West Original Zigaretten, 50 Stück|","749":"West Silver Zigaretten, 24 Stück|","750":"West Silver Zigaretten, 50 Stück|","751":"Winston Blue XXL Filter Zigaretten, 28 Stück|","752":"Winston Blue 6XL Zigaretten, 60 Stück|","753":"Winston Black XXL Zigaretten, 24 Stück|","754":"Winston Black Zigaretten, 54 Stück|","755":"Winston Red Longs XXL Zigaretten, 28 Stück|","756":"Winston Red XXL Filter Zigaretten, 28 Stück|","757":"Winston Red Zigaretten, 41 Stück|","758":"Camel 100Er XXL Zigaretten, 30 Stück|","759":"Camel Blue XXL Zigaretten, 24 Stück|","760":"Camel Yellow XXL Zigaretten, 24 Stück|","761":"Vogue Bleue Zigaretten, 20 Stück|","762":"Vogue Lilas Zigaretten, 20 Stück|","763":"Davidoff Gold Zigaretten, 20 Stück|","764":"Davidoff Gold SL-Line Zigaretten, 20 Stück|","765":"Davidoff Classic Zigaretten, 20 Stück|","766":"American Spirit Original Blue L Zigaretten, 20 Stück|","767":"American Spirit Selected Red L Zigaretten, 20 Stück|","768":"R1 Blue Long Line Zigaretten, 20 Stück|","769":"R1 Blue Zigaretten, 20 Stück|","770":"John Player Special JPS Just Red Zigaretten, 20 Stück|","771":"JPS Just Blue Zigaretten, 20 Stück|","772":"JPS John Player Special Red Zigaretten, 20 Stück|","773":"John Player Special Red Zigaretten, 24 Stück|","774":"John Player Special Red Zigaretten, 35 Stück|","775":"John Player Special Red Zigaretten, 45 Stück|","776":"John Player Special Red Zigaretten, 60 Stück|","777":"American Spirit Blue Drehtabak, 30 g|","778":"L&M Red Label Zigaretten, 77 Stück|","779":"Winston Red 6XL Filter Zigaretten, 60 Stück|","780":"Gauloises Blondes Blau Zigaretten, 60 Stück|","781":"John Player Special Blue Zigaretten, 45 Stück|","782":"Davidoff Rosé SL-Line Zigaretten, 20 Stück|","783":"John Player Special JPS Slim Purple Zigaretten, 20 Stück|","784":"John Player Special JPS Slims Pink Zigaretten, 20 Stück|","785":"Gauloises Blondes Rot Zigaretten, 35 Stück|","786":"Marlboro Red Zigaretten, 77 Stück|","787":"Tawa Red BP 5XL Zigaretten, 50 Stück|","788":"Pueblo Classic Filter, 20 Stück|","789":"Gauloises Blondes Blau Zigaretten, 35 Stück|","790":"Marlboro Crafted Gold Zigaretten, 60 Stück|","791":"Paramount Blue Zigaretten, 60 Stück|","792":"Delia Classic Red Tabaksticks, 20 Stück|","793":"Delia Classic Green Tabaksticks, 20 Stück|","794":"Matrix Filter Orange mit Naturdeckblatt Zigarillos, 17 Stück|","795":"Break Blue FT Zigaretten, 17 Stück|22 g","796":"Break Original mit Filter Zigarillos, 17 Stück|","797":"American Spirit Yellow Pouch 30 g|30 g","798":"L&M Red Drehtabak Pouch, 30 g|30 g","799":"Javaanse Jongens Drehtabak Halfzware, 6 × 30 g|180 g","800":"Javaanse Jongens White Drehtabak, 30 g|30 g","801":"Fair Play Halfzware Drehtabak, 30 g|30 g","802":"Marlboro Premium Gold Drehtabak, 30 g|30 g","803":"Pueblo Blue Pouch, 30 g|30 g","804":"Pueblo Classic Pouch, 30 g|30 g","805":"Pueblo Pink Drehtabak, 30 g|30 g","806":"Rancho Half Zware Shag Drehtabak, 40 g|40 g","807":"Rancho Zware Shag Drehtabak, 40 g|40 g","808":"Rancho Blonde Shag Drehtabak, 40 g|40 g","809":"Marlboro Premium Red Drehtabak, 30 g|30 g","810":"Samson Original Blend Drehtabak, 30 g|30 g","811":"Red Bull Zware Shag Drehtabak, 40 g|40 g","812":"Lucky Strike USA Red Drehtabak, 30 g|30 g","813":"Van Nelle Halfzware Shag Drehtabak, 30 g|30 g","814":"Van Nelle Zware Drehtabak, 30 g|30 g","815":"Buffalo Black Drehtabak, 40 g|40 g","816":"Break Blue XXL Volumentabak, 85 g|85 g","817":"Break Blue Volumentabak, 55 g|55 g","818":"Break Original XXL Volumentabak Dose, 85 g|85 g","819":"Break Original Volumentabak, 55 g|55 g","820":"Paramount Volumentabak, 36 g|36 g","821":"L&M Red Volumentabak, 80 g|80 g","822":"L&M Blue Volumentabak, 41 g|41 g","823":"L&M Red Volumentabak, 39 g|39 g","824":"West Yellow Volumentabak, 40 g|40 g","825":"West Red Volumentabak, 36 g|36 g","826":"Marlboro Premium Red Drehtabak Dose, 145 g|145 g","827":"Marlboro Gold Tabak 70 g|70 g","828":"Marlboro Rot Premium Drehtabak, 70 g|70 g","829":"Matrix Tabakmischung: American Blend Drehtabak, 50 g|50 g","830":"JPS Red XL Volumentabak, 36 g|36 g","831":"Buffalo Red Drehtabak, 140 g|140 g","832":"Pueblo Blue Drehtabak, 100 g|100 g","833":"Camel Premium Tin-S Drehtabak, 58 g|58 g","834":"Fair Play American Blend XL Drehtabak, 36 g|36 g","835":"JPS XL Blue Volumentabak Dose, 36 g|36 g","836":"Benson & Hedges Red Tin-S Volumentabak, 38 g|38 g","837":"JPS Red XL Volumentabak Dose, 56 g|56 g","838":"Paramount Red Volume Tobacco Giga Box, 220 g|220 g","839":"Paramount Blue Volumentabak Giga Box, 220 g|220 g","840":"Winston Rot Drehtabak, 250 g|250 g","841":"Winston Blue Giant Box Volumentabak Dose, 155 g|155 g","842":"Winston Volume Red Giant Box, 155 g|155 g","843":"Winston Rot Mega Box Volumentabak Dose, 115 g|115 g","844":"Break Blue Bucket Drehtabak, 185 g|185 g","845":"L&M Red Volumentabak, 120 g|120 g","846":"Break Original Volumentabak, 185 g|185 g","847":"JPS Red XL Volumentabak, 130 g|130 g","848":"West Yellow Drehtabak, 105 g|105 g","849":"West Red Volumentabak, 110 g|110 g","850":"West Red Giga Box Volumentabak Dose, 160 g|160 g","851":"West Red Titan Box Volumentabak Dose, 265 g|265 g","852":"Break Original Red Volumentabak, 41 g|41 g","853":"Paramount Titan Box Volumentabak Dose, 315 g|315 g","854":"Paramount Volumentabak, 125 g|125 g","855":"Buffalo Blue Drehtabak Pouch, 40 g|40 g","856":"Fargo Rot Volumentabak, 30 g|30 g","857":"Pall Mall Roll Halfzware Drehtabak, 30 g|30 g","858":"The Turner Original Feinschnitttabak, 40 g|40 g","859":"John Player Special Red Drehtabak, 30 g|30 g","860":"Paramount Red Drehtabak, 30 g|30 g","861":"Al Fakher The Double Crunch Wasserpfeifentabak, 200 g|200 g","862":"Dannemann Moods Premium Filter Zigarillos, 20 Stück|","863":"Dannemann Moods Zigarillos ohne Filter, 5 Stück|","864":"Winston Volume Red Tabak 95 g|95 g","865":"Winston Blue Volumentabak, 95 g|95 g","866":"West Yellow Volumentabak, 145 g|145 g","867":"Pöschl Gletscherprise Snuff Schnupftabak 10 g|10 g","868":"Clipper Classic Large Feuerzeug|","869":"Tobaliq Feuerzeug, 1 Stück|","870":"Gizeh Hemp Grinder 55 mm, 1 Stück|","871":"GIZEH Plastic Grinder MIX 60mm, 1 Stück|20 g","872":"Gizeh Stopfgerät Silver Tip Boy, 1 Stück|76 g","873":"Gizeh Special Tip Duo Stopfer, 102 g, 1 Stück|102 g","874":"Gizeh ProCell Active Filter Black 6 mm, 60 Stück|","875":"Gizeh Active Filter ProCell Pink, 60 Stück|","876":"Gizeh Black Active Filter 8mm, 50 Stück|","877":"Purize Regular Size 9mm Aktivkohlefilter Pink, 50 Stück|","878":"Purize Aktivkohlefilter Regular 9 mm weiß, 50 Stück|","879":"Purize Regular Size Aktivkohlefilter Lilac 9 mm, 50 Stück|","880":"Gizeh Vario Stopfer, 1 Stück|154 g","881":"Gizeh Brown King Size, Slim Filter Tips, 34 Stück|18 g","882":"Gizeh All Pink King Size Slim Papier + Tips, 34 Stück|18 g","883":"Gizeh Black Special, 100 Stück|12 g","884":"Gizeh Zigarettenpapier Blau Special, 50 Stück|","885":"Gizeh Black King Size XL + Tips, 34 Stück|","886":"Gizeh Black King Size XL Drehblättchen, 34 Stück|","887":"Smoking RED King Size 33BLATT + Tips, 1 Stück|7 g","888":"Smoking Brown Slim Aktivkohle Filter, 30 Stück|","889":"West Special Filterhülsen Rot, 250 Stück|87 g","890":"L&M Red Label Tubes Extra, 250 Stück|95 g","891":"West Yellow Special Size Filterhülsen, 250 Stück|","892":"Marlboro Red Extra Zigarettenhülsen, 250 Stück|95 g","893":"Marlboro Gold Extra Zigarettenhülsen, 250 Stück|95 g","894":"Gizeh Full Flavor Extra Filterhülsen, 200 Stück|","895":"West Red Filterhülsen, 200 Stück|","896":"Gizeh Menthol Zigarettenhülsen, 200 Stück|","897":"West Yellow Zigarettenhülsen, 200 Stück|","898":"Smoking Thinnest Double Window Papier, 120 Stück|","899":"Winston Classic Filterhülsen, 200 Stück|","900":"Buffalo Special Stick Size Filterhülsen, 200 Stück|","901":"L & M Red Zigaretten, 200 Stück|68 g","902":"Camel Zigarettenhülsen, 200 Stück|","903":"JPS Red Zigarettenhülsen, 200 Stück|","904":"Marlboro Red King Size Hülsen, 200 Stück|","905":"Marlboro Filterhülsen Gold, 200 Stück|68 g","906":"7 Days Croissant Kakao 75 g|75 g"};
function photo(p){return (photoIndex[p.id]===p.title+'|'+p.details||photoIndex[p.id]===pretty(p.title)+'|'+p.details)?'/assets/p/'+p.id+'.svg':''}
function thumb(p){return photo(p)?'<img class="mini" loading="lazy" src="'+photo(p)+'" alt="">':''}
function symbol(p){
 const image=photo(p);
 return (image?'<button type="button" class="packshot" data-zoom="'+p.id+'" aria-label="Foto vergrößern für '+esc(p.title)+'"><img loading="lazy" decoding="async" src="'+image+'" alt="'+esc(p.title)+'"></button>':'<div class="noPhoto">Kein Foto verfügbar</div>')+'<button class="fav" data-save="'+p.id+'" aria-label="Favorit für '+esc(p.title)+'" aria-pressed="'+saved.has(p.id)+'"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z"/></svg></button>'
}
document.addEventListener('click',e=>{
 const id=e.target.closest?.('[data-zoom]')?.dataset.zoom;if(!id)return;
 const p=products.find(x=>x.id===Number(id));if(!p||!photo(p))return;
 show(p.title,'<img class="bigShot" alt="'+esc(p.title)+'" src="'+photo(p)+'"><p class="muted">'+esc(p.unit)+'</p><strong>'+(p.ask?'Preis auf Anfrage':eur(p.cents))+'</strong>'+(p.restricted?'<p>Ab 18 · Nur Abholung mit Ausweis</p>':'')+(p.ask?'':'<button id="productAdd" class="gold">In den Warenkorb</button>'));
 if($('productAdd'))$('productAdd').onclick=()=>{modal.close();addProduct(id)};
});
function restoreFocus(el){if(el)el.focus({preventScroll:true})}
function resetShop(){$('filters23').hidden=true;$('options23').setAttribute('aria-expanded','false');history.replaceState(null,'',location.pathname);$('search').value='';$('sort').value='default';filter('Alle');$('search').focus()}
function size17(s){
 const m=s.match(/(\d+(?:[,.]\d+)?)\s*(ml|l|kg|g)\b/i)
 if(!m)return ''
 const unit=m[2].toLowerCase()
 return Math.round(Number(m[1].replace(',','.'))*(unit==='l'||unit==='kg'?1000:1))+(/l$/.test(unit)?'ml':'g')
}
function render(){const term=$('search').value.trim(),size=size17(term);let q=term.replace(/(\d+(?:[,.]\d+)?)\s*(ml|l|kg|g)\b/i,' ').split(/\s+/).map(norm),a=products.filter(p=>(group==='Alle'||(group==='Favoriten'?saved.has(p.id):groups[group].includes(p.category)))&&(!$('category').value||p.category===$('category').value)&&(!size||size17(p.details+' '+p.title)===size)&&q.every(term=>p.search.includes(term)));
 let order=$('sort').value;
 if(order==='default'&&group==='Alle'&&!$('category').value&&!$('search').value.trim()){
 const featured=[84,153,235,244,173,82,214,656,80,312,346,316];
 const rank=p=>featured.includes(p.id)?featured.indexOf(p.id):100;
 a.sort((a,b)=>rank(a)-rank(b))
 }
 if(order==='abc')a.sort((x,y)=>x.title.localeCompare(y.title,'de'));
 if(order==='low'||order==='high')a.sort((x,y)=>Number(x.ask)-Number(y.ask)||(order==='low'?1:-1)*(x.cents-y.cents));
 $('options23').textContent=$('category').value||order!=='default'?'Filter •':'Filter'
 $('filterClear').hidden=!($('search').value||group!=='Alle'||$('category').value||order!=='default');
 $('count').textContent=a.length+' Artikel';
 $('list').innerHTML=a.slice(0,limit).map(p=>'<article class="'+(cart[p.id]?'picked':'')+'">'+symbol(p)+(p.restricted?'<small class="adult23">18+ · Nur Abholung</small>':'')+'<h3>'+esc(p.title)+'</h3><small>'+esc(p.unit)+'</small><div class="row">'+(p.ask?'<a class="btn" href="tel:+4917661020308">Preis erfragen</a>':'<strong class="push">'+eur(p.cents)+'</strong>'+qty(p))+'</div></article>').join('')||'<div class="empty"><h3>'+(group==='Favoriten'&&!saved.size?'Noch keine Favoriten':'Keine passenden Artikel')+'</h3><p>'+(group==='Favoriten'&&!saved.size?'Tippe auf ein Herz, um Artikel zu speichern.':'Ändere die Suche oder die Filter.')+'</p>'+(term&&(group!=='Alle'||$('category').value)?'<button class="gold" id="global24">Im ganzen Shop suchen</button>':'')+'<button id="resetShop">Alle Produkte ansehen</button></div>';
 $('more').hidden=a.length<=limit;const count=chosen().reduce((n,p)=>n+cart[p.id],0);
 $('bagCount').textContent=count;
 $('cartBtn').setAttribute('aria-label','Warenkorb, '+count+' Artikel, '+eur(sum()));
 if($('sideBasket'))$('sideBasket').innerHTML=cartContents(true);
 const dock=$('cartDock');
 if(dock){dock.hidden=!count;dock.textContent='Warenkorb ('+count+') · '+eur(sum())}
 $('cartBtn').title=count+' Artikel · '+eur(sum())
}
function filter(g){
 const active=groupNames.filter(k=>groups[k].length);
 group=['Alle','Favoriten',...active].includes(g)?g:'Alle';limit=32;
 $('chips').innerHTML=['Alle','Favoriten',...active].map(k=>'<button aria-pressed="'+(k===group)+'" data-group="'+k+'" class="'+(k===group?'selected':'')+'">'+k+'</button>').join('');
 const options=active.includes(group)?groups[group]:active.flatMap(k=>groups[k]);
 $('category').innerHTML='<option value="">'+(active.includes(group)?'Alle Sorten':'Alle Sorten')+'</option>'+options.map(c=>'<option>'+esc(c)+'</option>').join('');
 $('category').hidden=options.length<2;$('category').parentElement.hidden=options.length<2;
 const params=new URLSearchParams(location.search);
 if(group==='Alle')params.delete('k');else params.set('k',group);
 history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
 render()
}
async function shop(){
 const openCartOnLoad=location.hash==='#warenkorb';
 app.innerHTML='<section class="hero"><h1>Shop</h1><a href="/liefergebiet.html">Lieferung bis 10 km →</a></section><div class="filters"><div class="row"><input type="search" id="search" aria-label="Produkte suchen" placeholder="Produkt oder Marke"><button id="options23" type="button" aria-expanded="false" aria-controls="filters23">Filter</button></div><div id="filters23" hidden><label>Unterkategorie<select aria-label="Kategorie" id="category"></select></label><label>Sortieren nach<select id="sort" aria-label="Sortierung"><option value="default">Empfohlen</option><option value="abc">Name A–Z</option><option value="low">Preis aufsteigend</option><option value="high">Preis absteigend</option></select></label></div><div class="browse17"><div class="chips" id="chips"></div><button id="allGroups" aria-haspopup="dialog">Kategorien</button></div></div><div class="shopBody"><div class="stock16"><div class="row"><b class="push" id="count" aria-live="polite">Sortiment wird geladen …</b><button hidden id="filterClear">Zurücksetzen</button><small>Inkl. MwSt. und ggf. Pfand</small></div><div class="grid" id="list"></div><button hidden id="more">Weitere Artikel anzeigen</button></div><aside id="sideBasket" aria-label="Warenkorbübersicht"></aside></div><button id="cartDock" hidden></button>'; $('filterClear').onclick=resetShop;
 $('options23').onclick=()=>{const f=$('filters23');f.hidden=!f.hidden;$('options23').setAttribute('aria-expanded',!f.hidden)}
 $('allGroups').onclick=e=>{
  e.stopPropagation()
  const choices=[...$('chips').children]
  show('Kategorien','<div id="choose23">'+choices.map((b,i)=>'<button data-choose="'+i+'" aria-pressed="'+(b.dataset.group===group)+'">'+esc(b.dataset.group)+'<span>'+(b.dataset.group===group?'✓':'→')+'</span></button>').join('')+'</div>')
  $('choose23').onclick=ev=>{let b=ev.target.closest('button');if(!b)return;modal.close();choices[Number(b.dataset.choose)].click()}
 };
  $("cartDock").onclick=()=>$("cartBtn").click();
 try{products=await api('rest/v1/eck_catalog?select=*&order=id&limit=1000',null,'GET',false);let missing=Object.keys(cart).filter(k=>!products.some(p=>String(p.id)===k));if(missing.length){missing.forEach(k=>delete cart[k]);localStorage.eckBasket=JSON.stringify(cart);sessionStorage.removeItem('ticket');ticket=null;$('list').insertAdjacentHTML('beforebegin','<p class="notice">Nicht mehr verfügbare Produkte wurden aus deinem Warenkorb entfernt.</p>')}
 for(let p of products){if(!Object.values(groups).flat().includes(p.category))groups[/vape|flerbar|elfbar|vuse|pods?|e-zigarette/i.test(p.category)?'Vapes & Pods':/energy|red ?bull|monster/i.test(p.category)?'Energy':/bier|wein|spirit|alkohol|mixed drinks|whisk|vodka|wodka|rum|gin\b|sekt|likör|cocktail|longdrink|mixgetränke/i.test(p.category)?'Bier & Spirituosen':/chips|salzig|nüsse|snack/i.test(p.category)?'Snacks':/süß|schoko|bonbon/i.test(p.category)?'Süßes':/saft|säfte|wasser|softdrink|getränke|eistee/i.test(p.category)?'Getränke':'Weitere'].push(p.category);
 p.title=pretty(p.title);p.ask=p.title.includes('Preis auf Anfrage');p.search=norm(p.title+p.category+p.details+(p.id===82?' PET Flasche Coca Cola Light 500 ml':''));let volume=(p.details||p.title).match(/(\d+(?:[,.]\d+)?)\s*(ml|l|g|kg)\b/i);
 if(volume){const unit=volume[2].toLowerCase(),factor=/^(ml|g)$/.test(unit)?1:1000,small=/l$/.test(unit)?'ml':'g',large=small==='ml'?'l':'kg',amount=Math.round(Number(volume[1].replace(',','.'))*factor);p.search+=' '+norm(amount+small)+' '+norm((amount/1000)+large)}
 let m=p.details.match(/^([\d,]+)\s*(ml|l|g|kg)$/i),u='';
 if(m&&parseFloat(m[1].replace(',','.'))>0){let factor=/^(ml|g)$/i.test(m[2])?1000:1;u=eur((p.cents-p.deposit)*factor/Number(m[1].replace(',','.')))+(/l/i.test(m[2])?'/l':'/kg')}
 p.unit=p.ask?'':[measure(p),p.deposit?'inkl. '+eur(p.deposit)+' Pfand':'',u].filter(Boolean).join(' · ');if(!Number.isInteger(cart[p.id])||cart[p.id]<1||cart[p.id]>50||p.ask)delete cart[p.id]}
 let available=new Set(products.map(p=>p.category));for(let k of groupNames)groups[k]=groups[k].filter(c=>available.has(c));let ranking=groupNames.flatMap(k=>groups[k]);products.sort((a,b)=>ranking.indexOf(a.category)-ranking.indexOf(b.category)||a.title.localeCompare(b.title,'de'));let query=new URLSearchParams(location.search);$('search').value=query.get('q')||'';filter(query.get('k')||'Alle');$('chips').scrollLeft=Math.max(0,$('chips').querySelector('.selected').offsetLeft-60);
 $('sort').onchange=()=>{limit=32;render()};$('more').onclick=()=>{limit+=48;render()};$('search').oninput=()=>{limit=32;let params=new URLSearchParams(location.search);if($('search').value.trim())params.set('q',$('search').value.trim());else params.delete('q');history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));render()};$('category').onchange=()=>{limit=32;render()};$('cartBtn').onclick=async advance=>{if(!chosen().length)return basket();let b=$('cartBtn');b.disabled=true;try{let fresh=await api('rest/v1/eck_catalog?select=id,cents&order=id&limit=1000',null,'GET',false);let prices=new Map(fresh.map(p=>[p.id,p.cents]));if(chosen().some(p=>prices.get(p.id)!==p.cents)){show('Sortiment geändert','<p>Ein Artikel ist ausverkauft oder hat einen neuen Preis. Bitte prüfe deinen Warenkorb erneut.</p><button id="reloadShop" class="gold">Shop aktualisieren</button>');$('reloadShop').onclick=()=>location.reload();return}if(advance===true){if(session)checkout();else login(false,checkout)}else basket()}catch{show('Keine Verbindung','Bitte öffne den Warenkorb noch einmal.')}finally{b.disabled=false}};
 $('cartBtn').disabled=false;
 if(openCartOnLoad){
  history.replaceState(null,'',location.pathname+location.search);
  $('cartBtn').click()
 }
 }catch{$('count').innerHTML='Sortiment konnte nicht geladen werden. <a href="/bestellen.html">Andere Bestellwege</a>'}}
document.addEventListener('click',e=>{let {group:g,id,step}=e.target.dataset;if(e.target.id==='resetShop')return resetShop();
 if(e.target.id==='global24'){filter('Alle');return}
 const heart=e.target.closest('[data-save]');if(heart){let k=Number(heart.dataset.save);if(saved.has(k))saved.delete(k);else saved.add(k);localStorage.eckSaved=JSON.stringify([...saved]);render();restoreFocus(document.querySelector('[data-save="'+k+'"]'));return}
 if(g){$('chips').classList.remove('wide17');$('allGroups').setAttribute('aria-expanded','false');$('allGroups').textContent='Kategorien';$('search').value='';history.replaceState(null,'',location.pathname);filter(g);let btn=$('chips').querySelector('.selected');restoreFocus(btn);window.scrollTo(0,0)}if(!step)return;
 if(Number(step)>0)return addProduct(id);
 changeQuantity(id,step);
});
let checkingLogin=false;
async function addProduct(id){
 const product=products.find(p=>String(p.id)===id);
 if(!product||checkingLogin)return;
 const fromBasket=modal.open&&!!$('next');
 if(session&&(!verifiedSession||session!==verifiedSession||session.expires_at<Date.now()/1000+60)){
  checkingLogin=true;
  const previous=session;
  try{const user=await api('auth/v1/user');if(!session||session.uid!==user.id)return;verifiedSession=session}
  catch{if(session===previous)save(null)}
  finally{checkingLogin=false}
 }
 if(!session||session!==verifiedSession){
  login(false,resume18(()=>{changeQuantity(id,'1');if(fromBasket)basket()},id,1,fromBasket));
  return
 }
 changeQuantity(id,'1');
}
function changeQuantity(id,step){
 if(Number(step)===-1&&cart[id]===1)removed={id,n:1};if(Number(step)>0&&removed?.id===id)removed=null;let v=Math.min(50,(cart[id]||0)+Number(step));if(v>0)cart[id]=v;else delete cart[id];localStorage.eckBasket=JSON.stringify(cart);ticket=null;sessionStorage.removeItem('ticket');render();if(modal.open){let pos=$('cartScroll')?.scrollTop||0;basket();if($('cartScroll'))$('cartScroll').scrollTop=pos}let root=modal.open?modal:$('list');restoreFocus(root.querySelector('[data-id="'+id+'"][data-step="'+step+'"]')||root.querySelector('[data-id="'+id+'"]'))
}
let wantDelivery=false,removed=null,orderDraft=null;
const bagArt='<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10h20l2 18H4zM11 13V8a5 5 0 0 1 10 0v5M12 19q4 5 8 0"/></svg>';
function cartContents(side){
 const items=chosen(),count=items.reduce((n,p)=>n+cart[p.id],0),deposit=items.reduce((n,p)=>n+p.deposit*cart[p.id],0);
 const adult=items.some(p=>p.restricted);if(adult)wantDelivery=false;
 const undo=removed?'<div class="undo16" role="status">Artikel entfernt<button data-undo>Rückgängig</button></div>':'';
 const title=side?'<div class="sideTitle">'+bagArt+' Warenkorb <span>'+count+'</span></div>':'';
 if(!items.length)return title+undo+'<div class="empty16"><i>'+bagArt+'</i><strong>Dein Warenkorb ist leer</strong><p>Wähle deine Artikel im Shop aus.</p>'+(side?'':'<button id="browse" class="gold">Zum Shop</button>')+'</div>';
 const modes=adult?'<p class="only16">Nur Abholung · Ausweis für Artikel ab 18 mitbringen.</p>':'<div class="modes16"><button data-method="pickup" aria-pressed="'+!wantDelivery+'">Abholung<small>Kostenlos</small></button><button data-method="delivery" aria-pressed="'+wantDelivery+'">Lieferung<small>ab 2,99 €</small></button></div>';
 const rows=items.map(p=>`<div class="cartLine">${thumb(p)||'<i>'+bagArt+'</i>'}<div class="cartItem"><b>${esc(p.title)}</b><small>${eur(p.cents)} pro Stück</small></div><button class="drop16" data-drop="${p.id}" aria-label="${esc(p.title)} entfernen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button>${qty(p)}<strong>${eur(p.cents*cart[p.id])}</strong></div>`).join('');
 return title+modes+undo+'<div class="cartScroll" '+(side?'':'id="cartScroll"')+'>'+rows+'</div><div class="cartSum"><div>Artikel ('+count+')<b>'+eur(sum()-deposit)+'</b></div>'+(deposit?'<div>Pfand<b>'+eur(deposit)+'</b></div>':'')+'<div>'+(wantDelivery?'Liefergebühr<b>nach Adresseingabe</b>':'Abholung<b>Kostenlos</b>')+'</div><div class="sum16">'+(wantDelivery?'Zwischensumme':'Gesamt')+'<strong>'+eur(sum())+'</strong></div><small>Inkl. MwSt.'+(wantDelivery?' · zzgl. Liefergebühr':'')+'</small><button class="advance16" '+(side?'data-advance':'id="next"')+'>'+(session?(wantDelivery?'Zur Lieferadresse':'Zur Abholung'):'Anmelden und weiter')+' <span>→</span></button></div>'
}
function basket(){
 show('Warenkorb',cartContents(false));$('heading').dataset.count=chosen().length?' · '+chosen().reduce((n,p)=>n+cart[p.id],0):'';
 if($('browse'))$('browse').onclick=()=>modal.close();
 if($('next'))$('next').onclick=()=>session?checkout():login(false,checkout)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-advance'))return $('cartBtn').onclick(true)
 if(b.dataset.method){const y=$('cartScroll')?.scrollTop||0;wantDelivery=b.dataset.method==='delivery';render();if(modal.open){basket();if($('cartScroll'))$('cartScroll').scrollTop=y}return}
 if(b.dataset.drop){
 const id=b.dataset.drop;removed={id,n:cart[id]};changeQuantity(id,-cart[id]);return
 }
 if(b.hasAttribute('data-undo')&&removed){const {id,n}=removed;removed=null;if(!session)return login(false,resume18(()=>{changeQuantity(id,n);basket()},id,n,true));changeQuantity(id,n)}
})
const distance=m=>m<1000?m+' m':(m/1000).toLocaleString('de-DE',{maximumFractionDigits:3})+' km';
const rates='<div class="rates"><b>Lieferung bis 10 km</b><div>Bis 3 km <b>2,99 €</b></div><div>Über 3 bis 6 km <b>5,00 €</b></div><div>Über 6 bis 10 km <b>6,50 €</b></div></div>';
let streets;
function checkout(){
 let adult=chosen().some(p=>p.restricted),quote=null,version=0,delay=null;
 show('Deine Bestellung',`<form id="send">
 <label>Vor- und Nachname<input name="client_name" required minlength="2" maxlength="80" autocomplete="name"></label>
 <label>Telefon für Rückfragen<input type="tel" name="telephone" required minlength="6" maxlength="30" autocomplete="tel"></label>
 <label>Bestellart<select id="mode"><option>Abholung · kostenlos</option>${adult?'':'<option>Lieferung · bis 10 km</option>'}</select></label>
 <p id="pickup">Happy Eck Kiosk · Caldenhofer Weg 207, Hamm</p>
 <fieldset hidden disabled id="delivery"><legend>Lieferadresse</legend>
 <div class="addressPair"><label>PLZ<input required id="zip" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" autocomplete="postal-code"></label><label>Ort<input required id="town" value="Hamm" minlength="2" maxlength="40" autocomplete="address-level2"></label></div>
 <div class="addressPair street"><label>Straße<input required id="street" list="streetNames" minlength="2" maxlength="70" autocomplete="address-line1"></label><label>Hausnr.<input required id="house" maxlength="12" pattern=".*[0-9].*"></label></div><datalist id="streetNames"></datalist>
 <label>Klingel oder Etage (optional)<input id="bell" maxlength="70"></label>
 <button type="button" id="calc">Liefergebühr berechnen</button>
 <div id="result" role="status"></div>${rates}
 <small>Geschätzte Fahrstrecke ab Caldenhofer Weg 207. Keine Live-Verkehrsdaten. <a href="/liefergebiet.html" target="_blank" rel="noopener">© OpenStreetMap-Mitwirkende · Berechnung</a></small></fieldset>
 ${adult?'<label><span><input style="width:auto" type="checkbox" required> Ich bin mindestens 18 Jahre alt und zeige bei der Abholung meinen Ausweis.</span></label>':''}
 <details class="summary"><summary>Artikel &amp; Preise</summary>${chosen().map(p=>'<p>'+cart[p.id]+' × '+esc(p.title)+' · '+eur(p.cents*cart[p.id])+'</p>').join('')}</details>
 <div class="costs" id="payment" aria-live="polite"></div>
 <small>Unverbindliche Anfrage. Wir bestätigen die Bestellung telefonisch und vereinbaren die Zahlungsart. Kontakt und Warenkorb werden bei Supabase gespeichert. Stornierung nur telefonisch unter <a href="tel:+4917661020308">0176 61020308</a>.</small>
 <button id="submitOrder" class="gold">Unverbindlich anfragen</button><button type="button" id="back">Zum Warenkorb</button></form>`);
 const form=$('send'),delivering=()=>!!form.querySelector('#mode').selectedIndex;
 let busy=false;
 function summary(){
 let d=delivering(),fee=d?quote?.fee:0;
 $('payment').innerHTML='<div>Warenwert inkl. Pfand<b>'+eur(sum())+'</b></div><div>'+(d?'Liefergebühr':'Abholung')+'<b>'+(fee==null?'noch offen':eur(fee))+'</b></div><div>Gesamt<strong>'+(fee==null?'–':eur(sum()+fee))+'</strong></div>';
 $('submitOrder').disabled=busy||fee==null
 }
 function addr(){return Object.fromEntries(['zip','town','street','house'].map(k=>[k,$(k).value.trim()]))}
 function suggest(auto=true){
 if(!form.isConnected||!streets)return;
 let zip=$('zip').value,match=streets.filter(a=>a[0]===zip);
 if(auto&&match.length&&new Set(match.map(a=>a[1])).size===1)$('town').value=match[0][1];
 $('streetNames').innerHTML=match.map(a=>'<option value="'+esc(a[2])+'"></option>').join('')
 }
 function reset(){
 clearTimeout(delay);version++;quote=null;$('result').textContent='';$('error').textContent='';summary()
 }
 function fail(message){$('result').innerHTML='<div class="zoneFail">'+message+'<br>Abholung ist möglich. <a href="tel:+4917661020308">Kiosk anrufen</a></div>'}
 async function check(){
 if(!form.isConnected||!delivering())return;
 reset();let n=version;
 for(let id of ['zip','town','street','house'])if(!$(id).reportValidity())return;
 const query=addr();$('result').textContent='Fahrstrecke wird geprüft …';
 try{
 let r=await api('rest/v1/rpc/eck_quote',{addr:query});
 if(n!==version||!form.isConnected||JSON.stringify(query)!==JSON.stringify(addr()))return;
 if(!r)return fail('Adresse nicht eindeutig gefunden. Bitte prüfe PLZ, Ort, Straße und Hausnummer.');
 if(r.fee==null||r.meters>10000)return fail('Diese Adresse liegt mit '+distance(r.meters)+' außerhalb unseres Liefergebiets von 10 km.');
 if(!Number.isInteger(r.meters)||r.meters<0||![299,500,650].includes(r.fee))throw Error();
 quote={...query,fee:r.fee,meters:r.meters};
 $('result').innerHTML='<div class="zoneOK"><b>'+esc(r.address)+'</b><br>'+distance(r.meters)+' · '+eur(r.fee)+' Liefergebühr</div>';summary()
 }catch{if(n===version&&form.isConnected)fail('Die Strecke konnte nicht geprüft werden. Bitte versuche es erneut.')}
 }
 $('calc').onclick=check;
 $('delivery').oninput=e=>{
 if(e.target.id==='bell')return;reset();if(e.target.id==='zip')suggest();
 if(/^\d{5}$/.test($('zip').value)&&$('street').value.trim().length>1&&$('town').value.trim().length>1&&/\d/.test($('house').value))delay=setTimeout(check,550)
 };
 $('mode').onchange=()=>{
 const d=delivering();$('delivery').hidden=!d;$('delivery').disabled=!d;$('pickup').hidden=d;reset();
 if(d){
 if(streets)suggest(false);else fetch('/assets/eck-streets.json?v=1').then(r=>r.json()).then(data=>{streets=data;if(form.isConnected&&!$('town').value)suggest();else if(form.isConnected)$('streetNames').innerHTML=streets.filter(a=>a[0]===$('zip').value).map(a=>'<option value="'+esc(a[2])+'"></option>').join('')}).catch(()=>{});
 if(Object.values(addr()).every(Boolean))check()
 }
 };
 if(orderDraft&&orderDraft.uid===session?.uid){
 for(const [id] of profileFields){const field=form.elements.namedItem(id);if(field&&id in orderDraft.fields)field.value=orderDraft.fields[id]}
 }
 $('back').onclick=()=>{orderDraft={uid:session?.uid,fields:Object.fromEntries(profileFields.map(([id])=>[id,form.elements.namedItem(id)?.value||'']))};basket()};
 $('mode').selectedIndex=wantDelivery&&!adult?1:0;
 const setMode=$('mode').onchange;
 $('mode').onchange=()=>{wantDelivery=delivering();setMode();render()};
 $('mode').onchange();
 if(orderDraft&&delivering()&&$('zip').value&&$('house').value)$('delivery').dispatchEvent(new Event('input'));
 let touched=!!orderDraft;form.addEventListener('input',()=>touched=true);
 getMember().then(u=>{
 if(!form.isConnected||touched)return;
 const data=u.user_metadata?.happy_eck||{};
 for(const [id] of profileFields){let field=form.elements.namedItem(id);if(field&&data[id]&&(field.value===''||id==='town'))field.value=data[id]}
 if(delivering()&&$('zip').value&&$('house').value)$('delivery').dispatchEvent(new Event('input'))
 }).catch(()=>{});
 form.onsubmit=async e=>{
 e.preventDefault();if(busy)return;
 if(delivering()&&(!quote||Object.entries(addr()).some(([k,v])=>v!==quote[k]))){reset();await check();return}
 busy=true;summary();$('error').textContent='';
 let payload={...Object.fromEntries(new FormData(form)),address_line:delivering()?JSON.stringify({...quote,bell:$('bell').value.trim()}):'Abholung',basket:chosen().map(p=>({id:p.id,qty:cart[p.id],price:p.cents}))};
 ticket??=crypto.randomUUID();sessionStorage.ticket=ticket;
 form.querySelectorAll('input,button,select').forEach(el=>el.disabled=true);$('close').disabled=true;modal.oncancel=e=>e.preventDefault();
 try{
 const id=await api('rest/v1/rpc/eck_submit',{ticket,...payload});
 cart={};removed=null;orderDraft=null;wantDelivery=false;ticket=null;localStorage.removeItem('eckBasket');sessionStorage.removeItem('ticket');render();show('Anfrage eingegangen','<p>Deine Nummer ist <b>#'+esc(id.slice(0,8))+'</b>. Wir rufen dich an. Den Status und die Uhrzeit findest du in deinem Konto.</p><button class="gold" id="track">Meine Bestellungen</button>'+cancelPhone);$('track').onclick=account
 }catch(err){
 form.querySelectorAll('input,button,select').forEach(el=>el.disabled=false);busy=false;reset();$('error').textContent=err.message;$('error').scrollIntoView()
 }finally{$('close').disabled=false;modal.oncancel=null}
 }
}

const pickup=o=>o.destination==='Abholung',done=o=>['Erledigt','Abgelehnt'].includes(o.state);
const clockFormatter=new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const timeDE=(date,day=false)=>new Date(date).toLocaleString('de-DE',{timeZone:'Europe/Berlin',...(day?{day:'2-digit',month:'2-digit'}:{}),hour:'2-digit',minute:'2-digit'});
const route=o=>['Neu','Angenommen','In Vorbereitung',pickup(o)?'Abholbereit':'Unterwegs','Erledigt'];
function caption(o,s=o.state){return ({Neu:'Eingegangen',Unterwegs:'Wird geliefert',Erledigt:pickup(o)?'Abgeholt':'Geliefert'})[s]||s}
function card(o,team){
 const pick=pickup(o),steps=route(o),pos=steps.indexOf(o.state),next=steps[pos+1],place=pick?'Caldenhofer Weg 207, Hamm':o.destination.replace(/^Lieferung · /,'');
 const eta=done(o)?'':o.state==='Abholbereit'?'Jetzt abholbereit':o.eta?(pick?'Abholung':'Lieferung')+' ca. '+timeDE(o.eta,true)+' Uhr':(pick?'Abholzeit':'Lieferzeit')+' noch offen';
 return `<article data-state="${esc(o.state)}"><div class="row"><strong class="push">#${esc(o.id.slice(0,8))}</strong><b class="state">${esc(caption(o))}</b></div>
 <small>${timeDE(o.placed,true)} Uhr · ${pick?'Abholung':'Lieferung'}</small>
 ${eta?`<div class="eta">${eta}</div>`:''}
 ${team?`<strong>${esc(o.contact)}</strong><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a>`:''}
 <div class="dest">${esc(place)}</div>
 ${!team&&pos>=0?`<ol class="track">${steps.map((s,i)=>`<li class="${i<=pos?'past':''}" ${i===pos?'aria-current="step"':''}>${caption(o,s)}</li>`).join('')}</ol>`:''}
 ${o.items.some(x=>x.adult)?'<b class="notice">18+ · Ausweis bei Abholung erforderlich</b>':''}
 <div>${o.items.map(x=>`<div class="item"><span>${x.qty} × ${esc(pretty(x.name))}</span><b>${eur(x.qty*x.price)}</b></div>`).join('')}</div>
 ${totals(o)}
 ${team?`<div class="actions">${!done(o)&&next?`<button class="gold" data-next="${o.id}">${({Angenommen:'Bestellung annehmen','In Vorbereitung':'Vorbereitung starten',Abholbereit:'Abholbereit melden',Unterwegs:'Lieferung starten',Erledigt:pick?'Abholung abschließen':'Als geliefert markieren'})[next]}</button>`:''}<button data-edit="${o.id}">Status und Zeit ändern</button></div>`:''}</article>`
}
let current=[],view='open',stock=[],stockLimit=40,customerTimer,version=0;
function editOrder(o,advance){
 const pick=pickup(o),steps=route(o),state=advance?steps[steps.indexOf(o.state)+1]:o.state;
 show('#'+o.id.slice(0,8),`<p>${esc(o.contact)} · ${pick?'Abholung':'Lieferung'}</p><form id="update"><label>Status<select id="stage">${[...steps,'Abgelehnt'].map(s=>`<option value="${s}" ${s===state?'selected':''}>${caption(o,s)}</option>`).join('')}</select></label>
 <div id="times"><b>${pick?'Voraussichtliche Abholung':'Voraussichtliche Lieferung'}</b><p class="muted">${o.eta?'Bisher '+timeDE(o.eta,true)+' Uhr':'Noch keine Uhrzeit angegeben'}</p>
 <div class="row">${[10,15,20,30,45,60].map(n=>`<button type="button" data-min="${n}">${n} Min.</button>`).join('')}</div>
 <label>Eigene Uhrzeit in Hamm<input type="time" id="clock"></label><p id="preview" class="summary" aria-live="polite"></p></div>
 <button class="gold">Speichern und dem Kunden anzeigen</button></form>`);
 let eta=o.eta;
 function preview(){let hide=['Erledigt','Abgelehnt','Abholbereit'].includes($('stage').value);$('times').hidden=hide;$('preview').textContent=eta?'Kunden sehen ca. '+timeDE(eta,true)+' Uhr':'Zeit noch offen'}
 $('stage').onchange=preview;preview();
 $('times').onclick=e=>{if(!e.target.dataset.min)return;for(const b of $('times').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===e.target));eta=new Date(Date.now()+60000*Number(e.target.dataset.min)).toISOString();$('clock').value='';preview()};
 $('clock').oninput=()=>{for(const b of $('times').querySelectorAll('button'))b.removeAttribute('aria-pressed');eta=null;let t=$('clock').value;if(t){let now=Date.now();for(let i=1;i<=1500;i++){let d=new Date(now+60000*i);if(clockFormatter.format(d)===t){eta=d.toISOString();break}}}preview()};
 $('update').onsubmit=handle(async e=>{
 let state=$('stage').value;
 if(!$('times').hidden&&state!=='Neu'&&(!eta||Date.parse(eta)<=Date.now()))throw Error('Bitte eine zukünftige Uhrzeit wählen.');
 let r=await desk({action:'order',id:o.id,old:o.state,prior:o.eta,state,eta:$('times').hidden?null:eta});
 if(!r.length)throw Error('Die Bestellung wurde bereits geändert. Bitte schließen und neu öffnen.');
 modal.close();version++;previous='';close22();poll()
 })
}

const desk=data=>api('functions/v1/eck-team-desk',data);
function pretty(n){return n.replace(/\b[A-ZÄÖÜ]{4,}\b/g,v=>/^(IQOS|ELFA|ELFLIQ|VUSE|GIZEH|BIFI|OREO)$/.test(v)?v:v[0]+v.slice(1).toLowerCase()).replace('Loeslicher','Löslicher').replace('Rel.-Flasche','Flasche').replace(' -Dose',' Dose').replace(/ Fl\.$/,' Flasche').replace('Becks CAN','Beck’s Dose').replace(/0,50 L/g,'0,5 l').replace('H&S ','').replace('S Sours','Super Sours')}
function measure(p){let t=p.details.replace(/,0(?=\s*[gG])/, '').replace(/(\d)(ml|l|g|kg)$/i,'$1 $2');return !t||/^0([.,]0)?\s*[lg]$/i.test(t)||/\d\s*(ml|l|g|kg|cl)\b/i.test(p.title)?'':t}
async function loadStock(){
 $('stockMsg').textContent='Produkte werden geladen …';
 try{stock=await desk({action:'list'});let c=$('stockCategory'),v=c.value;
 c.innerHTML='<option value="">Alle Kategorien</option>'+[...new Set(stock.map(p=>p.category))].sort().map(k=>`<option>${esc(k)}</option>`).join('');
 c.value=v;drawStock()
 }catch{$('stockMsg').textContent='Produkte konnten nicht geladen werden. Bitte aktualisieren.'}
}
function drawStock(){
 let terms=$('findStock').value.split(/\s+/).map(norm),mode=$('availability').value;
 let list=stock.filter(p=>(!$('stockCategory').value||p.category===$('stockCategory').value)&&(!mode||(mode==='missing'?!photo(p):String(p.active)===mode))&&terms.every(t=>norm(p.title+p.category+p.details).includes(t))).sort((a,b)=>a.title.localeCompare(b.title,'de'));
 $('stockMsg').textContent=list.length+' Produkte · '+stock.filter(x=>!x.active).length+' ausverkauft im Sortiment';
 $('stockList').innerHTML=list.slice(0,stockLimit).map(p=>`<div class="stockrow"><div>${thumb(p)}<b>${esc(pretty(p.title))}</b><br><small>${esc(p.category)} · ${p.title.includes('Preis auf Anfrage')?'Preis auf Anfrage':eur(p.cents)}</small></div><div class="stockAction"><span class="${p.active?'':'off'}">${p.active?'Verfügbar':'Ausverkauft'}</span><button class="${p.active?'':'gold'}" data-stock="${p.id}">${p.active?'Deaktivieren':'Aktivieren'}</button></div></div>`).join('')||'<p>Keine passenden Produkte.</p>';
 $('moreStock').hidden=list.length<=stockLimit
}
function setupDesk(){
 $('stockArea').innerHTML=`<div class="row"><input type="search" id="findStock" placeholder="Produkt oder Marke" aria-label="Produktsuche"><select id="stockCategory" aria-label="Kategorie"></select><select id="availability" aria-label="Verfügbarkeit"><option value="">Alle Produkte</option><option value="missing">Ohne Produktfoto</option><option value="false">Ausverkauft</option><option value="true">Verfügbar</option></select></div><p id="stockMsg" role="status"></p><div id="stockList"></div><button hidden id="moreStock">Mehr anzeigen</button>`;
 for(let key of ['findStock','stockCategory','availability'])$(key).oninput=()=>{stockLimit=40;drawStock()};
 $('moreStock').onclick=()=>{stockLimit+=40;drawStock()};
 $('stockList').onclick=async e=>{
 let b=e.target.closest('[data-stock]');if(!b||busy)return;
 let p=stock.find(x=>x.id===Number(b.dataset.stock)),active=!p.active;
 busy=true;b.disabled=true;
 try{let r=await desk({action:'stock',id:p.id,active});if(!r.length){await loadStock();return}
 p.active=active;drawStock();$('stockMsg').textContent=pretty(p.title)+(active?' ist wieder verfügbar.':' ist jetzt ausverkauft.')
 }catch{$('stockMsg').textContent='Änderung nicht bestätigt. Bitte aktualisieren.'}finally{busy=false;b.disabled=false}
 };
 const refreshList=()=>{selected22='';open22=false;paint();if($('queue22'))$('queue22').scrollTop=0}
 $('state17').onchange=refreshList;$('sortOrders').onchange=refreshList;$('findOrder').oninput=refreshList; $('tabs').onclick=e=>{let tab=e.target.closest('button');let v=tab?.dataset.view;if(!v||busy)return;filterBy='all';for(const el of $('overview').children)el.setAttribute('aria-pressed',String(el.dataset.filter==='all'));$('sortOrders').value='standard';app.classList.remove('noOrders23');selected22='';close22();view=v;version++;historyMode=v==='archive';previous='';
 for(let b of $('tabs').children)b.setAttribute('aria-pressed',String(b===tab));
 $('state17').value='';$('deskSort').hidden=v!=='open';$('findOrder').hidden=v==='stock';$('findOrder').value='';$('overview').hidden=v!=='open';current=[];$('orders').hidden=v==='stock';$('orders').innerHTML='';$('stockArea').hidden=v!=='stock';if(v==='stock')loadStock();poll()};
 $('reload').onclick=()=>{if(view==='stock')loadStock();poll()};
 $('orders').onclick=e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.id22){selected22=b.dataset.id22;open22=true;paint();$('detail22').scrollTop=0;return}
 let o=current.find(x=>x.id===(b.dataset.next||b.dataset.edit));if(o){if(b.dataset.next&&o.state==='Neu')accept22(o);else editOrder(o,!!b.dataset.next)}}
}

let unanswered=new Set(),lastTone=0,filterBy='all',ready=false;
const pref=(key,values,defaultVal)=>values.includes(localStorage[key])?localStorage[key]:defaultVal;
let level=Math.min(100,Math.max(20,Number(localStorage.eckVolume)||80)),repeat=Number(pref('eckRepeat',['7','14','21'],'7'));
function chime(){
 if(audio?.state!=='running')return;
 lastTone=Date.now();
 for(const [i,hz] of [659,880,1109,880].entries()){
 let t=audio.currentTime+i*.19,osc=audio.createOscillator(),gain=audio.createGain();
 osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(level*.002,t+.016);gain.gain.exponentialRampToValueAtTime(.0001,t+.48);
 osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+.5)
 }
}
function ring(){if(unanswered.size&&Date.now()-lastTone>=repeat*1000-250)chime()}
function wake(){
 try{
 if(!audio||audio.state==='closed'){audio=new AudioContext();audio.onstatechange=()=>{ring();audioInfo()}}
 if(audio.state!=='running')audio.resume().then(ring).catch(()=>{});else ring()
 }catch{}
}
function audioInfo(){if($('soundInfo'))$('soundInfo').textContent=audio?.state==='running'?'Bestellton ist bereit.':'Für die Tonwiedergabe einmal auf die Seite tippen.'}
let vaultKey=null,vaultId='',database,teamChecked=false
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
async function renewDesk(s){
 if(vaultKey)await exclusive(async()=>{
  const v=await device()
  if(v?.id!==vaultId)throw Error()
  await seal(v,vaultKey,s.refresh_token)
 })
 save(s)
}
function glyph21(name){
 const d={lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',bag:'M4 8h16l1 13H3z M8 10V6a4 4 0 0 1 8 0v4',truck:'M2 17V5h12v12H8 M14 9h5l3 5v3h-2 M4 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M16 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',del:'M3 12l6-8h13v16H9z M12 9l6 6m0-6-6 6',go:'M4 12h16m-7-7 7 7-7 7',bell:'M4 17h16l-2-4V9a6 6 0 1 0-12 0v4z M10 20q2 3 4 0',check:'M4 13l5 5L20 6',call:'M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 3-5 2Q5 18 3 7q-1-4 2-4Z',list:'M5 3h14v18l-3-2-4 2-4-2-3 2z M9 8h6M9 12h6'}
 return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d[name]+'"/></svg>'
}
function order21(o){
 const pick=pickup(o),steps=route(o),pos=steps.indexOf(o.state),next=steps[pos+1],id=esc(o.id),title=({Angenommen:'Bestellung annehmen','In Vorbereitung':'Vorbereitung starten',Abholbereit:'Abholbereit melden',Unterwegs:'Lieferung starten',Erledigt:pick?'Abholung abschließen':'Als geliefert markieren'})[next]
 const place=o.destination.replace(/^Lieferung · /,'')
 const phone=String(o.phone||'').replace(/[^+0-9]/g,'')
 return `<article data-state="${esc(o.state)}">
 <div class="topline"><b class="state">${esc(o.state==='Neu'?'Neu':caption(o))}</b><span>#${id.slice(0,8)}</span><time>${timeDE(o.placed,done(o))} Uhr</time></div>
 <div class="method">${glyph21(pick?'bag':'truck')}${pick?'Abholung':'Lieferung'}<strong>${!done(o)&&o.eta&&o.state!=='Abholbereit'?timeDE(o.eta)+' Uhr':''}</strong></div>
 <div class="who"><b>${esc(o.contact)}</b>${phone?'<a href="tel:'+phone+'" aria-label="Anrufen '+esc(o.phone)+'">'+glyph21('call')+esc(o.phone)+'</a>':''}</div>
 ${!pick?'<a class="address" href="https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(place)+'" target="_blank" rel="noopener noreferrer">'+esc(place)+' · Route</a>':''}
 ${o.items.some(x=>x.adult)?'<b class="notice">18+ · Ausweis prüfen</b>':''}
 <div class="items">${o.items.map(x=>'<div class="item"><b>'+x.qty+'×</b><span>'+esc(pretty(x.name))+'</span><strong>'+eur(x.qty*x.price)+'</strong></div>').join('')}</div>
 ${totals(o)}
 <div class="actions">${!done(o)&&title?'<button class="gold" data-next="'+id+'">'+title+glyph21('go')+'</button>':''}<button data-edit="${id}">Status & Zeit ändern</button></div></article>`
}
function keypad21(){
 const pin=$('pin'),form=$('pinForm'),pad=$('pad21')
 pad.innerHTML=['1','2','3','4','5','6','7','8','9','del','0','ok'].map(k=>'<button type="'+(k==='ok'?'submit':'button')+'" data-key="'+k+'" '+(k==='del'?'aria-label="Ziffer löschen"':k==='ok'?'aria-label="Entsperren" class="gold"':'')+'>'+(k==='del'?glyph21('del'):k==='ok'?glyph21('go'):k)+'</button>').join('')
 const sync=()=>{pin.value=pin.value.replace(/[^0-9]/g,'').slice(0,4);[...$('dots21').children].forEach((el,i)=>el.classList.toggle('filled',i<pin.value.length))}
 pin.oninput=sync;form.onreset=()=>queueMicrotask(sync)
 pad.onclick=e=>{const b=e.target.closest('button');if(!b||b.type==='submit'||form.querySelector('[type=submit]').disabled)return
 pin.value=b.dataset.key==='del'?pin.value.slice(0,-1):(pin.value+b.dataset.key).slice(0,4);sync()}
 if(matchMedia('(pointer:fine)').matches)pin.focus()
}

function pinForm(message=''){
 app.innerHTML=`<section class="gate"><div class="symbol">${glyph21('lock')}</div><h1>Live Orders</h1><p>Team-PIN eingeben</p><form id="pinForm"><label class="digits"><span id="dots21" aria-hidden="true"><i></i><i></i><i></i><i></i></span><input id="pin" type="password" aria-label="Vierstellige PIN" inputmode="none" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required></label><div id="pad21"></div><p id="pinError" role="alert"></p></form><a id="fallback19" href="/admin/#geraet">Gerät freigeben oder PIN ändern</a></section>`
 keypad21()
 const form=$('pinForm'),note=$('pinError'),go=form.querySelector('[type=submit]')
 note.textContent=message
 form.onsubmit=async e=>{
  e.preventDefault();if(go.disabled)return
  const p=$('pin').value
  if(!/^[0-9]{4}$/.test(p))return
  go.disabled=true;note.className='';note.textContent='';form.reset()
  try{
   const result=await exclusive(async()=>{
    const v=await device()
    if(!v||v.tries>=5)return 'reset'
    await device({...v,tries:v.tries+1})
    const k=await derivePin(p,v)
    let token
    try{token=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:v.iv},k,v.cipher))}
    catch{
     if(v.tries>=4){await device(null);return 'reset'}
     note.textContent='Falsche PIN. Verbleibende Versuche: '+(4-v.tries);return
    }
    await device({...v,tries:0})
    let s
    try{s=await api('auth/v1/token?grant_type=refresh_token',{refresh_token:token},'POST',false)}
    catch(err){if(['refresh_token_not_found','refresh_token_already_used','session_not_found','session_expired'].includes(err.code)){await device(null);return 'reset'}throw err}
    await seal(v,k,s.refresh_token)
    vaultId=v.id;vaultKey=k;save(s);return 'ok'
   })
   if(result==='ok')return board()
   if(result==='reset')return pinForm('Gerät noch nicht freigegeben oder PIN gesperrt. Bitte im Adminbereich einrichten.')
  }catch{note.textContent='Entsperren fehlgeschlagen. Prüfe die Verbindung und versuche es erneut.'}
  finally{go.disabled=false;if(form.isConnected&&matchMedia('(pointer:fine)').matches)$('pin').focus()}
 }
}
window.addEventListener('pageshow',e=>{if(staff&&e.persisted)location.reload()})
window.addEventListener('pagehide',()=>{if(staff)document.body.hidden=true})

function settings(){
 modal.classList.add('drawer');modal.addEventListener('close',()=>modal.classList.remove('drawer'),{once:true});
 show('Einstellungen',`<h3>Neue Bestellungen</h3><p class="muted">Der Ton wiederholt sich, solange Bestellungen auf Annahme warten.</p>
 <label>Lautstärke <output id="volLabel">${level} %</output><input type="range" min="20" max="100" step="5" id="vol" value="${level}"></label>
 <label>Erinnerung<select id="repeat">${[7,14,21].map(n=>`<option value="${n}" ${repeat===n?'selected':''}>Alle ${n} Sekunden</option>`).join('')}</select></label>
 <button id="sample">Ton anhören</button><p id="soundInfo" role="status"></p><hr>
 ${teamChecked?'<h3>Standardzeiten</h3>'+['prep22','drive22'].map((key,i)=>'<label>'+(i?'Fahrzeit':'Vorbereitung')+'<select data-default22="'+key+'">'+Array.from({length:18},(_,j)=>(j+1)*5).map(m=>'<option value="'+m+'" '+(m===(Number(localStorage[key])||(i?15:10))?'selected':'')+'>'+m+' Min.</option>').join('')+'</select></label>').join('')+'<hr>':''}<h3>Darstellung</h3><label>Bestellkarten<select id="density"><option value="normal">Standard</option><option value="compact">Kompakt</option></select></label>
 <small>Änderungen werden auf diesem Gerät gespeichert.</small><hr><a href="/admin/">Zum Admin-Bereich</a><a href="/sortiment.html">Shop ansehen</a>${teamChecked?(vaultKey?'<button id="lock19">Sperren</button>':'')+'<button id="logoutDesk">Abmelden und PIN entfernen</button>':''}`);
 for(const sel of document.querySelectorAll('[data-default22]'))sel.onchange=()=>localStorage[sel.dataset.default22]=sel.value
 $('vol').oninput=e=>{localStorage.eckVolume=level=+e.target.value;$('volLabel').textContent=level+' %'};
 $('repeat').onchange=e=>{localStorage.eckRepeat=repeat=+e.target.value};
 $('density').value=document.body.classList.contains('compact')?'compact':'normal';
 $('density').onchange=e=>{localStorage.eckDensity=e.target.value;document.body.classList.toggle('compact',e.target.value==='compact')};
 $('sample').onclick=()=>{wake();if(audio)audio.resume().then(()=>{chime();audioInfo()}).catch(audioInfo)};
 audioInfo();
 if($('lock19'))$('lock19').onclick=()=>location.reload();
 if($('logoutDesk'))$('logoutDesk').onclick=logoutDesk
}
async function logoutDesk(){if(vaultKey)await exclusive(async()=>{if((await device())?.id===vaultId)await device(null)});unanswered.clear();clearInterval(timer);api('auth/v1/logout?scope=local',{}).catch(()=>{});save(null);location.reload()}
function initStaff(){
 document.body.classList.toggle('compact',localStorage.eckDensity==='compact');
 $('menuDesk').onclick=settings;
 for(let evt of ['pointerdown','touchend','keydown','click'])document.addEventListener(evt,wake,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){wake();if(ready)poll()}});
 window.addEventListener('online',()=>{if(ready)poll()});wake();setInterval(ring,1000)
}
function updateSummary(rows,fresh){
 let incoming=fresh.some(o=>!unanswered.has(o.id));unanswered=new Set(fresh.map(o=>o.id));
 if(incoming)lastTone=0;
 if(!audio||audio.state==='closed')wake();else ring();$('status').classList.remove('offline');$('status').textContent='Live · '+new Date().toLocaleTimeString('de-DE',{timeZone:'Europe/Berlin'});
 $('openCount').textContent=view==='open'?'':rows.length||'';
 $('overview').classList.toggle('hasNew24',!!fresh.length);
 for(let [key,value] of Object.entries({all:rows.length,new:fresh.length,delivery:rows.filter(o=>!pickup(o)).length,pickup:rows.filter(pickup).length}))$('num-'+key).textContent=value;
 $('incoming').hidden=!fresh.length||(!open22&&view==='open'&&!$('findOrder').value.trim()&&!$('state17').value&&['all','new'].includes(filterBy));$('incoming').textContent=fresh.length===1?'1 neue Bestellung ansehen':fresh.length+' neue Bestellungen ansehen';
}
let selected22='',open22=false
const phases22=[['Neu','bell',['Neu']],['Angenommen','check',['Angenommen']],['In Vorbereitung','box',['In Vorbereitung']],['Abholbereit','bag',['Abholbereit']],['Unterwegs','truck',['Unterwegs']]]
function counter22(o){
 if(done(o))return '<b>'+esc(caption(o))+'</b>'
 if(o.state==='Abholbereit')return glyph21('check')+'Bereit'
 if(!o.eta)return glyph21('clock')+'Sofort'
 return '<span class="ring22" data-start="'+Date.parse(o.placed)+'" data-end="'+Date.parse(o.eta)+'"></span><small>'+timeDE(o.eta)+'</small>'
}
function tick22(){
 document.querySelectorAll('.ring22').forEach(n=>{
 const diff=Number(n.dataset.end)-Date.now(),m=Math.ceil(Math.abs(diff)/60000)
 n.classList.toggle('late',diff<0)
 n.style.setProperty('--arc',Math.max(0,Math.min(360,diff*360/Math.max(1,n.dataset.end-n.dataset.start)))+'deg')
 n.innerHTML='<b>'+(diff<0?'+':'')+m+'</b><small>'+(diff<0?'über':'Min.')+'</small>'
 })
}
function tile22(o){
 const units=o.items.reduce((n,x)=>n+Number(x.qty),0);const mode=pickup(o),sum=o.total+(mode?0:o.delivery_fee||0)
 return `<button class="tile22" data-phase="${esc(o.state)}" data-id22="${esc(o.id)}" aria-pressed="${selected22===o.id}"><span class="summary22"><b>${esc(o.contact)}</b><span>${glyph21(mode?'bag':'truck')}${mode?'Abholung':'Lieferung'} · ${units} Art. · ${eur(sum)}</span><small>#${esc(o.id.slice(0,8))} · ${timeDE(o.placed,historyMode)} Uhr</small></span><span class="timer22">${counter22(o)}</span></button>`
}
function list22(rows){
 const old=$('queue22')?.scrollTop||0,detail=$('detail22')?.scrollTop||0
 const switched=!rows.some(o=>o.id===selected22);if(switched){selected22=rows[0].id;open22=false}
 const o=rows.find(o=>o.id===selected22)
 const groups=historyMode?[[ 'Archiv','clock',rows ]]:$('sortOrders').value!=='standard'?[[ $('sortOrders').selectedOptions[0].textContent,'clock',rows ]]:phases22.map(([name,icon,states])=>[name,icon,rows.filter(x=>states.includes(x.state))])
 const n=o.items.reduce((a,x)=>a+Number(x.qty),0)
 const body=order21(o).replace('<strong>',o.eta&&!done(o)&&o.state!=='Abholbereit'?counter22(o).split('</span>')[0]+'</span><strong>':'<strong>').replace('<div class="items">','<h3>Artikel ('+n+')</h3><div class="items">')
 $('orders').innerHTML='<div id="queue22">'+groups.filter(g=>g[2].length).map(([name,icon,items])=>'<section><h2>'+glyph21(icon)+name+' <span>('+items.length+')</span></h2>'+items.map(tile22).join('')+'</section>').join('')+'</div><div id="detail22"><div class="bar22"><button id="back22">‹ Zurück</button><b>Bestelldetails</b><button id="print22">Drucken</button></div>'+body+'</div>'
 $('orders').classList.toggle('expanded22',open22)
 $('queue22').scrollTop=switched?0:old
 $('detail22').scrollTop=switched?0:detail
 $('print22').onclick=()=>window.print()
 $('back22').onclick=close22
 tick22()
}
function close22(){
 open22=false;$('orders').classList.remove('expanded22')
 $('queue22')?.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
}
function duration22(id,label,initial){
 return '<div class="adjust22"><b>'+label+'</b><button type="button" aria-label="'+label+' kürzer" data-step22="-5">−</button><output id="'+id+'">'+initial+'</output><button aria-label="'+label+' länger" type="button" data-step22="5">+</button></div>'
}
function accept22(o){
 const pick=pickup(o)
 show('Bestellung annehmen','<form id="update"><b>'+esc(o.contact)+' · #'+esc(o.id.slice(0,8))+'</b>'+duration22('prep22','Vorbereitung',Number(localStorage.prep22)||10)+(pick?'':duration22('drive22','Fahrzeit',Number(localStorage.drive22)||15))+'<p class="summary" id="eta22" aria-live="polite"></p><button class="gold">Bestellung annehmen</button></form>')
 const total=()=>Number($('prep22').value)+Number($('drive22')?.value||0)
 const estimate=()=>new Date(Date.now()+total()*60000).toISOString()
 const sync=()=>{$('eta22').textContent=(pick?'Abholung':'Lieferung')+' in '+total()+' Min. · ca. '+timeDE(estimate(),true)+' Uhr'}
 sync()
 $('update').onclick=e=>{
 const b=e.target.closest('[data-step22]');if(!b)return
 const v=b.parentElement.querySelector('output');v.value=Math.min(90,Math.max(5,Number(v.value)+Number(b.dataset.step22)));sync()
 }
 $('update').onsubmit=handle(async()=>{
 const r=await desk({action:'order',id:o.id,old:o.state,prior:o.eta,state:'Angenommen',eta:estimate()})
 if(!r.length)throw Error('Bestellung wurde bereits geändert. Bitte erneut öffnen.')
 modal.close();version++;previous='';close22();poll()
 })
}
function paint(){
 if(view==='stock')return
 app.classList.toggle('noOrders23',!current.length&&!historyMode&&!$('findOrder').value&&!$('state17').value&&filterBy==='all')
 $('options21').textContent=$('state17').value||$('sortOrders').value!=='standard'?'Filter •':'Filter'
 const query=$('findOrder').value.trim().toLowerCase().replace(/^#/,''); if(view==='open')$('incoming').hidden=!unanswered.size||(!open22&&!query&&!$('state17').value&&['all','new'].includes(filterBy)); const rows=current.filter(o=>!$('state17').value||o.state===$('state17').value).filter(o=>!query||[o.id.slice(0,8),o.contact,o.destination,...o.items.map(i=>i.name)].some(s=>s?.toLowerCase().includes(query))).filter(o=>historyMode||filterBy==='all'||(filterBy==='new'?o.state==='Neu':filterBy==='pickup'?pickup(o):!pickup(o)));
 if(!historyMode&&$('sortOrders').value==='eta')rows.sort((a,b)=>(a.eta?Date.parse(a.eta):Infinity)-(b.eta?Date.parse(b.eta):Infinity));
 if(!historyMode&&$('sortOrders').value==='old')rows.sort((a,b)=>Date.parse(a.placed)-Date.parse(b.placed));
 if(rows.length)return list22(rows)
 close22()
 $('orders').innerHTML=`<div class="blank"><svg width="54" height="54" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M5 26l7-15h24l7 15v12H5zM5 26h12l3 5h8l3-5h12M18 18h12"/></svg><h2>${(query||$('state17').value)?'Keine Treffer':historyMode?'Archiv ist leer':filterBy==='all'?'Keine offenen Bestellungen':'Keine passenden Bestellungen'}</h2><p>${(query||$('state17').value)?'Suche oder Filter ändern.':historyMode?'Abgeschlossene und abgelehnte Anfragen erscheinen hier.':'Neue Bestellungen erscheinen automatisch.'}</p>${query||$('state17').value||filterBy!=='all'?'<button id="reset24">Alle anzeigen</button>':''}</div>`
 if($('reset24'))$('reset24').onclick=()=>{$('findOrder').value='';$('state17').value='';if(historyMode)paint();else $('overview').firstElementChild.click()}
}
function layout(){
 $('lock21').hidden=false;$('lock21').innerHTML=glyph21('lock')+'<span>Sperren</span>';$('lock21').onclick=()=>location.reload()

 app.innerHTML=`<div class="deskHead"><h1>Live Orders</h1><span id="status" role="status">Verbinde …</span><button aria-label="Aktualisieren" id="reload"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 5v6h-6M20 11a8 8 0 1 0-2 7"/></svg></button></div>
 <div id="tabs"><button data-view="open" aria-pressed="true">${glyph21('list')}Bestellungen <span id="openCount"></span></button><button data-view="stock">${glyph21('box')}Produkte</button><button data-view="archive">${glyph21('clock')}Archiv</button></div>
 <button hidden id="incoming" class="gold"></button>
 <div id="overview">${[['all','Alle'],['new','Neu'],['delivery','Lieferung'],['pickup','Abholung']].map(([key,title])=>`<button data-filter="${key}" aria-pressed="${key==='all'}"><span>${glyph21(({all:'list',new:'bell',delivery:'truck',pickup:'bag'})[key])}${title}</span><b id="num-${key}">–</b></button>`).join('')}</div>
 <div id="tools21"><button id="options21" aria-expanded="false" aria-controls="deskSort">Filter</button><div id="deskSort"><label>Status <select id="state17"><option value="">Alle</option><option>Neu</option><option>Angenommen</option><option>In Vorbereitung</option><option>Abholbereit</option><option>Unterwegs</option></select></label><label>Reihenfolge <select id="sortOrders"><option value="standard">Neu zuerst</option><option value="eta">Nächster Termin</option><option value="old">Älteste zuerst</option></select></label></div><input type="search" id="findOrder" autocomplete="off" placeholder="Nr., Name, Adresse, Artikel" aria-label="Bestellungen nach Nummer, Name, Adresse oder Artikel durchsuchen"></div><section hidden id="stockArea" class="panel"></section><div class="grid" id="orders"></div>`;
 $('options21').onclick=()=>{const btn=$('options21');btn.setAttribute('aria-expanded',String(btn.getAttribute('aria-expanded')!=='true'))}
 $('overview').onclick=e=>{let b=e.target.closest('button');if(!b)return;open22=false;selected22='';$('state17').value='';filterBy=b.dataset.filter;$('incoming').hidden=!unanswered.size||['all','new'].includes(filterBy);for(let el of $('overview').children)el.setAttribute('aria-pressed',String(el===b));paint();if($('queue22'))$('queue22').scrollTop=0};
 $('incoming').onclick=()=>{close22();$('tabs').firstElementChild.click();$('overview').children[1].click()};
 ready=true
}

async function poll(){
 if(fetching)return;fetching=true;let v=version;
 try{
 let rows=await api('rest/v1/eck_orders?state=not.in.(Erledigt,Abgelehnt)&order=placed.asc&limit=1000');
 let fresh=rows.filter(o=>o.state==='Neu');document.title=(fresh.length?'('+fresh.length+') ':'')+'Bestellzentrale';
 updateSummary(rows,fresh);
 if(view==='stock'||version!==v)return;
 if(historyMode)rows=await api('rest/v1/eck_orders?state=in.(Erledigt,Abgelehnt)&order=placed.desc&limit=100');
 else rows.sort((a,b)=>Number(b.state==='Neu')-Number(a.state==='Neu'));
 if(v!==version)return;current=rows;
 let sig=JSON.stringify(rows);if(sig!==previous){paint();previous=sig}
 }catch{unanswered.clear();$('status').classList.add('offline');$('status').textContent='Keine Verbindung. Anzeige möglicherweise veraltet. Bitte aktualisieren.'}finally{fetching=false;if(version!==v)poll()}
}
let timer,historyMode=false,busy=false,previous='',audio;
async function board(){
 clearInterval(timer);app.className='wrap staff'
 if(!session){
  pinForm()
  try{
   if(!navigator.locks||!crypto.subtle)throw Error()
   if(!await device()&&$('pinError')&&!$('pinError').textContent){$('pinError').className='info';$('pinError').textContent='Dieses Gerät ist noch nicht freigegeben.'}
  }catch{if($('pinError'))$('pinError').textContent='Bitte nutze einen aktuellen Browser mit aktiviertem Gerätespeicher.'}
  return
 }
 try{
  const roles=await api('rest/v1/admin_users?select=user_id&user_id=eq.'+encodeURIComponent(session.uid)+'&limit=1')
  if(!roles.some(row=>row.user_id===session.uid)){save(null);return pinForm('Keine Teamfreigabe. Bitte Gerät erneut freigeben.')}
 }catch{save(null);return pinForm('Verbindung fehlgeschlagen. Bitte erneut versuchen.')}
 teamChecked=true
 startDesk19()
}
function startDesk19(){
 document.body.classList.add('inside22')
 setInterval(tick22,15000)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&open22)close22()})
 layout();
 setupDesk();const tab=location.hash==='#produkte'?'stock':location.hash==='#archiv'?'archive':'open';if(tab==='open')poll();else document.querySelector('[data-view="'+tab+'"]').click();timer=setInterval(poll,7000)}
let fetching=false;
if(staff){initStaff();board()}else {
 customerShop18();
 let checking=false;
 async function checkChanges(){
 if(document.hidden||checking||modal.open||!$('list')||!$('cartBtn').onclick)return;
 checking=true;
 try{
 const active=await api('rest/v1/eck_catalog?select=id&order=id&limit=1000',null,'GET',false);
 const ids=new Set(active.map(p=>p.id));
 if((products.length!==ids.size||products.some(p=>!ids.has(p.id)))&&!$('changes')){
 $('list').insertAdjacentHTML('beforebegin','<div id="changes" class="notice row"><b class="push">Die Verfügbarkeit hat sich geändert.</b><button id="refreshCatalog">Sortiment aktualisieren</button></div>');
 $('refreshCatalog').onclick=()=>location.reload()
 }
 }catch{}finally{checking=false}
 }
 setInterval(checkChanges,30000);document.addEventListener('visibilitychange',checkChanges)
}
