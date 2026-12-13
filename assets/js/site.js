(()=>{
const $=q=>document.querySelector(q),root=document.documentElement,lang=$('#lang-toggle'),burger=$('#menu-toggle'),nav=$('#site-nav');
const change=to=>{
 root.dataset.lang=to;root.lang=to==='zh'?'zh-CN':'en';
 lang.setAttribute('aria-label',to==='en'?'切换为中文':'Switch to English');
 try{localStorage.setItem('nightlan-lang',to)}catch{}
 document.querySelectorAll('[data-en]').forEach(el=>{const val=el.dataset[to];if(el.tagName==='INPUT')el.placeholder=val;else el.textContent=val});
 window.dispatchEvent(new CustomEvent('nightlan:lang',{detail:to}));
};
change(root.dataset.lang==='zh'?'zh':'en');
lang.onclick=()=>change(root.dataset.lang==='en'?'zh':'en');
function menu(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open)}
burger.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&!burger.contains(e.target))menu(false)});
matchMedia('(min-width:941px)').addEventListener('change',()=>menu(false));
document.querySelectorAll('.wipe input').forEach(el=>{el.oninput=()=>el.parentElement.style.setProperty('--w',el.value+'%');el.oninput()});
const demo=$('#story-test');
if(demo){
 const boxes=demo.querySelectorAll('input');
 function test(){const n=Number(boxes[0].checked)+Number(boxes[1].checked)*2;demo.dataset.state=n;demo.querySelectorAll('output div').forEach((v,i)=>v.hidden=i!==n)}
 demo.onchange=test;test()
}
const toc=[...document.querySelectorAll('.paper-toc a[href^="#"]')];
if(toc.length){
 function read(){let sel=toc[0];for(const a of toc){const el=document.getElementById(a.hash.slice(1));if(el&&el.getBoundingClientRect().top<innerHeight*.39)sel=a}toc.forEach(a=>a.classList.toggle('reading',a===sel))}
 document.addEventListener('scroll',read,{passive:true});read()
}
})();
