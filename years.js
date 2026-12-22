'use strict';
paths.push(...['06-mural-2022','07-wedding-studio-2023','08-camera-studio-2024','09-cinema-2025','10-christmas-finale'].map(n=>'assets/scenes/'+n+'.png'));
const years=[2022,2023,2024,2025];
const albumPhotos=[...photos.时间怀表,...years.flatMap(y=>y===2025?[photos[y][0],photos.黄瓜[1],...photos[y].slice(1)]:photos[y]),photos.西红柿[1],...profiles.map(n=>photos[n][0])];
const fragment=y=>y+'年记忆碎片';
for(const y of years)descriptions[fragment(y)]='来自回忆巷的金色碎片。';
descriptions.记忆之星='四年的记忆汇成的一颗星。';descriptions.蜡封信封='小王寄来的圣诞信件。';
function packArt(n){return n.endsWith('碎片')?'<span class="chip">'+item('记忆之星')+'<em>'+n.slice(0,4)+'</em></span>':item(n)}
function lost(im){im.alt='这张照片暂时无法显现。';im.classList.add('lost');im.removeAttribute('src')}
stage.addEventListener('error',e=>{if(e.target.src?.includes('assets/private/'))lost(e.target)},true);
function imgTag(src){return '<img draggable="false" src="'+src+'" alt="回忆">'}
function place(node,x,y,w,h){
 Object.assign(node.style,{position:'absolute',left:x/8.36+'%',top:y/4.705+'%',width:w/8.36+'%',height:h/4.705+'%'});return node;
}
function box(parent,id,coords,html=''){return place(el(parent,'button',id,html),...coords)}
function laterSave(step){player.step=step;try{localStorage.setItem(key,JSON.stringify(player))}catch{}}
function block(){locked=true;bag.hidden=true;bag.classList.remove('beckon');world.inert=false}
function arm(step){saveHere(step);bag.classList.add('beckon')}
function useLater(){
 block();return ({wall:drawWall,repair:malfunction,tree:lightTree,end:()=>readLetter(true)})[player.step]();
}
function shortLines(...s){return lines(s,false,990)}
function accelerate(ms,draw){return field(action,ms,draw,true)}
function notes(){
 cue('唱歌');
 for(let i=0;i<9;i++){
  const n=el(action,'span','',i%2?'♪':'♫');n.className='note';n.style.left=(25+Math.random()*55)+'%';
  move(n,[{opacity:0},{opacity:1,translate:'1cqw -13cqw'},{opacity:0,translate:'-2cqw -32cqw'}],1700+i*120).then(()=>n.remove());
 }
}
let dismiss=null;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dismiss){e.preventDefault();dismiss()}});
function inspect(list,index,extra=false,treeSide=false){
 if($('viewer'))return;
 return new Promise(resolve=>{
  let first=true;
  const v=el(stage,'div','viewer');if(treeSide)v.className='side';
  function close(){
   cue('收照片');document.removeEventListener('keydown',keys);v.remove();dismiss=null;resolve();
  }
  function showAt(j){
   index=(j+list.length)%list.length;
   const text=extra?({2:'经检测，当事人当时并不打算减肥。',4:'检测到部分音符已偏离原定轨道。',5:'发现未经登记的NTA编外成员。<br>姓名：墩墩。　主要职责：卖萌。'})[index]:'';
   v.innerHTML=imgTag(list[index])+'<p>'+(text||'')+'</p><button class="back">返回</button>';
   v.querySelector('img').onclick=close;v.querySelector('.back').onclick=close;
   if(list.length>1){
    el(v,'button','prevPic','上一张').onclick=()=>showAt(index-1);
    el(v,'button','nextPic','下一张').onclick=()=>showAt(index+1);
   }
   if(extra&&index===4)notes();
   else if(extra&&index===5)cue('墩墩');
   else if(extra&&index===2)cue('烤肉');
   else cue(first?'看照片':'换照片');
   first=false;
  }
  function keys(e){if(list.length<2||e.repeat)return;if(e.key==='ArrowLeft')showAt(index-1);if(e.key==='ArrowRight')showAt(index+1)}
  dismiss=close;document.addEventListener('keydown',keys);showAt(index);
 });
}
const zones=[[4,68,150,294],[173,137,152,232],[477,128,137,227],[636,54,181,339]];
const venues=['会说话的涂鸦墙','婚礼照相馆','魔法相机工坊','时间电影院'];
function mapYears(){
 player.years??=[];world.innerHTML='';action.innerHTML='';saveHere('alley');
 years.forEach((y,i)=>{
  const b=box(world,'year'+y,zones[i],'<span>'+y+'年 · '+venues[i]+'</span>');
  b.className='venue';b.style.animationDelay=-i*1.2+'s';
  if(player.years.includes(y)){b.classList.add('warm');b.insertAdjacentHTML('beforeend',item('记忆之星'))}
  once(b,()=>enterYear(i));
 });
 if(player.years.length===4)prepareFusion();
}
async function returnMap(direct=false){
 A.scene('alley',1150);if(!direct)cue('返回');await backdrop(4,'50% 48%',direct);await reveal(760);mapYears();
}
async function enterYear(i,direct=false){
 if(!direct)cue(['走雪地','门铃','开门','开门'][i]);
 A.scene(['alley','alley','camera','reel'][i],1100);
 await backdrop(5+i,[9,29,66,87][i]+'% 52%',direct);
 world.inert=false;camera.style.transitionDuration='0s';setZoom(1);
 await fade(camera,0,1,820);
 return [wall,wedding,workshop,cinema][i]();
}
async function earn(y){
 block();world.inert=true;
 const pictures=[...world.querySelectorAll('.print,#screen')];
 for(const b of pictures){
  const r=b.getBoundingClientRect(),s=stage.getBoundingClientRect();
  move(b,[{},{transform:'translate('+(s.left+s.width*.5-r.x-r.width*.5)+'px,'+(s.top+s.height*.47-r.y-r.height*.5)+'px) scale(.06)',opacity:0}],850);
 }
 dust([50,48],[50,48],1420,'#ffcf76',32);if(y!==2025)cue('碎片出现');await wait(820);
 if(!player.years.includes(y)){
  const n=fragment(y),piece=el(action,'div','piece',packArt(n));fade(piece,0,1,490);caption('获得【'+n+'】');
  await wait(1180);await collect(piece,n);player.years.push(y);laterSave('alley');
 }
 await returnMap();
}
async function wall(){
 const fly=el(world,'div','wing',item('蓝蝴蝶'));fly.style.cssText='left:68%;top:10%';
 el(world,'div','wallGlow');await shortLines('这面墙好像记得些什么。');arm('wall');
}
async function wandBeam(x,y,hit){
 await NTAFX.preload;
 const layer=el(action,'div','casting'),a=layer.getBoundingClientRect(),b=scene.getBoundingClientRect();
 const tx=(b.left+x*b.width/836-a.left)/a.width,ty=(b.top+y*b.height/470.5-a.top)/a.height;
 let impact;
 cue('挥杖');try{await NTAFX.cast(layer,tx,ty,()=>{impact=hit()});await impact}finally{layer.remove()}
}
async function drawWall(){
 await wandBeam(241,101,()=>{
  cue('命中涂鸦');
  const ink=el(world,'div','chalk');
  ink.innerHTML='<svg viewBox="0 0 836 471" width="100%" height="100%"><g fill="none" stroke="#ffdc81" stroke-width="1.9" stroke-linecap="round"><path pathLength="1" d="M241 101 Q212 86 234 119 C193 135 232 161 173 174 Q129 184 133 228 Q99 247 144 282 Q169 271 141 218 Q155 210 179 213"/><path pathLength="1" d="M241 101 Q300 93 335 104 Q390 97 377 63 L397 53 L378 72 Q432 58 467 82 Q496 77 529 54 L580 83 Q613 115 566 133"/><path pathLength="1" d="M241 101 Q278 59 336 85 Q365 117 402 91 Q470 127 530 74 Q602 19 635 101 C574 147 700 148 613 215 Q563 268 581 310 L537 348 Q502 309 475 359"/></g></svg>';
  return fade(ink,1,0,2050).then(()=>ink.remove());
 });
 const list=photos[2022],seen=new Set();
 await new Promise(async resolve=>{
  for(let i=0;i<2;i++){
   const b=box(world,'mural'+i,[[194,114,211,211],[431,93,154,268]][i],imgTag(list[i]));
   cue('换照片');b.className='print mural';b.disabled=true;
   await move(b,[{scale:.65,opacity:0,filter:'brightness(3)'},{scale:1,opacity:1,filter:'none'}],830);
   b.disabled=false;b.onclick=async()=>{await inspect([list[i]],0);seen.add(i);b.classList.add('seen');if(seen.size===2)resolve()};
  }
 });
 const poster=box(world,'poster',[680,111,118,182],'宝泉<br>音乐节<br><small>2022</small>');
 await new Promise(r=>point(poster,r));notes();poster.className='print';poster.innerHTML=imgTag(list[2]);
 await move(poster,[{}, {left:'28%',top:'8%',width:'44%',height:'66%',rotate:'0deg'}],980);
 poster.disabled=false;poster.onclick=()=>inspect(list,2);
 await shortLines('2022年的档案显示……','NTA成员已经开始了不受控制的集体活动。');await next();await earn(2022);
}
function shutter(){
 cue('快门');
 const flash=el(action,'div','flash');fade(flash,.36,0,450).then(()=>flash.remove());
}
async function wedding(){
 await shortLines('欢迎光临时间照相馆。','本店只负责记录幸福，<br>不接受任何形式的重拍。');
 const pics=[];
 for(let i=0;i<2;i++){
  const lens=box(world,'lens'+i,[[108,133,100,95],[639,139,100,95]][i]);lens.className='lens';
  cue('对焦');await new Promise(r=>point(lens,r));lens.remove();shutter();
  const b=box(world,'wedding'+i,[[241,108,130,186],[469,108,130,186]][i],imgTag(photos[2023][i]));
  pics.push(b);b.className='print wedding';b.onclick=()=>inspect(photos[2023],i);await fade(b,0,1,940);
 }
 await wait(1100);
 await Promise.all(pics.map((b,i)=>move(b,[{},{left:(i?51:12)+'%',width:'37%',height:'65%',top:'10%'}],1450)));
 dust([50,47],[50,46],3500,'#fff0ba',38,130);
 field(action,6300,(c,p)=>{for(let i=0;i<54;i++){
  c.save();c.translate((i*37)%100+Math.sin(i+p*7)*3,(i*53+p*130)%110);c.rotate(i+p*9);c.fillStyle='#fff6e7';c.globalAlpha=.76*Math.sin(p*Math.PI);c.beginPath();c.ellipse(0,0,.3,.92,0,0,7);c.fill();c.restore();
 }});
 await shortLines('2023年10月。','NTA成员西红柿率先解锁人生新地图。','愿往后的每一天，都有人陪你分享喜悦。');
 await next();await earn(2023);
}
async function workshop(){
 const spark=el(world,'div','machineSpark');place(spark,440,238,55,55);
 await shortLines('警告：检测到一台故障相机。','建议使用魔杖进行维修。');arm('repair');
}
function pawprints(){
 for(let i=0;i<13;i++){
  const p=el(action,'div','','<svg viewBox="0 0 40 40" fill="#edcf99"><ellipse cx="20" cy="26" rx="12" ry="9"/><circle cx="6" cy="16" r="4"/><circle cx="15" cy="8" r="4"/><circle cx="25" cy="8" r="4"/><circle cx="34" cy="16" r="4"/></svg>');
  p.style.cssText='position:absolute;width:3%;rotate:74deg;left:'+(i*7.6)+'%;top:'+(78+i%2*6)+'%';
  p.animate([{opacity:0},{opacity:.9},{opacity:0}],{duration:920,delay:i*130,fill:'both'}).finished.then(()=>p.remove());
 }
}
async function malfunction(){
 await wandBeam(467,265,async()=>{
  cue('相机维修');$('machineSpark').remove();
  const lens=place(el(world,'div','lensHit'),431,228,72,74);
  await Promise.all([move(lens,[{scale:.2,opacity:0},{scale:1.23,opacity:1},{scale:.04,opacity:0}],610),
   camera.animate([{translate:'0'},{translate:'.23cqw'},{translate:'-.17cqw'},{translate:'0'}],{duration:121,iterations:4}).finished]);
  cue('相机启动');lens.remove();
 });
 await wait(1000);await lines(['维修成功。'],false,570);await wait(800);await lines(['等等……','好像修过头了。'],false,470);
 const coords=[[61,36],[244,29],[428,38],[610,30],[152,210],[337,202],[519,209]];
 const prints=photos[2024].map((src,i)=>{
  const [x,y]=coords[i],b=box(world,'print'+i,[x,y,158,158],imgTag(src));
  b.className='print polaroid';b.style.rotate=[-7,3,-4,6,4,-6,5][i]+'deg';b.style.opacity=0;b.disabled=true;
  if(i===2)b.insertAdjacentHTML('beforeend','<i></i><i></i><i></i>');
  b.onclick=()=>inspect(photos[2024],i,true);return b;
 });
 let count=0;
 await accelerate(4400,(c,p,skipped)=>{
  prints.forEach((b,i)=>{
   const k=clamp((p*8-i)/2);
   if(k>0&&count<=i){count=i+1;if(!skipped)cue('吐相纸');if(i===5&&!skipped)pawprints()}
   b.style.opacity=clamp(k*4);b.style.transform='translate('+(388-coords[i][0])*(1-k)/8.36+'cqw,'+((190-coords[i][1])*(1-k)/8.36-6*Math.sin(k*Math.PI))+'cqw) rotate('+((1-k)*32)+'deg) scale('+(.12+.88*k+.19*Math.sin(k*Math.PI)*k*2)+')';
  });
 });
 prints.forEach(b=>b.disabled=false);
 await shortLines('相机内存不足。','检测到大量无意义但无法删除的珍贵证据。');await next();await earn(2024);
}
async function prepareFusion(){
 block();world.querySelectorAll('.venue').forEach(b=>b.disabled=true);
 const b=el(world,'div','wing',item('蓝蝴蝶'));
 await journey(b,[[45,45,.25],[59,36,1],[46,23,.8],[31,39,1],[44,51,1.3],[56,32,.9]],3150);
 arm('fusion');
}
async function fuse(){
 block();bag.hidden=false;
 const parts=years.map(y=>el(action,'div','',packArt(fragment(y))));
 parts.forEach(b=>b.className='part');cue('合成');
 await accelerate(4700,(c,p)=>{
  parts.forEach((b,j)=>{
   const t=clamp((p-j*.07)*3.5),r=16*(1-clamp((p-.56)*2.3)),a=j*1.57+p*p*p*17;
   b.style.left=(90*(1-t)+t*(45+r*Math.cos(a)))+'%';b.style.top=(84*(1-t)+t*(37+1.78*r*Math.sin(a)))+'%';b.style.opacity=t*clamp((1-p)*13);
  });
  glow(c,50,46,18,'#ffe48f',p*p);
 });
 parts.forEach(b=>b.remove());dust([50,46],[50,46],1800);player.items=player.items.filter(n=>!n.endsWith('碎片'));
 const star=el(action,'div','relic',item('记忆之星'));await move(star,[{scale:.1,rotate:'-45deg'},{scale:1,rotate:'0deg'}],760);
 await shortLines('2022—2025年度记忆档案已归集。','你获得了——记忆之星。');
 await collect(star,'记忆之星');laterSave('exit');bag.hidden=true;await wait(680);
 await shortLines('好像还有一个地方，需要它。');
 await journey($('wing'),[[56,32,.9],[36,24,1.1],[44,45,.5]],2200);exitGate();
}
function exitGate(){
 saveHere('exit');const gate=box(world,'gate',[332,165,110,178],'<span>走向圣诞广场</span>');gate.className='hot';once(gate,()=>{cue('走雪地');square(false)});
}
