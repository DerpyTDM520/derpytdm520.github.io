(()=>{
const box=document.querySelector('#show18'),slides=[...box.querySelectorAll('.scene18')],buttons=[...box.querySelectorAll('.picks18 button')],zh=document.documentElement.lang.startsWith('zh'),q=s=>box.querySelector(s),toggle=q('#toggle18'),track=q('.track18 i'),lang=document.querySelector('.nav16 .language');
const auto=()=>document.body.classList.contains('fx-on21')&&!navigator.connection?.saveData;
let current=0,want=auto(),visible=false,manual=false,timer;
const video=()=>slides[current].querySelector('video');
function render(){
 const v=video(),paused=!v||v.paused;
 toggle.hidden=!v;track.parentElement.hidden=!v;
 toggle.dataset.state=paused?'play':'pause';
 toggle.title=paused?(zh?'播放':'Play'):(zh?'暂停':'Pause');
 toggle.setAttribute('aria-label',toggle.title);
 track.style.transform='scaleX('+(v?.currentTime/v?.duration||0)+')';
}
function sync(){
 clearTimeout(timer);
 const v=video();
 if(visible&&want&&!document.hidden){
 if(v){v.muted=true;v.play().catch(render)}
 if(!manual&&auto())timer=setTimeout(()=>select(current+1,false),Math.max(16000,(v?.duration||16)*1000))
 }else v?.pause();
 render()
}
function select(i,click=true){
 if(click)manual=true;
 video()?.pause();current=(i+slides.length)%slides.length;
 slides.forEach((s,k)=>{s.hidden=k!==current;buttons[k].setAttribute('aria-pressed',String(k===current))});
 const key=slides[current].dataset.key;
 lang.href=(zh?'index.html':'zh.html')+(key==='0'?'':'?show='+key);
 q('#count22').textContent=String(current+1).padStart(2,'0')+' / '+slides.length;
 want=click||auto();sync();
 if(click&&innerWidth<=900)q('.stage22').scrollIntoView({block:'start',behavior:'instant'})
}
buttons.forEach((b,i)=>{
 b.onclick=()=>select(i);
 b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(i+(e.key==='ArrowLeft'?-1:1));buttons[current].focus({preventScroll:true})}};
 const v=slides[i].querySelector('video');
 if(v)for(const ev of ['play','pause','timeupdate','loadedmetadata'])v.addEventListener(ev,()=>{if(i===current){render();if(ev==='loadedmetadata'&&!manual)sync()}});
 slides[i].querySelector('.full18').onclick=async()=>{
 manual=true;clearTimeout(timer);
 if(!v){window.open(slides[i].querySelector('img').src,'_blank','noopener');return}
 want=true;sync();v.controls=true;
 try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else location.assign(v.src)}catch{location.assign(v.src)}
 };
 v?.addEventListener('webkitendfullscreen',()=>v.controls=false);
});
q('#prev18').onclick=()=>select(current-1);q('#next18').onclick=()=>select(current+1);
toggle.onclick=()=>{manual=true;want=video().paused;sync()};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&video()){video().controls=false;want=!video().paused}});
document.addEventListener('visibilitychange',sync);
window.addEventListener('fx-toggle20',()=>{want=auto();sync()});
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(q('.stage22'));
const key=new URLSearchParams(location.search).get('show');
manual=key!==null;
select(Math.max(0,slides.findIndex(s=>s.dataset.key===key)),false)
})();
(()=>{
const root=document.querySelector('#show18');
if(!root)return;
const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
if(!ctx)return;
canvas.setAttribute('aria-hidden','true');canvas.className='terrain19';
let w=0,h=0,tx=.58,ty=.55,mx=tx,my=ty,visible=true,id=0,last=0,time=0;
function paint(now){
 id=0;
 if(!visible||document.hidden||!w)return;
 const paused=document.body.classList.contains('fx-paused20');
 if(!paused)id=requestAnimationFrame(paint);
 const ts=now||performance.now();
 if(last && ts-last<18)return;
 const dt=last?Math.min(50,ts-last):16;
 if(!paused)time+=dt*.00036;
 last=ts;
 mx+=(tx-mx)*.043;my+=(ty-my)*.043;
 ctx.clearRect(0,0,w,h);
 const rows=28,cols=w<700?28:58;
 let prev=[];
 for(let j=0;j<=rows;j++){
  const z=j/rows,depth=.42+z*z*.82,row=[];
  ctx.beginPath();
  for(let i=0;i<=cols;i++){
   const u=(i/cols-.5)*2.7;
   const x=.5+u*depth+(mx-.5)*.035*z;
   const wave=Math.sin(6.2*u+time+z*3.8)*.042+Math.cos(10.5*u-time*.88-z*4.9)*.021+Math.sin(4.6*z+time*.75)*.025;
   const y=.49+.42*z*z+wave+(my-.5)*.04*z;
   const r=(x-mx)**2*2.2+(y-my)**2;
   const lift=.048*Math.exp(-r*22);
   const p=[x*w,(y-lift)*h];
   row.push(p);
   if(i){ctx.moveTo(...row[i-1]);ctx.lineTo(...p)}
   if(j){ctx.moveTo(...p);ctx.lineTo(...prev[i])}
  }
  const alpha=(.12+.28*Math.sin(z*Math.PI)).toFixed(3);
  ctx.strokeStyle=j%4===0?`rgba(56,189,248,${alpha})`:`rgba(94,242,214,${alpha})`;
  ctx.lineWidth=j%4===0?1:.8;
  ctx.stroke();
  for(let i=0;i<cols;i+=2){
   if((i*7+j*11)%9>2)continue;
   const pulse=.38+.18*Math.sin(time*2.8+i*.7+j*.9);
   ctx.beginPath();ctx.arc(...row[i],1.3,0,Math.PI*2);
   ctx.fillStyle=(i+j)%3===0?`rgba(240,210,156,${pulse.toFixed(3)})`:`rgba(140,248,228,${pulse.toFixed(3)})`;
   ctx.fill();
  }
  prev=row;
 }
}
function reset(){
 cancelAnimationFrame(id);id=0;
 const host=root.querySelector('.globe19:not([hidden]) .screen18');
 if(!host){canvas.remove();w=0;return;}
 if(canvas.parentNode!==host)host.prepend(canvas);w=host.clientWidth;h=host.clientHeight;
 if(!w||!h)return;
 const d=Math.min(devicePixelRatio||1,2);
 canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
 last=0;paint(performance.now());
}
root.addEventListener('pointermove',e=>{
 const b=canvas.getBoundingClientRect();
 if(b.width&&b.height){tx=Math.max(0,Math.min(1,(e.clientX-b.left)/b.width));ty=Math.max(0,Math.min(1,(e.clientY-b.top)/b.height));}
});
new ResizeObserver(reset).observe(root);
new MutationObserver(reset).observe(root,{attributes:true,attributeFilter:['hidden'],subtree:true});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)reset();else{cancelAnimationFrame(id);id=0}}).observe(root);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&visible)reset()});
window.addEventListener('fx-toggle20',reset);
reset();
})();
