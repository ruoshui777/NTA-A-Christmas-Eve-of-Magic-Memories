(()=>{const base=new URL('.',document.currentScript.src),url=k=>new URL(k+'.png',base).href;
function el(parent,s,k){let a=document.createElement(k?'img':'div');if(k)a.src=url(k);a.style.cssText='position:absolute;inset:auto;'+s;parent.append(a);return a}
const full='left:0;top:0;width:100%;height:100%;',anim=(a,k,d,delay=0)=>a.animate(k,{duration:d,delay,fill:'both',easing:'ease-in-out'}).finished;
const preload=Promise.all(['girl1','girl2','girl3','flower1','flower2','flower3','witch','ball','wand','seal','paper','envelope-back','envelope-front','envelope-flap'].map(k=>{const a=new Image();a.src=url(k);return a.decode()}));
function girls(p){for(let i=0;i<3;i++){
let box=el(p,'width:33.33%;aspect-ratio:1;bottom:0;left:'+i*33.33+'%'),g=el(box,full),f=el(box,'width:26%;left:37%;top:-29%;','flower'+(i+1));
const body=el(g,full,'girl'+(i+1)),arm=el(g,full,'girl'+(i+1));
const h=[42,43,43][i],grip=[82,82,84][i];
body.style.clipPath='polygon(0 0,75% 0,75% '+h+'%,100% '+h+'%,100% 100%,0 100%)';
arm.style.clipPath='inset(0 0 '+(99.8-h)+'% 75%)';
arm.style.transformOrigin=grip+'% '+(h+1)+'%';
anim(arm,[{rotate:'0deg'},{rotate:'-15deg'},{rotate:'7deg'},{rotate:'0deg'}],990,1360+i*470);
anim(g,[{translate:'0 0'},{translate:'0 -2.6%'},{translate:'0 0'}],1010,1340+i*470);
f.className='fxFlower';
anim(g,[{transform:'translateY(105%)'},{transform:'translateY(-4%)',offset:.73},{transform:'none'}],840,i*280);
let x=[87,85,89][i],y=[13,15,14][i];
let flash=el(box,'left:'+x+'%;top:'+y+'%;width:15%;aspect-ratio:1;border-radius:50%;background:radial-gradient(white,#ffe09566,transparent 70%);transform:translate(-50%,-50%)');
anim(flash,[{opacity:0},{opacity:1},{opacity:0}],880,1830+470*i);
anim(f,[{opacity:0,transform:'translate('+(x-50)/.26+'%,'+(y+16)/.26+'%) scale(.08)'},{opacity:1,transform:'translate(95%,-24%) rotate(24deg)'},{opacity:1,transform:'none'}],1270,2210+i*470).then(()=>f.animate([{transform:'translateY(0) rotate(-6deg)'},{transform:'translateY(-15%) rotate(7deg)'}],{duration:800+i*100,iterations:Infinity,direction:'alternate',easing:'ease-in-out'}))
}}
function canvas(p){let c=document.createElement('canvas');c.style.cssText='position:absolute;'+full+'pointer-events:none';p.append(c);return c.getContext('2d')}
function fit(c){let a=c.canvas,w=a.clientWidth,h=a.clientHeight,d=Math.min(devicePixelRatio,2);if(a.width!==Math.round(w*d)||a.height!==Math.round(h*d)){a.width=w*d;a.height=h*d}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);return [w,h]}
function glow(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.18,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function oracle(p){const start=performance.now();let witch=el(p,full+'filter:brightness(.77)','witch');
anim(witch,[{opacity:0},{opacity:1}],1780,880);let b=canvas(p);let ball=el(p,'left:29.5%;top:47.1%;width:41%;filter:drop-shadow(0 0 12px #b169fb)','ball');let f=canvas(p);
anim(ball,[{transform:'translateY(-210%)',easing:'ease-in'},{transform:'translateY(3%)',offset:.7},{transform:'translateY(-5%)',offset:.85},{transform:'none'}],1110);
ball.animate([{translate:'0 -1%'},{translate:'0 1%'}],{duration:2200,delay:1110,direction:'alternate',iterations:Infinity});
for(const ctx of [b,f])anim(ctx.canvas,[{opacity:0},{opacity:1}],1750,1460);
function draw(t){if(!p.isConnected)return;let [s]=fit(b);fit(f);let age=Math.max(0,(t-start)/1000);t=Math.min(4,age)*1.24+Math.max(0,age-4)*.42;
const power=Math.min(1,Math.max(0,(age-1.55)/1.5));
for(const sign of [-1,1]){
 const x=s*(.5+sign*.207),y=s*.535;
 b.globalAlpha=.64*power;glow(b,x,y,s*.072,'#9971c8');
 for(let n=0;n<3;n++){
  b.beginPath();b.strokeStyle='#cba6f7';b.lineWidth=s*.0016;
  for(let k=0;k<=48*power;k++){const u=k/48;
   b.lineTo(x-sign*s*u*.102,y+s*(.031*n+.072*u+.015*Math.sin(8*u+t+n)*Math.sin(Math.PI*u)))}
  b.stroke();
 }
}
f.save();f.globalCompositeOperation="source-over";f.shadowBlur=0;f.beginPath();f.arc(s*.5,s*.636,s*.126,0,7);f.clip();
for(let j=0;j<35;j++){const a=t*(.25+j%3*.13)+j*2.41,r=s*(.025+.003*j);
 f.globalAlpha=(j<5?.12:.34)+.16*Math.sin(t+j)**2;glow(f,s*.5+r*Math.cos(a),s*.636+.8*r*Math.sin(a),s*(j<5?.076:.004),'#a87dd3')}
f.restore();
for(let j=0;j<3;j++){let last;for(let i=0;i<=150;i++){let a=t*(1+j*.17)+j*2-i*.024,x=.275*Math.cos(a),y=.075*Math.sin(a)+x*(j-1)*.42,c=Math.sin(a)>0?f:b,X=s*(.5+x),Y=s*(.636+y);c.globalCompositeOperation='lighter';c.globalAlpha=(1-i/151)*(age<4?.87:.57);if(last){c.strokeStyle='#c49aff';c.shadowBlur=6;c.shadowColor='#975ac4';c.lineWidth=s*.003;c.beginPath();c.moveTo(...last);c.lineTo(X,Y);c.stroke()}if(i%13===0)glow(c,X,Y+Math.sin(i+t)*s*.01,s*(i?.009:.024),'#bb79ff');last=[X,Y]}}
f.shadowBlur=0;f.globalAlpha=.27;glow(f,s*(.5+.032*Math.sin(t)),s*.637,s*.124,'#a342fb');requestAnimationFrame(draw)}requestAnimationFrame(draw)}
function cast(p,tx,ty,hit=()=>{}){let w=el(p,'width:32%;transform-origin:11% 90%;','wand'),c=canvas(p),start=performance.now(),tail=[],end,done=false;
return new Promise(resolve=>{function draw(now){let t=(now-start)/1000;if(t>3.15||!p.isConnected){if(!done&&p.isConnected){done=true;hit()}w.remove();c.canvas.remove();resolve();return}
let [W,H]=fit(c),s=w.offsetWidth,xx=W*tx,yy=H*ty,cl=n=>Math.max(0,Math.min(1,n)),ease=n=>.5-.5*Math.cos(Math.PI*cl(n)),a=6.283*ease((t-.4)/.8),x=W*.85+s*.07*Math.sin(a),y=H*.94+H*.56*(1-ease(t/.4)+ease((t-2.45)/.68))+s*.055*(1-Math.cos(a)),theta=-1.96+.15*Math.sin(a)+.13*ease((t-1.15)/.4)-.38*ease((t-1.6)/.3);
w.style.left=x-s*.11+'px';w.style.top=y-s*.9+'px';w.style.transform='rotate('+(theta+.7854)+'rad)';
let X=x+s*(.85*Math.cos(theta+.7854)+.858*Math.sin(theta+.7854)),Y=y+s*(.85*Math.sin(theta+.7854)-.858*Math.cos(theta+.7854));
if(t>1.16&&t<1.93){
 const charge=ease((t-1.16)/.4);
 c.save();c.translate(X,Y);c.globalCompositeOperation='lighter';
 for(let i=0;i<32;i++){
  const r=(1-charge)*s*.21+i%6*1.6;
  glow(c,Math.cos(i+t*4)*r,Math.sin(i+t*4)*r,2+i%3,'#ffdc8a')
 }
 for(let i=0;i<4;i++){c.rotate(Math.PI/4);c.fillStyle='#fff6c7';c.globalAlpha=charge*.78;c.beginPath();c.ellipse(0,0,1.1,s*charge*(i%2?.042:.083),0,0,7);c.fill()}
 c.restore()
}
if(t<1.9)end=[X,Y];else{end=end||[X,Y];let u=cl((t-1.9)/.5);X=end[0]*(1-u)+xx*u;Y=end[1]*(1-u)+yy*u-Math.sin(u*Math.PI)*H*.14}
if(t>=2.4&&!done){done=true;hit()}
if(t>.35&&t<2.41)tail.push([X,Y,t]);tail=tail.filter(q=>t-q[2]<.38);c.globalCompositeOperation='lighter';
for(let j=1;j<tail.length;j++){
 const a=tail[j-1],z=tail[j];c.globalAlpha=.58*(1-(t-z[2])/.38);
 c.strokeStyle='#ffcc6b';c.lineWidth=(t>1.9?5:2)*j/tail.length;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(z[0],z[1]);c.stroke()
}
tail.forEach(([x,y,v],i)=>{c.globalAlpha=1-(t-v)/.38;glow(c,x,y,5,'#f4a827');glow(c,x+Math.sin(v*432)*13,y+Math.cos(v*290)*11,2.6,'#ffca58')});
c.globalAlpha=cl((t-.25)*6)*cl((3.05-t)*2);glow(c,X,Y,11+ease((t-1.18)/.43)*24,'#ffb82e');
if(done)for(let i=0;i<46;i++){let r=(t-2.4)*(40+i*3);glow(c,xx+r*Math.cos(i*2.4),yy+r*Math.sin(i*2.4)+r*.14,3,'#ffc156')}
requestAnimationFrame(draw)}requestAnimationFrame(draw)})}
async function letter(p,txt,opened=()=>{},rustle=()=>{}){const sheet='background:url("'+url('paper')+'") 0 0/100% 100%;',e=el(p,'width:min(34vw,60vh);aspect-ratio:900/590;left:50%;top:50%;transform:translate(-50%,-50%);perspective:1300px;filter:drop-shadow(0 12px 20px #0007)');
el(e,full,'envelope-back');let flap=el(e,full+'transform-origin:top;z-index:3;filter:drop-shadow(0 3px 4px #54260388)','envelope-flap'),slip=el(e,'top:7%;height:90%;width:47%;left:26.5%;box-shadow:0 1px 10px #3216;'+sheet);
el(e,full+'filter:drop-shadow(0 -3px 4px #51290466)','envelope-front');let seal=el(e,'z-index:4;cursor:pointer;width:20%;top:41%;left:40%','seal');seal.alt='打开蜡封';seal.style.pointerEvents='auto';seal.id='waxSeal';seal.onclick=async()=>{seal.onclick=null;rustle();await anim(seal,[{opacity:1},{scale:.88,offset:.3},{opacity:0,transform:'translateY(55%) rotate(22deg)'}],360);
setTimeout(()=>flap.style.zIndex='-1',345);await anim(flap,[{transform:'rotateX(0deg)'},{transform:'rotateX(179deg)'}],700);
rustle();slip.style.zIndex='0';await Promise.all([anim(slip,[{transform:'none'},{transform:'translateY(-112%)'}],970),anim(e,[{top:'50%'},{top:'88%'}],970)]);
let r=slip.getBoundingClientRect();slip.remove();anim(e,[{opacity:1},{opacity:0,top:'120%'}],480).then(()=>e.remove());
let box=el(p,'left:50%;top:46%;width:min(35vw,62vh);aspect-ratio:4/5;transform:translate(-50%,-50%);perspective:1800px;cursor:pointer;container-type:inline-size;');
let paper=el(box,full+'transform:translate(25%,25%)'),q=el(paper,'width:50%;height:50%;'+sheet+'background-size:200% 200%;box-shadow:0 4px 14px #0004');
let m=q.getBoundingClientRect();await anim(paper,[{transform:'translate('+(r.left-m.left)+'px,'+(r.top-m.top)+'px) translate(25%,25%) scale('+r.width/m.width+')',transformOrigin:'0 0'},{transform:'translate(25%,25%)',transformOrigin:'0 0'}],500);box.dataset.fold='0';box.style.pointerEvents='auto';
let step=0;box.onclick=async e=>{if(step<3){const r=paper.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.left+r.width*(step===0?.5:1)||e.clientY<r.top||e.clientY>r.top+r.height*.5)return;}if(step===0){step=1;rustle();let right=el(paper,'left:50%;top:0;width:50%;height:50%;transform-origin:left;'+sheet+'background-size:200% 200%;background-position:100% 0;');
await Promise.all([anim(right,[{transform:'perspective(1300px) rotateY(-180deg)',filter:'brightness(.7)'},{transform:'perspective(1300px) rotateY(0deg)',filter:'brightness(1)'}],760),anim(paper,[{transform:'translate(25%,25%)'},{transform:'translate(0,25%)'}],760)]);step=2;box.dataset.fold='1'}
else if(step===2){step=3;rustle();let bottom=el(paper,'top:50%;left:0;width:100%;height:50%;transform-origin:top;'+sheet+'background-size:100% 200%;background-position:0 100%;');
await Promise.all([anim(bottom,[{transform:'perspective(1300px) rotateX(180deg)',filter:'brightness(.65)'},{transform:'perspective(1300px) rotateX(0deg)',filter:'brightness(1)'}],790),anim(paper,[{transform:'translate(0,25%)'},{transform:'none'}],790)]);
paper.replaceChildren();paper.style.cssText+=';'+sheet+'box-shadow:0 10px 40px #0006';el(paper,full+'background:linear-gradient(90deg,transparent 49%,#80430010 50%,transparent 51%),linear-gradient(transparent 49%,#80340010 50%,transparent 51%)');
let copy=el(paper,'inset:10% 11%;text-align:left;white-space:pre-wrap;font:4.25cqw/1.6 KaiTi,STKaiti,serif;color:#4d2719;overflow:auto');copy.textContent=txt.slice(0,txt.lastIndexOf('From:'));const sign=document.createElement('span');sign.style.cssText='display:block;text-align:right';sign.textContent=txt.slice(txt.lastIndexOf('From:'));copy.append(sign);let fade=copy.animate([{opacity:0},{opacity:1}],{duration:1400,fill:'both'});box.onclick=()=>fade.finish();box.dataset.fold='2';opened(box)}}}}
window.NTAFX={preload,girls,oracle,cast,letter}})()

