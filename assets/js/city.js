// A fictitious city in perspective. The street grid, elevations and light field
// share one projection. Only the moving samples use the second canvas.
(() => {
 const $=q=>document.querySelector(q);
 const scene=$('#scene'), art=$('.cityscape'), slot=$('#art-slot'), dialog=$('#theater');
 const pause=$('#toggle-motion'), expand=$('#expand'), motion=matchMedia('(prefers-reduced-motion: reduce)');
 const g=$('#built').getContext('2d'), a=$('#signals').getContext('2d');
 if(!g||!a){$('.instruments').hidden=true;return}
 const tau=Math.PI*2, clamp=t=>Math.min(1,Math.max(0,t));
 const mix=(x,y,t)=>x+(y-x)*t;
 const blue='#80d8ff',ice='#e2f9ff',amber='#ff8846',cream='#ffe0ae';
 let seed, rand=()=> (seed=seed*16807%2147483647)/2147483647;
 const noise=()=>rand()+rand()+rand()-1.5;
 let width,height,scale,cx,cy, timer=0,last=0,running=0,visible=true,paused=motion.matches;
 let pointer=null,wire=false,full=true;
 const currents=[], traffic=[], motes=[], landmarks=[], walls=[], shimmer=[];
 function path(c,p,color,alpha,w=.7,fill=false){
  c.globalAlpha=clamp(alpha);c.beginPath();c.moveTo(...p[0]);
  for(let i=1;i<p.length;i++)c.lineTo(...p[i]);
  if(fill){c.closePath();c.fillStyle=color;c.fill()}else{c.lineWidth=w;c.strokeStyle=color;c.stroke()}
 }
 function dot(c,x,y,r,col,alpha){
  c.globalAlpha=clamp(alpha);c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 function grain(x,y,s,col,alpha){
  g.globalAlpha=clamp(alpha);g.fillStyle=col;g.fillRect(x-s/2,y-s/2,s,s)
 }
 function glow(c,x,y,r,col,alpha){
  const gradient=c.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,col);gradient.addColorStop(.3,col+'45');gradient.addColorStop(1,col+'00');
  c.globalAlpha=clamp(alpha);c.fillStyle=gradient;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function beacon(c,x,y,col,size,opacity){
  glow(c,x,y,18*size,col,.62*opacity);
  glow(c,x,y,5*size,col,opacity);
  dot(c,x,y,1.28*size,ice,opacity);
  path(c,[[x-5*size,y],[x+5*size,y]],col,opacity*.7,.5);
  path(c,[[x,y-8*size],[x,y+8*size]],col,opacity*.59,.42)
 }
 function stipple(p,q,color,density,alpha,size=1){
  const dx=q[0]-p[0],dy=q[1]-p[1],n=Math.ceil(Math.hypot(dx,dy)*density);
  for(let i=0;i<n;i++){
   const t=(i+rand()*.7)/n;
   grain(p[0]+t*dx,p[1]+t*dy,size*(.65+.75*rand()),color,alpha*(.35+.65*rand()))
  }
 }
 function project(x,y,z=0){
  const d=.43*x+.57*y, s=1/(1-d/1260);
  return [(.88*x-.83*y)*s,(105+.53*d-z)*s]
 }
 const pitch=96;
 // The two boulevards end in conductors on the package. All the geometry,
 // including the contact fingers and board traces, is in street coordinates.
 const back=-264, front=189, boardZ=-24;
 function perimeter(inset,z,cut=5){
  const lo=back-inset,hi=front+inset;
  return [[lo+cut,lo],[hi-cut,lo],[hi,lo+cut],[hi,hi-cut],
   [hi-cut,hi],[lo+cut,hi],[lo,hi-cut],[lo,lo+cut],[lo+cut,lo]].map(([x,y])=>project(x,y,z))
 }
 function slab(margin,z,thickness,fill,edge,side,highlight){
  const top=perimeter(margin,z),foot=perimeter(margin,z-thickness);
  for(let i=2;i<=5;i++){
   const face=[top[i],top[i+1],foot[i+1],foot[i],top[i]];
   path(g,face,i===3?'#435561':side,1,1,true);
   path(g,face,edge,wire?.67:.37,.66)
  }
  path(g,top,fill,1,1,true);
  path(g,top,edge,highlight,1);
  path(g,foot.slice(2,7),edge,.59,.7)
 }
 function substrate(){

  const metal=wire?blue:'#eaae75';
  // Each lead and its trace use the same contact position. Adjacent runs
  // fan away from the avenue, keeping the change of direction in register.
  const contacts=[];
  for(let bank=0;bank<6;bank++)for(let k=-4;k<=4;k++){
   const u=back+36+bank*76+k*7;
   if(Math.abs(u-pitch)<14)continue;
   const shift=u<pitch?-(50-6*bank):26;
   const run=64+(bank%2)*6-2*k*Math.sign(shift);
   contacts.push({u,shift,run,k,bank})
  }
  for(const sign of [-1,1])for(const flip of [false,true]){
   const origin=sign>0?front:back;
   const pin=(u,v)=>flip?project(origin+sign*v,u,boardZ):project(u,origin+sign*v,boardZ);
   for(const {u,shift,run,k,bank} of contacts){
    const color=Math.abs(k)<2&&bank%2===0?metal:'#75bcd9';
    const intensity=(sign>0?1:.5)*(k===0?.62:.34);
    const dist=run+Math.abs(shift),end=dist+28+((k+6)%3)*10;
    const route=[pin(u,22),pin(u,run),pin(u+shift,dist),pin(u+shift,end)];
    if(!wire)path(g,route,color,intensity*.1,3);
    path(g,route,color,intensity,.88);
    if(k%3===0){
     path(g,[route[3],pin(u+shift,end+188)],color,intensity*.6,.8)
    }else{
     dot(g,...route[3],1.87,color,intensity*1.5);
     dot(g,...route[3],.87,'#07121c',1)
    }
   }
  }
  // Stepped substrate, narrow copper seam and machined dark top surface.
  slab(22,-15,9,'#0d2130',blue,'#050d15',.57);
  slab(15,-11,4,'#152433',metal,'#251b17',.79);
  slab(9,-1,10,'#102336','#addbf3','#0c1421',.82);
  for(const flip of [false,true]){
   const edge=(u,v,z)=>flip?project(front+v,u,z):project(u,front+v,z);
   for(const {u} of contacts){
    const p=[edge(u-1.7,15,-14),edge(u+1.7,15,-14),edge(u+1.7,22,-14),
     edge(u-1.7,22,-14),edge(u-1.7,15,-14)];
    path(g,p,metal,.83,1,true);
    path(g,[edge(u,22,-14),edge(u,22,-21),edge(u,26,-24)],metal,.68,1.82);
    path(g,[edge(u-1.7,22,-14),edge(u+1.7,22,-14)],ice,.78,.7)
   }
   for(const side of [-1,1]){
    const pads=conductor(flip,side);
    if(!wire)path(g,pads,amber,.19,5);
    path(g,pads,metal,.94,1.38);
    dot(g,...pads[7],2.05,metal,.95);
    dot(g,...pads[9],2.35,metal,.82)
   }
  }
  path(g,perimeter(3,0),ice,.66,.7);
  path(g,perimeter(0,0),'#0b1723',1,1,true)
 }
 // Street and signal share a clock. A selection of the passing lights
 // continues across the package, following the copper by distance.
 function conductor(flip,side){
  const u=pitch+side*13*.53;
  const point=(v,z,shift=0)=>flip?project(front+v,u+shift,z):project(u+shift,front+v,z);
  return [point(0,0),point(9,0),point(9,-10),point(15,-10),point(15,-14),
   point(22,-14),point(22,boardZ),point(64,boardZ),
   point(90,boardZ,side*26),point(256,boardZ,side*26)]
 }
 function pulse(route,age){
  if(age>4)return;
  let distance=age*88;
  for(let i=1;i<route.length;i++){
   const p=route[i-1],q=route[i];
   const span=Math.hypot(q[0]-p[0],q[1]-p[1]);
   if(distance>span){distance-=span;continue}
   const t=distance/span,x=mix(p[0],q[0],t),y=mix(p[1],q[1],t);
   const alpha=clamp(4-age);
   glow(a,x,y,10,amber,.87*alpha);
   dot(a,x,y,1.54,cream,alpha);
   break
  }
 }
 function streets(){
  const far=back-10, near=front+10;
  for(let i=-2;i<=2;i++)for(const flip of [false,true]){
   const lane=(v,offset=0)=>flip?project(i*pitch+offset,v):project(v,i*pitch+offset);
   const axis=i===1,express=i===-2||i===3;
   const radius=axis?13:express?9:5;
   const strip=[lane(far,-radius),lane(near,-radius),lane(near,radius),lane(far,radius)];
   path(g,strip,'#091323',.94,1,true);
   for(const side of [-1,1]){
    const line=[lane(far,side*radius),lane(near,side*radius)];
    path(g,line,ice,wire?.65:.43,.62);
    if(!wire){
     const center=[lane(far,side*radius*.46),lane(near,side*radius*.46)];
     const color=axis?(side===1?amber:cream):express?amber:blue;
     if(axis||express){
      path(g,center,amber,axis?.18:.1,axis?21:12);
      path(g,center,amber,axis?.48:.21,axis?7:4)
     }
     path(g,center,color,axis?.95:.65,axis?1.95:.84);
     for(const delta of [0,2.65,-2.65]){
      for(let v=far+rand()*10;v<near;v+=6+14*rand()){
       const shift=side*(radius*.45+delta);
       const p=lane(v,shift),q=lane(v+2+rand()*(axis?25:12),shift);
       path(g,[p,q],rand()>.66?ice:color,rand()*.77+.2,axis?1.1:.79);
       if(rand()<.47)grain(...p,rand()*1.3+.7,color,.97)
      }
     }
     if(axis)traffic.push({lane,side,offset:side*radius*.53,route:conductor(flip,side)});
    }
    for(let v=back;v<front;v+=13){
     const [x,y]=lane(v,side*(radius+1.75));
     grain(x,y,1.3,wire?ice:cream,.87);
     if(!wire&&axis){glow(g,x,y,6,amber,.82);grain(x,y,1.8,cream,1)}
    }
   }
  }
  for(const i of [-2,-1,0,1,2,3,4]){
   for(const flip of [false,true]){
    const cross=(x,y)=>flip?project(pitch+x,i*pitch+y):project(i*pitch+y,pitch+x);
    for(const side of [-1,1])for(let k=-10;k<=10;k+=2.5){
     const t=side*(i===1?16:12);
     path(g,[cross(k,t),cross(k,t+side*4)],ice,wire?.55:.81,1)
    }
   }
  }
 }
 // Each silhouette uses a series of successively smaller floor plates.
 const signatures=[
  [-1,-1,24,21,237,0],[-2,0,17,20,139,1],[1,-1,22,17,154,2],
  [0,-2,13,16,172,3],[-3,0,17,12,92,2],[-1,0,14,14,87,3],
  [-2,-1,13,16,126,2],[2,-1,18,16,127,0],[-3,-2,17,14,94,1],
  [0,0,15,19,103,1],[2,0,14,13,75,2],[1,-2,16,19,147,1]
 ];
 function plan(){
  const plan=[];
  for(let i=-12;i<=8;i++)for(let j=-12;j<=8;j++){
   const x=(i+.5)*pitch,y=(j+.5)*pitch;
   const [u,v]=project(x,y);
   if(Math.abs(u)>935||v>646||v< -288)continue;
   const special=signatures.find(([a,b])=>a===i&&b===j);
   if(special){
    const [,,w,b,h,kind]=special;
    plan.push({x,y,w,b,h,kind,tower:true});
    for(const sign of [-1,1]){
     plan.push({x:x+sign*29,y:y-sign*24,w:7.5,b:8.5,h:20+rand()*37,kind:3})
    }
    continue
   }
   const density=rand(), nx=density<.32?2:3,ny=rand()>.45?2:3;
   const gap=k=>(k===1?16:k===-2||k===3?11:7);
   const dx=(pitch-gap(i)-gap(i+1))/nx,dy=(pitch-gap(j)-gap(j+1))/ny;
   for(let xi=0;xi<nx;xi++)for(let yi=0;yi<ny;yi++){
    const X=i*pitch+gap(i)+dx*(xi+.5),Y=j*pitch+gap(j)+dy*(yi+.5);
    const [px,py]=project(X,Y);
    if(Math.abs(px)>840||py>570||rand()<.056)continue;
    const w=dx*(.35+.12*rand()),b=dy*(.35+.12*rand());
    const height=7+rand()**2*(py<30?66:34)+rand()*12;
    // Low frontages keep the two main corridors and crossings legible.
    const edge=Math.min(Math.abs(X-pitch)-w,Math.abs(Y-pitch)-b);
    const h=Math.min(height,8+Math.max(0,edge-12)*.43);
    plan.push({x:X,y:Y,w,b,h,kind:Math.floor(rand()*4)})
   }
  }
  if(!wire){
   for(const k of [-1,1])for(let t=-290;t<515;t+=11+rand()*5){
    const dist=Math.abs(t-Math.round(t/pitch)*pitch);
    if(dist<18||rand()<.11)continue;
    const r=2.8+rand()*2, u=pitch+k*14;
    plan.push({x:t,y:u,r},{x:u,y:t,r})
   }
  }
  plan.sort((p,q)=>(p.x-q.x)*.43+(p.y-q.y)*.57);
  return plan.filter(p=>Math.min(p.x,p.y)>back+4&&Math.max(p.x,p.y)<front-5)
 }
 // Point-sampled street trees follow the setbacks of the two boulevards.
 function crown({x,y,r}){
  const [u,v]=project(x,y,0),top=project(x,y,r*1.72)[1];
  path(g,[[u,v],[u,top]],cream,.59,.92);
  const radius=r/(1-(.43*x+.57*y)/1260);
  dot(g,u,top,radius*.9,'#0a1b20',.93);
  for(let i=0;i<63;i++){
   const theta=rand()*tau, d=Math.sqrt(rand())*radius;
   const a=Math.sin(theta)*d,b=Math.cos(theta)*d;
   const light=(1-(a+b*.43)/radius)*.55;
   grain(u+b,top+a,rand()*.95+.55,rand()>.14?'#7ad1c5':cream,light*(.3+rand()*.62))
  }
 }
 function block({x,y,w,b,h,kind,tower}){
  const depth=.43*x+.57*y, lift=1/(1-depth/1260);
  const distance=clamp((depth+763)/623);
  const luma=(.13+.87*distance)*(tower?1.09:.88);
  const warm=rand()<(tower?.19:.29), tint=warm?cream:blue;
  const projectLocal=(u,v,z)=>project(x+u*w,y+v*b,z);
  const cuts=!tower?[[1,1]]:kind===0?[[.16,1.35],[.71,1],[.86,.8],[.955,.59],[1,.35]]:
   kind===1?[[.17,1.3],[.94,1],[1,.77]]:kind===2?[[.17,1.17],[.72,1],[.9,.88],[1,.63]]:[[.15,1.46],[1,1]];
  const dark=depth<-245;
  const brightness=.25+rand()*.5;
  let bottom=0;
  for(const [stage,ratio] of cuts){
   const z=h*stage;
   const pt=(u,v,e=z)=>projectLocal(u*ratio,v*ratio,e);
   const A=pt(-1,-1),B=pt(1,-1),C=pt(1,1),D=pt(-1,1);
   const roof=[A,B,C,D,A];
   const light=kind===0?'#91dfff':kind===1?'#ffc781':kind===2?'#b7f2ff':'#9dcedb';
   for(const [start,end,base,other,lit] of [[B,C,pt(1,1,bottom),pt(1,-1,bottom),false],[D,C,pt(1,1,bottom),pt(-1,1,bottom),true]]){
    const face=[start,end,base,other,start];
    const side=lit?'#0d2131':'#08111d';
    path(g,face,wire?'#081524':dark?'#0a1321':side,wire?.7:.99,1,true);
    path(g,face,blue,luma*(wire?.73:tower?.55:.19),.61);
    if(!wire&&depth>26&&depth<379)walls.push([start,end,base,other]);
    const floors=Math.max(1,Math.floor((z-bottom)/(tower?3:3.25)));
    const n=Math.max(2,Math.floor(Math.abs(start[0]-end[0])/(lift*(tower?2:2.65))));
    const panes=tower&&(kind===3||kind===0);
    for(let j=1;j<=floors;j++){
     const r=j/(floors+1),dy=(base[1]-end[1])*r;
     const s=[start[0],mix(start[1],other[1],r)],t=[end[0],end[1]+dy];
     const stripe=rand()<.14;
     if(wire||(tower&&!panes)||stripe)path(g,[s,t],stripe&&!wire?tint:ice,luma*(wire?.19:stripe?.3:.13),stripe?.89:.46);
     if(wire)continue;
     const litRow=rand()>.21;
     for(let k=1;k<=n;k++){
      const u=k/(n+1),px=mix(s[0],t[0],u),py=mix(s[1],t[1],u);
      const on=rand()<(litRow?brightness:.13);
      const color=on?(rand()<.22?cream:lit?ice:tint):'#61adcb';
      const alpha=on?(.37+rand()*.7)*(lit?1:.8):.18;
      const sw=lift*(rand()*.75+.74)*(tower?1:1.09);
      g.globalAlpha=clamp(luma*alpha);g.fillStyle=color;
      g.fillRect(px,py,sw,panes?lift*1.68:sw*.93)
     }
    }
    // A few shop windows and awnings along the street-facing edges.
    if(!wire&&bottom===0&&depth>-125&&depth<410&&Math.abs((lit?y+b:x+w)-pitch)<31){
     const row=rand()<.64?cream:blue;
     const eave=[other,base].map(([u,v])=>[u,v-4.25*lift]);
     path(g,eave,row,.77,.87);
     path(g,eave,row,.15,4);
     for(let k=1;k<n;k++){
      const u=k/n,X=mix(other[0],base[0],u),Y=mix(other[1],base[1],u);
      path(g,[[X,Y-lift*3.35],[X,Y-lift*.8]],row,rand()*.64+.32,1.57*lift)
     }
    }
    if(tower){
     for(let k=0;k<=n;k+=panes?3:6){
      const u=k/n,px=mix(start[0],end[0],u);
      const s=[px,mix(start[1],end[1],u)],q=[px,mix(other[1],base[1],u)];
      path(g,[s,q],wire?ice:light,luma*(panes?.62:.33),panes?.7:.45);
      stipple(s,q,ice,.36,luma*.82,.95)
     }
     if(!wire)path(g,[start,end],light,.86,1.15)
    }
   }
   path(g,roof,wire?'#0b1929':dark?'#112132':tower?'#234158':'#142f43',.98,1,true);
   path(g,roof,ice,luma*(wire?.9:tower?.93:.43),tower?.89:.5);
   if(!wire){
    for(let i=0;i<4;i++)stipple(roof[i],roof[i+1],i===1?ice:tint,tower?.75:.39,luma*.9,tower?1.2:.92);
    if(!tower&&rand()<.54){
     const k=rand()*.53-.3;
     const cap=[[k-.32,-.45],[k+.32,-.45],[k+.32,.06],[k-.32,.06],[k-.32,-.45]].map(([a,b])=>pt(a,b,z+2));
     path(g,cap,'#0b1c29',.92,1,true);path(g,cap,ice,.58*luma,.53);
     if(depth>42){
      for(const u of [-.15,.15])dot(g,...pt(k+u,-.19,z+2),1.25*lift,tint,luma*.44);
      path(g,[pt(-.74,.6,z+1),pt(.68,.6,z+1)],ice,luma*.48,.52);
      if(kind===0)path(g,[pt(-.68,.6,z+1),pt(-.68,.6,z+8)],ice,.48,.52)
     }
    }
   }
   bottom=z
  }
  if(tower){
   const m=kind===0?33:kind===3?17:8;
   const tip=projectLocal(0,0,h+m);
   path(g,[projectLocal(0,0,h),tip],ice,.85,1);
   if(!wire){
    beacon(g,...tip,amber,1,.86);
    if(kind===0)glow(g,...tip,30,amber,.55);
    landmarks.push({x:tip[0],y:tip[1],w:(w+b)*lift*.89,tone:tint})
   }
  }
 }
 // Is the vehicle hidden by a nearer facade? Cache visible sections once per resize.
 function routeVisibility({lane,offset}){
  const steps=360, mask=new Uint8Array(steps);
  for(let k=0;k<steps;k++){
   const [x,y]=lane(mix(back,front,k/steps),offset);
   const hidden=walls.some(([s,t,b,d])=>{
    if(x<Math.min(s[0],t[0])||x>Math.max(s[0],t[0]))return false;
    const u=(x-s[0])/(t[0]-s[0]);
    return y>mix(s[1],t[1],u)&&y<mix(d[1],b[1],u)
   });
   mask[k]=Number(!hidden)
  }
  return mask
 }
 function district(){
  seed=12835;
  const buildings=plan();
  substrate();
  g.save();
  const outline=perimeter(0,0);
  g.beginPath();
  for(const vertex of outline)g.lineTo(...vertex);
  g.closePath();g.clip();
  streets();
  g.restore();
  for(const entry of buildings){
   // Geometry is shared by all three views, including the drafting view.
   seed=1+Math.abs(Math.floor(entry.x*194901+entry.y*71278))%2147483646;
   if(entry.r)crown(entry);else block(entry)
  }
  for(const track of traffic)track.mask=routeVisibility(track);
  if(wire)return;
  // The pool of moving lights is anchored to the visible roofs and facades.
  for(const entry of buildings){
   if(entry.r||entry.y>400||entry.x>470)continue;
   const [x,y]=project(entry.x,entry.y,entry.h);
   if(x< -490||x>435||y< -95||y>315)continue;
   shimmer.push([x,y,rand()*tau,rand()<.5?cream:blue])
  }
  const mist=g.createLinearGradient(0,-332,0,330);
  mist.addColorStop(0,'#070a0f');mist.addColorStop(.239,'#070b10f5');
  mist.addColorStop(.345,'#0a111c94');mist.addColorStop(.54,'#101b2d00');mist.addColorStop(1,'#0309112a');
  g.fillStyle=mist;g.globalAlpha=1;g.fillRect(-1500,-730,3000,1630);
  for(const p of landmarks){
   if(p.y< -84)beacon(g,p.x,p.y,amber,1.08,.93)
  }
 }
 function spline(p,t){
  const k=Math.min(p.length-2,Math.floor(t*(p.length-1))),u=t*(p.length-1)-k;
  const a=p[Math.max(k-1,0)],b=p[k],c=p[k+1],d=p[Math.min(k+2,p.length-1)];
  return b.map((x,i)=>x+.5*u*(c[i]-a[i]+u*(2*a[i]-5*x+4*c[i]-d[i]+u*(3*(x-c[i])+d[i]-a[i]))))
 }
 function towerDust(){
  for(const {x,y,w,tone} of landmarks){
   const dx=x*.23+32,dy=-Math.max(60,Math.min(164,242+y));
   for(let i=0;i<440;i++){
    const t=rand()**1.6, s=rand()**3;
    const u=x+w*noise()*(1+t)+dx*t*t;
    const v=y+dy*t+16+noise()*19;
    grain(u,v,.42+s*1.22,rand()<.18?amber:tone,(1-t)*(.3+rand()*.72));
    if(i%13===0){
     const h=rand()*31;
     path(g,[[u,v],[u,v+h]],tone,(1-t)*.29,.43)
    }
   }
   for(let k=0;k<32;k++){
    const u=x+noise()*w,v=y+16+noise()*12;
    motes.push([u,v,dx+noise()*52,dy,rand(),rand()*.097+.039,rand()>.29?ice:amber,.52+rand()*1.08])
   }
  }
 }
 // A ribbon is defined by its spine and a varying transverse direction. The
 // same surface drives the point samples, filament highlights and motion.
 function field(){
  seed=517;
  g.globalCompositeOperation='lighter';
  towerDust();
  const bands=[
   [[[-345,1,10,10],[-214,-57,61,5],[-154,-166,29,-71],[-41,-235,-42,-60],[100,-185,8,24],[187,-173,-30,57],[296,-264,-51,-7],[409,-415,-15,-23]],amber,cream],
   [[[-386,-288,13,9],[-213,-239,16,-59],[-104,-151,67,-8],[56,-88,52,51],[162,-130,-2,45],[184,-216,-40,6],[132,-317,-47,18],[82,-394,-36,0]],blue,ice],
   [[[2,80,41,13],[62,-42,47,4],[29,-147,-9,28],[58,-244,40,-17],[192,-277,-6,51],[329,-226,-61,36],[502,-161,-17,71]],amber,cream]
  ];
  for(let i=0;i<bands.length;i++){
   const [keys,col,hot]=bands[i], n=i===0?17900:i===1?12600:8200;
   const track=Array.from({length:461},(_,k)=>spline(keys,k/460));
   function sample(t,f){
    const q=track[Math.round(t*460)],b=f*f-.16;
    return [q[0]+q[2]*f+q[3]*b*.7,q[1]+q[3]*f-q[2]*b*.64]
   }
   for(let j=0;j<19;j++){
    const f=noise()*.84;
    const arc=track.map((p,k)=>sample(k/460,f+.077*Math.cos(tau*k/330+j)));
    const wash=g.createLinearGradient(...arc[0],...arc.at(-1));
    wash.addColorStop(0,col+'00');wash.addColorStop(.27,col);wash.addColorStop(.75,col);wash.addColorStop(1,col+'00');
    path(g,arc,wash,.13+rand()*.21,j%5?.42:.88);
    if(j%4===0)path(g,arc,wash,.042,6)
   }
   for(let k=0;k<n;k++){
    const t=rand(),f=rand()<.5?noise()*1.12:noise()*.35, [x,y]=sample(t,f);
    const scatter=rand()**5*61+2.1, size=rand()**3;
    const v=clamp(.92-Math.abs(f)*.5)*Math.sin(t*Math.PI)**.53;
    grain(x+noise()*scatter,y+noise()*scatter,.5+size*1.22,rand()<.35?hot:col,(.29+rand()*.67)*v);
    if(k%930===0)beacon(g,x,y,col,.48+rand()*.74,v*.93)
   }
   for(let j=0;j<(width<750?135:270);j++){
    const f=noise()*.97,r=rand()**3;
    currents.push([track,rand(),.022+rand()*.041,f,rand()*tau,j%3?col:hot,.68+1.67*r,j%15===0])
   }
  }
  for(const [x,y] of [[-163,-151],[-63,-229],[111,-183],[171,-156],[43,-134]]){
   glow(g,x,y,54,amber,.26)
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
 }
 function paintSample(x,y,s,color,opacity,light){
  let force=0;
  if(pointer){
   const dx=x-pointer[0],dy=y-pointer[1],d2=dx*dx+dy*dy;
   if(d2<14884){
    force=(1-d2/14884)**3;
    x+=force*(dx*.65-dy*.23);y+=force*(dy*.65+dx*.23);
    opacity+=force*.54;s+=force*1.4
   }
  }
  a.globalAlpha=clamp(opacity);a.fillStyle=color;a.fillRect(x-s/2,y-s/2,s,s);
  if(light)glow(a,x,y,8+force*9,color,opacity*.73)
 }
 function animate(){
  a.clearRect(-cx/scale,-cy/scale,width/scale,height/scale);
  a.globalCompositeOperation='lighter';
  if(pointer&&full){
   for(const [x,y,phase,col] of shimmer){
    const dx=x-pointer[0],dy=y-pointer[1],d2=dx*dx+dy*dy;
    if(d2>11700)continue;
    const power=(1-d2/11700)**2;
    const t=(timer*.38+phase)%1;
    const u=x+Math.sin(phase+t*3.7)*power*t*23,v=y-power*t*56;
    const brightness=power*Math.sin(t*Math.PI);
    path(a,[[x,y],[u,v]],col,brightness*.34,.65);
    dot(a,u,v,1.5,col,brightness);glow(a,u,v,10,col,brightness)
   }
  }
  for(const [u,v,dx,dy,phase,speed,tone,size] of motes){
   const t=(phase+timer*speed)%1;
   const x=u+dx*t*t+4*t*Math.sin(13*t+phase*12), y=v+t*dy;
   paintSample(x,y,size,tone,Math.sin(t*Math.PI)*.88,false);
  }
  for(const [track,phase,speed,f,angle,tone,size,light] of currents){
   const t=(phase+timer*speed)%1,k=t*460,j=Math.floor(k),r=k-j,p=track[j],q=track[j+1];
   const u=f+.24*Math.cos(angle+timer*.58+t*8);
   const dx=mix(p[2],q[2],r),dy=mix(p[3],q[3],r),b=u*u-.16;
   const x=mix(p[0],q[0],r)+dx*u+dy*b*.7, y=mix(p[1],q[1],r)+dy*u-dx*b*.64;
   paintSample(x,y,size,tone,Math.sin(t*Math.PI)*(.78+.21*Math.cos(2*timer+angle)),light)
  }
  for(const {lane,side,mask,offset,route} of traffic)for(let j=0;j<17;j++){
   const speed=.027+.004*(j%4);
   const t=(timer*speed+j/17)%1,v=side===1?t:1-t;
   if(j%4===1)pulse(route,v/speed);
   if(!mask[Math.floor(v*359)])continue;
   const d=mix(back,front,v),p=lane(d,offset),tone=side===1?cream:'#ff683d';
   path(a,[p,lane(Math.min(front,Math.max(back,d-7*side)),offset)],tone,.86,1.45);
   glow(a,...p,6,tone,.83);dot(a,...p,1.15,ice,.96)
  }
 }
 function frame(now){
  if(!last||now-last>=36){
   timer+=last?Math.min(70,now-last)*.001:0;last=now;animate()
  }
  running=requestAnimationFrame(frame)
 }
 function schedule(){
  cancelAnimationFrame(running);last=0;
  pause.classList.toggle('still',paused);pause.setAttribute('aria-label',paused?'Play animation / 播放动画':'Pause animation / 暂停动画');
  if(!paused&&!document.hidden&&(visible||dialog.open)&&(currents.length||traffic.length))running=requestAnimationFrame(frame)
 }
 function fit(){
  width=art.clientWidth;height=art.clientHeight;
  if(!width||!height)return;
  const ratio=Math.min(2,Math.max(1.45,devicePixelRatio||1),3000/width,2100/height);
  pointer=null;
  const mobile=matchMedia('(max-width:740px)').matches;
  cx=width*(dialog.open||mobile?.5:.737);cy=height*(dialog.open?.493:mobile?.478:.481);
  scale=dialog.open?Math.min(width/890,height/752):mobile?Math.min(width/770,height/762):Math.min(width/1250,height/704);
  for(const pen of [g,a]){
   const density=pen===g?ratio:Math.min(ratio,1.35);
   pen.canvas.width=Math.round(width*density);pen.canvas.height=Math.round(height*density);
   pen.setTransform(density*scale,0,0,density*scale,density*cx,density*cy)
  }
  currents.length=traffic.length=motes.length=walls.length=landmarks.length=shimmer.length=0;
  wire=scene.classList.contains('survey');full=scene.classList.contains('synapse');
  district();
  if(full)field();
  animate();schedule()
 }
 scene.addEventListener('pointermove',e=>{
  if(paused)return;
  const r=art.getBoundingClientRect();
  pointer=[(e.clientX-r.left-cx)/scale,(e.clientY-r.top-cy)/scale]
 },{passive:true});
 scene.onpointerleave=()=>{pointer=null};
 pause.onclick=()=>{paused=!paused;schedule()};
 motion.onchange=()=>{paused=motion.matches;schedule()};
 expand.onclick=()=>{
  if(dialog.open){dialog.close();return}
  dialog.append(scene);dialog.showModal();expand.setAttribute('aria-label','Close artwork / 关闭作品');expand.focus({preventScroll:true})
 };
 dialog.onclose=()=>{slot.append(scene);expand.setAttribute('aria-label','Expand artwork / 放大作品');expand.focus({preventScroll:true})};
 document.addEventListener('visibilitychange',schedule);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(slot);
 scene.addEventListener('artwork',fit);
 let pending=0;
 function relayout(){
  cancelAnimationFrame(pending);
  pending=requestAnimationFrame(fit)
 }
 dialog.addEventListener('close',relayout);expand.addEventListener('click',relayout);
 // Mobile browser toolbars can resize the surrounding page repeatedly.
 // Rebuild the city only when the actual drawing area has changed.
 new ResizeObserver(()=>{
  if(width!==art.clientWidth||height!==art.clientHeight)relayout()
 }).observe(art);
 fit();
})();
