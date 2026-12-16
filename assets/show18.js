(()=>{
const box=document.querySelector('#show18');
if(!box)return;
const scenes=[...box.querySelectorAll('.scene18')],tabs=[...box.querySelectorAll('.picks18 button')],videos=scenes.map(s=>s.querySelector('video')),toggle=box.querySelector('#toggle18'),prevBtn=box.querySelector('#prev18'),nextBtn=box.querySelector('#next18'),track=box.querySelector('.track18 i'),zh=document.documentElement.lang.startsWith('zh'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,want=false,visible=true;
function render(){
 const v=videos[current];
 toggle.textContent=v.paused?'▶':'Ⅱ';
 toggle.setAttribute('aria-label',v.paused?(zh?'播放':'Play'):(zh?'暂停':'Pause'));
 track.style.transform='scaleX('+(v.currentTime/v.duration||0)+')';
}
function sync(){
 const v=videos[current];
 if(want&&visible&&!document.hidden){v.muted=true;v.play().catch(render)}else v.pause();
 render();
}
function select(i,manual=true){
 const next=((i%scenes.length)+scenes.length)%scenes.length;
 videos[current].pause();current=next;
 scenes.forEach((s,k)=>{s.hidden=next!==k;tabs[k].setAttribute('aria-pressed',String(k===next))});
 want=manual||(!motion.matches&&!navigator.connection?.saveData&&next!==0);
 const lang=document.querySelector('.nav16 .language');
 if(lang)lang.href=(zh?'index.html':'zh.html')+(next?'?show='+next:'');
 sync();
}
tabs.forEach((t,i)=>{
 const v=videos[i];
 t.onclick=()=>select(i,true);
 t.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(i+(e.key==='ArrowLeft'?-1:1),true);tabs[current].focus()}};
 for(const event of ['play','pause','timeupdate'])v.addEventListener(event,render);
 const fullBtn=scenes[i].querySelector('.full18');
 if(fullBtn)fullBtn.onclick=async()=>{
  want=true;sync();v.controls=true;
  try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else location.assign(v.src)}catch{location.assign(v.src)}
 };
 v.addEventListener('webkitendfullscreen',()=>v.controls=false);
});
if(prevBtn)prevBtn.onclick=()=>select(current-1,true);
if(nextBtn)nextBtn.onclick=()=>select(current+1,true);
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){videos[current].controls=false;want=!videos[current].paused}});
toggle.onclick=()=>{want=videos[current].paused;sync()};
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(box);
box.onpointermove=e=>{if(!motion.matches&&e.pointerType==='mouse')box.style.setProperty('--spot',60+18*e.clientX/innerWidth+'%')};
const key=new URLSearchParams(location.search).get('show');
if(key!==null && /^[0-4]$/.test(key))select(Number(key),false);else render();
})();
(()=>{
const root=document.querySelector('#show18');
if(!root)return;
const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
if(!ctx)return;
canvas.setAttribute('aria-hidden','true');canvas.className='terrain19';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,tx=.55,ty=.65,mx=tx,my=ty,visible=true,id=0,last=0,time=0;
function paint(now){
 id=0;
 if(!visible||document.hidden||!w)return;
 if(!reduced.matches)id=requestAnimationFrame(paint);
 if(now && now-last<30)return;
 time+=Math.min(60,now-last)*.00055;last=now;
 mx+=(tx-mx)*.09;my+=(ty-my)*.09;
 ctx.clearRect(0,0,w,h);
 const rows=29,cols=w<700?32:64;
 let prev=[];
 for(let j=0;j<=rows;j++){
 const z=j/rows,depth=.46+z*z*.72,row=[];
 ctx.beginPath();
 for(let i=0;i<=cols;i++){
 const u=(i/cols-.5)*2.5;
 const x=.5+u*depth+(mx-.5)*.06*z;
 const wave=Math.sin(7*u+time+z*3.7)*.069+Math.cos(12*u-time*.76-z*5)*.031+Math.sin(5*z+time*.62)*.042;
 const y=.43+.54*z*z+wave+(my-.5)*.09*z;
 const r=(x-mx)**2*2+(y-my)**2;
 const p=[x*w,(y-.105*Math.exp(-r*29))*h];
 row.push(p);
 if(i){ctx.moveTo(...row[i-1]);ctx.lineTo(...p)}
 if(j){ctx.moveTo(...p);ctx.lineTo(...prev[i])}
 }
 ctx.strokeStyle='rgba(92,211,199,'+(.11+.26*Math.sin(z*Math.PI))+')';ctx.lineWidth=.85;ctx.stroke();
 for(let i=0;i<cols;i+=2){
 if((i*7+j*11)%13>2)continue;
 ctx.beginPath();ctx.arc(...row[i],1.25,0,Math.PI*2);
 ctx.fillStyle='rgba(246,212,152,'+(.53+.38*Math.sin(time*2+i+j))+')';ctx.fill();
 }
 prev=row;
 }
}
function reset(){
 cancelAnimationFrame(id);
 const host=root.querySelector('.scene18:not([hidden]) .screen18');
 if(!host)return;
 host.prepend(canvas);w=host.clientWidth;h=host.clientHeight;
 const d=Math.min(devicePixelRatio,2);
 canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);
 last=0;paint(0);
}
root.addEventListener('pointermove',e=>{
 const b=canvas.getBoundingClientRect();tx=(e.clientX-b.left)/w;ty=(e.clientY-b.top)/h;
});
new ResizeObserver(reset).observe(root);
new MutationObserver(reset).observe(root,{attributes:true,attributeFilter:['hidden'],subtree:true});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;reset()}).observe(root);
document.addEventListener('visibilitychange',reset);reduced.addEventListener('change',reset);
reset();
})();
