(()=>{
const zh=document.documentElement.lang.startsWith('zh');
const head=document.querySelector('.directory-head');

/* 1. Top holographic reading progress bar */
function updateScroll(){
 if(!head)return;
 head.style.setProperty('--scroll19',Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%');
}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

/* 2. Full-viewport Aurora Nebula Orbs + Interactive Constellation & Cursor Gravity Engine */
const stage=document.createElement('div');
stage.className='ambient-stage20';
stage.setAttribute('aria-hidden','true');
stage.innerHTML='<div class="aurora-orb20 aurora-orb20--a"></div><div class="aurora-orb20 aurora-orb20--b"></div><div class="aurora-orb20 aurora-orb20--c"></div><canvas class="ambient20"></canvas><div class="cursor-halo20"></div>';
document.body.prepend(stage);

const bg=stage.querySelector('.ambient20');
const ctx=bg.getContext('2d');
let pointer={x:-999,y:-999,active:false};

window.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true;
 document.body.classList.add('has-pointer20');
 document.documentElement.style.setProperty('--mx20',e.clientX+'px');
 document.documentElement.style.setProperty('--my20',e.clientY+'px');
},{passive:true});

window.addEventListener('pointerleave',()=>{
 pointer.active=false;
 document.body.classList.remove('has-pointer20');
});

if(ctx){
 let bw=0,bh=0,raf=0,last=0,nodes=[];
 function initConstellation(){
  bw=innerWidth;bh=innerHeight;
  const dpr=Math.min(devicePixelRatio||1,1.6);
  bg.width=Math.round(bw*dpr);bg.height=Math.round(bh*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=bw<700?30:60;
  nodes=Array.from({length:count},(_,i)=>({
   x:((i*137.508)%100)/100*bw,
   y:((i*73.137+17)%100)/100*bh,
   vx:((i%7)-3)*.031,
   vy:(((i*3)%7)-3)*.031-.012,
   r:.9+(i%4)*.48,
   a:.23+(i%5)*.08,
   hue:i%3===0?'gold':i%3===1?'cyan':'jade',
   phase:i*.85
  }));
 }
 function drawConstellation(now){
  raf=0;
  if(document.hidden||document.body.classList.contains('fx-paused20'))return;
  raf=requestAnimationFrame(drawConstellation);
  if(last && now-last<22)return;
  const dt=last?Math.min(40,now-last)/16:1;last=now;
  ctx.clearRect(0,0,bw,bh);
  const t=now*.00032;
  const linkDist=bw<700?92:138;
  const mouseDist=185;

  for(let i=0;i<nodes.length;i++){
   const n=nodes[i];
   n.x+=n.vx*dt;n.y+=n.vy*dt;
   if(pointer.active){
    const dx=pointer.x-n.x,dy=pointer.y-n.y;
    const d2=dx*dx+dy*dy;
    if(d2<mouseDist*mouseDist&&d2>9){
     const d=Math.sqrt(d2);
     const pull=(1-d/mouseDist)*.004;
     n.x+=dx*pull*dt;n.y+=dy*pull*dt;
    }
   }
   if(n.x<-16)n.x=bw+16;else if(n.x>bw+16)n.x=-16;
   if(n.y<-16)n.y=bh+16;else if(n.y>bh+16)n.y=-16;
  }

  /* Connecting constellation filaments */
  for(let i=0;i<nodes.length;i++){
   const a=nodes[i];
   for(let j=i+1;j<nodes.length;j++){
    const b=nodes[j];
    const dx=a.x-b.x,dy=a.y-b.y;
    const d2=dx*dx+dy*dy;
    if(d2<linkDist*linkDist){
     const alpha=(1-Math.sqrt(d2)/linkDist)*.22;
     ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
     ctx.strokeStyle=`rgba(94,242,214,${alpha.toFixed(3)})`;
     ctx.lineWidth=.8;ctx.stroke();
    }
   }
   if(pointer.active){
    const dx=a.x-pointer.x,dy=a.y-pointer.y;
    const d2=dx*dx+dy*dy;
    if(d2<mouseDist*mouseDist){
     const alpha=(1-Math.sqrt(d2)/mouseDist)*.48;
     ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(pointer.x,pointer.y);
     ctx.strokeStyle=a.hue==='gold'?`rgba(240,210,156,${alpha.toFixed(3)})`:`rgba(56,189,248,${alpha.toFixed(3)})`;
     ctx.lineWidth=1.05;ctx.stroke();
    }
   }
  }

  /* Glowing star nodes */
  for(const n of nodes){
   const tw=.55+.45*Math.sin(t*2.1+n.phase);
   const alpha=(n.a*tw).toFixed(3);
   ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,Math.PI*2);
   ctx.fillStyle=n.hue==='gold'?`rgba(240,210,156,${alpha})`:n.hue==='cyan'?`rgba(56,189,248,${alpha})`:`rgba(94,242,214,${alpha})`;
   ctx.fill();
  }
 }
 initConstellation();
 raf=requestAnimationFrame(drawConstellation);
 addEventListener('resize',initConstellation,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!raf)raf=requestAnimationFrame(drawConstellation)});
 window.addEventListener('fx-toggle20',()=>{
  if(document.body.classList.contains('fx-paused20')){cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,bw,bh)}
  else if(!raf){last=0;raf=requestAnimationFrame(drawConstellation)}
 });
}

/* 3. Subtle FX On/Off toggle in footer */
const footerInner=document.querySelector('.site-footer .footer-inner');
if(footerInner){
 const fxBtn=document.createElement('button');
 fxBtn.type='button';fxBtn.className='fx-toggle20';
 function syncFxLabel(){
  const paused=document.body.classList.contains('fx-paused20');
  fxBtn.setAttribute('aria-pressed',String(!paused));
  fxBtn.textContent=zh?(paused?'✦ 开启动效':'✦ 流光动效：开'):(paused?'✦ Enable FX':'✦ Motion FX: On');
 }
 fxBtn.onclick=()=>{
  document.body.classList.toggle('fx-paused20');
  syncFxLabel();
  window.dispatchEvent(new Event('fx-toggle20'));
 };
 syncFxLabel();
 footerInner.insertBefore(fxBtn,footerInner.lastElementChild);
}

/* 4. Choreographed Staggered Scroll Reveals */
const revealSelector='.intro20-head,.door20,.row16,.item16,.mini16 a,.field16 article,.media-figure,.study-method article,.sample-stats>div,.pub-card20,.award-layout20,.capability,.validation-row,.about20';
const revealEls=[...document.querySelectorAll(revealSelector)];
if('IntersectionObserver' in window){
 revealEls.forEach(el=>{
  const parent=el.parentElement;
  const idx=parent?[...parent.children].indexOf(el):0;
  el.style.setProperty('--stagger20',String(Math.min(idx,5)));
  el.classList.add('reveal20');
 });
 const revObs=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return;
   target.classList.add('is-in20');
   revObs.unobserve(target);
  });
 },{rootMargin:'0px 0px -24px 0px',threshold:.04});
 revealEls.forEach(el=>{
  const r=el.getBoundingClientRect();
  if(r.top<innerHeight*.94)el.classList.add('is-in20');
  else revObs.observe(el);
 });
}

/* 5. Count-up animation for large research metrics (33,027 / 91,283) */
const statEls=[...document.querySelectorAll('.sample-stats strong')];
if(statEls.length && 'IntersectionObserver' in window){
 const statObs=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return;
   statObs.unobserve(target);
   const raw=target.textContent.trim();
   if(!/^[\d,]+$/.test(raw))return;
   const end=Number(raw.replace(/,/g,''));
   const start=performance.now(),dur=1100;
   function step(now){
    const p=Math.min(1,(now-start)/dur);
    const eased=1-Math.pow(1-p,3);
    target.textContent=Math.round(end*eased).toLocaleString('en-US');
    if(p<1)requestAnimationFrame(step);else target.textContent=raw;
   }
   requestAnimationFrame(step);
  });
 },{threshold:.3});
 statEls.forEach(el=>statObs.observe(el));
}

/* 6. Interactive Spotlight Glint + 3D Magnetic Tilt */
const tiltEls=new Set(document.querySelectorAll('.door20,.item16'));
document.querySelectorAll('.door20,.item16,.mini16 a,.study-method article,.sample-stats>div,.tour17,.scholar-figure,.picks18 button,.pub-card20').forEach(el=>{
 el.classList.add('glint19');
 el.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||document.body.classList.contains('fx-paused20'))return;
  const rect=el.getBoundingClientRect();
  const x=e.clientX-rect.left,y=e.clientY-rect.top;
  el.style.setProperty('--x19',x+'px');
  el.style.setProperty('--y19',y+'px');
  if(tiltEls.has(el)&&rect.width&&rect.height){
   const rx=((y/rect.height)-.5)*-1.9;
   const ry=((x/rect.width)-.5)*1.9;
   el.style.setProperty('--rx20',rx.toFixed(2)+'deg');
   el.style.setProperty('--ry20',ry.toFixed(2)+'deg');
  }
 });
 if(tiltEls.has(el)){
  el.addEventListener('pointerleave',()=>{
   el.style.setProperty('--rx20','0deg');
   el.style.setProperty('--ry20','0deg');
  });
 }
});

/* 7. Academic research figure filter tabs */
for(const [id,sets] of [['ukhls',[['样本与行为','Sample & behavior',[2,3]],['模型与检验','Models & checks',[4,5,6,7]],['摘要与代码','Abstract & code',[1,8]]]],['srtp',[['模型与报告','Model & report',[1,2]],['参数对比','Parameter sweep',[3,4,5,6]],['空间演化','Spatial dynamics',[7,8,9,10]]]]]){
 const grid=document.querySelector('#'+id+' .scholarly-grid');if(!grid)continue;
 const more=document.querySelector('#'+id+' .more-figures');
 if(more){grid.append(...more.querySelectorAll('figure'));more.hidden=true}
 const figures=[...grid.querySelectorAll('figure')],bar=document.createElement('div');
 bar.className='filters19';bar.setAttribute('role','group');bar.setAttribute('aria-label',zh?'选择研究图表':'Filter research figures');
 for(const [cn,en,nums] of [['全部','All',null],...sets]){
  const b=document.createElement('button');b.type='button';b.textContent=(zh?cn:en)+' · '+(nums?nums.length:figures.length);b.setAttribute('aria-pressed',String(!nums));
  b.onclick=()=>{for(const other of bar.children)other.setAttribute('aria-pressed',String(other===b));
  figures.forEach(f=>{const num=Number(f.querySelector('img').src.match(/-(\d+)\.webp/)?.[1]);const hide=!!nums&&!nums.includes(num);f.hidden=hide;if(!hide)f.classList.add('is-in20')})};
  bar.append(b);
 }
 grid.before(bar);
}
})();
