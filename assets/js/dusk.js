(()=>{
const $=q=>document.querySelector(q),scene=$('#scene'),terrain=$('.terrain'),canvas=$('.terrain canvas'),toggle=$('#toggle-motion'),expand=$('#expand'),dialog=$('#theater'),slot=$('#art-slot'),motion=matchMedia('(prefers-reduced-motion: reduce)'),ctx=(()=>{try{return canvas.getContext('2d')}catch{return null}})();if(!ctx){toggle.hidden=true;expand.hidden=true;return}
let paused=motion.matches,visible=true,raf=0,last=0,t=0,mx=0,my=0,gx=0,gy=0,live=0,px=0,py=0,seed=12;
const rand=()=> (seed=seed*16807%2147483647)/2147483647;
const specks=Array.from({length:innerWidth<740?620:1550},(_,i)=>[350+rand()*1250,rand()*640,rand(),rand()*6.283,rand()*.95+.2,i%11===0]);
const eclipse=()=>scene.classList.contains('eclipse');
function size(){
 const d=Math.min(1.6,window.devicePixelRatio||1),w=Math.min(2740,Math.round(terrain.offsetWidth*d));
 canvas.width=w;canvas.height=Math.round(w*(eclipse()?.6:.45));ctx.setTransform(w/1600,0,0,w/1600,0,0);
}
function arc(cx,cy,r,ratio,angle,start,end,opacity,pattern=[]){
 ctx.beginPath();ctx.strokeStyle='rgba(183,212,238,'+opacity+')';ctx.lineWidth=.95;ctx.setLineDash(pattern);ctx.ellipse(cx,cy,r,r*ratio,angle,start,end);ctx.stroke();ctx.setLineDash([])
}
function plus(x,y,size,color){
 ctx.strokeStyle=color;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-size,y);ctx.lineTo(x+size,y);ctx.moveTo(x,y-size);ctx.lineTo(x,y+size);ctx.stroke()
}
function draw(){
 ctx.clearRect(0,0,1600,960);
 if(eclipse()){
  ctx.save();ctx.translate(1128,396);ctx.rotate(-.343);
  for(let i=0;i<specks.length;i++){
   const [x,y,b,f,d,warm]=specks[i],r=212+b*b*400,a=f+t*.13*(1.65-b),u=r*Math.cos(a),v=r*(.15+.06*d)*Math.sin(a)+18*Math.cos(3*f)+12;
   if(v<0&&Math.hypot(u,v)<185)continue;
   ctx.globalAlpha=(.48+.39*Math.sin(d*18+t*1.6))*(.9-.58*b);
   ctx.fillStyle=warm?'#b9e2ff':'#ffddb3';ctx.fillRect(u,v,d*(2.8-b),d*1.25)
  }
  ctx.restore();ctx.globalAlpha=1;
  for(let i=0;i<specks.length;i+=3){
   const [x,y,b,f,d,warm]=specks[i];
   let u=x+Math.sin(f+t*b*.36)*12+mx*d*12,v=(y*1.4-t*(2+6*b)+my*9+96000)%960;
   if(Math.hypot(u-1128,v-396)<186)continue;
   const dx=u-px,dy=v-py,m=live*Math.exp(-(dx*dx+dy*dy)/11200);
   ctx.globalAlpha=Math.min(1,.36+.32*Math.sin(f*9+t*(.8+b))+m);
   ctx.fillStyle=warm?'#ff9857':'#cdedff';ctx.fillRect(u+dx*m*.65,v+dy*m*.65,d*1.55,d*1.55);
  }
  ctx.globalAlpha=1;
  const a=.15*t-2.2;
  arc(1128,396,228,1,0,a-1.4,a,.36,[1,5]);arc(1128,396,228,1,0,a-.2,a,.45);
  plus(1128+228*Math.cos(a),396+228*Math.sin(a),4,'#ffdeb8');return;
 }
 const cx=1053+mx*7,cy=208+my*7;
 arc(cx,cy,146,1,0,2.62,5.9,.32,[1,5]);
 arc(cx,cy,193,1,0,2.95,6.2,.21);
 arc(cx,cy,301,1,0,3.23,5.91,.22,[3,7]);
 arc(cx+25,cy+26,461,.293,-.34,.08,3.31,.3);
 arc(cx+25,cy+26,461,.293,-.34,3.31,Math.PI*2+.08,.26,[1.2,5]);
 for(let i=0;i<78;i++){
  let ang=3.23+i*.035;aTick(ang,193,i%5?2:6)
 }
 function aTick(a,r,l){ctx.strokeStyle='#d8f1ff66';ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.lineTo(cx+Math.cos(a)*(r+l),cy+Math.sin(a)*(r+l));ctx.stroke()}
 for(const [x,y,b,f,d,warm] of specks){
  let u=x+Math.sin(f+t*b*.58)*24+mx*d*11;
  let v=y+Math.cos(f*3+t*.5)*7-((t*(2+4*b))%640)+my*12*b;
  if(v<0)v+=640;
  let a=Math.min(1,(x-400)/445,v*.015,(640-v)*.012)*(.5+.48*Math.sin(f*16+t*(.7+b)));
  if(x>920&&x<1170&&v<317)a*=.53;
  if(live>0){
    const dx=u-px,dy=v-py,mag=live*Math.exp(-(dx*dx+dy*dy)/11400);
    u+=dx*mag*.75;v+=dy*mag*.65;a+=mag*.65;
  }
  if(a<=.03)continue;
  ctx.globalAlpha=Math.min(1,a);ctx.fillStyle=warm?'#ff925c':'#d7ebff';ctx.fillRect(u,v,d*(warm?2:1.45),d*(warm?2:1.45))
 }
 ctx.globalAlpha=1;
 plus(778+mx*5,145+my*6,6,'#e7f3ffad');plus(1404+mx*10,492+my*9,6,'#c9e6ff99');plus(695,497,4,'#c6e2ff80');
 for(let n=0;n<3;n++){
  const a=t*.105+.32+2.094*n,x=461*Math.cos(a),y=135*Math.sin(a);
  const u=cx+25+x*Math.cos(-.34)-y*Math.sin(-.34),v=cy+26+x*Math.sin(-.34)+y*Math.cos(-.34);
  ctx.shadowBlur=11;ctx.shadowColor=ctx.fillStyle=n===1?'#ff8952':'#fff4df';ctx.beginPath();ctx.arc(u,v,n===1?3.35:2.3,0,6.29);ctx.fill();ctx.shadowBlur=0
 }
}
function frame(now){
 if(!last||now-last>=38){
 const dt=last?Math.min(55,now-last):0;t+=dt*.001;last=now;
 mx+=(gx-mx)*.075;my+=(gy-my)*.075;live=Math.max(0,live-.014);
 terrain.style.translate=(mx*6)+'px '+(my*4)+'px';draw()
 }
 raf=requestAnimationFrame(frame)
}
function schedule(){
 cancelAnimationFrame(raf);last=0;
 toggle.classList.toggle('still',paused);toggle.setAttribute('aria-label',paused?'Play animation / 播放动画':'Pause animation / 暂停动画');
 if(!paused && !document.hidden && (visible||dialog.open))raf=requestAnimationFrame(frame);
}
function fit(){size();draw();schedule()}
scene.addEventListener('pointermove',e=>{
 if(paused)return;
 const z=terrain.getBoundingClientRect();px=1600*(e.clientX-z.left)/z.width;py=(eclipse()?960:720)*(e.clientY-z.top)/z.height;
 gx=(px-1030)/650;gy=(py-320)/390;live=1;
},{passive:true});
scene.onpointerleave=()=>{gx=gy=0};
toggle.onclick=()=>{paused=!paused;schedule()};
motion.onchange=()=>{paused=motion.matches;schedule()};
expand.onclick=()=>{
 if(dialog.open){dialog.close();return}
 dialog.append(scene);dialog.showModal();expand.setAttribute('aria-label','Close artwork / 关闭作品');expand.focus({preventScroll:true});fit()
};
dialog.onclose=()=>{slot.append(scene);expand.setAttribute('aria-label','Expand artwork / 放大作品');fit();expand.focus({preventScroll:true})};
document.addEventListener('visibilitychange',schedule);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(slot);
scene.addEventListener('artwork',fit);new ResizeObserver(fit).observe(terrain);fit()
})();
