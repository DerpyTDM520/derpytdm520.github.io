(()=>{
const box=document.querySelector('#show18'),scenes=[...box.querySelectorAll('.scene18')],tabs=[...box.querySelectorAll('.picks18 button')],videos=scenes.map(s=>s.querySelector('video')),toggle=box.querySelector('#toggle18'),track=box.querySelector('i'),zh=document.documentElement.lang.startsWith('zh'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,want=!motion.matches&&!navigator.connection?.saveData,visible=true;
function render(){
 const v=videos[current];
 toggle.textContent=v.paused?'▶':'Ⅱ';
 toggle.setAttribute('aria-label',v.paused?(zh?'播放':'Play'):(zh?'暂停':'Pause'));
 track.style.transform='scaleX('+(v.currentTime/v.duration||0)+')';
}
function sync(){
 const v=videos[current];
 if(want&&visible&&!document.hidden){v.muted=true;v.play().catch(render)}else v.pause();
 render()
}
function select(i,manual=true){
 videos[current].pause();current=i;
 scenes.forEach((s,k)=>{s.hidden=i!==k;tabs[k].setAttribute('aria-pressed',String(k===i))});
 if(manual)want=true;
 const lang=document.querySelector('.nav16 .language');
 lang.href=(zh?'index.html':'zh.html')+'?show='+i;
 sync()
}
tabs.forEach((t,i)=>{
 const v=videos[i];
 t.onclick=()=>select(i);
 t.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select((i+(e.key==='ArrowLeft'?3:1))%4);tabs[current].focus()}};
 for(const event of ['play','pause','timeupdate'])v.addEventListener(event,render);
 scenes[i].querySelector('button').onclick=async()=>{
 want=true;sync();v.controls=true;
 try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else location.assign(v.src)}catch{location.assign(v.src)}
 }
 v.addEventListener('webkitendfullscreen',()=>v.controls=false)
});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){videos[current].controls=false;want=!videos[current].paused}});
toggle.onclick=()=>{want=videos[current].paused;sync()};
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(box);
box.onpointermove=e=>{if(!motion.matches&&e.pointerType==='mouse')box.style.setProperty('--spot',60+18*e.clientX/innerWidth+'%')};
const start=Number(new URLSearchParams(location.search).get('show'));
if(tabs[start]&&start)select(start,false);else render()
})();