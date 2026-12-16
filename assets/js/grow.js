/* Concept illustrations for the essays. No experimental observations are encoded. */
(() => {
 const canvases=document.querySelectorAll('[data-etch]');
 function paint(canvas){
  const g=canvas.getContext('2d');if(!g)return;
  let seed=2718;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const tau=Math.PI*2, gold='#ffae72',ice='#91d8f4',pale='#fff4d5';
  g.setTransform(2,0,0,2,420,202);
  const dot=(x,y,r,c,a)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()};
  const line=(x,y,u,v,c,a,w=.55)=>{g.lineWidth=w;g.globalAlpha=a;g.strokeStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()};
  const ring=(x,y,r,ry,angle,c,a,w=.6)=>{g.globalAlpha=a;g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.ellipse(x,y,r,ry,angle,0,tau);g.stroke()};
  const glow=(x,y,r,c,a)=>{
   let gradient=g.createRadialGradient(x,y,0,x,y,r);gradient.addColorStop(0,c);gradient.addColorStop(.35,c+'44');gradient.addColorStop(1,c+'00');
   g.globalAlpha=a;g.fillStyle=gradient;g.fillRect(x-r,y-r,r*2,r*2);
  };
  for(let i=0;i<300;i++)dot((rand()-.5)*400,(rand()-.5)*180,rand()*.77,ice,rand()*.45);
  g.globalCompositeOperation='lighter';
  if(canvas.dataset.etch==='care'){
   for(let j=0;j<63;j++){
    const u=j/62;
    const c=j%7===0?pale:u<.52?ice:gold;
    g.beginPath();
    for(let x=-186;x<=186;x++){
      const m=1-(x/186)**2;
      const y=m*((u-.5)*88+Math.sin(.052*x+u*6)*23+Math.sin(.022*x-u*3)*26+12*Math.cos(.035*x+u*3));
      g.lineTo(x,y);

    }
    g.strokeStyle=c;g.globalAlpha=j%7===0?.72:.28;g.lineWidth=.75;g.stroke();
   }
   for(let i=0;i<1200;i++){
    let x=(rand()-.5)*369,y=(1-(x/190)**2)*(rand()-.5)*164;
    dot(x,y,rand()**2*1.25,y>0?gold:ice,rand()*.9)
   }
   glow(-45,0,74,ice,.23);glow(51,0,75,gold,.25);
   for(let i=-1;i<=1;i++){
    const x=i*61+3,y=i*-24;ring(x,y,4,4,0,pale,.72);dot(x,y,2,pale,.95);glow(x,y,19,i<0?ice:gold,.82)
   }
  }else if(canvas.dataset.etch==='games'){
    for(let j=0;j<35;j++){
      let y=72-j*4.2;
      g.beginPath();g.moveTo(-182,y*.7);g.bezierCurveTo(-65,85,58,-97,180,y*.78);g.lineWidth=.8;g.strokeStyle=j%4?ice:gold;g.globalAlpha=.25;g.stroke();
    }
    for(let i=0;i<1400;i++){
      let x=rand()*342-171;
      dot(x,(rand()-.5)*143+13*Math.sin(x*.04),rand()*.82,ice,.2+rand()*.56)
    }
    for(let i=-2;i<=2;i++){
      let x=i*65,y=8+12*Math.sin(i*2),t=i?1:1.42,c=i?ice:gold;
      for(let j=0;j<32;j++){
        const a=1-j/32;
        ring(x,y-15*t-a*23*t,11*t*Math.sqrt(1-(2*a-1)**2),2*t,0,c,.56);
        ring(x,y+(20-j*.95)*t,(22-j*.2-7*a**8)*t,6*t,0,c,.54)
      }
      ring(x,y+23*t,27*t,9*t,0,c,.7);glow(x,y-25*t,35,c,.3);dot(x,y-25*t,2,pale,1)
    }
  }else if(canvas.dataset.etch==='institute'){
   const clusters=[];
   for(let j=0;j<23;j++){
    const a=j*2.4,r=28+Math.sqrt(j/22)*105,x=Math.cos(a)*r*1.14,y=Math.sin(a)*r*.56;
    const c=j%3?ice:gold;
    for(const [u,v] of clusters)if(Math.hypot(x-u,y-v)<57)line(x,y,u,v,c,.24);
    clusters.push([x,y]);
    glow(x,y,22,c,.16);line(0,0,x,y,c,.4);dot(x,y,1.8,c,.9);
    for(let t=0;t<42;t++){
     let r=rand()**1.5*33,b=rand()*tau,u=x+r*Math.cos(b),v=y+r*Math.sin(b)*.72;
     line(x,y,u,v,c,rand()*.27);dot(u,v,.42+rand()*.78,t%5?c:pale,.58+rand()*.42)
    }
   }
   ring(0,0,172,73,-.23,ice,.28);ring(0,0,174,79,.23,gold,.28);
   glow(0,0,48,gold,.8);glow(0,0,11,pale,1);dot(0,0,3,pale,1)
  }else if(canvas.dataset.etch==='remember'){
   glow(0,4,95,'#da6837',.31);
   for(let j=0;j<85;j++){
    let u=j/84;
    ring(Math.sin(u*6.28)*13,0,24+u*72,17+Math.sin(u*2.5)*36,u*3.9-2.9,j%6?gold:ice,.24+rand()*.24,.47);
   }
   for(let j=0;j<4300;j++){
    const a=rand()*tau,r=46+rand()**1.85*109,x=r*Math.cos(a),y=Math.sin(a)*(42+rand()**2*42)-x*.14;
    dot(x,y,rand()*.92,rand()<.7?gold:ice,(1-r/163)*rand()*.94)
   }
   g.rotate(-.26);ring(0,0,163,26,0,ice,.43);
   for(let j=0;j<3;j++){const a=.65+j*2.05,x=163*Math.cos(a),y=26*Math.sin(a);glow(x,y,12,ice,.5);dot(x,y,1.9,pale,1)}
   glow(0,0,17,gold,.83);dot(0,0,2.4,pale,.94);
  }else{
   const pos=(x,y,z=0)=>[(x-y)*8.8,(x+y)*3.3+20-z];
   const path=(points,c,a,w=.55)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let p of points)g.lineTo(...pos(...p));g.stroke()};
   for(let i=-10;i<=10;i++){
    path([[i,-10],[i,10]],ice,.33);path([[-10,i],[10,i]],ice,.33)
   }
   g.globalCompositeOperation='source-over';
   for(let i=-10;i<10;i++)for(let j=-10;j<10;j++){
    let f=Math.hypot(i+.5,j+.5),r=rand();
    if(Math.abs(i-j)<2||Math.abs(i+j+1)<1||r<.12)continue;
    let h=3+Math.pow(r,4)*74*Math.max(.1,1-f/12);
    const warm=rand()<.14,c=warm?gold:ice;
    const vertices=[[i+.1,j+.1],[i+.9,j+.1],[i+.9,j+.9],[i+.1,j+.9]];
    let top=vertices.map(([x,y])=>[x,y,h]);
    for(const face of [[vertices[1],vertices[2],top[2],top[1]],[vertices[2],vertices[3],top[3],top[2]],top]){
     path([...face,face[0]],c,.7,.58);g.fillStyle=warm?'#532c1c':'#0f2535';g.globalAlpha=.82;g.fill()
    }
    if(h>12)for(let k=4;k<h;k+=4)path([[i+.15,j+.9,k],[i+.83,j+.9,k]],c,.59,.65);
   }
   g.globalCompositeOperation='lighter';
   for(let i=0;i<9;i++){
    let [x,y]=pos(rand()*19-10,rand()*15-7,10+rand()*15);
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x*.54,-111+rand()*50,0,19);g.strokeStyle=i%2?gold:ice;g.globalAlpha=.53;g.lineWidth=.63;g.stroke();dot(x,y,1.3,gold,.9);
   }
   glow(0,19,23,gold,.8);dot(0,19,2.1,pale,.95);
  }
 }
 canvases.forEach(paint)
})();
(()=>{
 const q=s=>document.querySelector(s);
 if(!q('#swap-audit'))return;
 const first={state:'S17',task:'route',recall:true,choice:'market',model:'M0'};
 function compare(a,b){
  if(a.model===b.model||['state','task','recall'].some(key=>a[key]!==b[key]))return 'invalid';
  return a.choice===b.choice?'same':'changed'
 }
 function check(){
  const second={...first,model:'M1',state:q('#alt-snapshot').checked?'S41':first.state,choice:q('#alt-decision').checked?'detour':'market'};
  q('#snap').textContent=second.state;
  q('#routeYes').hidden=second.choice!=='market';
  q('#routeNo').hidden=second.choice!=='detour';
  const verdict=compare(first,second);
  document.querySelectorAll('[data-ruling]').forEach(el=>el.hidden=el.dataset.ruling!==verdict)
 }
 q('#swap-audit').addEventListener('change',check);check()
})();
