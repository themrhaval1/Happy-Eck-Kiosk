/* Berlin calendar, no tracking, no external dependencies. */
(() => {
  const update = () => {
    const parts = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',month:'numeric',day:'numeric'}).formatToParts(new Date());
    const month = Number(parts.find(p=>p.type==='month').value);
    const day = Number(parts.find(p=>p.type==='day').value);
    const christmas = (month===11 && day>=25)||(month===12 && day<=26);
    const newYear = (month===12 && day>=27)||(month===1 && day<=2);
    const season = christmas?'christmas':newYear?'new-year':'';
    document.body.dataset.happySeason=season;
    const c=document.querySelector('.happy-special-christmas');
    const n=document.querySelector('.happy-special-newyear');
    if(c)c.hidden=!christmas;
    if(n)n.hidden=!(christmas||newYear);
    const header=document.querySelector('body > header');
    let strip=document.querySelector('.season-strip');
    if(!season){if(strip)strip.remove();return;}
    if(header&&!strip){
      strip=document.createElement('div');
      strip.className='season-strip';
      header.after(strip);
    }
    if(strip)strip.textContent=christmas?'✦  Eine schöne Weihnachtszeit wünscht Happy Eck!  ·  Fr & Sa bis 01:00 Uhr geöffnet':'✦  Guten Rutsch und ein frohes neues Jahr wünscht Happy Eck!';
  };
  update();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)update();});
})();