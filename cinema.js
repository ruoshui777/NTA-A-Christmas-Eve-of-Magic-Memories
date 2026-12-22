'use strict';
// 有独立的观众席反向背景时，只需在这里指定本地路径。
const audienceBackdrop='';
const filmPhotos=[photos[2025][0],photos.时间怀表[3]];
function backwards(c,p){
 for(let i=0;i<15;i++){
  const y=(i*8+90*(1-p))%100;
  for(const x of [2,96]){c.fillStyle='#ffe5bc';c.globalAlpha=.5;c.fillRect(x,y,1.8,4)}
 }
}
async function cinema(){
 const screen=place(el(world,'div','screen'),217.5,55.5,403,202);
 scene.style.transition='filter 1.6s';scene.style.filter='brightness(.68)';
 screen.style.background='#261b16';
 await lines(['2026年，电影即将开始。','不过，在此之前，请回头看看。'],true,1180);
 const seats=box(world,'seats',[30,314,776,150],'<span>回望观众席</span>');
 await new Promise(resolve=>point(seats,resolve));seats.remove();cue('回头');
 const view=el(action,'div','audience');if(audienceBackdrop)view.style.background='center / cover url("'+audienceBackdrop+'")';
 view.style.opacity=0;
 await Promise.all([move(camera,[{transform:'none'},{transform:'translateX(-11%) scale(1.27)',filter:'blur(.65cqw) brightness(.1)'}],1120),move(view,[{opacity:0},{opacity:0,offset:.42},{opacity:1}],1120)]);
 const year=el(view,'div','reverseDate','2026');
 A.pause('rewind');cue('倒转');await wait(520);
 year.textContent='2025';await move(year,[{filter:'blur(.45cqw)',translate:'0 3cqw'},{filter:'none',translate:'0 0'}],630);
 await wait(440);year.remove();A.resume('rewind');await lines(['2025年2月。'],true,680);
 cue('看照片');const memory=el(view,'div','audiencePhoto',imgTag(filmPhotos[0]));
 await move(memory,[{opacity:0,filter:'blur(.85cqw) brightness(.4)',scale:.93},{opacity:1,filter:'none',scale:1}],1640);
 caption('2025年2月，我们又一起看了一场电影。');await next();caption('');
 await fade(memory,1,0,830);
 await Promise.all([fade(view,1,0,1040),move(camera,[{transform:'translateX(-11%) scale(1.27)',filter:'blur(.7cqw) brightness(.12)'},{transform:'none',filter:'none'}],1170)]);
 view.remove();camera.getAnimations().filter(a=>a.effect.getKeyframes().some(k=>k.transform)).forEach(a=>a.cancel());
 scene.style.filter='brightness(.41)';screen.style.background='';const beam=el(world,'div','projector');beam.className='reelLight';
 A.pause('projector');cue('胶片倒放');
 const frame=el(screen,'strong','filmYear','2025');
 await field(screen,3050,(c,p)=>{
  const step=Math.min(5,Math.floor(p*6));const phase=p*6-step;
  frame.textContent=2025-step;frame.style.transform='translateY('+Math.max(0,.27-phase)*24+'cqw)';
  frame.style.filter='blur('+Math.max(0,.23-phase)*2+'cqw)';backwards(c,p);
 });
 await shortLines('还记得更早以前的那一场吗？');
 screen.innerHTML=imgTag(filmPhotos[1]);cue('放映');
 await move(screen.firstChild,[{opacity:.1,filter:'blur(.32cqw)'},{opacity:1,filter:'none'}],930);
 await NTAFX.preload;
 const trio=el(world,'div','academy');NTAFX.girls(trio);
 const beats=[[0,'女生探头'],[.28,'女生探头'],[.56,'女生探头'],[2.21,'小红花'],[2.68,'小红花'],[3.15,'小红花']];
 A.resume('projector',1580);
 await accelerate(5000,(_,p,skipped)=>{
  while(beats.length&&beats[0][0]<=p*5){
   const [t,k]=beats.shift();if(!skipped&&p*5-t<.25)cue(k);
  }
 });
 for(const a of trio.getAnimations({subtree:true}))if(a.effect.getTiming().iterations!==Infinity)a.finish();
 await shortLines('2020年冬。','送你一朵小红花。','也送给那时候的我们。');await next();
 const flowers=[...trio.querySelectorAll('.fxFlower')].map((n,i)=>{
  const f=el(world,'div','rose'+i,n.outerHTML);f.className='rose';n.remove();return f;
 });
 fade(trio,1,0,880);fade(screen.firstChild,1,0,1070);cue('碎片凝聚');
 await field(world,2350,(c,p)=>{
  flowers.forEach((b,i)=>{
   const u=clamp(p*1.45),a=p*7+i*2.095,r=13*Math.sin(Math.PI*p);
   const x=(i-1)*9.6*(1-u)+50+r*Math.cos(a),y=58.8-25.8*u+r*Math.sin(a);
   b.style.cssText='left:'+x+'%;top:'+y+'%;scale:'+clamp(3.2*(1-p))+';rotate:'+p*270+'deg';
   for(let j=0;j<36;j++)dot(c,x+Math.sin(j+p*9)*j*.15,y+Math.cos(j+p*9)*j*.26,.11,'#ffda75',Math.sin(p*3.14));
  });
 });
 flowers.forEach(n=>n.remove());trio.remove();
 cue('碎片出现');const charm=el(world,'div','filmShard',packArt(fragment(2025)));
 await move(charm,[{scale:.1,opacity:0},{scale:1,opacity:1},{translate:'23cqw 10cqw',scale:.56}],1450);
 screen.innerHTML='<div>领衔主演<br><br>黄瓜<br>西瓜<br>西红柿<br><br>特别出演<br><br>墩墩<br>若若<br><br>导演<br><br>时间<br><br>出品<br><br>NTA</div>';
 await accelerate(9200,(c,p)=>screen.firstChild.style.transform='translateY('+(13-p*74)+'cqw)');
 screen.innerHTML='本片仍在拍摄中。<br>敬请期待下一部。';beam.remove();await wait(1880);
 await move(charm,[{translate:'23cqw 10cqw',scale:.56},{translate:'0 8cqw',scale:.15,opacity:0}],650);
 charm.remove();scene.style.filter='';await earn(2025);
}

// 独立于结尾相册。每一帧只绘制当前照片，离场的上一张仅保留粒子。
const treeSequence=[photos[2022][1],photos[2024][1],photos[2024][2],photos[2024][6],photos[2025][2]];
const destinations=[[345,262],[492,257],[418,212],[420,135],[420,28]];
function prepareFlash(im,index){
 const last=index===4;
 const [cx,cy,dx,dy,tilt]=[[187,214,-350,-28,-.057],[650,211,345,-32,.056],[196,275,-239,280,-.035],[641,274,250,275,.04],[418,234,0,0,0]][index];
 const size=Math.min((last?416:302)/im.naturalWidth,(last?311:285)/im.naturalHeight);
 const width=Math.round(size*im.naturalWidth),height=Math.round(size*im.naturalHeight);
 const paper=document.createElement('canvas');paper.width=width*2+8;paper.height=height*2+8;
 const ctx=paper.getContext('2d');ctx.fillStyle='#f5e6c6';ctx.fillRect(0,0,paper.width,paper.height);
 ctx.drawImage(im,4,4,width*2,height*2);
 const cells=[];
 for(let y=0;y<paper.height;y+=9)for(let x=0;x<paper.width;x+=9){
  const a=x/paper.width,b=y/paper.height;
  const border=Math.min(a,1-a,b,1-b)*2;
  const delay=.38*border+.16*Math.random()+.035*Math.sin(a*15+b*11);
  const px=(x-paper.width/2)/2,py=(y-paper.height/2)/2;
  cells.push({x,y,ox:cx+px*Math.cos(tilt)-py*Math.sin(tilt),oy:cy+py*Math.cos(tilt)+px*Math.sin(tilt),delay,seed:Math.random(),removed:false});
 }
 return {cx,cy,dx,dy,tilt,cells,ctx,paper,last};
}
async function flashMemories(){
 const images=await Promise.all(treeSequence.map(async src=>{
  const im=new Image();im.src=src;try{await im.decode();return im}catch{return null}
 }));
 const list=images.map((im,i)=>im&&prepareFlash(im,i));
 const board=el(action,'canvas','reminiscence');board.width=1672;board.height=941;
 const pen=board.getContext('2d');pen.scale(2,2);
 const light=el(world,'div','afterglow');let current=-1;
 const lit=new Set();
 await accelerate(15100,(_,progress,skipped)=>{
  const t=15.1*progress;pen.clearRect(0,0,836,471);
  list.forEach((pic,i)=>{
   const age=t-i*2.72;
   if(!pic||age<0)return;
   const {cx,cy,dx,dy,tilt,cells,ctx,paper,last}=pic;
   const fly=last?.92:.55,hold=last?2.15:1.59;
   const phase=(age-fly-hold)/(last?1.1:1.03);
   const [tx,ty]=destinations[i];
   if(phase>.77&&!lit.has(i)){
    lit.add(i);if(!skipped&&phase<1.05)cue('照片融树');const lamp=el(light,'i','');lamp.style.left=tx/8.36+'%';lamp.style.top=ty/4.705+'%';
   }
   if(phase>=1)return;
   if(current<i){current=i;board.dataset.photo=treeSequence[i];board.dataset.index=i}
   if(phase>0){
    for(const tile of cells){
     if(phase<tile.delay)continue;
     if(!tile.removed){ctx.clearRect(tile.x,tile.y,9,9);tile.removed=true}
    }
   }
   if(phase<.56){
    const k=clamp(age/fly),left=(1-k)**3;
    const scale=last?.58+.42*(1-(1-k)**2):1-.33*left+.06*Math.sin(k*Math.PI*1.4)*(1-k);
    pen.save();pen.translate(cx+dx*left,cy+dy*left);
    pen.rotate(tilt*(1+left*3));pen.scale(scale,scale);pen.globalAlpha=last?k:clamp(k*3);
    if(phase<=0){pen.shadowColor='#150b06b0';pen.shadowBlur=26;pen.shadowOffsetY=7}
    pen.drawImage(paper,-paper.width/4,-paper.height/4,paper.width/2,paper.height/2);pen.restore();
   }
   if(phase<=0)return;
   pen.save();pen.globalCompositeOperation='lighter';
   for(const {ox,oy,seed,delay} of cells){
    const q=clamp((phase-delay)/(1-delay));
    if(q===0||q===1||seed<(last?.31:.56))continue;
    const arc=Math.sin(q*Math.PI),r=q*q*(3-2*q);
    const x=ox+(tx-ox)*r+arc*((seed-.7)*86+13*Math.cos(seed*95+q*5));
    const y=oy+(ty-oy)*r-arc*(24+seed*70+15*Math.sin(seed*140+q*3));
    pen.fillStyle=seed>.88?'#fff0ac':'#ffb846';pen.globalAlpha=(.45+.48*Math.cos(seed*722+q*10)**2)*clamp(5-5*q);
    const radius=.7+1.65*seed;pen.fillRect(x,y,radius,radius);
   }
   pen.restore();
  });
 });
 board.remove();light.classList.add('complete');skySince=performance.now();cue('末轮烟花');
 await wait(2400);
 await fade(light,1,0,700);light.remove();
}

