(()=>{
const form=document.querySelector('#feeForm'),week=document.querySelector('#calendar15')
if(form){
 let data
 const f=form.elements,out=form.querySelector('output'),list=form.querySelector('datalist')
 const norm=s=>s.toLowerCase().replaceAll('ß','ss').replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('strasse','str').replace(/[ .-]/g,'')
 const load=()=>data??=Promise.all(Array.from({length:6},(_,i)=>fetch('/assets/wege-'+i+'.json').then(r=>r.json()))).then(a=>a.flat()).catch(e=>{data=null;throw e})
 form.oninput=async e=>{
 out.textContent=''
 if(e.target!==f.zip)return
 list.replaceChildren()
 if(f.zip.value.length!==5)return
 try{let a=await load();list.replaceChildren(...a.filter(x=>x[0]===f.zip.value).map(x=>new Option(x[2],x[2])))}catch{}
 }
 form.onsubmit=async e=>{
 e.preventDefault();out.textContent='Adresse wird geprüft …'
 try{
 const roads=await load(),hits=[]
 for(let [zip,town,street,houses] of roads){
 if(zip!==f.zip.value||norm(street)!==norm(f.street.value))continue
 for(const [house,m] of Object.entries(houses))if(house.replaceAll(' ','').toLowerCase()===f.number.value.replaceAll(' ','').toLowerCase())hits.push({town,street,house,m})
 }
 if(hits.length!==1){out.textContent='Adresse nicht eindeutig gefunden. Prüfe PLZ, Straße und Hausnummer.';return}
 const {town,street,house,m}=hits[0]
 out.textContent=street+' '+house+', '+town+' · '+(m<1000?m+' m':(m/1000).toLocaleString('de-DE',{maximumFractionDigits:3})+' km')+' · '+(m>10000?'Außerhalb des Liefergebiets. Abholung ist möglich.':'Liefergebühr '+(m<=3000?'2,99':m<=6000?'5,00':'6,50')+' €')
 }catch{out.textContent='Die Strecke ist gerade nicht verfügbar. Versuch es später erneut.'}
 }
}
if(week){
 const update=()=>{
 const days=['Mo','Di','Mi','Do','Fr','Sa','So'],today=new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',weekday:'short'}).format(new Date()).slice(0,2)
 week.innerHTML=days.map((d,i)=>'<div '+(d===today?'aria-current="date"':'')+'><b>'+d+'</b><span>08:30</span><strong>'+(i===4||i===5?'01:00':'00:00')+'</strong></div>').join('')
 }
 update();setInterval(update,60000)
}
if(document.body.classList.contains('desk')){
 const due=()=>document.querySelectorAll('article[data-due]').forEach(a=>{
 const stamp=Number(a.dataset.due);if(!stamp)return
 const min=Math.ceil((stamp-Date.now())/60000)
 a.dataset.alert=min<0?'late':min<=10?'soon':'normal'
 let el=a.querySelector('.due15')
 if(!el){el=document.createElement('div');el.className='due15';a.firstElementChild.after(el)}
 const label=min<0?'Termin seit '+(-min)+' Min. überschritten':min===0?'Jetzt fällig':'Noch '+min+' Min.';if(el.textContent!==label)el.textContent=label
 })
 new MutationObserver(due).observe(document.querySelector('#app'),{childList:true,subtree:true})
 setInterval(due,20000)
}
})()
