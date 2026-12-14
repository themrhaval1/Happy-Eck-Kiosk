'use strict';
if(location.hash.includes('access_token='))history.replaceState(null,'',location.pathname);
const key='sb_publishable_5NWg7hn7iNYqYx_Kvg9dQw_pNxquHJv',base='https://jhoueubxgwerbwxyfhml.supabase.co/',staff=location.pathname.includes('live-orders'),$=id=>document.getElementById(id),app=$('app'),modal=$('modal'),esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),eur=v=>(v/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'});
let session=JSON.parse(sessionStorage.eckSession||'null'),products=[],cart=JSON.parse(localStorage.eckBasket||'{}'),limit=32,group='Alle',ticket=sessionStorage.ticket,refreshing;
function save(s){session=s?{access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at||Date.now()/1000+s.expires_in,uid:s.user.id}:null;sessionStorage.eckSession=JSON.stringify(session);$('account').textContent=session?'Mein Konto':'Anmelden'}
async function api(path,data,method=data?'POST':'GET',priv=true){
 if(priv&&session&&session.expires_at<Date.now()/1000+60){
 refreshing??=api('auth/v1/token?grant_type=refresh_token',{refresh_token:session.refresh_token},'POST',false).then(save).catch(e=>{save(null);throw Error('Bitte erneut anmelden.')}).finally(()=>refreshing=null);await refreshing}
 let r=await fetch(base+path,{method,headers:{apikey:key,...(priv&&session?{Authorization:'Bearer '+session.access_token}:{}),'Content-Type':'application/json',...(method==='PATCH'?{Prefer:'return=representation'}:{})},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(16000)});
 let t=await r.text(),x=t?JSON.parse(t):null;
 if(!r.ok)throw Error(({slow:'Bitte warte 30 Sekunden.',catalog:'Ein Artikel ist nicht mehr verfügbar oder der Preis hat sich geändert. Bitte öffne den Warenkorb erneut.',invalid:'Prüfe Name, Telefonnummer, Adresse und Warenkorb (max. 100 Positionen).',confirm:'Bitte bestätige zuerst deine E-Mail.'})[x?.message]|| (r.status===429?'Zu viele Versuche. Bitte später erneut versuchen.':path.startsWith('auth')?'Prüfe E-Mail, Passwort und E-Mail-Bestätigung.':'Verbindung fehlgeschlagen. Bitte neu anmelden und erneut versuchen.'));return x}
function show(title,html){$('heading').textContent=title;$('body').innerHTML=html;$('error').textContent='';if(!modal.open)modal.showModal();modal.scrollTop=0}
$('close').onclick=()=>modal.close();
function handle(fn){return async e=>{e.preventDefault();let b=e.submitter||e.currentTarget;b.disabled=true;try{await fn(e)}catch(err){$('error').textContent=err.message;$('error').scrollIntoView()}finally{b.disabled=false}}}
function login(join=false,after=null){
 show(join?'Konto erstellen':'Anmelden','<form id="auth"><label>E-Mail<input type=email name=email required autocomplete=username></label><label>Passwort<input type=password name=password required autocomplete="'+(join?'new':'current')+'-password" '+(join?'minlength=10 placeholder="Mindestens 10 Zeichen"':'')+'></label><button class="gold">'+(join?'Registrieren':'Anmelden')+'</button></form><p></p><button id="switch">'+(join?'Zur Anmeldung':'Neues Konto erstellen')+'</button><p></p><small>Für Konto und Bestellungen verarbeiten wir deine Daten mit Supabase. <a href="/#datenschutz" target="_blank">Datenschutzhinweise</a></small>');
 $('switch').onclick=()=>login(!join,after);
 $('auth').onsubmit=handle(async e=>{let s=await api('auth/v1/'+(join?'signup?redirect_to=https%3A%2F%2Fhappyeck.de%2Fsortiment.html':'token?grant_type=password'),Object.fromEntries(new FormData(e.target)),'POST',false);
 if(!s.access_token){login(false,after);$('error').textContent='Prüfe dein E-Mail-Postfach und bestätige dein Konto. Danach kannst du dich hier anmelden.';return}
 save(s);modal.close();if(staff)board();else if(after)after();else account()})}
function account(){if(!session)return login();show('Mein Konto','<button id="out">Abmelden</button><h3 style="margin-top:20px">Meine Bestellungen</h3><small></small><div id="mine">Wird geladen …</div>');$('out').onclick=()=>{api('auth/v1/logout?scope=local',{}).catch(()=>{});save(null);localStorage.removeItem('eckBasket');sessionStorage.removeItem('ticket');location.reload()};watchMine($('mine'))}
$('account').onclick=account;if(session)$('account').textContent='Mein Konto';
const groups={'Getränke':['Softdrinks','Getränke','Wasser','Eistee & Säfte','Kaffee & Tee','Alkoholfreies Bier'],'Snacks':['Chips','Pringles Chips','Salzige Snacks','Kerne, Nüsse & Co.','Snacks'],'Süßes':['Schokolade','Haribo & Co.','Kaugummi','Kekse & Gebäck','Bonbons & Kaugummi'],'Eis':['Eis'],'Vorräte':['Lebensmittel','Haushalt','Fertiggerichte'],'Bier & Spirituosen':[],'Tabak & Zubehör':['IQOS','Zigaretten','Tabak','Raucherwaren'],'Vapes & Pods':[],'Energy':['Red Bull','Energy Drinks'],'Weitere':[]};
const groupNames=['Getränke','Energy','Snacks','Süßes','Eis','Vorräte','Bier & Spirituosen','Tabak & Zubehör','Vapes & Pods','Weitere'];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,''),qty=p=>'<div class="qty">'+(cart[p.id]?'<button aria-label="Weniger" data-step="-1" data-id="'+p.id+'">−</button>'+cart[p.id]:'')+'<button class="gold" aria-label="'+esc(p.title)+' hinzufügen" data-step="1" data-id="'+p.id+'">+</button></div>',chosen=()=>products.filter(p=>cart[p.id]),sum=()=>chosen().reduce((s,p)=>s+p.cents*cart[p.id],0);
const saved=new Set(JSON.parse(localStorage.eckSaved||'[]'));
const icons=[
'M8 3h8l2 4v13H6V7z M6 7h12 M6 17h12 M13 9l-3 4h4l-2 3',
'M4 3l2 3-1 12-1 3h16l-1-3-1-12 2-3z M6 6h12 M5 18h14 M9 13l3-4 3 4-3 2z',
'M7 10Q12 4 17 10v4Q12 20 7 14z M7 11L2 8v8l5-3 M17 11l5-3v8l-5-3 M10 15l4-6',
'M6 14V8a6 6 0 0 1 12 0v6q0 2-2 2H8q-2 0-2-2z M10 16v4a2 2 0 0 0 4 0v-4 M10 7v5 M14 7v5',
'M4 7h16l1 14H3z M8 10V6a4 4 0 0 1 8 0v4',
'M6 3h12l-1 7a5 5 0 0 1-10 0z M7 8h10 M12 15v6 M8 21h8',
'M4 5h16v15H4z M4 10h16 M9 15h6',
'M4 5h16v15H4z M4 10h16 M9 15h6'];
function symbol(p){
 const i=Object.values(groups).findIndex(g=>g.includes(p.category)),color=['#dfedff','#ffedd3','#ffe4eb','#e4f6fb','#eee9ff','#f4e3ed','#edf0f5','#edf0f5','#e7e1ff','#eceae5'][i];
 return '<div class="symbol" aria-hidden="true" style="background:'+color+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+(i===8?'M14 2 4 14h7l-1 8 10-13h-7z':icons[i]||icons[4])+'"/></svg></div><button class="fav" data-save="'+p.id+'" aria-label="Favorit für '+esc(p.title)+'" aria-pressed="'+saved.has(p.id)+'"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z"/></svg></button>'
}
function restoreFocus(el){if(el)el.focus({preventScroll:true})}
function resetShop(){history.replaceState(null,'',location.pathname);$('search').value='';$('sort').value='default';filter('Alle');$('search').focus()}
function render(){let q=$('search').value.trim().split(/\s+/).map(norm),a=products.filter(p=>(group==='Alle'||(group==='Favoriten'?saved.has(p.id):groups[group].includes(p.category)))&&(!$('category').value||p.category===$('category').value)&&q.every(term=>p.search.includes(term)));
 let order=$('sort').value;
 if(order==='abc')a.sort((x,y)=>x.title.localeCompare(y.title,'de'));
 if(order==='low'||order==='high')a.sort((x,y)=>Number(x.ask)-Number(y.ask)||(order==='low'?1:-1)*(x.cents-y.cents));
 $('count').textContent=a.length+' Artikel';$('list').innerHTML=a.slice(0,limit).map(p=>'<article class="'+(cart[p.id]?'picked':'')+'">'+symbol(p)+'<small>'+esc(p.category)+(p.restricted?' · 18+':'')+'</small><h3>'+esc(p.title)+'</h3><small>'+esc(p.unit)+'</small><div class="row">'+(p.ask?'<a class="btn" href="tel:+4917661020308">Preis erfragen</a>':'<strong class="push">'+eur(p.cents)+'</strong>'+qty(p))+'</div></article>').join('')||'<div class="empty"><h3>'+(group==='Favoriten'&&!saved.size?'Noch keine Favoriten':'Keine passenden Artikel')+'</h3><p>'+(group==='Favoriten'?'Mit dem Herz speicherst du Artikel auf diesem Gerät.':'Versuche einen anderen Suchbegriff oder setze die Filter zurück.')+'</p><button id="resetShop">Alle Produkte ansehen</button></div>';
 $('more').hidden=a.length<=limit;$('cartBtn').hidden=!chosen().length;$('cartBtn').innerHTML='<span>Warenkorb · '+chosen().reduce((s,p)=>s+cart[p.id],0)+' Artikel</span><b>'+eur(sum())+'</b>'}
function filter(g){
 const active=groupNames.filter(k=>groups[k].length);
 group=['Alle','Favoriten',...active].includes(g)?g:'Alle';limit=32;
 $('chips').innerHTML=['Alle',...active,'Favoriten'].map(k=>'<button aria-pressed="'+(k===group)+'" data-group="'+k+'" class="'+(k===group?'selected':'')+'">'+k+'</button>').join('');
 const options=active.includes(group)?groups[group]:active.flatMap(k=>groups[k]);
 $('category').innerHTML='<option value="">'+(active.includes(group)?'Alle Sorten':'Alle Kategorien')+'</option>'+options.map(c=>'<option>'+esc(c)+'</option>').join('');
 $('category').hidden=options.length<2;
 const params=new URLSearchParams(location.search);
 if(group==='Alle')params.delete('k');else params.set('k',group);
 history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
 render()
}
async function shop(){
 app.innerHTML='<section class="hero"><h1>Sortiment</h1><p>Abholung oder Lieferung · Preis und Uhrzeit bestätigen wir telefonisch.</p></section><div class="filters"><div class="row"><input type="search" id="search" aria-label="Produkte suchen" placeholder="Produkt oder Marke suchen"><select aria-label="Kategorie" id="category"></select><select id="sort" aria-label="Sortierung"><option value="default">Nach Kategorie</option><option value="abc">Name A–Z</option><option value="low">Preis aufsteigend</option><option value="high">Preis absteigend</option></select></div><div class="chips" id="chips"></div></div><div class="row"><b class="push" id="count" aria-live="polite">Sortiment wird geladen …</b><small>Preise inkl. MwSt. und ggf. Pfand</small></div><div class="grid" id="list"></div><button hidden id="more">Weitere Artikel anzeigen</button>';
 try{products=await api('rest/v1/eck_catalog?select=*&order=id&limit=1000',null,'GET',false);let missing=Object.keys(cart).filter(k=>!products.some(p=>String(p.id)===k));if(missing.length){missing.forEach(k=>delete cart[k]);localStorage.eckBasket=JSON.stringify(cart);sessionStorage.removeItem('ticket');ticket=null;$('list').insertAdjacentHTML('beforebegin','<p class="notice">Nicht mehr verfügbare Produkte wurden aus deinem Warenkorb entfernt.</p>')}
 for(let p of products){if(!Object.values(groups).flat().includes(p.category))groups[/vape|flerbar|elfbar|vuse|pods?|e-zigarette/i.test(p.category)?'Vapes & Pods':/energy|red ?bull|monster/i.test(p.category)?'Energy':/bier|wein|spirit|alkohol|mixed drinks|whisk|vodka|wodka|rum|gin\b|sekt|likör|cocktail|longdrink|mixgetränke/i.test(p.category)?'Bier & Spirituosen':/chips|salzig|nüsse|snack/i.test(p.category)?'Snacks':/süß|schoko|bonbon/i.test(p.category)?'Süßes':/saft|säfte|wasser|softdrink|getränke|eistee/i.test(p.category)?'Getränke':'Weitere'].push(p.category);
 p.title=pretty(p.title);p.ask=p.title.includes('Preis auf Anfrage');p.search=norm(p.title+p.category+p.details);let m=p.details.match(/^([\d,]+)\s*(ml|l|g|kg)$/i),u='';
 if(m&&parseFloat(m[1].replace(',','.'))>0){let factor=/^(ml|g)$/i.test(m[2])?1000:1;u=eur((p.cents-p.deposit)*factor/Number(m[1].replace(',','.')))+(/l/i.test(m[2])?'/l':'/kg')}
 p.unit=p.ask?'':[measure(p),p.deposit?'inkl. '+eur(p.deposit)+' Pfand':'',u].filter(Boolean).join(' · ');if(!Number.isInteger(cart[p.id])||cart[p.id]<1||cart[p.id]>50||p.ask)delete cart[p.id]}
 let available=new Set(products.map(p=>p.category));for(let k of groupNames)groups[k]=groups[k].filter(c=>available.has(c));let ranking=groupNames.flatMap(k=>groups[k]);products.sort((a,b)=>ranking.indexOf(a.category)-ranking.indexOf(b.category)||a.title.localeCompare(b.title,'de'));let query=new URLSearchParams(location.search);$('search').value=query.get('q')||'';filter(query.get('k')||'Alle');$('chips').scrollLeft=Math.max(0,$('chips').querySelector('.selected').offsetLeft-60);
 $('sort').onchange=()=>{limit=32;render()};$('more').onclick=()=>{limit+=48;render()};$('search').oninput=()=>{limit=32;let params=new URLSearchParams(location.search);params.delete('q');history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));render()};$('category').onchange=()=>{limit=32;render()};$('cartBtn').onclick=async()=>{let b=$('cartBtn');b.disabled=true;try{let fresh=await api('rest/v1/eck_catalog?select=id,cents&order=id&limit=1000',null,'GET',false);let prices=new Map(fresh.map(p=>[p.id,p.cents]));if(chosen().some(p=>prices.get(p.id)!==p.cents)){show('Sortiment geändert','<p>Ein Artikel ist ausverkauft oder hat einen neuen Preis. Bitte prüfe deinen Warenkorb erneut.</p><button id="reloadShop" class="gold">Shop aktualisieren</button>');$('reloadShop').onclick=()=>location.reload();return}basket()}catch{show('Keine Verbindung','Bitte öffne den Warenkorb noch einmal.')}finally{b.disabled=false}};
 }catch{$('count').innerHTML='Sortiment konnte nicht geladen werden. <a href="/bestellen.html">Andere Bestellwege</a>'}}
document.addEventListener('click',e=>{let {group:g,id,step}=e.target.dataset;if(e.target.id==='resetShop')return resetShop();
 if(e.target.dataset.save){let k=Number(e.target.dataset.save);if(saved.has(k))saved.delete(k);else saved.add(k);localStorage.eckSaved=JSON.stringify([...saved]);render();restoreFocus(document.querySelector('[data-save="'+k+'"]'));return}
 if(g){$('search').value='';history.replaceState(null,'',location.pathname);filter(g);let btn=$('chips').querySelector('.selected');btn.scrollIntoView({inline:'nearest',block:'nearest'});restoreFocus(btn);window.scrollTo(0,document.querySelector('.hero').getBoundingClientRect().bottom+scrollY)}if(!step)return;
 let v=Math.min(50,(cart[id]||0)+Number(step));if(v>0)cart[id]=v;else delete cart[id];localStorage.eckBasket=JSON.stringify(cart);ticket=null;sessionStorage.removeItem('ticket');render();if(modal.open){let pos=modal.scrollTop;basket();modal.scrollTop=pos}let root=modal.open?modal:$('list');restoreFocus(root.querySelector('[data-id="'+id+'"][data-step="'+step+'"]')||root.querySelector('[data-id="'+id+'"]'))});
function basket(){let a=chosen();show('Warenkorb',a.length?(a.some(p=>p.restricted)?'<p class="notice">Dieser Warenkorb enthält Artikel ab 18. Nur Abholung mit Ausweis möglich.</p>':'')+a.map(p=>'<div class="line"><b>'+esc(p.title)+'</b><div class="row">'+qty(p)+'<span class="push"></span>'+eur(cart[p.id]*p.cents)+'</div></div>').join('')+'<div class="summary"><div class="row"><strong>Warenwert</strong><strong>'+eur(sum())+'</strong></div><small>Inkl. MwSt. und '+eur(a.reduce((s,p)=>s+p.deposit*cart[p.id],0))+' Pfand</small><p>Etwaige Lieferkosten besprechen wir vor deiner Zusage.</p></div><button id="next" class="gold">'+(session?'Weiter zur Anfrage':'Anmelden und weiter')+'</button>':'<div class="summary">Dein Warenkorb ist leer. Mit dem Plus fügst du Produkte hinzu.</div><button id="browse" class="gold">Produkte ansehen</button>');if(!a.length)$('browse').onclick=()=>modal.close();if(a.length)$('next').onclick=()=>session?checkout():login(false,checkout)}
function checkout(){let adult=chosen().some(p=>p.restricted);
 show('Bestellung anfragen','<details class="summary"><summary>'+eur(sum())+' Warenwert inkl. Pfand</summary>'+chosen().map(p=>'<p>'+cart[p.id]+' × '+esc(p.title)+' · '+eur(p.cents*cart[p.id])+'</p>').join('')+'</details><form id="send"><label>Vor- und Nachname<input name="client_name" required minlength="2" maxlength="80" autocomplete="name"></label><label>Telefon für Rückfragen<input type="tel" name="telephone" required minlength="6" maxlength="30" autocomplete="tel"></label><label>Bestellart<select id="mode"><option>Abholung</option>'+(adult?'':'<option>Lieferung in Hamm anfragen</option>')+'</select></label><p id="pickup">Caldenhofer Weg 207, Hamm</p><fieldset hidden disabled id="delivery"><legend>Lieferadresse</legend><label>Straße<input required id="street" minlength="2" maxlength="70" autocomplete="address-line1"></label><label>Hausnummer<input required id="house" pattern=".*[0-9].*" maxlength="12"></label><label>Postleitzahl<input required id="zip" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" autocomplete="postal-code"></label><label>Ort<input required id="town" value="Hamm" minlength="2" maxlength="40" autocomplete="address-level2"></label><label>Klingel oder Etage (optional)<input id="bell" maxlength="70"></label></fieldset>'+(adult?'<label><span><input style="width:auto" type="checkbox" required> Ich bin mindestens 18 Jahre alt und zeige bei der Abholung meinen Ausweis.</span></label>':'')+'<small>Unverbindliche Anfrage. Wir rufen dich an und vereinbaren Gesamtpreis, ggf. Lieferkosten und Zahlungsart. Kontakt und Warenkorb gehen an Happy Eck und werden bei Supabase gespeichert.</small><button class="gold">Unverbindlich anfragen</button><button type="button" id="back">Zum Warenkorb</button></form>');
 $('back').onclick=basket;$('mode').onchange=()=>{let d=!!$('mode').selectedIndex;$('delivery').hidden=!d;$('delivery').disabled=!d;$('pickup').hidden=d};
 $('send').onsubmit=handle(async e=>{if($('mode').selectedIndex&&($('street').value.trim().length<2||$('town').value.trim().length<2))throw Error('Bitte gib Straße und Ort ein.');ticket??=crypto.randomUUID();sessionStorage.ticket=ticket;let id=await api('rest/v1/rpc/eck_submit',{ticket,...Object.fromEntries(new FormData(e.target)),address_line:$('mode').selectedIndex?'Lieferung · '+[$('street').value.trim()+' '+$('house').value.trim(),$('zip').value+' '+$('town').value.trim(),$('bell').value.trim()].filter(Boolean).join(', '):'Abholung',basket:chosen().map(p=>({id:p.id,qty:cart[p.id],price:p.cents}))});
 cart={};ticket=null;localStorage.removeItem('eckBasket');sessionStorage.removeItem('ticket');render();show('Anfrage eingegangen','<p>Deine Nummer ist <b>#'+esc(id.slice(0,8))+'</b>. Bitte warte auf unseren Anruf. Hier kannst du Status und Uhrzeit verfolgen.</p><button class="gold" id="track">Bestellung verfolgen</button>');$('track').onclick=account})}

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
 <div class="row"><b class="push">Warenwert</b><strong>${eur(o.total)}</strong></div>
 ${team?`<div class="actions">${!done(o)&&next?`<button class="gold" data-next="${o.id}">${({Angenommen:'Annehmen & Zeit wählen','In Vorbereitung':'Vorbereitung starten',Abholbereit:'Abholbereit melden',Unterwegs:'Lieferung starten',Erledigt:pick?'Abholung abschließen':'Als geliefert markieren'})[next]}</button>`:''}<button data-edit="${o.id}">Status und Zeit ändern</button></div>`:''}</article>`
}
let current=[],view='open',stock=[],stockLimit=40,customerTimer,version=0;
function watchMine(target){
 clearInterval(customerTimer);let loading=false,last='';
 async function refresh(){
 if(!target.isConnected||!modal.open||!session){clearInterval(customerTimer);return}
 if(loading)return;loading=true;
 try{let rows=await api('rest/v1/eck_orders?customer=eq.'+encodeURIComponent(session.uid)+'&order=placed.desc&limit=50');
 let sig=JSON.stringify(rows);if(last!==sig){target.innerHTML=rows.map(o=>card(o,false)).join('')||'Noch keine Bestellungen.';last=sig}
 target.previousElementSibling.textContent='Aktualisiert um '+timeDE(Date.now())+' Uhr · automatische Aktualisierung'
 }catch{target.previousElementSibling.textContent='Keine Verbindung. Bitte erneut anmelden.'}finally{loading=false}}
 refresh();customerTimer=setInterval(refresh,7000)
}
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
 $('times').onclick=e=>{if(!e.target.dataset.min)return;eta=new Date(Date.now()+60000*Number(e.target.dataset.min)).toISOString();$('clock').value='';preview()};
 $('clock').oninput=()=>{eta=null;let t=$('clock').value;if(t){let now=Date.now();for(let i=1;i<=1500;i++){let d=new Date(now+60000*i);if(clockFormatter.format(d)===t){eta=d.toISOString();break}}}preview()};
 $('update').onsubmit=handle(async e=>{
 let state=$('stage').value;
 if(!$('times').hidden&&state!=='Neu'&&(!eta||Date.parse(eta)<=Date.now()))throw Error('Bitte eine zukünftige Uhrzeit wählen.');
 let r=await desk({action:'order',id:o.id,old:o.state,prior:o.eta,state,eta:$('times').hidden?null:eta});
 if(!r.length)throw Error('Die Bestellung wurde bereits geändert. Bitte schließen und neu öffnen.');
 modal.close();version++;previous='';poll()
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
 let list=stock.filter(p=>(!$('stockCategory').value||p.category===$('stockCategory').value)&&(!mode||String(p.active)===mode)&&terms.every(t=>norm(p.title+p.category+p.details).includes(t))).sort((a,b)=>a.title.localeCompare(b.title,'de'));
 $('stockMsg').textContent=list.length+' Treffer · '+stock.filter(x=>!x.active).length+' ausverkauft im Sortiment';
 $('stockList').innerHTML=list.slice(0,stockLimit).map(p=>`<div class="stockrow"><div><b>${esc(pretty(p.title))}</b><br><small>${esc(p.category)} · ${p.title.includes('Preis auf Anfrage')?'Preis auf Anfrage':eur(p.cents)}</small></div><div class="stockAction"><span class="${p.active?'':'off'}">${p.active?'Verfügbar':'Ausverkauft'}</span><button class="${p.active?'':'gold'}" data-stock="${p.id}">${p.active?'Als ausverkauft markieren':'Wieder aktivieren'}</button></div></div>`).join('')||'<p>Keine passenden Produkte.</p>';
 $('moreStock').hidden=list.length<=stockLimit
}
function setupDesk(){
 $('stockArea').innerHTML=`<div class="row"><input type="search" id="findStock" placeholder="Produkt oder Marke suchen" aria-label="Produktsuche"><select id="stockCategory" aria-label="Kategorie"></select><select id="availability" aria-label="Verfügbarkeit"><option value="">Alle Produkte</option><option value="false">Ausverkauft</option><option value="true">Verfügbar</option></select></div><p id="stockMsg" role="status"></p><div id="stockList"></div><button hidden id="moreStock">Mehr anzeigen</button>`;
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
 $('tabs').onclick=e=>{let v=e.target.dataset.view;if(!v||busy)return;view=v;version++;historyMode=v==='archive';previous='';
 for(let b of $('tabs').children)b.setAttribute('aria-pressed',String(b===e.target));
 $('overview').hidden=v!=='open';current=[];$('orders').hidden=v==='stock';$('orders').innerHTML='';$('stockArea').hidden=v!=='stock';if(v==='stock')loadStock();poll()};
 $('reload').onclick=()=>{if(view==='stock')loadStock();poll()};
 $('orders').onclick=e=>{let b=e.target.closest('button');if(!b)return;let o=current.find(x=>x.id===(b.dataset.next||b.dataset.edit));if(o)editOrder(o,!!b.dataset.next)}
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
function settings(){
 modal.classList.add('drawer');modal.addEventListener('close',()=>modal.classList.remove('drawer'),{once:true});
 show('Einstellungen',`<h3>Neue Bestellungen</h3><p class="muted">Der Ton wiederholt sich, solange Bestellungen auf Annahme warten.</p>
 <label>Lautstärke <output id="volLabel">${level} %</output><input type="range" min="20" max="100" step="5" id="vol" value="${level}"></label>
 <label>Erinnerung<select id="repeat">${[7,14,21].map(n=>`<option value="${n}" ${repeat===n?'selected':''}>Alle ${n} Sekunden</option>`).join('')}</select></label>
 <button id="sample">Ton anhören</button><p id="soundInfo" role="status"></p><hr>
 <h3>Darstellung</h3><label>Bestellkarten<select id="density"><option value="normal">Standard</option><option value="compact">Kompakt</option></select></label>
 <small>Änderungen werden auf diesem Gerät gespeichert.</small><hr><a href="/admin/">Zum Admin-Bereich</a><a href="/sortiment.html">Shop ansehen</a>${session?'<button id="logoutDesk">Abmelden</button>':''}`);
 $('vol').oninput=e=>{localStorage.eckVolume=level=+e.target.value;$('volLabel').textContent=level+' %'};
 $('repeat').onchange=e=>{localStorage.eckRepeat=repeat=+e.target.value};
 $('density').value=document.body.classList.contains('compact')?'compact':'normal';
 $('density').onchange=e=>{localStorage.eckDensity=e.target.value;document.body.classList.toggle('compact',e.target.value==='compact')};
 $('sample').onclick=()=>{wake();if(audio)audio.resume().then(()=>{chime();audioInfo()}).catch(audioInfo)};
 audioInfo();
 if($('logoutDesk'))$('logoutDesk').onclick=logoutDesk
}
function logoutDesk(){unanswered.clear();clearInterval(timer);api('auth/v1/logout?scope=local',{}).catch(()=>{});save(null);location.reload()}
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
 $('openCount').textContent=rows.length;
 for(let [key,value] of Object.entries({all:rows.length,new:fresh.length,delivery:rows.filter(o=>!pickup(o)).length,pickup:rows.filter(pickup).length}))$('num-'+key).textContent=value;
 $('incoming').hidden=!fresh.length||(view==='open'&&['all','new'].includes(filterBy));$('incoming').textContent=fresh.length===1?'1 neue Bestellung ansehen':fresh.length+' neue Bestellungen ansehen';
}
function paint(){
 const rows=current.filter(o=>historyMode||filterBy==='all'||(filterBy==='new'?o.state==='Neu':filterBy==='pickup'?pickup(o):!pickup(o)));
 $('orders').innerHTML=rows.map(o=>card(o,true)).join('')||`<div class="blank"><svg width="54" height="54" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M5 26l7-15h24l7 15v12H5zM5 26h12l3 5h8l3-5h12M18 18h12"/></svg><h2>${historyMode?'Archiv ist leer':filterBy==='all'?'Keine offenen Bestellungen':'Keine passenden Bestellungen'}</h2><p>${historyMode?'Abgeschlossene und abgelehnte Anfragen erscheinen hier.':'Neue Bestellungen erscheinen automatisch.'}</p></div>`
}
function layout(){
 app.innerHTML=`<div class="deskHead"><h1>Live Orders</h1><span id="status" role="status">Verbinde …</span><button aria-label="Aktualisieren" id="reload"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 5v6h-6M20 11a8 8 0 1 0-2 7"/></svg></button></div>
 <div id="tabs"><button data-view="open" aria-pressed="true">Bestellungen <span id="openCount"></span></button><button data-view="stock">Produkte</button><button data-view="archive">Archiv</button></div>
 <button hidden id="incoming" class="gold"></button>
 <div id="overview">${[['all','Offen'],['new','Neu'],['delivery','Lieferung'],['pickup','Abholung']].map(([key,title])=>`<button data-filter="${key}" aria-pressed="${key==='all'}"><span>${title}</span><b id="num-${key}">–</b></button>`).join('')}</div>
 <section hidden id="stockArea" class="panel"></section><div class="grid" id="orders"></div>`;
 $('overview').onclick=e=>{let b=e.target.closest('button');if(!b)return;filterBy=b.dataset.filter;$('incoming').hidden=!unanswered.size||['all','new'].includes(filterBy);for(let el of $('overview').children)el.setAttribute('aria-pressed',String(el===b));paint()};
 $('incoming').onclick=()=>{$('tabs').firstElementChild.click();$('overview').children[1].click()};
 ready=true
}

async function poll(){
 if(fetching)return;fetching=true;let v=version;
 try{
 let rows=await api('rest/v1/eck_orders?state=not.in.(Erledigt,Abgelehnt)&order=placed.asc&limit=1000');
 let fresh=rows.filter(o=>o.state==='Neu');document.title=(fresh.length?'('+fresh.length+') ':'')+'Live Orders';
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
 clearInterval(timer);app.className='wrap staff';app.innerHTML='<section class="gate"><img src="/assets/logo.jpg" alt="" width="68"><h1>Live Orders</h1><p id="status">Bitte melde dich mit deinem Teamkonto an.</p><button class="gold" id="enter">Als Team anmelden</button></section>';
 $('enter').onclick=session?logoutDesk:()=>login();
 if(!session)return;
 $('enter').textContent='Konto wechseln';$('status').textContent='Zugang wird geprüft …';
 try{let roles=await api('rest/v1/admin_users?select=user_id&limit=1');if(!roles.length){$('status').textContent='Nur für das Kiosk-Team. Bitte verwende dein Admin-Konto.';return}}catch{$('status').textContent='Zugriff konnte nicht geprüft werden. Bitte erneut anmelden.';return}
 layout();
 setupDesk();poll();timer=setInterval(poll,7000)}
let fetching=false;
if(staff){initStaff();board()}else {
 shop();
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