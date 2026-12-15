(()=>{
 const params=new URLSearchParams(location.hash.slice(1));
 if(params.get('type')!=='recovery'&&params.get('error_code')!=='otp_expired')return;
 history.replaceState(null,'',location.pathname);
 let token=params.get('access_token');
 const panel=document.createElement('dialog');
 panel.setAttribute('aria-labelledby','resetHeading');
 panel.innerHTML=`<style>#passwordPanel{box-sizing:border-box;width:min(460px,94%);max-height:94dvh;border:0;border-radius:20px;padding:24px;color:#14233b;background:white}#passwordPanel::backdrop{background:#102039bb}#passwordPanel :is(input,button){box-sizing:border-box;display:block;width:100%;height:auto;min-height:48px;padding:12px;border:1px solid #cbd4df;border-radius:12px;font:inherit;margin:6px 0 16px}#passwordPanel button{background:#ffcb46;font-weight:700}#passwordPanel h2{margin:0 0 18px;font-size:1.55rem}</style>
 <h2 id="resetHeading">Neues Passwort</h2>
 <form><label>Passwort (mindestens 10 Zeichen)<input name="first" type="password" minlength="10" autocomplete="new-password" required></label>
 <label>Passwort wiederholen<input name="second" type="password" minlength="10" autocomplete="new-password" required></label>
 <button>Passwort speichern</button></form>
 <p role="status"></p><a href="/sortiment.html#konto">Zur Anmeldung</a>`;
 panel.id='passwordPanel';document.body.append(panel);
 const form=panel.querySelector('form'),msg=panel.querySelector('p'),link=panel.querySelector('a'),btn=panel.querySelector('button');
 function expired(){form.remove();msg.textContent='Der Link ist abgelaufen oder ungültig.';link.textContent='Neuen Link anfordern';link.href='/sortiment.html#passwort'}
 link.onclick=e=>{e.preventDefault();const url=link.href;panel.close();if(location.pathname==='/sortiment.html'){location.replace(url);location.reload()}else location.replace(url)};
 panel.addEventListener('close',()=>{token=null;panel.remove()});
 if(!token)expired();
 form.onsubmit=async e=>{
  e.preventDefault();
  const password=form.elements.first.value;
  if(password!==form.elements.second.value){msg.textContent='Die Passwörter stimmen nicht überein.';return}
  btn.disabled=true;msg.textContent='Wird gespeichert …';
  try{
   const r=await fetch('https://jhoueubxgwerbwxyfhml.supabase.co/auth/v1/user',{method:'PUT',headers:{apikey:'sb_publishable_5NWg7hn7iNYqYx_Kvg9dQw_pNxquHJv',Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({password}),signal:AbortSignal.timeout(16000)});
   if(r.status===401||r.status===403){expired();return}
   if(!r.ok){msg.textContent=r.status===422?'Wähle ein anderes, stärkeres Passwort.':'Speichern fehlgeschlagen. Fordere bei Bedarf einen neuen Link an.';return}
   token=null;form.remove();sessionStorage.removeItem('eckSession');sessionStorage.removeItem('ticket');
   msg.textContent='Dein Passwort wurde geändert. Melde dich mit deinem neuen Passwort an.'
  }catch{msg.textContent='Verbindung fehlgeschlagen. Bitte versuche es erneut.'}finally{btn.disabled=false}
 };
 panel.showModal()
})();
