const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const sections=[...document.querySelectorAll('main section[id]')], navLinks=[...document.querySelectorAll('#nav a')];
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}})},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(s=>obs.observe(s));
document.querySelectorAll('.device').forEach(dev=>{
  const v=dev.querySelector('video'),b=dev.querySelector('.play-toggle');
  if(!v||!b)return;
  let userPaused=false;
  const sync=()=>{b.textContent=v.paused?'▶':'❚❚';b.setAttribute('aria-label',v.paused?'Play video':'Pause video')};
  b.addEventListener('click',()=>{if(v.paused){userPaused=false;v.play().catch(()=>{})}else{userPaused=true;v.pause()}});
  v.addEventListener('play',sync);v.addEventListener('pause',sync);
  v.play().catch(sync);
  new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&!v.paused)v.pause();else if(e.isIntersecting&&v.paused&&!userPaused)v.play().catch(()=>{})}),{threshold:.25}).observe(v);
});
