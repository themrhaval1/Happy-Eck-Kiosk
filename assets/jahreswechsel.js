(()=>{
 const banner=document.querySelector('.year')
 const clock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'})
 function refresh(){
  const date=clock.format(new Date())
  const holiday=['2026-12-24','2026-12-25','2026-12-26','2026-12-31','2027-01-01'].includes(date)
  document.querySelector('#kiosk-live').classList.toggle('regularHours',holiday)
  document.querySelector('.holiday').hidden=!holiday
  banner.hidden=date<'2026-12-24'||date>'2027-01-01'
  banner.querySelector('span').textContent=date==='2027-01-01'?'Frohes neues Jahr':'Guten Rutsch ins Jahr'
 }
 refresh()
 setInterval(refresh,60000)
 document.addEventListener('visibilitychange',refresh)
})()
