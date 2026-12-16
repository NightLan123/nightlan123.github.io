(()=>{
const svg=document.getElementById('rivers'),label=document.getElementById('checkpoint'),buttons=[...document.querySelectorAll('[data-phase]')],reduced=matchMedia('(prefers-reduced-motion:reduce)');
function render(n){
 const lines=[], k=n===3,mid=n>=2;
 for(let i=0;i<28;i++){
   let x=20+i*40;
   lines.push('<path d="M'+x+' 9v5m0 202v5" stroke="#98afc36b"/>')
 }
 for(const sign of [1,-1]){
  const col=sign>0?'#ffa368':'#85dcff';
  for(let i=0;i<38;i++){
   let d='',a=(i-19)/19;
   for(let x=0;x<=1120;x+=8){
    const u=x/1120,s=Math.min(1,Math.max(0,(u-.1)*3)),spread=mid?1:s*s*(3-2*s),mix=k?Math.cos(Math.PI*Math.min(1,Math.max(0,(u-.38)*4.2))):1;
    const y=115+sign*spread*mix*(n===0?36:51)+a*17+Math.sin(u*13+a*3+sign*u*2)*12+Math.sin(u*23+sign*3+a*2)*6+Math.sin(u*8+a*2)*12;
    d+=(x?'L':'M')+x+' '+y.toFixed(1)
   }
   const path='<path d="'+d+'" fill="none" stroke="'+col+'" ';
   lines.push(path+'stroke-opacity="'+(i%7?.28:.86)+'" stroke-width="'+(i%7?.78:1.4)+'"/>');
   if(!reduced.matches&&i%8===0)lines.push(path+'stroke-dasharray="7 1210" stroke-width="2" style="--span:'+(3+Math.abs(a)*2)+'s;--pos:-'+(i*.45)+'s" class="spark"/>')
  }
 }
 svg.innerHTML=lines.join('');
 label.textContent=['× 2','A   /   B','M₀  →  M₁','?'][n];
 buttons.forEach((el,i)=>el.setAttribute('aria-pressed',n===i));
 document.querySelectorAll('[data-chapter]').forEach((el,i)=>el.hidden=i!==n)
}
buttons.forEach((el,i)=>el.onclick=()=>render(i));render(2)
})();
(()=>{
const choices=document.querySelectorAll('[data-guess]');
choices.forEach(el=>el.onclick=()=>{
  choices.forEach(btn=>btn.setAttribute('aria-pressed',btn===el));
  document.querySelectorAll('[data-result]').forEach(p=>p.hidden=p.dataset.result!==el.dataset.guess)
})
})();
