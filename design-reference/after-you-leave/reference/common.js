// @ts-nocheck — supplied visual reference, not application code.
document.querySelectorAll('.info-button').forEach(button=>button.addEventListener('click',()=>{const panel=document.getElementById('about');panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',String(!panel.hidden));}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const p=document.getElementById('about');if(p)p.hidden=true;document.querySelector('.info-button')?.setAttribute('aria-expanded','false');}});
