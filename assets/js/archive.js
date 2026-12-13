(()=>{
const q=s=>document.querySelector(s), data=window.NL_DATA;
const items=new Map([...document.querySelectorAll('.folio')].map(x=>[x.dataset.key,x]));
const filters=[...document.querySelectorAll('[data-category]')], pager=q('#pagination'), gallery=q('.collection'), counter=q('#result-counter'), search=q('#work-search'), sort=q('#work-sort'), stage=q('#work-status'), reset=q('#reset');
const iszh=()=>document.documentElement.lang==='zh-CN',str=(a,b)=>iszh()?b:a;
const params=new URLSearchParams(location.search);
let cat=params.get('category')||'All',page=Math.max(1,parseInt(params.get('page'),10)||1),num=9;
if(!filters.some(x=>x.dataset.category===cat))cat='All';
search.value=params.get('q')||'';
for(const [key,sel] of [['status',stage],['sort',sort]]){sel.value=params.get(key)||'';if(sel.selectedIndex<0)sel.selectedIndex=0}
function display(){
 const needle=search.value.toLowerCase().trim().split(/\s+/);
 const results=data.filter(x=>(cat==='All'||x.category===cat||x.domains.includes(cat))&&(!stage.value||x.status===stage.value)&&needle.every(part=>(x.search+' '+x.id).toLowerCase().includes(part)));
 if(sort.value==='recent')results.sort((a,b)=>b.year-a.year);
 if(sort.value==='title'){const k=iszh()?'title':'title_en';results.sort((a,b)=>a[k].localeCompare(b[k],document.documentElement.lang))}
 const count=results.length,pages=Math.max(1,Math.ceil(count/num));page=Math.min(page,pages);
 const url=new URLSearchParams();
 for(const [k,v,d] of [['category',cat,'All'],['q',search.value,''],['page',page,1],['status',stage.value,''],['sort',sort.value,'default']])if(v!==d)url.set(k,v);
 try{history.replaceState(null,'',location.pathname+(url.size?'?'+url:''))}catch{}
 filters.forEach(f=>f.setAttribute('aria-pressed',String(f.dataset.category===cat)));
 reset.disabled=!url.size;
 counter.textContent=str(count+(count===1?' result':' results'),'共 '+count+' 项')+(pages>1?str('   /   Page '+page+' of '+pages,'   /   第 '+page+' 页，共 '+pages+' 页'):'');
 gallery.replaceChildren(...results.slice((page-1)*num,page*num).map(x=>items.get(x.id)));
 q('#no-match').hidden=count>0;
 pager.replaceChildren();
 function add(label,n){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=n<1||n>pages;
 if(n===page)b.setAttribute('aria-current','page');
 b.onclick=()=>{page=n;display();q('#filters').scrollIntoView({block:'start'});gallery.querySelector('a')?.focus({preventScroll:true})};pager.append(b)
 }
 if(pages>1){add(str('Previous','上一页'),page-1);for(let n=1;n<=pages;n++)add(n,n);add(str('Next','下一页'),page+1)}
}
function start(){page=1;display()}
filters.forEach(f=>f.onclick=()=>{cat=f.dataset.category;start()});
reset.onclick=()=>{cat='All';search.value='';sort.selectedIndex=stage.selectedIndex=0;start();search.focus()};
search.oninput=start;stage.onchange=sort.onchange=start;
window.addEventListener('nightlan:lang',display);window.addEventListener('pageshow',display);display()
})();
