(()=>{
const box=document.querySelector('#show18');
if(!box)return;
const scenes=[...box.querySelectorAll('.scene18')],tabs=[...box.querySelectorAll('.picks18 button')],videos=scenes.map(s=>s.querySelector('video')),toggle=box.querySelector('#toggle18'),prevBtn=box.querySelector('#prev18'),nextBtn=box.querySelector('#next18'),track=box.querySelector('.track18 i'),zh=document.documentElement.lang.startsWith('zh');
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
let automatic=true,current=0,want=!reduced.matches&&!navigator.connection?.saveData,visible=true,cycleTimer=0;
function clearCycle(){if(cycleTimer){clearTimeout(cycleTimer);cycleTimer=0;}}
function scheduleCycle(){
 clearCycle();
 if(!automatic||reduced.matches||document.fullscreenElement||!want||!visible||document.hidden||document.body.classList.contains('fx-paused20'))return;
 const v=videos[current];
 const dur=Number.isFinite(v.duration)&&v.duration>3?Math.max(v.duration*1000,16000):32000;
 cycleTimer=setTimeout(()=>select(current+1,false),dur);
}
function render(){
 const v=videos[current];
 toggle.textContent=v.paused?'▶':'Ⅱ';
 toggle.setAttribute('aria-label',v.paused?(zh?'播放':'Play'):(zh?'暂停':'Pause'));
 track.style.transform='scaleX('+(v.duration?Math.min(1,v.currentTime/v.duration):0)+')';
}
function sync(){
 const v=videos[current];
 if(want&&visible&&!document.hidden){
  v.muted=true;
  v.preload='auto';
  const p=v.play();
  if(p&&typeof p.catch==='function')p.catch(render);
  scheduleCycle();
 }else{
  v.pause();
  clearCycle();
 }
 render();
}
function select(i,manual=true){
 const next=((i%scenes.length)+scenes.length)%scenes.length;
 if(manual)automatic=false;
 videos[current].pause();
 current=next;
 scenes.forEach((s,k)=>{s.hidden=next!==k;tabs[k].setAttribute('aria-pressed',String(k===next))});
 if(videos[next].readyState>=1)videos[next].currentTime=0;
 want=manual||(!reduced.matches&&!navigator.connection?.saveData);
 const lang=document.querySelector('.nav16 .language');
 if(lang)lang.href=(zh?'index.html':'zh.html')+(next?'?show='+next:'');
 sync();
}
tabs.forEach((t,i)=>{
 const v=videos[i];
 t.onclick=()=>select(i,true);
 t.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(i+(e.key==='ArrowLeft'?-1:1),true);tabs[current].focus()}};
 for(const event of ['play','pause','timeupdate','loadedmetadata'])v.addEventListener(event,()=>{render();if(event==='loadedmetadata'&&i===current)scheduleCycle()});
 const fullBtn=scenes[i].querySelector('.full18');
 if(fullBtn)fullBtn.onclick=async()=>{
  automatic=false;clearCycle();want=true;sync();v.controls=true;
  try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else location.assign(v.src)}catch{location.assign(v.src)}
 };
 v.addEventListener('webkitendfullscreen',()=>v.controls=false);
});
if(prevBtn)prevBtn.onclick=()=>select(current-1,true);
if(nextBtn)nextBtn.onclick=()=>select(current+1,true);
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){videos[current].controls=false;want=!videos[current].paused;sync()}});
toggle.onclick=()=>{automatic=false;want=videos[current].paused;sync()};
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(box);
window.addEventListener('fx-toggle20',scheduleCycle);
box.onpointermove=e=>{if(e.pointerType==='mouse')box.style.setProperty('--spot',63+7*e.clientX/innerWidth+'%')};
const key=new URLSearchParams(location.search).get('show');
if(key!==null && /^[0-4]$/.test(key))select(Number(key),false);
else sync();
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
 const paused=document.body.classList.contains('fx-paused20')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!paused)id=requestAnimationFrame(paint);
 const ts=now||performance.now();
 if(last && ts-last<18)return;
 const dt=last?Math.min(50,ts-last):16;
 if(!paused)time+=dt*.00029;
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
