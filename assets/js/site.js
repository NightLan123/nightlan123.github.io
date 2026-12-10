(()=>{
 const KEY='nightlan-lang';const root=document.documentElement;
 const safeGet=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
 const change=(lang)=>{root.dataset.lang=lang==='zh'?'zh':'en';root.lang=lang==='zh'?'zh-CN':'en';try{localStorage.setItem(KEY,lang)}catch(e){};window.dispatchEvent(new CustomEvent('nightlan:lang',{detail:lang}))};
 change(safeGet()==='zh'?'zh':'en');
 const b=document.getElementById('lang-toggle');if(b)b.addEventListener('click',()=>change(root.dataset.lang==='zh'?'en':'zh'));
 const menu=document.getElementById('menu-toggle'),nav=document.getElementById('site-nav');
 if(menu&&nav){menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(x=>x.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));}
})();
