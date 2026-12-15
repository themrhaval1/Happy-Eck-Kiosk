(()=>{
 if(!document.body.matches('.site17'))return
 const bar=document.createElement('div')
 bar.className='quick18';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Schnellzugriff')
 const shop='/sortiment.html'
 const links=[
 ['Start','/','M3 10 12 3l9 7v11h-6v-7H9v7H3Z'],
 ['Shop',shop,'M4 8h16l1 13H3ZM8 10V7a4 4 0 0 1 8 0v3'],
 ['Favoriten',shop+'?k=Favoriten','M12 21 3.8 13C-2 6 6 0 12 6c6-6 14 0 8.2 7Z'],
 ['Konto',shop+'#konto','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 1 1 16 0Z']]
 bar.innerHTML=links.map(([name,url,d])=>'<a href="'+url+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'+name+'</a>').join('')
 document.body.append(bar)
 function update(){
 const active=document.body.matches('.entrance')?0:document.body.matches('.market')?(document.querySelector('[data-group="Favoriten"].selected')?2:1):-1
 Array.from(bar.children).forEach((a,i)=>i===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 }
 update()
 if(document.body.matches('.market')){
 bar.lastChild.onclick=e=>{e.preventDefault();e.stopPropagation();document.getElementById('account').click()}
 new MutationObserver(update).observe(document.getElementById('app'),{childList:true,subtree:true})
 }
})()
