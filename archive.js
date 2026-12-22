'use strict';
paths.push(new URL('landing.png',NTAStage.root).href,'assets/scenes/05-memory-alley.png');
const zodiac=['射手座','双子座','摩羯座'];
const stairsURL=new URL('stairs.png',NTAStage.root).href;
const signURL=i=>new URL('sign'+i+'.png',NTAStage.root).href;
const stageImages=[stairsURL,paths[3],...zodiac.map((_,i)=>signURL(i))].map(src=>{
 const im=new Image();im.src=src;return im;
});
const art=n=>'assets/items/'+n+'.png';
const el=(parent,tag,id,html='')=>{
 const b=document.createElement(tag);b.id=id;b.innerHTML=html;parent.append(b);return b;
};
const move=(b,frames,duration,easing='ease-in-out')=>b.animate(frames,{duration,easing,fill:'forwards'}).finished;
function point(b,fn){
 b.disabled=false;
 b.onclick=e=>{e.stopPropagation();if(b.disabled||!modal.hidden)return;b.disabled=true;b.onclick=null;fn()};
}
function caption(s){$('caption')?.remove();if(s)el(action,'div','caption',s)}
function next(label='继续'){
 return new Promise(resolve=>{
  const b=el(action,'button','next',label);
  point(b,()=>{if(label==='继续')cue('继续');b.remove();resolve()});
 });
}
function screen(){
 action.innerHTML='<div id="veil"></div>';bag.hidden=true;locked=true;
}
function pauseGame(){locked=true;bag.hidden=true;world.inert=true}
function saveHere(step){
 world.inert=false;bag.hidden=false;checkpoint(step);
}
function activeTool(){return {bag:'熄灯器',dark:'熄灯器',wand:'魔杖',wall:'魔杖',repair:'魔杖',tree:'记忆之星',end:'蜡封信封'}[player.step]}
// Short-lived particle fields use stage-relative coordinates.
function field(parent,ms,draw,canSkip=false){
 const canvas=el(parent,'canvas','');canvas.className='spark';canvas.width=1254;canvas.height=706;
 const ctx=canvas.getContext('2d');ctx.scale(12.54,7.06);
 const start=performance.now();let fast=false;
 if(canSkip){skip.hidden=false;skip.onclick=e=>{e.stopPropagation();if(!fast)skipAction();fast=true}}
 return new Promise(resolve=>{
  function frame(t){
   const p=fast?1:clamp((t-start)/ms);
   ctx.clearRect(0,0,100,100);draw(ctx,p,fast);
   if(p<1&&canvas.isConnected)requestAnimationFrame(frame);
   else{canvas.remove();if(canSkip)skip.hidden=true;resolve()}
  }requestAnimationFrame(frame);
 });
}
function dot(c,x,y,r,color,opacity){
 c.fillStyle=color;c.globalAlpha=clamp(opacity);c.beginPath();c.ellipse(x,y,r,r*1.78,0,0,7);c.fill();
}
function dust(from,to,ms,color='#ffde91',spread=22,count=280){
 const bits=Array.from({length:count},()=>[Math.random()*6.28,Math.random(),Math.random(),Math.random()]);
 return field(action,ms,(c,p)=>{
  for(const [a,r,h,w] of bits){
   const m=Math.sin(p*Math.PI),v=a+p*2,haze=m*spread*r;
   dot(c,from[0]*(1-p)+to[0]*p+Math.cos(v)*haze,from[1]*(1-p)+to[1]*p+1.65*Math.sin(v)*haze,.045+h*.16,w>.7?'#fff':color,m*(.3+w));
  }
 });
}
function journey(b,points,ms,hit=()=>{}){
 cue('蝴蝶起飞');const tail=[];
 return field(b.parentNode,ms,(c,p)=>{
  const u=(.5-.5*Math.cos(p*Math.PI))*(points.length-1),i=Math.min(points.length-2,Math.floor(u)),f=u-i;
  const [x,y,s]=[0,1,2].map(j=>{
   const [a,b,d,e]=[-1,0,1,2].map(k=>points[Math.max(0,Math.min(i+k,points.length-1))][j]);
   return b+.5*f*(d-a+f*(2*a-5*b+4*d-e+f*(3*(b-d)+e-a)));
  });
  b.style.cssText='left:'+x+'%;top:'+(y+1.3*Math.sin(p*25))+'%;scale:'+s+';rotate:'+Math.sin(p*19)*15+'deg';
  hit(u);
  tail.push([x+3,y+5+1.3*Math.sin(p*25),p,Math.random()]);while(tail.length&&p-tail[0][2]>.13)tail.shift();
  for(const [tx,ty,t,r] of tail)dot(c,tx+r-.5,ty+(p-t)*29*r,.06+r*.15,'#90e6ff',(1-(p-t)*8)*(1-p**12));
 },true);
}
async function backdrop(index,origin='50% 50%',dark=false){
 pauseGame();action.innerHTML='';
 const im=new Image();im.src=typeof index==='number'?paths[index]:index;
 if(!dark){
  camera.style.transformOrigin=origin;camera.style.transitionDuration='1.5s';setZoom(1.16);
  await wait(530);await fade(camera,1,0,940);
 }
 street=snow=false;world.innerHTML='';camera.style.transitionDuration='0s';setZoom(1);
 camera.style.transformOrigin='center';await im.decode();scene.src=im.src;await scene.decode();
 camera.getAnimations().forEach(a=>a.cancel());camera.style.opacity=0;
}
async function reveal(ms=1150){
 camera.style.transitionDuration='5s';setZoom(1.025);
 await fade(camera,0,1,ms);
}
stage.addEventListener('act-two-ready',()=>{
 const b=el(world,'button','entrance');b.title='走近 Memoris';once(b,()=>outside(false));
});
async function outside(direct){
 if(!direct)cue('走雪地');A.scene('sugar-plum-fairy');await backdrop(2,'13% 58%',direct);
 world.innerHTML='<div id="board">Memoris</div><div id="hours">营业时间不详，办事效率随缘。</div><button id="door" title="推开大门"></button>';
 await reveal();saveHere('outside');once($('door'),()=>{cue('开门');stairs(false)});
}
const stars=[[[16,38],[36,31],[49,39],[64,28],[79,19],[83,44],[71,58],[46,72],[36,89]],
 [[21,20],[30,38],[47,51],[66,38],[78,19],[73,49],[54,66],[77,86]],
 [[24,24],[42,39],[57,44],[81,35],[74,62],[54,70],[34,83]]];
function orbit(i){
 const pts=stars[i];
 return '<div class="orbit"><img alt="'+zodiac[i]+'" src="'+signURL(i)+'"><svg viewBox="0 0 100 100"><path d="M'+pts.join(' L')+'"/>'+pts.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r=".88" fill="#ffe6aa" style="animation-duration:'+(1+j*.24)+'s;animation-delay:-'+j+'s"/>').join('')+
 Array.from({length:45},(_,j)=>'<circle cx="'+Math.random()*100+'" cy="'+Math.random()*100+'" r=".23" fill="white" style="animation-delay:-'+j*.37+'s"/>').join('')+'</svg></div>';
}
function fillFrames(){
 world.querySelectorAll('.frame').forEach(b=>b.remove());
 NTAStage.frames.forEach(([x,y,w,h],i)=>{
  const done=player.done.includes(i),b=el(world,'button','frame'+i,done?'<img src="'+photos[profiles[i]][0]+'">':orbit(i));
  b.className='frame';b.title=zodiac[i]+' · '+profiles[i];
  place(b,x/2,y/2,w/2,h/2);
  once(b,()=>explore(i));
 });
}
let walking;
async function stairs(direct){
 player.done??=[];
 if(player.done.length)return hall();
 A.scene('memoris',1250);
 await backdrop(stairsURL,'48% 67%',direct);
 await Promise.all([stageImages[1].decode(),fade(camera,0,1,970)]);
 const wing=el(world,'div','wing',item('蓝蝴蝶'));
 await journey(wing,[[21,66,.9],[36,40,.65],[57,54,.74],[65,69,1],[58,57,.87]],3100);
 wing.className='float';
 const steps=el(world,'button','climb','<span>走上楼梯</span>');
 saveHere('stairs');
 once(steps,async()=>{
  pauseGame();steps.remove();
  const land=el(world,'img','landing');land.src=paths[3];land.alt='';
  const bend=wing.animate([{left:'58%',top:'57%',opacity:1},{left:'52%',top:'35%',scale:.64,offset:.55},{left:'40%',top:'20%',opacity:0,scale:.16}],{duration:1580,easing:'ease-in-out',fill:'forwards'});
  const bob=scene.animate(NTAStage.times.flatMap((t,i)=>[
   {offset:t/3450,translate:'0 0'},
   {offset:(t+165)/3450,translate:(i%2?-.07:.07)+'% -.22%'},
   {offset:(t+365)/3450,translate:'0 0'}
  ]),{duration:3450,easing:'linear'});
  await new Promise(resolve=>{
   walking=NTAStage.walk(scene,land,resolve);
   skip.hidden=false;
   skip.onclick=e=>{e.stopPropagation();if(walking){A.stopFX();walking.skip()}};
  });
  walking=null;skip.hidden=true;skip.onclick=null;
  bob.cancel();bend.cancel();wing.remove();
  scene.src=land.src;scene.style.visibility='visible';scene.style.transformOrigin='';
  await scene.decode();land.remove();await hall(true);
 });
}
window.addEventListener('pagehide',()=>{walking?.cancel();A.stopFX()});
async function hall(arrive=false){
 player.done??=[];
 if(!arrive){A.scene('memoris');await backdrop(3,'48% 67%',true)}
 await Promise.all(stageImages.slice(2).map(im=>im.decode()));
 fillFrames();
 const wing=el(world,'div','wing',item('蓝蝴蝶'));
 if(arrive){
  const panels=[...world.querySelectorAll('.frame')];
  panels.forEach((b,i)=>b.animate([{opacity:0},{opacity:1}],{duration:920,delay:i*330,fill:'both'}));
  await journey(wing,[[91,67,.62],[75,29,.74],[54,36,.78],[32,31,.68],[41,3,.72]],3200);
  await lines(['这里保存着一些关于你们的记忆。','不过，有些记忆似乎被施了魔法。']);
 }else{
  wing.style.cssText='left:41%;top:3%;scale:.72';
  await fade(camera,0,1,920);
 }
 wing.className='float';returnHall();
}
async function returnHall(){
 action.innerHTML='';fillFrames();saveHere('hall');
 if(player.done.length!==3)return;
 pauseGame();world.querySelectorAll('.frame').forEach(b=>b.classList.add('lit'));
 await journey($('wing'),[[41,3,.7],[60,19,1],[47,45,1.3]],2100);
 await blackout(true);
}
async function photo(src,text='',manual=true){
 const im=new Image();im.src=src;await im.decode().catch(()=>lost(im));
 action.querySelectorAll('#memory,#caption').forEach(n=>n.remove());
 cue('看照片');im.id='memory';action.append(im);await fade(im,0,1,720);
 if(text)caption(text);
 if(manual)await next();
}
async function fracture(panel){
 const pieces=[],rays=Array.from({length:15},(_,j)=>{
  const a=(j+Math.random()*.72)*2*Math.PI/15;return [50+Math.cos(a)*78,50+Math.sin(a)*78];
 });
 const crack=el(panel,'div','cracks','<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">'+rays.map(([x,y])=>'<path stroke="#fff8cf" stroke-width=".24" fill="none" d="M50 50 L'+(37+x*.29)+' '+(33+y*.31)+' L'+x+' '+y+'"/>').join('')+'</svg>');
 crack.style.cssText='position:absolute;inset:0';
 A.pause('mirror');cue('破镜');await move(crack,[{scale:.01},{scale:1}],390);
 panel.innerHTML='';panel.style.overflow='visible';panel.style.background='transparent';
 const inner=rays.map(([x,y])=>[50+(x-50)*.31+Math.random()*4,50+(y-50)*.31]);
 for(let j=0;j<rays.length;j++){
  const k=(j+1)%rays.length;
  for(const poly of [[[50,50],inner[j],inner[k]],[inner[j],rays[j],rays[k],inner[k]]]){
   const b=el(panel,'div','');b.className='shard';
   b.style.clipPath='polygon('+poly.map(([x,y])=>x+'% '+y+'%').join(',')+')';
   b.style.backgroundImage='url('+signURL(0)+')';
   b.insertAdjacentHTML('beforeend','<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="'+poly.join(' ')+'" fill="none" stroke="#cceaff" stroke-width=".26"/></svg>');
   b.style.setProperty('--angle',Math.random()*360+'deg');
   const drift=.12+Math.random()*.38;
   const tx=(rays[j][0]-50)*drift,ty=(rays[j][1]-50)*drift;
   const mid={transform:'translate('+tx+'%,'+ty+'%) rotate('+(Math.random()*18-9)+'deg) rotateY('+(Math.random()*60-30)+'deg)',filter:'brightness('+(.95+Math.random()*1.55)+')'};
   pieces.push(move(b,[{transform:'none'},mid,mid,{transform:'none'}],1950));
  }
 }
 await wait(910);panel.querySelectorAll('.shard').forEach(b=>b.style.backgroundImage='url('+signURL(2)+')');
 await Promise.all(pieces);panel.innerHTML=orbit(2);panel.style.overflow='hidden';await wait(550);
}
async function explore(i){
 cue(profiles[i]+'画像');pauseGame();screen();const p=el(action,'div','focus',orbit(i));p.className='portrait';
 const a=$('frame'+i).getBoundingClientRect(),b=p.getBoundingClientRect();
 await move(p,[{transform:'translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+a.width/b.width+','+a.height/b.height+')'},{transform:'none'}],710);
 if(i===0)try{await fracture(p)}finally{A.resume('mirror')}
 p.querySelector('path').style.animationDuration='.42s';cue('星图闪现');
 move(p.firstChild,[{rotate:'0deg'},{rotate:'290deg'}],1500);
 await wait(440);dust([50,48],[50,41],1400,'#ffe09f',34,600);
 await fade(p,1,0,740);p.remove();
 await photo(photos[profiles[i]][0],'',false);
 await wait(2000);await next('继续');
 $('memory').remove();
 await [crystal,historyWatch,book][i]();
 if(!player.done.includes(i))player.done.push(i);
 await returnHall();
}
function relic(name){
 const b=el(action,'button','relic',item(name));b.disabled=true;return b;
}
async function drop(b){
 await move(b,[{transform:'translateY(-54cqw) rotate(-13deg)',easing:'ease-in'},{transform:'translateY(1cqw)',offset:.71,easing:'ease-out'},{transform:'translateY(-1.7cqw)',offset:.86},{transform:'none'}],1140,'linear');
 b.className='float';
}
async function crystal(){
 await NTAFX.preload;
 const prophecy=el(action,'div','prophecy');NTAFX.oracle(prophecy);cue('落下');
 await wait(1080);cue('占卜');
 $('veil').animate([{opacity:.55},{opacity:1}],{duration:1900,fill:'forwards'});
 await wait(2990);caption('接下来你需要和喜欢的人经历99八十一难，<br>9年后，你将可以和自己相爱的人长长99。');
 await wait(1200);bag.hidden=false;
 await new Promise(r=>{const b=el(action,'button','idea',item('灯泡'));b.className='beckon';point(b,r)});
 cue('查看提示');await fade(prophecy,1,0,650);
 screen();
 const lock=el(action,'div','lock','<button aria-label="下一天">⌃</button><div id="drum"><div id="date">2025.05.29</div></div><button aria-label="前一天">⌄</button>');
 let day=0,timer,y=null,done=false;
 await new Promise(resolve=>{
  function turn(delta){
   const n=Math.max(0,Math.min(8,day+delta));if(n===day||done)return;
   day=n;clearTimeout(timer);cue('日期拨动');
   $('date').textContent=day<3?'2025.05.'+(29+day):'2025.06.0'+(day-2);
   $('date').animate([{transform:'translateY('+Math.sign(delta)*75+'%) rotateX(60deg)'},{transform:'none'}],190);
   if(day===3)timer=setTimeout(()=>{done=true;resolve()},800);
  }
  lock.firstChild.onclick=()=>turn(1);lock.lastChild.onclick=()=>turn(-1);
  lock.onwheel=e=>{e.preventDefault();turn(-Math.sign(e.deltaY))};
  const drum=$('drum');drum.style.touchAction='none';
  drum.onpointerdown=e=>{y=e.clientY;drum.setPointerCapture(e.pointerId)};
  drum.onpointermove=e=>{if(y===null)return;const amount=Math.trunc((y-e.clientY)/32);if(amount){turn(amount);y-=amount*32}};
  drum.onlostpointercapture=()=>y=null;
 });
 cue('解锁');lock.style.pointerEvents='none';

 const flare=el(action,'div','flare');flare.style.cssText='position:absolute;left:49.8%;top:28%;width:.4%;height:42%;background:#fff4cb;box-shadow:0 0 2cqw 1cqw #ffb530';
 move(flare,[{scale:0},{scale:1.1},{scale:2,opacity:0}],900);
 dust([50,50],[50,48],1500);
 await move(lock,[{filter:'none'},{filter:'brightness(2) drop-shadow(0 0 3cqw gold)',scale:1.07},{translate:'0 10cqw',opacity:0}],950);
 lock.remove();await photo(photos.黄瓜[1],'以后的人生，还会有很多很多幸福的时刻。');
}
function watchFace(){
 const numerals='XII I II III IV V VI VII VIII IX X XI'.split(' ');
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 return `<svg viewBox="-120 -175 240 295">
 <defs>
 <linearGradient id="brass" x2="84%" y2="75%"><stop stop-color="#45200b"/><stop offset=".18" stop-color="#ffdf87"/><stop offset=".29" stop-color="#8e4c18"/><stop offset=".5" stop-color="#ffe99d"/><stop offset=".65" stop-color="#b97b32"/><stop offset=".82" stop-color="#5b2a0d"/><stop offset="1" stop-color="#f8d776"/></linearGradient>
 <radialGradient id="ivory"><stop stop-color="#fff3c9"/><stop offset=".8" stop-color="#ecd09b"/><stop offset="1" stop-color="#865528"/></radialGradient>
 <radialGradient id="lidgold"><stop stop-color="#e6b970"/><stop offset=".72" stop-color="#92581f"/><stop offset="1" stop-color="#472408"/></radialGradient></defs>
 <g stroke="url(#brass)" fill="none" stroke-width="4">${repeat(18,i=>`<ellipse cx="${-i*6.6}" cy="${-139-41*Math.sin(i*.16)}" rx="5" ry="7" transform="rotate(${i%2?44:20} ${-i*6.6} ${-139-41*Math.sin(i*.16)})"/>`)}
 <circle cy="-128" r="15" stroke-width="6"/></g>
 <rect x="-11" y="-122" width="22" height="19" rx="5" fill="url(#brass)"/>
 <circle r="110" fill="url(#brass)" stroke="#502d11" stroke-width="2"/>
 <circle r="103" fill="none" stroke="#4f2c11" stroke-dasharray="1 2" stroke-width="3"/>
 <circle r="96" fill="url(#ivory)" stroke="#44240e" stroke-width="4"/>
 <g stroke="#4d2a15" fill="none"><circle r="90"/><circle r="62"/><circle r="59"/>
 ${repeat(60,i=>`<path transform="rotate(${i*6})" stroke-width="${i%5?.6:1.7}" d="M0 -89V${i%5?-86:-83}"/>`)}</g>
 <g fill="#351d0d" font-family="Georgia" font-size="16" letter-spacing="0" text-anchor="middle" style="text-shadow:none">${repeat(12,i=>`<text transform="rotate(${i*30})" y="-67">${numerals[i]}</text>`)}</g>
 <g transform="translate(0 32)" stroke="#644021" fill="none"><circle r="19"/><circle r="16" stroke-width="3" stroke-dasharray="1 2"/><path d="M0 6V-14"/></g>
 <g fill="#231b15" stroke="#967042" stroke-width=".5">
 <path id="hour" d="M0 15L-3 9L-2 -22L-6 -34L0 -56L6 -34L2 -22L3 9Z"/>
 <path id="minute" d="M0 20L-2 15L-1.5 -48L-4 -57L0 -81L4 -57L1.5 -48L2 15Z"/></g>
 <circle r="5" fill="url(#brass)"/>
 <g id="lid" style="transform-origin:-104px 0;transform:rotateY(-95deg);opacity:0"><circle r="106" fill="url(#lidgold)" stroke="url(#brass)" stroke-width="7"/>
 ${repeat(24,i=>`<ellipse cy="-42" ry="46" rx="16" fill="none" stroke="url(#brass)" transform="rotate(${i*15})"/>`)}<circle r="17" fill="url(#brass)"/></g></svg>`;
}
async function historyWatch(){
 const clock=el(action,'button','clock',watchFace());clock.disabled=true;
 function hands(deg){$('minute').setAttribute('transform','rotate('+(55+deg)+')');$('hour').setAttribute('transform','rotate('+(-54+deg/12)+')')}
 hands(0);cue('怀表打开');
 await drop(clock);caption('检测到一段被遗忘的记忆。<br>是否尝试回到故事开始的地方？');
 let year=2026,angle=0;
 const list=photos.时间怀表;
 for(const target of [2020,2016,2015]){
  await new Promise(r=>point(clock,r));A.pause('watch');cue('倒转');caption('');$('memory')?.remove();clock.className='';
  const label=el(action,'div','year');const speed=target===2015?2:5;
  const motes=Array.from({length:380},()=>[Math.random()*6.28,Math.random(),Math.random()]);
  await field(action,3250,(c,p)=>{
   const v=target===2015?1-(1-p)**3:p*p;
   hands(angle-v*360*speed);
   label.textContent=Math.round(year+(target-year)*p)+'年';
   for(const [a,r,h] of motes){
    const radius=4+((r+1-v)%1)*57,theta=a-v*3;
    dot(c,50+radius*Math.cos(theta),48+radius*1.78*Math.sin(theta),.05+h*.15,'#ffe0a3',h*Math.sin(p*3.14));
   }
  },true);
  A.resume('watch');angle-=360*speed;year=target;label.remove();clock.className='small';
  if(target===2020){
   await photo(list[2],'2020年冬。<br>三个人，几个陌生人，一场剧本杀。',false);
   await wait(1900);caption('谁能想到，这居然会成为一段值得保存这么久的记忆。');
  }else if(target===2016){
   await photo(list[1],'那一年，我们高中毕业了。<br>当时的我们，知道十年后的彼此会是什么样子吗？',false);
  }else{
   cue('翻书');
   const n=el(action,'div','note');
   await move(n,[{transform:'translate(-10cqw,-38cqw) rotate(-26deg)'},{transform:'translate(8cqw,-14cqw) rotate(14deg)'},{transform:'scale(1.8) rotate(-4deg)'}],2050);
   fade(n,1,0,780);await photo(list[0],'',false);n.remove();
   await lines(['2015年7月。','找到了。','原来，我们已经认识这么久了。'],false,1250);
   await move($('lid'),[{opacity:1,transform:'rotateY(-90deg)'},{opacity:1,transform:'rotateY(0deg)'}],1200);cue('合怀表');
   caption('NTA历史档案已恢复。<br>友情有效期限：永久。');await next();
  }
 }
}
async function book(){
 let obj=relic('魔法书');cue('落下');await drop(obj);
 dust([50,55],[50,46],1250,'#dec197',17,100);
 caption('10年后你将获得一个世间最美好的礼物，<br>请点击查看。');
 const tap=()=>new Promise(r=>point(obj,r));
 await tap();caption('');cue('翻书');dust([50,43],[73,41],1500);
 await fade(obj,1,0,540);obj.remove();cue('宝石出现');obj=relic('红宝石');obj.style.left='60.5%';
 await fade(obj,0,1,930);await tap();cue('宝石移动');
 await move(obj,[{left:'60.5%',top:'19%',rotate:'0deg'},{left:'48%',top:'3%',rotate:'20deg'},{left:'37.5%',top:'27.8%',rotate:'-5deg'}],1250);
 await tap();cue('宝石变形');dust([50,50],[50,50],1280,'#ff5148');
 await move(obj,[{filter:'drop-shadow(0 0 2cqw red)'},{filter:'brightness(3) drop-shadow(0 0 4cqw gold)',scale:.1}],550);
 obj.remove();obj=relic('蝴蝶结');obj.style.top='27.8%';await move(obj,[{scale:.12},{scale:1}],630);
 await tap();cue('蝴蝶结打开');dust([50,50],[50,39],1650,'#ffcf74',38,560);
 for(const side of [-1,1]){
  const half=obj.cloneNode(true);half.removeAttribute('id');half.style.cssText='position:absolute;top:27.8%;left:37.5%;width:25%;clip-path:inset(0 '+(side<0?'50% 0 0':'0 0 50%')+')';action.append(half);
  move(half,[{}, {translate:side*22+'cqw 5cqw',rotate:side*30+'deg',opacity:0}],800);
 }
 obj.remove();await wait(670);
 await photo(photos.西红柿[1],'NTA新增特别成员：若若。<br>目前年龄最小，家庭地位未知，预计排名第一。');
}
async function blackout(first=false){
 pauseGame();world.innerHTML='';camera.getAnimations().forEach(a=>a.cancel());camera.style.opacity=0;A.scene('',120);if(first)cue('熄灯');
 if(first){
  await wait(1500);await lines(['奇怪……','灯火又一次消失了。'],true);
 }
 bag.classList.add('beckon');saveHere(first?'dark':player.step);
}
async function castTool(){
 pauseGame();bag.classList.remove('beckon');
 if(player.step==='dark'){
  cue('点熄灯器');
  await field(action,760,(c,p)=>{for(const k of [-1,1])dot(c,50+k*4*p,48-9*p+13*p*p,.19,'#ffc268',1-p)});
  cue('失灵');await wait(2000);
  await lines(['熄灯器似乎失效了。','看来，你终于有机会使用<br>那根价值2026金币的魔杖了。'],true);
  bag.classList.add('beckon');saveHere('wand');return;
 }
 cue('物件飞起');const wand=el(action,'div','caster',item('魔杖')+'<i></i>');
 await move(wand,[{transform:'translate(45cqw,34cqw) scale(.1)'},{transform:'none'}],1350);
 await lines(['现在，你需要施展呼神护卫。','请输入召唤守护神的咒语。']);
 const form=el(action,'form','spell','<input aria-label="召唤守护神的咒语" autocomplete="off" spellcheck="false" maxlength="120"><p>请输入召唤守护神的咒语。</p><button id="invoke">施展咒语</button><button id="idea" type="button" hidden>'+item('灯泡')+'</button>');
 const inp=form.firstChild,msg=form.querySelector('p');let errors=0;
 inputSound(inp);inp.focus();inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!e.repeat)form.requestSubmit()}};
 $('idea').onclick=()=>{cue('查看提示');msg.textContent=errors>2?'Expecto Patronum':'E______ P_______';inp.focus()};
 form.onsubmit=e=>{
  e.preventDefault();
  if(!/^expecto\s+patronum$/i.test(inp.value.trim())){
   cue('错误');errors++;msg.textContent='魔杖似乎没有听懂你的意思。';inp.select();$('idea').hidden=errors<2;return;
  }
  form.remove();summon(wand);
 };
}
async function summon(wand){
 cue('挥杖');const tip=wand.querySelector('i');
 move(tip,[{scale:1},{scale:5,filter:'brightness(2)'}],1300);
 await field(action,1750,(c,p)=>{
  c.strokeStyle='#89d9ff';
  for(let j=0;j<4;j++){
   const r=p-j*.14;if(r<=0)continue;
   c.globalAlpha=(1-r)*.68;c.lineWidth=.19;c.beginPath();c.ellipse(60.5,17,r*65,r*115,0,0,7);c.stroke();
  }
 });
 cue('守护神');fade(wand,1,0,800);
 const particles=Array.from({length:960},()=>{
  const t=Math.random()*Math.PI*2,r=Math.exp(Math.cos(t))-2*Math.cos(4*t)-Math.sin(t/12)**5;
  return [Math.random()*100,Math.random()*100,50+Math.sin(t)*r*3.7,47-Math.cos(t)*r*6.4,Math.random()];
 });
 await field(action,2100,(c,p)=>{
  for(const [x,y,a,b,h] of particles){
   const v=1-(1-p)**(1+h*3);
   dot(c,x+(a-x)*v,y+(b-y)*v,.06+h*.13,'#a9ecff',Math.min(1,p*5)*(.3+h));
  }
 });
 A.scene('alley',2600);const spirit=el(action,'div','spirit',item('蓝蝴蝶'));
 spirit.style.cssText='left:47%;top:41%;scale:3.3';dust([50,46],[50,46],1850,'#90e8ff',16,180);fade(spirit,0,1,780);await wait(1750);
 const flight=journey(spirit,[[47,41,3.3],[57,29,2.2],[39,48,1.2],[45,45,.15]],4100);
 await wait(1100);await alley(flight);
}
async function alley(flight){
 const im=new Image();im.src=paths[4];await im.decode();scene.src=im.src;await scene.decode();
 camera.style.transitionDuration='0s';setZoom(1);camera.style.transformOrigin='47% 50%';
 await wait(80);camera.style.transitionDuration='5s';setZoom(1.048);
 if(!flight)A.scene('alley',1700);await Promise.all([fade(camera,0,1,2900),flight]);action.innerHTML='';
 await lines(['欢迎来到回忆巷。','这里存放着NTA尚未被时间遗忘的所有证据。']);
 await wait(1500);await lines(['有些记忆散落在了时间的缝隙里。','试着把它们找回来吧。'],false,1200);mapYears();
}
async function restoreArchive(){
 pauseGame();player.done??=[];
 switch(player.step){
  case 'outside':return outside(true);
  case 'stairs':return stairs(true);
  case 'hall':return hall();
  case 'dark':case 'wand':return blackout();
  case 'alley':return player.years?returnMap(true):alley();
  default:return restoreWinter();
 }
}
async function launchTrial(){
 sound.hidden=false;camera.append(fx);
 Object.assign(player,{identity:'黄瓜',items:['熄灯器','魔杖'],done:[],step:'hall'});
 action.innerHTML='';
 if(trial==='stairs')return stairs(true);
 if(trial==='street'){A.scene('sugar-plum-fairy');camera.style.opacity=1;scene.src=paths[0];snow=street=true;lightTime=7;return ending()}
 if(trial==='outside')return outside(true);
 if(trial==='dark'||trial==='wand'){player.done=[0,1,2];player.step=trial;return blackout()}
 if(trial==='resume'&&saved)return resume();
 if(!['hall','0','1','2'].includes(trial))return trialWinter();
 await hall();
 if(['0','1','2'].includes(trial))$('frame'+trial).click();
}

