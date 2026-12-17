(()=>{
 if(!document.body.matches('.site17'))return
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
 })();