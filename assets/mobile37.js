(()=>{
const nav=document.querySelector('.head27')
if(!nav||!window.HTMLDialogElement)return
const dialog=document.createElement('dialog'),button=document.createElement('button')
button.id='open37';button.setAttribute('aria-label','Menü');button.type='button';button.setAttribute('aria-haspopup','dialog')
button.setAttribute('aria-controls','menu37');button.setAttribute('aria-expanded','false')
button.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18"/></svg><span>Menü</span>'
dialog.id='menu37';dialog.setAttribute('aria-labelledby','title37')
dialog.innerHTML='<div><strong id="title37">Menü</strong><button type="button" aria-label="Menü schließen" autofocus>×</button></div><nav aria-label="Alle Seiten"></nav>'
const grid=dialog.querySelector('nav')
const names={'/gls.html':'GLS Paketshop','/dpd.html':'DPD Paketshop'}
for(const a of nav.querySelectorAll('.brand27,.items27 a,.zone27')){
 const link=document.createElement('a')
 link.href=a.href;link.textContent=a.pathname==='/'?'Startseite':names[a.pathname]||a.textContent.trim()
 if(a.pathname===location.pathname.replace(/index\.html$/,''))link.setAttribute('aria-current','page')
 grid.appendChild(link)
}
nav.append(button);document.body.append(dialog)
button.onclick=()=>{dialog.showModal();button.setAttribute('aria-expanded','true')}
dialog.onclick=e=>{if(e.target.closest('button,a')||e.target===dialog)dialog.close()}
dialog.onclose=()=>button.setAttribute('aria-expanded','false')
matchMedia('(min-width: 991px)').addEventListener('change',e=>{if(e.matches)dialog.close()})
window.addEventListener('pagehide',()=>dialog.close())
const days=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag']
const calendar=document.querySelector('#calendar15')
if(calendar){
 const labelDays=()=>Array.from(calendar.children).forEach((row,i)=>row.querySelector('b')?.setAttribute('data-day',days[i]))
 labelDays()
 new MutationObserver(labelDays).observe(calendar,{childList:true})
}
document.querySelectorAll('input[type=tel]').forEach(x=>x.inputMode='tel')
const zip=document.querySelector('#feeForm [name=zip]')
if(zip){zip.inputMode='numeric';zip.autocomplete='postal-code'}
})()