(()=>{
const nav=[...document.querySelectorAll('.nav16 nav a')];
if(!nav.length)return;
const language=nav.at(-1),dest=language.getAttribute('href');
const isHome=document.body.classList.contains('page-home');
const isAcademic=document.body.classList.contains('page-academic');
const isDemos=document.body.classList.contains('page-demos');

function setActive(index){
 nav.forEach((x,i)=>i===index?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
}

function syncFromHash(){
 if(isHome){setActive(0);}
 else if(isAcademic){setActive(3);}
 else if(isDemos){
  const id=location.hash.slice(1);
  const el=id?document.getElementById(id):null;
  const group=el?.closest('[data-work-group]')?.dataset.workGroup;
  const isGames=group==='games'||group==='visual'||id==='game-development'||id==='art-walk'||id==='starry'||id==='garden';
  setActive(isGames?2:1);
 }
 if(language && !isHome)language.href=dest+location.hash;
}

syncFromHash();
window.addEventListener('hashchange',syncFromHash);

if(isDemos){
 const gamesStart=document.getElementById('game-development');
 const filterBtns=[...document.querySelectorAll('[data-gallery-filter]')];
 const swBlocks=[...document.querySelectorAll('[data-gallery-group="software"]')];
 const gameBlocks=[...document.querySelectorAll('[data-gallery-group="games"]')];

 function applyGalleryFilter(mode){
  filterBtns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.galleryFilter===mode)));
  swBlocks.forEach(el=>{el.hidden=(mode==='games')});
  gameBlocks.forEach(el=>{el.hidden=(mode==='software')});
  document.querySelectorAll('.reveal20:not(.is-in20)').forEach(el=>{
   const r=el.getBoundingClientRect();
   if(r.height>0 && r.top<innerHeight*1.05)el.classList.add('is-in20');
  });
  if(mode==='games')setActive(2);
  else if(mode==='software')setActive(1);
 }

 filterBtns.forEach(b=>b.addEventListener('click',()=>applyGalleryFilter(b.dataset.galleryFilter)));

 window.addEventListener('hashchange',()=>{
  const id=location.hash.slice(1);
  if(!id)return;
  const el=document.getElementById(id);
  const holder=el?.closest('[data-gallery-group]');
  if(holder?.hidden){
   applyGalleryFilter('all');
   requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
  }
 });

 let ticking=false;
 function onScroll(){
  ticking=false;
  if(!gamesStart || gamesStart.hidden)return;
  const top=gamesStart.getBoundingClientRect().top;
  setActive(top<=160?2:1);
 }
 window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
}

document.addEventListener('play',e=>{
 if(e.target.tagName==='VIDEO')document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()});
},true);
})();
