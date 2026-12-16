(() => {
 const root=document.querySelector('#architecture');
 if(!root)return;
 const map=root.querySelector('.mind-map'),wires=map.querySelector('svg');
 const nodes=[...map.querySelectorAll('[data-mind]')],panels=[...root.querySelectorAll('[data-insight]')];
 const ports=[...map.querySelectorAll('.mind-port canvas')];
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const {sin,cos,PI,abs,pow}=Math,turn=2*PI;
 const palette=['#ffcb93','#ff936f','#80d1ff','#65e4be'];
 let seed=615420,selected=0;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 // Each node is drawn once. The linework is symbolic, not a trace of measured activity.
 function art(el,n){
  const g=el.getContext('2d');if(!g)return;
  const c=palette[n],white='#fff5e9',ice='#87cdff',gold='#ffbd87';
  g.translate(el.width/2,el.height/2);
  g.scale(el.width/300,el.width/300);
  g.globalCompositeOperation='lighter';
  function orb(x,y,r,color,opacity=1,halo=false){
   let ink=color;
   if(halo){
    ink=g.createRadialGradient(x,y,0,x,y,r);
    ink.addColorStop(0,color);ink.addColorStop(.43,color+'62');ink.addColorStop(1,color+'00')
   }
   g.fillStyle=ink;g.globalAlpha=opacity;g.beginPath();g.arc(x,y,r,0,turn);g.fill()
  }
  function line(color,opacity,width){
   g.strokeStyle=color;g.lineWidth=width;g.globalAlpha=opacity;g.stroke()
  }
  function ellipse(x,y,rx,ry,a,color,opacity,width=1.4){
   g.beginPath();g.ellipse(x,y,rx,ry,a,0,turn);line(color,opacity,width)
  }
  function curve(count,xy,color,opacity,width){
   g.beginPath();for(let k=0;k<=count;k++)g.lineTo(...xy(turn*k/count));line(color,opacity,width)
  }
  if(n>3){
   const ink=n===4?ice:gold;
   orb(0,0,110,ink,.16,true);
   if(n===4){
    for(let i=-19;i<=19;i++){
     const h=5+76*pow(.5+.5*cos(i*.83),1.28)*Math.exp(-.005*i*i);
     g.beginPath();g.moveTo(i*7,-h);g.lineTo(i*7,h);line(ink,.64+.33*cos(i*.4),3.2);
     orb(i*7,-h,1.8,white,.83)
    }
   }else{
    for(const z of [-1,0,1]){
     g.beginPath();g.moveTo(-126,0);g.bezierCurveTo(-42,0,-24,z*69,86,z*69);
     line(ink,z?.55:.98,z?3:5);
     ellipse(99,z*69,11,11,0,ink,.85,3);
     if(!z){orb(99,0,41,ink,.41,true);orb(99,0,8,white)}
    }
    orb(-119,0,7,white)
   }
   return
  }
  if(n===0){
   // A tilted torus of filaments. Front and back exchange warm and cool light.
   const grad=g.createLinearGradient(-110,-75,110,75);
   grad.addColorStop(0,'#6baedd');grad.addColorStop(.46,'#d5e8f3');grad.addColorStop(1,'#ffa066');
   for(let k=0;k<76;k++){
    const a=turn*k/76;
    orb(105*cos(a),105*sin(a),41,cos(a-.72)>0?'#ff9356':ice,.034,true)
   }
   for(let k=0;k<92;k++){
    const u=k/92*turn;
    curve(440,t=>{
     const f=u+2*t+.6*sin(3*t+u);
     const r=105+17.5*cos(f)+7*sin(5*t+u)+2.5*sin(8*t-3*u);
     const a=t+.105*sin(f)+.055*cos(3*t-u);
     return [r*cos(a),r*sin(a)]
    },grad,.105+.076*pow(sin(u*2),4),.69)
   }
   for(let i=0;i<4400;i++){
    const t=turn*rand(),u=turn*rand(),r=104+19*cos(u+2*t)+7*sin(5*t+u)+15*(rand()-.5);
    const ink=cos(t-.7)>0?gold:ice;
    orb(r*cos(t),r*sin(t),.18+pow(rand(),4)*.94,ink,.22+.57*rand())
   }
   ellipse(0,0,75,75,0,grad,.69,.66);
   for(let i=0;i<120;i++){
    const t=i*turn/120,r=i%5?142:144;
    g.beginPath();g.moveTo(140*cos(t),140*sin(t));g.lineTo(r*cos(t),r*sin(t));line(grad,i%5?.33:.71,.77)
   }
   for(const [t,r,ink] of [[.27,106,gold],[3.74,111,ice],[2.11,101,ice],[5.36,114,gold]]){
    orb(r*cos(t),r*sin(t),24,ink,.46,true);orb(r*cos(t),r*sin(t),1.6,white)
   }
   return
  }
  orb(0,0,142,c,.14,true);
  if(n===1){
   for(let i=0;i<37;i++){
    const u=turn*i/37;
    curve(236,t=>{
     const r=78+26*cos(3*t+u)+10*cos(6*t+u)+7*sin(2*u+t);
     return [r*cos(t+.34*sin(u)),r*sin(t+.34*sin(u))]
    },c,.38,1.7)
   }
   orb(0,0,39,c,.54,true);orb(0,0,7,white)
  }else if(n===2){
   g.rotate(-.36);
   for(let i=-10;i<=10;i++){
    const r=105-.29*i*i,b=i*7.7;
    ellipse(0,b,r,r*.35,0,c,i%5?.35:.92,i%5?1.6:3.3);
    if(i%5===0){
     const t=.36*i+1;
     orb(r*cos(t),b+.35*r*sin(t),5.4,white)
    }
   }
  }else{
   g.rotate(.24);
   for(let i=0;i<80;i++){
    const t=turn*i/80,r=57+61*pow(abs(cos(2*t)),8);
    g.beginPath();g.moveTo(24*cos(t+.28),24*sin(t+.28));g.lineTo(r*cos(t),r*sin(t));line(c,i%5?.6:.96,i%5?1.7:3.2)
   }
   for(let k=0;k<13;k++){
    curve(200,t=>{
     const r=63+48*pow(abs(cos(2*t)),10)-k*3;
     return [r*cos(t),r*sin(t)]
    },c,.46,1.5)
   }
   orb(0,0,45,c,.75,true);orb(0,0,9,white)
  }
  for(let i=0;i<290;i++){
   const t=turn*rand(),r=34+94*rand();
   orb(r*cos(t),r*sin(t),.4+rand()*1.35,c,.74*rand())
  }
 }
 nodes.forEach((el,i)=>art(el.querySelector('canvas'),i));
 ports.forEach((el,i)=>art(el,i+4));
 // Connect the actual DOM positions so the labels can be translated and resized.
 function connect(animate=false){
  const bounds=map.getBoundingClientRect();
  function center(el){
   const r=el.getBoundingClientRect();
   const size=el.querySelector('.orbit-art')?.offsetWidth;
   return [r.left-bounds.left+r.width/2,r.top-bounds.top+(size||r.height)/2,(size||r.width)/2]
  }
  const [[x,y,r],...systems]=nodes.map(center),[[l,,e],[h]]=ports.map(center);
  const small=bounds.width<560;
  wires.replaceChildren();
  function element(tag,attrs,parent=wires){
   const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
   parent.append(node);return node
  }
  const path=(d,stroke,opacity=1,width=1,extra={})=>element('path',{d,stroke,opacity,'stroke-width':width,...extra});
  function spark(px,py,color,radius=2.1){
   element('circle',{cx:px,cy:py,r:radius,fill:color,color,class:'signal'})
  }
  function signal(rail,color,at,reverse=false,play=false){
   const len=rail.getTotalLength();
   if(len<16)return;
   const pt=rail.getPointAtLength(at*len),end=rail.getPointAtLength(at*len+1);
   const angle=Math.atan2(end.y-pt.y,end.x-pt.x)*180/PI+(reverse?180:0);
   path('M-4 -3 L0 0 L-4 3',color,.95,1.35,{transform:'translate('+pt.x+' '+pt.y+') rotate('+angle+')'});
   if(!play||reduce.matches)return;
   const dot=element('circle',{class:'signal',r:2.9,color,fill:color,opacity:0});
   element('animate',{attributeName:'opacity',values:'0;1;1;0',keyTimes:'0;0.08;0.92;1',dur:'1.55s',begin:'indefinite'},dot).beginElement?.();
   element('animateMotion',{path:rail.getAttribute('d'),dur:'1.55s',keyPoints:reverse?'1;0':'0;1',keyTimes:'0;1',calcMode:'linear',begin:'indefinite'},dot).beginElement?.()
  }
  const cool='#94d6ff',warm=palette[0];
  const space=map.querySelector('.mind-return').getBoundingClientRect(),top=space.top-bounds.top+space.height/2,pad=space.width/2+(small?8:18);
  for(const [i,cx,end,tone,dir] of [[0,l,x-r*.94,cool,1],[1,h,x+r*.94,warm,-1]]){
   const start=cx+dir*e,join=x-dir*pad,bend=Math.min(48,abs(join-cx)*.84);
   const back=path('M'+cx+' '+(y-e*.9)+' V'+(top+bend)+' Q'+cx+' '+top+' '+(cx+dir*bend)+' '+top+' H'+join,'#aac0d6',.63,.95,{'stroke-dasharray':'3 6'});
   signal(back,'#c0ced8',.38,!i);
   const d0='M'+start+' '+y+' L'+end+' '+y;
   const main=path(d0,tone,.78);
   if(!small){
    for(let k=1;k<=7;k++){
     const mid=(start+end)/2;
     path('M'+start+' '+y+' C'+mid+' '+(y+2.9*k)+' '+mid+' '+(y-3.9*k)+' '+end+' '+y,tone,.27,.72);
     path('M'+start+' '+y+' C'+mid+' '+(y-2.9*k)+' '+mid+' '+(y+3.9*k)+' '+end+' '+y,tone,.27,.72)
    }
   }
   signal(main,tone,.61,!!i,animate);
   if(!small)spark(start,y,tone)
  }
  systems.forEach(([sx,sy,sr],k)=>{
   const dir=k-1,active=!selected||selected===k+1;
   const ink=palette[k+1],alpha=active?1:.34;
   const a=x+dir*r*.66,b=y+r*(dir?.66:.94),z=sy-sr*.95;
   const rail=off=>'M'+a+' '+b+' C'+(a+dir*abs(sx-a)*.27)+' '+(b+(z-b)*.83+off)+' '+(sx+off)+' '+(b+(z-b)*.14+off)+' '+sx+' '+z;
   if(dir&&!small)for(let i=-4;i<=4;i++)if(i)path(rail(i*3.5),ink,alpha*.18,.69);
   const route=path(rail(0),ink,alpha*.81,active?1.24:.94,{'data-route':k+1});
   if(active){
    const short=route.getTotalLength()<60;
    signal(route,ink,short?.77:.66,false,animate);
    signal(route,ink,short?.23:.34,true,animate);
    spark(sx,z,ink);spark(a,b,ink)
   }
  })
 }
 function choose(i){
  selected=i;
  root.dataset.focus=nodes[i].dataset.mind;
  nodes.forEach((node,j)=>{node.setAttribute('aria-pressed',j===i);panels[j].hidden=i!==j});
  connect(true)
 }
 nodes.forEach((node,i)=>node.addEventListener('click',()=>choose(i)));
 root.querySelectorAll('[data-jump]').forEach(link=>link.addEventListener('click',()=>{
  document.querySelector('#components [data-module="'+link.dataset.jump+'"]')?.click()
 }));
 connect();
 const resize=new ResizeObserver(()=>connect());
 resize.observe(map);resize.observe(map.querySelector('.mind-return'));
 window.addEventListener('nightlan:lang',()=>connect());
})();
