(()=>{
 const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),nodes=all('[data-skill]'),dial=q('#wheel'),radars=q('#radars');
 const cn=()=>document.documentElement.dataset.lang==='zh',word=(e,c)=>cn()?c:e;
 let view='both',selected=nodes.find(el=>el.getAttribute('aria-pressed')==='true').dataset.skill;
 const short=el=>word(el.dataset.shortEn,el.dataset.shortZh),name=el=>el.querySelector(cn()?'.zh':'.en').textContent;
 const to=(a,r,cx=318,cy=274)=>[cx+Math.sin(a)*r,cy-Math.cos(a)*r].map(v=>v.toFixed(2));
 const sector=(a,b,r,R)=>'M'+to(a,r)+'L'+to(a,R)+'A'+[R,R,0,0,1,to(b,R)].join(' ')+'L'+to(b,r)+'A'+[r,r,0,0,0,to(a,r)].join(' ')+'Z';
 const seg=Math.PI/8;
 const path=(d,cls)=>'<path class="'+cls+'" d="'+d+'"/>';
 const text=(x,y,cls,label,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" dominant-baseline="central" class="'+cls+'">'+label+'</text>';
 const button=(el,label)=>'<g role="button" tabindex="0" data-point="'+el.dataset.skill+'" aria-pressed="'+(el.dataset.skill===selected)+'" aria-label="'+label+'">';
 const plus=el=>el.dataset.more==='1';
 const score=(el,k)=>+el.dataset[k]+(k==='ai' && plus(el) ? .5 : 0);
 const grade=(el,k)=>el.dataset[k]+(k==='ai'&&plus(el)?'+':'');
 const a11y=el=>name(el)+word(', personal level ',', 个人等级 ')+el.dataset.base+word(', with AI level ',', 我借助 AI 的等级 ')+grade(el,'ai');
 function wheel(){
   let graph='<circle cx="318" cy="274" r="220" fill="none" stroke="#a9c4d82d"/>';
   for(let i=0;i<192;i++){
    let a=i*seg/12;
    graph+='<path d="M'+to(a,i%12?214:210)+'L'+to(a,218)+'" stroke="'+(i%12?'#bfe5ff49':'#f8ecdcc9')+'"/>';
   }
   nodes.forEach((el,i)=>{
    const a=(i+.5)*seg,b=+el.dataset.base,m=+el.dataset.ai;
    graph+=button(el,a11y(el))+path(sector(a-.19,a+.19,61,222),'slice');
    for(let l=1;l<=5;l++){
     const cls=(view==='base'?(l<=b?'core':'blank'):view==='ai'?(l<=m?'extra':'blank'):l<=b?'core':l<=m?'extra':'blank');
     graph+=path(sector(a-.172,a+.172,65+(l-1)*28,90+(l-1)*28),cls);
    }
    if(plus(el)&&view!=='base')graph+=path(sector(a-.172,a+.172,65+m*28,76+m*28),'bonus');
    const r=92+((view==='base'?b:score(el,'ai'))-1)*28;
    graph+=path(sector(a-.148,a+.148,r-3,r),view==='base'?'markBlue':'markGold');
    let [x,y]=to(a,233);
    graph+=text(+x+(i<8?2:-2),y,'dialtag',short(el),i<8?'start':'end')+'</g>';
   });
   graph+=text(318,263,'code','16 × 05')+text(318,288,'dialmini',word('SKILLS','能力刻度'));
   dial.innerHTML=graph;
 }
 function small(){
  radars.innerHTML='';
  all('.cluster').forEach((cl,i)=>{
   const group=nodes.slice(4*i,4*i+4),quad=(i,r)=>to(i*Math.PI/2,r,168,143);
   let s='';
   for(let l=1;l<=5;l++)s+=path('M'+group.map((e,i)=>quad(i,l*19)).join('L')+'Z','frame');
   for(let n=0;n<2;n++)s+=path('M'+quad(n,95)+'L'+quad(n+2,95),'frame');
   for(const k of ['ai','base']){
    if((k==='base'&&view==='ai')||(k==='ai'&&view==='base'))continue;
    s+=path('M'+group.map((el,j)=>quad(j,score(el,k)*19)).join('L')+'Z','kite '+k)
   }
   group.forEach((el,j)=>{
    const [x,y]=[[168,18],[291,124],[168,248],[45,124]][j];
    s+=button(el,a11y(el));
    for(const k of ['ai','base']){
     if((k==='base'&&view==='ai')||(k==='ai'&&view==='base'))continue;
     const [u,v]=quad(j,score(el,k)*19);
     s+='<circle class="dot '+k+'" cx="'+u+'" cy="'+v+'" r="'+(k==='ai'?5:3.3)+'"/>';
    }
    const nums=view==='both'?'<tspan fill="var(--ice)">'+el.dataset.base+'</tspan> › <tspan fill="var(--sun)">'+grade(el,'ai')+'</tspan>':grade(el,view);
    s+='<rect class="hit" x="'+(x-44)+'" y="'+(y-13)+'" width="88" height="46" rx="4"/>'+text(x,y,'tag',short(el))+text(x,y+21,'tally',nums)+'</g>';
   });
   let h=document.createElement('article');
   h.innerHTML='<h3><small>0'+(i+1)+'</small>'+name(cl.querySelector('h2'))+'</h3><svg viewBox="0 0 336 284" role="group" aria-label="'+name(cl.querySelector('h2'))+'">'+s+'</svg>';
   radars.append(h)
  })
 }
 function update(key){
   selected=key;
   let btn=q('#skill-'+key);
   q('#spot-title').textContent=name(btn);
   q('#spot-values').innerHTML=btn.querySelector('.pairval').outerHTML;
   const role=q('[data-proof="'+key+'"] .responsibility');
   const primary=role.firstElementChild.cloneNode(true);
   primary.querySelector('b').remove();
   const enhanced=role.querySelector('.reach').innerHTML;
   q('#spot-detail').innerHTML=(view==='ai'?'':'<div class="basis">'+primary.innerHTML+'</div>')+(view==='base'?'':'<div class="assisted">'+enhanced+'</div>');
   all('[data-point]').forEach(g=>g.setAttribute('aria-pressed',g.dataset.point===key))
 }
 function inspect(){
   const target=selected;
   const btn=q('#skill-'+target);
   btn.click();btn.focus({preventScroll:true});
   (innerWidth>990?q('#ratings'):btn).scrollIntoView({block:'start',behavior:'instant'});
 }
 function interact(e){
   const g=e.target.closest('[data-point]');if(!g||e.type==='keydown'&&![' ','Enter'].includes(e.key))return;
   e.preventDefault();window.dispatchEvent(new CustomEvent('atlas:preview',{detail:g.dataset.point}));
   if(radars.contains(g))inspect()
 }
 function redraw(){wheel();small();update(selected)}
 for(const root of [dial,radars]){
   root.addEventListener('click',interact);root.addEventListener('keydown',interact)
 }
 all('[data-view]').forEach(btn=>btn.onclick=()=>{
   view=btn.dataset.view;all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el===btn));redraw()
 });
 q('#inspect').onclick=inspect;
 window.addEventListener('atlas:skill',e=>update(e.detail));
 window.addEventListener('nightlan:lang',redraw);redraw()
})();
