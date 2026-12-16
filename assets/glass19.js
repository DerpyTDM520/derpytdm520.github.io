(()=>{
const zh=document.documentElement.lang.startsWith('zh'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const head=document.querySelector('.directory-head');
function scroll(){head.style.setProperty('--scroll19',Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%')}
window.addEventListener('scroll',scroll,{passive:true});scroll();
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return;
 observer.unobserve(target);
 if(!motion.matches)target.animate([{opacity:.4,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:440,easing:'ease-out'})
}));
document.querySelectorAll('.item16,.mini16 a,.study-method article,.sample-stats>div,.tour17,.scholar-figure,.picks18 button').forEach(el=>{
 el.classList.add('glint19');
 if(!el.closest('.picks18'))observer.observe(el);
 el.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||motion.matches)return;
 const rect=el.getBoundingClientRect();
 el.style.setProperty('--x19',e.clientX-rect.left+'px');el.style.setProperty('--y19',e.clientY-rect.top+'px')
 })
});
for(const [id,sets] of [['ukhls',[['样本与行为','Sample & behavior',[2,3]],['模型与检验','Models & checks',[4,5,6,7]],['摘要与代码','Abstract & code',[1,8]]]],['srtp',[['模型与报告','Model & report',[1,2]],['参数对比','Parameter sweep',[3,4,5,6]],['空间演化','Spatial dynamics',[7,8,9,10]]]]]){
 const grid=document.querySelector('#'+id+' .scholarly-grid');if(!grid)continue;
 const more=document.querySelector('#'+id+' .more-figures');
 if(more){grid.append(...more.querySelectorAll('figure'));more.hidden=true}
 const figures=[...grid.querySelectorAll('figure')],bar=document.createElement('div');
 bar.className='filters19';bar.setAttribute('role','group');bar.setAttribute('aria-label',zh?'选择研究图表':'Filter research figures');
 for(const [cn,en,nums] of [['全部','All',null],...sets]){
 const b=document.createElement('button');b.type='button';b.textContent=(zh?cn:en)+' · '+(nums?nums.length:figures.length);b.setAttribute('aria-pressed',String(!nums));
 b.onclick=()=>{for(const other of bar.children)other.setAttribute('aria-pressed',String(other===b));
 figures.forEach(f=>{const num=Number(f.querySelector('img').src.match(/-(\d+)\.webp/)?.[1]);f.hidden=!!nums&&!nums.includes(num)})};
 bar.append(b)
 }
 grid.before(bar)
}
})();