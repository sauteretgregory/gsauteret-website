"use strict";
(()=>{const f=document.getElementById('qualification');if(!f)return;
 const btn=document.getElementById('q-send'),status=document.getElementById('q-status');
 f.addEventListener('submit',async e=>{e.preventDefault();if(!f.reportValidity())return;btn.disabled=true;status.hidden=false;status.classList.remove('error');status.textContent='Envoi en cours…';try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw new Error('Envoi refusé');f.reset();status.textContent='Merci ! Votre demande a bien été envoyée.';}catch(err){status.classList.add('error');status.textContent='L’envoi n’a pas abouti. Vos réponses sont conservées à l’écran ; réessayez ou utilisez la page Contact.';}finally{btn.disabled=false;}});
})();
