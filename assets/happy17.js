(()=>{
const $=s=>document.querySelector(s)
const path=location.pathname
const grouped=path.startsWith('/dpd')||path.startsWith('/gls')
for(const a of document.querySelectorAll('.top a[href]')){
 const target=a.getAttribute('href')
 if(target===path||target==='/'&&path==='/index.html')a.setAttribute('aria-current','page')
 if(grouped&&a.matches('.wide[href="/gls.html"]'))a.classList.add('current17')
}
function reveal(){
 const key=location.hash.slice(1)
 if(!key)return
 let node=document.getElementById(key)
 if(!node)return
 for(let parent=node;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true
 if(node.closest('.extras'))node.scrollIntoView()
}
reveal();window.addEventListener('hashchange',reveal)
const street=$('[data-copy]')
if(street)street.onclick=async()=>{
 try{await navigator.clipboard.writeText(street.dataset.copy);street.textContent='Adresse kopiert'}
 catch{const selection=getSelection(),range=document.createRange();range.selectNodeContents($('.address'));selection.removeAllRanges();selection.addRange(range);street.textContent='Adresse markiert · jetzt kopieren'}
}
const gift=$('.credit #search')
if(gift){
 const b=document.createElement('button');b.type='button';b.className='clear17';b.textContent='Zurücksetzen';gift.closest('.tools').append(b)
 b.onclick=()=>{gift.value='';gift.dispatchEvent(new Event('input'));$('#filters button')?.click();gift.focus()}
}
const msg=$('#contact-message')
if(msg){const count=document.createElement('small');msg.after(count);msg.oninput=()=>{count.textContent=msg.value.length+' / '+msg.maxLength};msg.oninput()}
const cv=$('#app-cv')
if(cv){const label=document.createElement('span');cv.after(label);label.className='file17';cv.addEventListener('change',()=>{label.textContent=cv.files.length?'Dateigröße · '+(cv.files[0].size/1048576).toLocaleString('de-DE',{maximumFractionDigits:2})+' MB':''})}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 if(b.id==='allGroups'){
 const expanded=$('#chips').classList.toggle('wide17');b.setAttribute('aria-expanded',expanded);b.textContent=expanded?'Einklappen':'Alle Kategorien'
 }
 if(b.classList.contains('eye17')){
 const input=$('#auth input[name=password]');if(!input)return
 input.type=input.type==='password'?'text':'password';b.setAttribute('aria-pressed',input.type==='text');b.textContent=input.type==='text'?'Passwort ausblenden':'Passwort anzeigen'
 }
 if(b.matches('a[href="/sortiment.html#konto"]')&&$('.market #account')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();$('#account').click()}
})
if($('.dpd-start')){
 const check=()=>{if(Date.now()>=Date.parse('2026-12-19T00:00:00+01:00'))document.querySelectorAll('.dpd-start').forEach(t=>t.hidden=true)}
 check();setInterval(check,60000)
}
if($('.site17')&&!$('.market')){
 const a=$('.userHome span');if(a&&a.textContent==='Mein Konto')a.textContent='Konto'
}
})();
