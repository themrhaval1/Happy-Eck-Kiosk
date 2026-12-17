(()=>{
 const viewer=document.querySelector('#viewer29')
 if(!viewer?.showModal)return
 const links=[...document.querySelectorAll('.photos29 a')]
 const [close,prev,next]=viewer.querySelectorAll('button')
 const picture=viewer.querySelector('img')
 let current=0,start
 function show(i){
  current=(i+links.length)%links.length
  const link=links[current]
  picture.alt=link.querySelector('img').alt
  picture.src=link.href
  viewer.querySelector('span').textContent=link.querySelector('span').textContent+' · '+(current+1)+' / '+links.length
  if(!viewer.open)viewer.showModal()
 }
 links.forEach((link,i)=>link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  show(i)
 }))
 close.onclick=()=>viewer.close()
 prev.onclick=()=>show(current-1)
 next.onclick=()=>show(current+1)
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 viewer.onkeydown=e=>{
  if(e.key==='ArrowRight')show(current+1)
  if(e.key==='ArrowLeft')show(current-1)
 }
 picture.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 picture.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  const dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))show(current+(dx<0?1:-1))
 }
})()