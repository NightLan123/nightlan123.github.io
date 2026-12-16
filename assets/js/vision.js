(() => {
 const q=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>Array.from(root.querySelectorAll(s));
 // Preserve the visible passage when a translation changes the height of earlier sections.
 function preserveReadingPosition(){
  const blocks=all('main>section,main>header,main>nav,main>.wrap>section,.keygrid,.behind,.controls');
  let anchor=null,top=0,cutoff=(q('.mast')?.offsetHeight||70)+24;
  for(const block of blocks){
    const box=block.getBoundingClientRect();
    if(box.top<=cutoff&&box.bottom>cutoff&&(!anchor||box.top>=top)){anchor=block;top=box.top}
  }
  const linked=document.getElementById(location.hash.slice(1));
  const rect=linked?.getBoundingClientRect();
  const keepLinked=rect && rect.top>=-28 && rect.top<innerHeight*.68 && rect.height>0;
  if(keepLinked){anchor=linked;top=cutoff-24}
  const old=top;
  window.addEventListener('nightlan:lang',()=>{
    const restore=()=>{
      if(!anchor)return;
      const delta=anchor.getBoundingClientRect().top-old;
      if(Math.abs(delta)>.75)window.scrollBy({top:delta,behavior:'instant'});
    };
    restore();
    requestAnimationFrame(restore);
    try{
     let u=new URL(location.href);
     if(u.searchParams.has('lang')){
      u.searchParams.set('lang',document.documentElement.dataset.lang);
      history.replaceState(null,'',u);
     }
    }catch{}
  },{once:true})
 }
 if(q('.keylab')||q('.streetcase'))q('#lang-toggle').addEventListener('click',preserveReadingPosition,true);
 const press=(el,active)=>el.setAttribute('aria-pressed',String(active));
 if(q('#wire')){
  const btn=q('#wire');
  const sunset=q('#sunset'),scene=q('#scene');
  for(const el of [btn,sunset])el.onclick=()=>{
   const back=el.getAttribute('aria-pressed')==='true';
   press(btn,!back&&el===btn);press(sunset,!back&&el===sunset);
   scene.classList.toggle('survey',!back&&el===btn);
   scene.classList.toggle('eclipse',back);
   scene.dispatchEvent(new Event('artwork'));
  };
  const s=q('.streetcase');
  all('[data-past]').forEach(btn=>btn.onclick=()=>{
   s.dataset.memory=btn.dataset.past;
   all('[data-past]').forEach(p=>press(p,p===btn));
   all('[data-story]').forEach(p=>p.hidden=p.dataset.story!==btn.dataset.past);
  });
 }
 function openTopic(){const id=location.hash.slice(1),el=document.getElementById(id);if(el&&el.matches('.agenda details'))el.open=true}
 window.addEventListener('hashchange',openTopic);openTopic();
 const pick=q('#pick'); if(!pick)return;
 const rows=all('[data-skill]'), panels=all('[data-proof]'),clusters=all('.cluster');
 const proof=q('#proof'),mq=matchMedia('(max-width: 990px)');
 const grid=q('.skillgrid');
 function display(key,moving=false){
  const btn=rows.find(x=>x.dataset.skill===key&&!x.hidden)||rows.find(x=>!x.hidden);
  rows.forEach(el=>press(el,el===btn));
  panels.forEach(el=>el.hidden=el.dataset.proof!==btn.dataset.skill);
  if(mq.matches){btn.after(proof)}
  else if(proof.parentNode!==grid.parentNode)grid.after(proof);
  if(moving && mq.matches)btn.scrollIntoView({block:'start',behavior:'instant'});
  if(moving && !mq.matches && proof.getBoundingClientRect().top<66)grid.scrollIntoView({block:'start',behavior:'instant'});
  window.dispatchEvent(new CustomEvent('atlas:skill',{detail:btn.dataset.skill}));
  return btn.dataset.skill;
 }
 function filter(project,key,moving=false){
  pick.value=Array.from(pick.options).some(o=>o.value===project)?project:'';
  rows.forEach(x=>x.hidden=!!pick.value&&!x.dataset.projects.split(' ').includes(pick.value));
  clusters.forEach(x=>x.hidden=!q('.skill:not([hidden])',x));
  grid.classList.toggle('filtered',!!pick.value);
  all('[data-reverse]').forEach(el=>el.hidden=el.dataset.reverse===pick.value);
  return display(key,moving)
 }
 function sync(key){
  let url=new URL(location.href);
  for(const [k,v] of Object.entries({project:pick.value,skill:key})){
   if(v)url.searchParams.set(k,v);else url.searchParams.delete(k)
  }
  try{history.replaceState(null,'',url)}catch{}
 }
 rows.forEach(el=>el.onclick=()=>sync(display(el.dataset.skill,true)));
 pick.onchange=()=>sync(filter(pick.value));
 all('[data-reverse]').forEach(el=>el.onclick=()=>{
  const key=filter(el.dataset.reverse,el.closest('[data-proof]').dataset.proof);
  sync(key);pick.focus({preventScroll:true});q('.scale').scrollIntoView({block:'start',behavior:'instant'})
 });
 const url=new URL(location.href);
 filter(url.searchParams.get('project'),url.searchParams.get('skill')||(url.searchParams.get('project')?'':'graphics'));
 window.addEventListener('atlas:preview',e=>{
  const btn=rows.find(x=>x.dataset.skill===e.detail);
  if(!btn)return;
  if(btn.hidden)sync(filter('',e.detail));
  else sync(display(e.detail));
 });
 if(!url.hash&&(url.searchParams.has('project')||url.searchParams.has('skill'))){
  requestAnimationFrame(()=>q('#ratings').scrollIntoView({block:'start',behavior:'instant'}))
 }
 mq.addEventListener('change',()=>display(q('.skill[aria-pressed="true"]').dataset.skill));
})();
