(()=>{
 const menu=document.getElementById('he-menu'),open=document.getElementById('he-menu-button');
 if(menu?.showModal&&open){open.onclick=()=>{menu.showModal();open.setAttribute('aria-expanded','true')};open.setAttribute('aria-expanded','false');menu.onclick=e=>{if(e.target===menu||e.target.closest('[data-close],a'))menu.close()};menu.onclose=()=>open.setAttribute('aria-expanded','false')}
 const dirs=document.getElementById('directions-dialog'),link=document.getElementById('open-directions');
 if(dirs?.showModal&&link){link.setAttribute('aria-haspopup','dialog');link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();dirs.showModal()};dirs.onclick=e=>{if(e.target===dirs||e.target.closest('#close-directions'))dirs.close()}}
 function reveal(){const node=document.getElementById(location.hash.slice(1));if(node?.tagName==='DETAILS')node.open=true}
 window.addEventListener('hashchange',reveal);reveal();
 const year=document.getElementById('neujahr'),offer=document.querySelector('.comet27'),end=Date.parse('2027-01-01T00:00:00+01:00'),start=Date.parse('2026-12-31T00:00:00+01:00'),finish=Date.parse('2027-01-02T00:00:00+01:00');let loaded=false;
 const update=()=>{
  const now=Date.now(),active=now>=start&&now<end;
  if(year){year.hidden=now<start||now>=finish;document.getElementById('he-countdown').hidden=!active;
  if(active){let sec=Math.max(0,Math.ceil((end-now)/1000));for(const [id,value] of [['he-hours',Math.floor(sec/3600)],['he-minutes',Math.floor(sec%3600/60)],['he-seconds',sec%60]])document.getElementById(id).textContent=String(value).padStart(2,'0')}
  else if(now>=end&&now<finish){document.getElementById('he-year-date').textContent='1. Januar 2027';document.getElementById('he-year-title').textContent='Frohes neues Jahr 2027!'}}
  if(offer){if(active&&!loaded){loaded=true;const style=document.createElement('link');style.rel='stylesheet';style.href='/assets/comet27.css';style.onload=()=>{offer.hidden=Date.now()>=end};document.head.append(style)}if(!active)offer.hidden=true}
 };
 update();if(Date.now()<finish)setInterval(update,1000);document.addEventListener('visibilitychange',update);
})();