(() => {
  const data=window.XUN_CONTENT;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.querySelector('#about-text').textContent=data.about;
  document.querySelector('#interests').innerHTML=data.interests.map(t=>`<span>${esc(t)}</span>`).join('');
  document.querySelector('#project-list').innerHTML=data.projects.map(p=>`<article class="project"><a class="project-cover" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer" aria-label="在新标签页体验${esc(p.name)}"><img src="${esc(p.cover)}" width="1440" height="1200" alt="${esc(p.alt)}" loading="lazy"></a><div><span class="project-en">${esc(p.english)}</span><h3>${esc(p.name)}</h3><p class="project-description">${esc(p.description)}</p><p class="project-category">${esc(p.category)}</p><div class="project-actions">${p.demo?`<a class="button" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">${esc(p.label||'在线体验')} <span aria-hidden="true">↗</span></a>`:''}${p.source?`<a class="text-link" href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">查看源码 <span aria-hidden="true">↗</span></a>`:''}</div></div></article>`).join('');
  document.querySelector('#thoughts-body').innerHTML=data.thoughts.map(t=>`<article><p class="zh">${esc(t.zh)}</p><p class="en" lang="en">${esc(t.en)}</p></article>`).join('');
  document.querySelector('#contact-list').innerHTML=data.contacts.map(c=>`<article><div class="contact-image"><img src="${esc(c.image)}" alt="${esc(c.name)}联系方式原图，可扫描二维码" loading="lazy"></div><div class="contact-info"><div><h3>${esc(c.name)}</h3><small>${esc(c.english)}</small></div><a class="save-image" href="${esc(c.image)}" download="${esc(c.filename)}">保存图片 ↓</a></div><a class="original-link" href="${esc(c.image)}" target="_blank" rel="noopener noreferrer">打开原图 · 手机可长按保存 ↗</a></article>`).join('');
  document.querySelector('#year').textContent=new Date().getFullYear();
  const soundButton=document.querySelector('#sound'),status=document.querySelector('#status');
  let sound=false,context,lastSound=0;
  try{sound=localStorage.getItem('xun-sound')==='on';}catch{}
  function updateSound(){soundButton.setAttribute('aria-pressed',String(sound));soundButton.setAttribute('aria-label',sound?'关闭水滴音效':'开启水滴音效');soundButton.querySelector('span').textContent=sound?'音效开':'音效关';}
  function announce(text){status.textContent=text;status.style.display='block';clearTimeout(announce.timer);announce.timer=setTimeout(()=>status.style.display='none',2000);}
  async function play(){
    if(!sound||performance.now()-lastSound<180)return;
    lastSound=performance.now();
    try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;context??=new Audio();if(context.state==='suspended')await context.resume();if(context.state!=='running')return;const t=context.currentTime,o=context.createOscillator(),g=context.createGain();o.type='sine';o.frequency.setValueAtTime(1350,t);o.frequency.exponentialRampToValueAtTime(420,t+.13);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g);g.connect(context.destination);o.start(t);o.stop(t+.22);o.onended=()=>{o.disconnect();g.disconnect();};}catch{}
  }
  soundButton.addEventListener('click',()=>{sound=!sound;try{localStorage.setItem('xun-sound',sound?'on':'off');}catch{}updateSound();if(!sound&&context?.state==='running')context.suspend().catch(()=>{});announce(sound?'水滴音效已开启':'水滴音效已关闭');});
  document.addEventListener('click',e=>{if(e.target.closest('a,button')&&!(e.target.closest('#sound')&&!sound))play();});
  updateSound();
  const layer=document.querySelector('.ripples'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');let lastMove=0,origin;
  function clear(){layer.replaceChildren();origin=null;}
  function ripple(x,y,click=false){if(reduce.matches||document.hidden)return;while(layer.childElementCount>=10)layer.firstElementChild.remove();const ring=document.createElement('i');ring.className='ripple'+(click?' click':'');ring.style.left=x+'px';ring.style.top=y+'px';layer.append(ring);ring.addEventListener('animationend',()=>ring.remove(),{once:true});}
  document.addEventListener('pointermove',e=>{if(!fine.matches||e.pointerType==='touch'||performance.now()-lastMove<110)return;lastMove=performance.now();ripple(e.clientX,e.clientY);},{passive:true});
  document.addEventListener('pointerdown',e=>{origin={id:e.pointerId,x:e.clientX,y:e.clientY};},{passive:true});
  document.addEventListener('pointerup',e=>{if(origin?.id===e.pointerId&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)<12)ripple(e.clientX,e.clientY,true);origin=null;},{passive:true});
  document.addEventListener('pointercancel',()=>{origin=null;},{passive:true});window.addEventListener('blur',()=>{clear();if(context?.state==='running')context.suspend().catch(()=>{});});document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});document.documentElement.addEventListener('pointerleave',clear);reduce.addEventListener('change',clear);
  const links=[...document.querySelectorAll('nav a')];
  if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){links.forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}},{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));}
})();
