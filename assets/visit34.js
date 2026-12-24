(()=>{
 const URL="https://jhoueubxgwerbwxyfhml.supabase.co";
const KEY="sb_publishable_5NWg7hn7iNYqYx_Kvg9dQw_pNxquHJv";

 let session
 try{session=JSON.parse(sessionStorage.getItem('eckSession'))}catch{}
 async function record(share){
  try{
   const headers={apikey:KEY,'Content-Type':'application/json'}
   if(share)headers.Authorization='Bearer '+session.access_token
   const response=await fetch(URL+'/rest/v1/rpc/eck_visit_add',{method:'POST',headers,body:JSON.stringify({share_name:share}),keepalive:true,referrerPolicy:'no-referrer'})
   if(share&&response.status===401)record(false)
  }catch{}
 }
 if(!session?.access_token||!session.uid||session.expires_at<Date.now()/1000){record(false);return}
 const pref='eckVisitConsent:'+session.uid
 let choice
 try{choice=sessionStorage.getItem(pref)}catch{}
 const panel=document.createElement('aside')
 const message=document.createElement('span')
 const yes=document.createElement('button'),no=document.createElement('button')
 panel.style.cssText='background:#181632;color:white;padding:14px;text-align:center;font:14px/1.5 system-ui'
 message.textContent='Darf Happy Eck deinen Profilnamen und die Uhrzeit bei Besuchen in diesem Tab im Adminbereich anzeigen? Bis zu 24 Stunden sichtbar. Deine Wahl kannst du unten ändern.'
 yes.textContent='Mit Namen';no.textContent='Anonym bleiben'
 for(const b of [yes,no])b.style.cssText='margin:5px;padding:12px;border:0;border-radius:16px;background:white;color:#181632;cursor:pointer'
 function choose(value){
  const first=!choice;choice=value
  try{sessionStorage.setItem(pref,value)}catch{}
  if(first)record(value==='yes')
  panel.remove()
  link.textContent='Besuchsanzeige ändern ('+(value==='yes'?'mit Namen':'anonym')+')'
 }
 const link=document.createElement('button')
 link.type='button';link.textContent='Besuchsanzeige ändern'
 link.onclick=()=>{document.body.prepend(panel);panel.scrollIntoView()}
 yes.onclick=()=>choose('yes');no.onclick=()=>choose('no')
 panel.append(message,yes,no)
 ;(document.querySelector('footer .wrap')||document.querySelector('footer')||document.body).append(link)
 if(choice){record(choice==='yes');choose(choice)}else document.body.prepend(panel)
})()
