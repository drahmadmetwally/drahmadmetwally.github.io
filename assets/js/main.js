
// sticky header
const h=document.querySelector('header');
addEventListener('scroll',()=>h.classList.toggle('scrolled',scrollY>10),{passive:true});
h.classList.toggle('scrolled',scrollY>10);
// burger
const b=document.querySelector('.burger'),nav=document.querySelector('.nav nav');
if(b){b.onclick=()=>{nav.classList.toggle('open');b.textContent=nav.classList.contains('open')?'✕':'☰'}}
// lite youtube
document.querySelectorAll('.vwrap[data-id]').forEach(w=>{
  const go=()=>{const f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+w.dataset.id+'?autoplay=1&rel=0';
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
    w.innerHTML='';w.appendChild(f)};
  w.addEventListener('click',go,{once:true});
});
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// search filter
const q=document.getElementById('q');
if(q){
  const items=[...document.querySelectorAll('[data-s]')],nr=document.querySelector('.noresult');
  const run=()=>{const v=q.value.trim();let n=0;
    items.forEach(el=>{const ok=!v||el.dataset.s.includes(v);el.style.display=ok?'':'none';if(ok)n++});
    if(nr)nr.style.display=n?'none':'block'};
  q.addEventListener('input',run);
  const u=new URLSearchParams(location.search).get('q');if(u){q.value=u;run()}
}
