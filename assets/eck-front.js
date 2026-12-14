(()=>{
 const menu=document.querySelector('.menu');
 document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
 for(const [button,id] of [['startOrder','orderChoice'],['open-directions','directions-dialog']]){
 const link=document.getElementById(button),dialog=document.getElementById(id);
 if(!dialog?.showModal||!link)continue;
 link.setAttribute('aria-haspopup','dialog');
 link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();dialog.showModal()};
 dialog.onclick=e=>{if(e.target===dialog||e.target.id==='close-directions')dialog.close()}
 }
 function reveal(){const target=document.getElementById(location.hash.slice(1));if(target?.tagName==='DETAILS')target.open=true}
 reveal();window.addEventListener('hashchange',reveal);
 if(document.getElementById('dpd')&&Date.now()>=Date.parse('2026-12-19T00:00:00+01:00'))document.querySelector('#dpd small').textContent='Pakete & Retouren';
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

(()=>{
 const bag=document.querySelector('a.bag');
 if(!bag)return;
 function sync(){
  let count=0;
  try{count=Object.values(JSON.parse(localStorage.eckBasket||'{}')).reduce((n,v)=>Number.isInteger(v)&&v>0&&v<=50?n+v:n,0)}catch{}
  bag.querySelector('#bagCount').textContent=count;
  bag.setAttribute('aria-label','Warenkorb, '+count+' Artikel')
 }
 sync();window.addEventListener('pageshow',sync);window.addEventListener('storage',sync)
})();
