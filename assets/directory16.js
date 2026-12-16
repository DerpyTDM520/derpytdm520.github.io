(()=>{
const nav=[...document.querySelectorAll('.nav16 nav a')],language=nav.at(-1),dest=language.getAttribute('href');
function sync(){
 const id=location.hash.slice(1);
 const group=document.getElementById(id)?.closest('[data-work-group]')?.dataset.workGroup;
 const active=document.querySelector('#field-reels')?0:document.querySelector('#ukhls')?3:group==='games'||group==='visual'||id==='game-development'?2:1;
 nav.forEach((x,i)=>i===active?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
 language.href=dest+location.hash;
}
sync();window.addEventListener('hashchange',sync);
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})},true);
})();