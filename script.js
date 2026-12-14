'use strict';
(() => {
  const menu=document.querySelector('.menu'),nav=document.getElementById('navigation');
  const close=()=>{if(menu&&nav){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}};
  if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});}
  const bar=document.getElementById('progress');
  const progress=()=>{if(bar){const total=document.documentElement.scrollHeight-innerHeight;bar.style.width=(total>0?Math.min(100,Math.max(0,scrollY/total*100)):0)+'%';}};
  addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
  const price=document.getElementById('tih-price'),share=document.getElementById('tih-share'),cap=document.getElementById('tih-cap');
  const fmt=new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:2});
  const clamp=(v,max)=>Math.min(max,Math.max(0,Number(v)||0));
  const calc=()=>{if(!price||!share||!cap)return;const p=clamp(price.value,1e8),s=clamp(share.value,100),c=clamp(cap.value,1e8),saving=Math.min(p*s/100*.30,c),net=p-saving;document.getElementById('tih-saving').textContent=fmt.format(saving);document.getElementById('tih-net').textContent=fmt.format(net);document.getElementById('cost-netbar').style.width=(p?net/p*100:0)+'%';document.getElementById('cost-savebar').style.width=(p?saving/p*100:0)+'%';};
  [price,share,cap].filter(Boolean).forEach(el=>el.addEventListener('input',calc));calc();
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const id=a.getAttribute('href').slice(1),el=document.getElementById(id);if(el){if(el.tagName==='DETAILS')el.open=true;let parent=el.parentElement;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}}}));
})();
