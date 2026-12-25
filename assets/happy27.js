(()=>{
 for(const [button,id] of [['open-directions','directions-dialog']]){
 const link=document.getElementById(button),dialog=document.getElementById(id);
 if(!dialog?.showModal||!link)continue;
 link.setAttribute('aria-haspopup','dialog');
 link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();dialog.showModal()};
 dialog.onclick=e=>{if(e.target===dialog||e.target.id==='close-directions')dialog.close()}
 }
 function reveal(){const target=document.getElementById(location.hash.slice(1));if(target?.tagName==='DETAILS')target.open=true}
 reveal();window.addEventListener('hashchange',reveal);
 if(document.querySelector('#dpd small')&&Date.now()>=Date.parse('2026-12-19T00:00:00+01:00'))document.querySelector('#dpd small').textContent='Pakete & Retouren';
})();
(()=>{
 const modal=document.getElementById('eck-photo');
 if(!modal?.showModal)return;
 const photo=modal.querySelector('img');
 document.querySelectorAll('.eck-photos a').forEach(link=>{
  link.addEventListener('click',event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   photo.src=link.href;
   photo.alt=link.querySelector('img').alt;
   modal.showModal();
  });
 });
 modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
})();

;
(()=>{
 if(document.querySelector('.quick18'))return
 const bar=document.createElement('div')
 bar.className='quick18';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Schnellzugriff')
 const shop='/bestellen.html'
 const links=[
 ['Start','/','M3 10 12 3l9 7v11h-6v-7H9v7H3Z'],
 ['Bestellen',shop,'M4 8h16l1 13H3ZM8 10V7a4 4 0 0 1 8 0v3'],
 ['Anfahrt','/anfahrt/','M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0'],
 ['Kontakt','/kontakt.html','M3 5h18v14H3ZM3 5l9 8 9-8']]
 bar.innerHTML=links.map(([name,url,d])=>'<a href="'+url+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'+name+'</a>').join('')
 document.body.append(bar)
 function update(){
 const active=links.findIndex(([,url])=>url===location.pathname || url==='/'&&location.pathname==='/index.html')
 Array.from(bar.children).forEach((a,i)=>i===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 }
 update()
 })();;
(()=>{
 const $=q=>document.querySelector(q)
 if($('.site17')&&!$('.office')){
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
})();