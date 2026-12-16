(()=>{
 const address=document.querySelector('.mail-address'),button=document.getElementById('copy-mail');
 const note=document.querySelector('.copy-note');
 let timer=0;
 button.hidden=false;
 button.addEventListener('click',async()=>{
  const zh=document.documentElement.dataset.lang==='zh';
  clearTimeout(timer);
  try{
   await navigator.clipboard.writeText(address.textContent.trim());
   note.textContent=zh?'邮箱地址已复制。':'Email address copied.';
  }catch{
   const sel=window.getSelection(),range=document.createRange();
   range.selectNodeContents(address);sel.removeAllRanges();sel.addRange(range);
   note.textContent=zh?'已选中邮箱地址，请手动复制。':'Address selected. Use your device’s Copy command.';
  }
  timer=setTimeout(()=>note.textContent='',4600)
 });
 window.addEventListener('nightlan:lang',()=>{
  note.textContent='';
  const url=new URL(location.href);
  if(url.searchParams.has('lang')){
   url.searchParams.set('lang',document.documentElement.dataset.lang);
   history.replaceState(null,'',url)
  }
 });
 // A letter folded from the same contour lines as the home page.
 const g=document.getElementById('postmark').getContext('2d');
 if(!g)return;
 g.scale(2,2);g.translate(325,263);
 const pi=Math.PI,cos=Math.cos,sin=Math.sin;
 let seed=261217;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const copper='#ffad7d',ice='#8bcffa',white='#ffedd8';
 function dot(x,y,r,c,a=1,soft=false){
  let ink=c;
  if(soft){
   ink=g.createRadialGradient(x,y,0,x,y,r);
   ink.addColorStop(0,c);ink.addColorStop(1,c+'00')
  }
  g.globalAlpha=a;g.fillStyle=ink;g.beginPath();g.arc(x,y,r,0,pi*2);g.fill()
 }
 function line(c,a,w=1){g.lineWidth=w;g.strokeStyle=c;g.globalAlpha=a;g.stroke()}
 function trace(p,c,a,w){g.beginPath();for(const [x,y] of p)g.lineTo(x,y);line(c,a,w)}
 function ring(x,y,r,c,a){g.beginPath();g.arc(x,y,r,0,2*pi);line(c,a,.8)}
 function glint(x,y,r,c){
  dot(x,y,r*2.5,c,.24,true);
  trace([[x-r,y],[x+r,y]],c,.94,.8);trace([[x,y-r],[x,y+r]],c,.94,.8);
  dot(x,y,1.6,white)
 }
 dot(12,-40,226,'#356990',.18,true);
 for(let j=0;j<910;j++){
  const t=rand()*2*pi,r=rand()**.53;
  dot(cos(t)*304*r,sin(t)*245*r,rand()*.85,rand()>.44?ice:white,rand()*.72)
 }
 g.setLineDash([1.2,6]);ring(0,-2,232,ice,.48);ring(0,-2,222,ice,.24);g.setLineDash([]);
 for(let k=0;k<4;k++)glint(cos(k*pi/2)*232,sin(k*pi/2)*232-2,6,ice);
 const gradient=g.createLinearGradient(-208,-33,205,87);
 gradient.addColorStop(0,ice);gradient.addColorStop(.51,white);gradient.addColorStop(1,copper);
 const frame=[[-192,-54],[0,-181],[192,-54],[192,170],[-192,170],[-192,-54]];
 trace(frame,gradient,.75,1.1);
 g.save();g.clip();
 g.fillStyle='#101d2a';g.globalAlpha=.88;g.fillRect(-200,-182,400,355);
 for(let k=0;k<25;k++)trace([[-192,-55+k*2],[0,-181+k*4],[192,-55+k*2]],gradient,.17,.7);
 const sun=g.createLinearGradient(0,-124,0,-10);
 sun.addColorStop(0,'#ffdaab');sun.addColorStop(.58,'#ff9368');sun.addColorStop(1,'#b75138');
 dot(0,-66,153,'#ff7947',.33,true);dot(0,-66,50,sun);ring(0,-66,59,copper,.63);ring(0,-66,77,copper,.3);
 for(let k=0;k<62;k++){
  const pts=[];
  for(let x=-202;x<=202;x+=2){
   const y=5+1.89*k+17*sin(x/53+k*.095)+12*cos(x/38-k*.133)+5*cos(x/17+k*.04)-22*Math.exp(-((x+67)**2)/2600);
   pts.push([x,y])
  }
  g.beginPath();for(const a of pts)g.lineTo(...a);g.lineTo(202,200);g.lineTo(-202,200);g.closePath();
  g.fillStyle='#0e1e2e';g.globalAlpha=1;g.fill();line(gradient,.45,.86)
 }
 g.beginPath();for(const a of [[-192,-54],[0,73],[192,-54],[192,170],[-192,170]])g.lineTo(...a);
 g.fillStyle='#0a1621';g.globalAlpha=1;g.fill();
 for(let i=0;i<69;i++){
  const q=i/68;
  for(const side of [-1,1]){
   g.beginPath();g.moveTo(192*side,-54+q*224);
   g.bezierCurveTo(135*side,-16+q*164,55*side,37-q*34,0,73-q*53);
   line(side<0?ice:copper,.25,.8)
  }
 }
 for(let j=0;j<44;j++){
  g.beginPath();g.moveTo(-192,170+j*1.15);g.quadraticCurveTo(-27,23+j*4.7,0,23+j*4.7);
  g.quadraticCurveTo(27,23+j*4.7,192,170+j*1.15);
  g.globalAlpha=1;g.fillStyle='#0e1925';g.fill();line(gradient,j?.28:.91,j?.8:1.1)
 }
 g.restore();
 trace(frame,gradient,.9,1.15);
 trace([[-192,-54],[-20,60]],ice,.95,1.1);trace([[192,-54],[20,60]],copper,.95,1.1);
 dot(0,48,31,'#0a121d');ring(0,48,30,copper,.92);ring(0,48,25,copper,.45);
 g.font='italic 25px Georgia,serif';g.fillStyle=white;g.textAlign='center';g.globalAlpha=1;g.fillText('NL',0,56);
 for(const [x,y] of frame.slice(0,5)){dot(x,y,9,white,.32,true);dot(x,y,2.4,white)}
 glint(142,-151,9,copper);glint(-138,-132,5,ice)
})();
