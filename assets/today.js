(()=>{
 const el=document.getElementById('week');
 const fmt=new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',weekday:'long',hour:'2-digit',hourCycle:'h23'});
 function update(){
 const parts=fmt.formatToParts(new Date()),part=k=>parts.find(p=>p.type===k).value;
 const day=part('weekday'),overnight=+part('hour')===0&&['Samstag','Sonntag'].includes(day);
 const end=['Freitag','Samstag'].includes(day)?'01:00':'00:00';
 el.innerHTML='<b>Heute · '+day+'</b><span>'+(overnight?'Noch bis 01:00 Uhr · ':'')+'Kiosk 08:30–'+end+' Uhr</span><a href="/anfahrt/">Route planen</a>'
 }
 update();setInterval(update,60000)
})();
