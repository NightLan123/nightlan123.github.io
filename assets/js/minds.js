/* The portraits illustrate the active thought experiment. They do not encode measurements. */
(()=>{
const root=document.querySelector('#components');
if(!root)return;
const canvas=root.querySelector('#portraits'),g=canvas.getContext('2d');
const tones=['#ffa684','#ffbc74','#99e4d8'],blue='#87d7ff',warm='#fba374',white='#fff5db';
function draw(type,state){
 if(!g)return;
 let seed=54321;
 const r=()=> (seed=seed*16807%2147483647)/2147483647;
 const tau=2*Math.PI,ink=tones[type];
 const spot=(x,y,rad,c,a)=>{g.fillStyle=c;g.globalAlpha=a;g.beginPath();g.arc(x,y,rad,0,tau);g.fill()};
 function light(x,y,rad,c,a){
  const fill=g.createRadialGradient(x,y,0,x,y,rad);fill.addColorStop(0,c);fill.addColorStop(.27,c+'55');fill.addColorStop(1,c+'00');
  g.fillStyle=fill;g.globalAlpha=a;g.fillRect(x-rad,y-rad,rad*2,rad*2)
 }
 const pen=(c,w,a)=>{g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=a;g.stroke()};
 function path(d,c,w,a){g.beginPath();for(const p of d)g.lineTo(...p);pen(c,w,a)}
 function ring(x,y,rx,ry,theta,c,w,a){g.beginPath();g.ellipse(x,y,rx,ry,theta,0,tau);pen(c,w,a)}
 g.setTransform(2,0,0,2,0,0);
 g.clearRect(0,0,720,430);
 g.globalCompositeOperation='lighter';
 g.lineJoin=g.lineCap='round';
 for(let i=0;i<1270;i++)spot(r()*720,r()*430,r()*.79,white,r()*.48);
 for(let i=0;i<3;i++)ring(360,211,313+i*15,107+i*21,(i-1)*.38,i===1?ink:blue,.66,.19);
 for(let i=0;i<88;i++){
   let a=i*tau/88;
   const at=m=>[360+Math.cos(a)*m,211+Math.sin(a)*m];
   path([at(185),at(i%11===0?195:188)],white,.7,i%11===0?.5:.21)
 }
 function portrait(side){
  g.save();if(side){g.translate(720,0);g.scale(-1,1)}
  let c=side?warm:blue;
  light(185,164,164,c,.22);
  const face=new Path2D('M48 411 C98 397 125 390 124 339 C124 302 108 286 79 253 C36 204 37 118 88 69 C135 21 233 23 271 71 C298 104 296 122 299 137 C301 145 292 153 294 162 C298 176 312 192 319 203 Q324 212 310 215 L296 219 Q292 222 296 228 Q308 235 298 241 L289 245 Q308 250 294 258 Q288 262 293 276 C296 300 268 300 251 296 L218 289 Q202 289 203 320 C205 362 236 378 295 415');
  const lines=[
   'M91 338 Q171 310 199 393','M113 271 Q194 283 218 289',
   'M82 95 Q163 6 275 104','M263 156 Q279 148 294 153','M255 160 Q277 174 285 159',
   'M247 150 Q267 134 295 144','M286 175 C295 200 304 203 291 215',
   'M296 219 Q285 213 278 220','M289 245 Q277 246 269 242','M268 243 Q280 251 290 249',
   'M185 244 C175 203 199 147 244 142','M114 180 Q142 151 160 191 Q160 220 143 234 Q130 224 114 180'];
  g.strokeStyle=c;
  for(let j=1;j<=33;j++){
    const a=j/33;
    g.save();g.translate(164,164);g.scale(1-a*.88,1-a*.61);g.translate(-164,-164);
    g.lineWidth=.68;g.globalAlpha=.055+.11*(1-a)**2;g.stroke(face);g.restore()
  }
  g.save();g.clip(face);
  for(let j=0;j<46;j++){
   let f=j/45;
   g.beginPath();g.moveTo(20,206);g.bezierCurveTo(128,-80+f*143,154,89+f*172,314,98+f*73);pen(c,.59,.11+.12*r())
  }
  for(let j=0;j<28;j++){
   g.beginPath();g.moveTo(140+j*2.5,407);g.bezierCurveTo(224-j*5,272,22+j*4,207,265,85+j*3);pen(c,.57,.08+r()*.13)
  }
  let nodes=[];
  for(let j=0;j<605;j++){
   let a=r()*tau,m=Math.sqrt(r()),x=174+Math.cos(a)*125*m,y=154+Math.sin(a)*108*m;
   if(j<191){for(let t of nodes)if((t[0]-x)**2+(t[1]-y)**2<735)path([t,[x,y]],c,.51,.14+r()*.17);nodes.push([x,y])}
   spot(x,y,r()*1.16,c,.16+r()*.75);
   if(j%21===0){light(x,y,9,c,.6);spot(x,y,1.23,white,.7)}
  }
  for(let j=0;j<3500;j++)spot(35+r()*291,30+r()*376,r()**2*.91,c,.1+r()*.65);
  g.restore();
  for(let d of lines){g.globalAlpha=.56;g.strokeStyle=c;g.lineWidth=.84;g.stroke(new Path2D(d))}
  for(let j=0;j<4;j++){
   g.lineWidth=[10,5,2,1][j];g.strokeStyle=j===3?white:c;g.globalAlpha=[.032,.12,.49,.84][j];g.stroke(face)
  }
  const focus=[[216,133],[155,150],[194,214]][type];
  for(let i=0;i<3;i++){
   const [x,y]=[[216,133],[155,150],[194,214]][i],highlight=i===type;
   light(x,y,highlight?53:18,highlight?ink:c,highlight?.8:.42);
   ring(x,y,highlight?13:5,highlight?13:5,0,highlight?ink:c,.97,.67);
   spot(x,y,highlight?3.2:2,white,.94)
  }
  for(let i=0;i<31;i++){
   const m=i-15;
   g.beginPath();g.moveTo(...focus);g.bezierCurveTo(248,82+2*m,307,167+m*1.6,360,183+m*1.13);
   if(state===1)g.setLineDash([.8,4.5]);
   pen(ink,.74,(state?.33:.15)*r()+.065);g.setLineDash([])
  }
  g.restore()
 }
 portrait(false);portrait(true);
 g.save();g.translate(360,204);
 light(0,0,84,ink,.48);light(0,-23,43,ink,.32);
 for(let i=0;i<4;i++){
  const w=[11,6,3.7,1.6][i],a=[.07,.23,.85,1][i],c=i===3?white:ink;
  ring(0,-23,17,17,0,c,w,a);
  path([[0,-6],[0,45]],c,w,a);
  path([[0,30],[12,30],[12,35]],c,w,a);
  path([[0,42],[8,42]],c,w,a);
 }
 ring(0,-23,11,11,0,white,1,.72);
 path([[-4,0],[4,0]],white,2,.85);path([[-4,4],[4,4]],white,2,.85);
 g.restore();
 g.globalCompositeOperation='destination-in';g.globalAlpha=1;
 const fade=g.createLinearGradient(0,0,0,430);
 fade.addColorStop(0,'#0000');fade.addColorStop(.09,'#000');fade.addColorStop(.73,'#000');fade.addColorStop(.98,'#0000');
 g.fillStyle=fade;g.fillRect(0,0,720,430);
}
const tabs=[...root.querySelectorAll('[data-module]')],panels=[...root.querySelectorAll('[data-note]')];
function show(i,j){
 tabs.forEach((tab,k)=>{tab.setAttribute('aria-pressed',k===i);panels[k].hidden=k!==i});
 const pane=panels[i];
 pane.querySelectorAll('[data-condition]').forEach((el,k)=>el.setAttribute('aria-pressed',k===j));
 pane.querySelectorAll('[data-prediction]').forEach((el,k)=>el.hidden=k!==j);
 root.style.setProperty('--ink',tones[i]);draw(i,j);
}
tabs.forEach((tab,i)=>{
 tab.onclick=()=>show(i,Number(panels[i].querySelector('[data-condition][aria-pressed="true"]').dataset.condition));
 panels[i].querySelectorAll('[data-condition]').forEach((button,j)=>button.onclick=()=>show(i,j))
});
show(1,0)
})();
