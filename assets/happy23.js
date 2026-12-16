(()=>{
 const $=q=>document.querySelector(q)
 if($('.site17')){
  const menu=$('#nav-links')
  if(menu){
   const parts=[['Bestellen',['/sortiment.html','/bestellen.html','/liefergebiet.html','/sortiment.html#konto']],['Im Kiosk',['/oeffnungszeiten.html','/anfahrt/','/gls.html','/dpd.html','/guthaben.html']],['Kontakt',['/kontakt.html','/jobs.html','tel:+4917661020308']]]
   for(const [name,links] of parts){
    const group=document.createElement('div')
    group.className='nav23'
    const title=document.createElement('strong');title.textContent=name;group.append(title)
    for(const url of links){
     const a=menu.querySelector('a[href="'+url+'"]')
     if(a){if(url==='/bestellen.html')a.textContent='Bestellwege';group.append(a)}
    }
    menu.append(group)
   }
  }
  const quick=$('.quick18')
  if(quick)quick.children[1].setAttribute('aria-label','Zum Onlineshop')
  for(const a of document.querySelectorAll('.top .bag'))a.addEventListener('focus',()=>a.setAttribute('aria-label','Warenkorb, '+($('#bagCount')?.textContent||0)+' Artikel'))
  const gift=$('.credit #search')
  if(gift){
   const sync=()=>{const btn=$('.clear17');if(btn)btn.hidden=!gift.value&&!$('.filters button.active:not(:first-child)')}
   gift.addEventListener('input',sync);document.addEventListener('click',sync);sync()
  }
  if($('.market')||gift){
   const up=document.createElement('button');up.id='up23';up.type='button';up.setAttribute('aria-label','Zurück zur Suche')
   up.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21V4m-7 7 7-7 7 7"/></svg>'
   up.onclick=()=>{window.scrollTo(0,0);$('#search')?.focus({preventScroll:true})}
   document.body.append(up)
   const check=()=>up.hidden=window.scrollY<innerHeight*.85
   window.addEventListener('scroll',check,{passive:true});check()
  }
  document.addEventListener('error',e=>{
   const img=e.target
   if(img.tagName==='IMG'&&img.closest('.packshot,.categories23,.cartLine')){
    img.hidden=true
    if(img.closest('.packshot'))img.parentNode.replaceWith(Object.assign(document.createElement('div'),{className:'noPhoto',textContent:'Bild nicht verfügbar'}))
   }
  },true)
 }
 if($('.office')&&location.hash==='#geraet'){
  $('#login-title').textContent='Gerät freigeben'
  $('#login-title + p').textContent='Nach der Anmeldung legst du die PIN für Live Orders fest.'
 }
})()
;(()=>{
 if(!document.body.matches('.market'))return
 const el=id=>document.getElementById(id)
 window.addEventListener('hashchange',()=>{
  const id=location.hash==='#konto'?'account':location.hash==='#warenkorb'?'cartBtn':''
  if(id&&el(id)&&!el(id).disabled){history.replaceState(null,'',location.pathname+location.search);el(id).click()}
 })
 let chips
 function fit(){
  if(!chips?.clientWidth)return
  const rest=[...chips.children].filter(b=>!b.classList.contains('selected'))
  rest.forEach(b=>b.hidden=false)
  let room=chips.clientWidth-(chips.querySelector('.selected')?.offsetWidth||0)
  for(const b of rest){
   if(!b.offsetWidth)continue
   const gap=parseFloat(getComputedStyle(chips).columnGap)||0
   if(b.offsetWidth+gap>room)b.hidden=true
   else room-=b.offsetWidth+gap
  }
  chips.scrollLeft=0
 }
 const observer=new MutationObserver(()=>{
  if(!el('chips'))return
  observer.disconnect();chips=el('chips')
  new ResizeObserver(fit).observe(chips)
  new MutationObserver(fit).observe(chips,{childList:true})
  fit()
 })
 observer.observe(el('app'),{childList:true})
})()
