'use strict';
const letterText=['Merry Christmas 我亲爱的朋友：','圣诞快乐！虽然这个世界上没有圣诞老人，但总有爱你的人在你睡觉时偷偷往你袜子里塞礼物，给你准备小惊喜。','希望这个冬天，爱与好运同在，希望圣诞和新年能带给你无尽的幸福和快乐。','祝眉目舒展，顺问冬安。','From: 小王'];
let skyCtx,shadeTree,skySince=0,celebrating=false;
function maskTree(p){
 const c=shadeTree;c.clearRect(0,0,836,471);if(p>=1)return;
 c.fillStyle='rgba(0,4,13,'+(.65*(1-clamp((p-.37)*1.59)))+')';c.fillRect(0,0,836,471);
 const grad=c.createLinearGradient(0,0,0,471);grad.addColorStop(clamp(.9*p),'rgba(0,0,0,0)');grad.addColorStop(clamp(.12+.9*p),'rgba(0,0,0,.74)');
 c.save();c.filter='blur(29px)';c.fillStyle=grad;c.beginPath();c.moveTo(420,42);c.lineTo(612,439);c.lineTo(224,439);c.closePath();c.fill();c.restore();
 c.globalCompositeOperation='destination-out';
 for(const [x,y,s] of [[67,198,.44],[114,222,.5],[96,349,.6],[765,282,.68],[802,335,.73],[605,360,.79],[173,361,.82],[372,396,.86],[510,391,.92]]){
  glow(c,x,y,70,'#ffffff',clamp((p-s)*6));
 }
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
}
function crown(){return $('crown')||el(world,'div','crown',item('记忆之星'))}
async function square(direct,lit=false){
 if(!lit)A.scene('tree',1250);
 else A.scene(['memories','letter'].includes(player.step)?'merry':'letter',1250);
 await backdrop(9,'47% 49%',direct);
 scene.style.filter='';scene.style.transition='';camera.style.filter='';
 skyCtx=el(world,'canvas','sky');skyCtx.width=1672;skyCtx.height=941;
 const m=el(world,'canvas','treeMask');m.width=1672;m.height=941;shadeTree=m.getContext('2d');shadeTree.scale(2,2);
 maskTree(lit?1:0);snow=true;
 if(lit)crown();
 await fade(camera,0,1,direct?650:1620);
 if(lit){celebrate();return}
 await shortLines('奇怪……','这棵圣诞树好像少了点什么。');
 arm('tree');
}
function celebrate(){
 if(celebrating)return;
 celebrating=true;skySince=performance.now();
 const canvas=skyCtx,c=canvas.getContext('2d');c.scale(2,2);
 const colors=['#ffd276','#b5e4ff','#ffe8ad','#ed8973'];
 const seeds=Array.from({length:106},()=>[Math.random()*6.28,.4+.6*Math.random(),Math.random(),Math.random()]);
 function streak(x,y,u,v,w,color,alpha){
  c.globalAlpha=clamp(alpha);c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
 }
 function burst(t,x,y,R,color){
  if(t<0||t>3.45)return;
  if(t<.92){
   const k=t/.92,h=y+(327-y)*(1-k)**1.6;
   for(let j=0;j<12;j++)streak(x,h+j*3,x,h+j*3+3,1.3,'#ffe3a7',.93-j*.077);
   return;
  }
  t-=.92;
  const distance=a=>R*(1-Math.exp(-2.34*a));
  for(const [a,r,f,g] of seeds){
   const k=Math.max(0,t-.025-.096*f),dx=Math.cos(a)*r,dy=Math.sin(a)*r;
   const px=u=>x+distance(u)*dx+u*u*1.7,py=u=>y+distance(u)*dy+(11+g*6)*u*u;
   const opacity=(1-t/(1.55+f))*(.72+.28*Math.cos(t*24+g*11));
   if(opacity<=0)continue;
   for(let j=0;j<4;j++){
    const h=t+(k-t)*j/4,n=t+(k-t)*(j+1)/4;
    streak(px(h),py(h),px(n),py(n),.6+g*.68,color,opacity*(1-.23*j));
   }
   streak(px(t),py(t),px(t)+.55,py(t)+.6,1.28,'#fff2cb',opacity);
  }
 }
 function sky(now){
  if(!canvas.isConnected){celebrating=false;return}
  const t=(now-skySince)/1000;c.clearRect(0,0,836,471);
  const cycle=t<7?t:(t-7)%18;
  [[235,116,90,0],[611,97,83,1],[545,143,49,3],[316,74,57,2],[686,140,62,0]].forEach(([x,y,r,k],i)=>{
   burst(cycle-(t<7?[0,.82,1.78,2.55,3.17]:[1,6,7.1,13,14])[i],x,y,r,colors[k]);
  });
  for(const [a,r,f,g] of seeds){
   const z=(f*390+t*9)%390;
   c.globalAlpha=.34+.34*Math.sin(t*2+a);c.fillStyle='#ffdb8b';
   c.fillRect(418+Math.cos(a+t*.12)*r*(37+z*.43),52+z,1+g,1+g);
   if(t<10){c.fillStyle='white';c.fillRect(f*836,(g*471+t*29)%471,1.75,1.75)}
  }
  requestAnimationFrame(sky);
 }
 requestAnimationFrame(sky);
}
async function lightTree(){
 laterSave('tree');const star=crown();A.scene('',1750);cue('星星升空');
 const path=t=>{
  if(t<=2){const u=1-(1-t/2)**3;return [94-44*u,92-44*u-15*Math.sin(u*Math.PI),7+10*u]}
  const q=clamp((t-2)/3),u=.5-.5*Math.cos(Math.PI*q);
  return [50+.3*u+7*Math.sin(u*Math.PI),48-42.14*u,17-12*u];
 };
 let rising=false;
 await accelerate(13000,(c,p,skipped)=>{
  const t=p*13,[x,y,w]=path(t);
  star.style.cssText='width:'+w+'%;left:'+(x-w/2)+'%;top:'+(y-w*.888)+'%;rotate:'+(t<5?Math.sin(t*1.257)*12:0)+'deg';
  if(t<5.6){
   for(let j=1;j<70;j++){
    const [x0,y0]=path(Math.max(0,t-j*.009));
    dot(c,x0+Math.sin(j*2+t*7)*j*.025,y0+j*.03,.18,'#ffe49a',1-j/70);
   }
   for(let j=0;j<65;j++)dot(c,x+w*.58*Math.cos(t+j*4),y+w*Math.sin(t+j*4)*Math.cos(j),.115,'#fff4b8',.5+.4*Math.sin(j+t*3));
  }
  if(t>=6&&!rising){rising=true;if(!skipped&&t<9)cue('树亮')}
  if(t>=6&&t<=9.1){
   const q=clamp((t-6)/3);maskTree(q);
   for(let j=0;j<12;j++){
    const h=14+j*6.6,age=q*100-h+10;
    if(age<0)continue;
    for(let k=-4;k<=4;k++)glow(c,50.3+k*(.45+j*.38),h-k*k*.12,1.58,'#ffcd6d',.5*clamp(1-age/22));
   }
  }
  if(t>=9&&!celebrating){maskTree(1);NTAStage.finale();celebrate()}
 });
 player.items=player.items.filter(n=>n!=='记忆之星');maskTree(1);star.style.cssText='';laterSave('memories');await memories();
}
async function memories(){
 block();await flashMemories();
 const title=el(action,'div','bless','<strong>NTA</strong><b>MERRY CHRISTMAS 2026</b><span>我们的故事，未完待续。</span>');
 advance=()=>skip.click();
 await accelerate(7600,(c,p)=>{
  [...title.children].forEach((n,j)=>n.style.opacity=clamp((p*7.6-j*1.2)/1.15));
 });
 advance=null;await fade(title,1,0,580);title.remove();await envelope();
}
async function envelope(){
 laterSave('letter');block();
 await NTAFX.preload;
 const layer=el(action,'div','post');layer.inert=true;
 let soundIndex=0;
 NTAFX.letter(layer,letterText.join('\n\n'),box=>{
  A.scene('letter',1600);A.resume('envelope',1600);
  const finishText=box.onclick;
  box.onclick=()=>{
   if(box.getAnimations({subtree:true}).some(a=>a.playState==='running'))cue('查看全文');
   finishText();box.onclick=null;
  };
  storeLetter(box,false);
 },()=>{
  if(!soundIndex){
   A.scene('',450);A.pause('envelope',450);
   camera.style.transition='filter .8s';camera.style.filter='blur(.3cqw) brightness(.5)';
  }
  cue(['揭蜡封','抽信','展开一次','展开二次'][soundIndex++]);
 });
 await move(layer,[{transform:'scale(.12) translateY(-14cqw)',opacity:0},{transform:'none',opacity:1}],1640);
 await shortLines('对了，还有一封信。','有人托我亲手交给你。');layer.inert=false;
}
async function readLetter(again){
 block();cue('重读');camera.style.transition='filter .8s';camera.style.filter='blur(.3cqw) brightness(.5)';
 const letter=el(action,'button','letter',letterText.map(s=>'<p>'+s+'</p>').join(''));
 const paragraphs=[...letter.children];paragraphs.forEach(p=>p.style.opacity=0);
 let instant=false;letter.onclick=()=>{if(!instant)cue('查看全文');instant=true;paragraphs.forEach(p=>{p.getAnimations().forEach(a=>a.finish());p.style.opacity=1})};
 await move(letter,[{clipPath:'inset(0 0 95%)',translate:'0 22cqw'},{clipPath:'inset(0)',translate:'0 0'}],1010);
 $('envelope')?.remove();
 for(const p of paragraphs){
  if(instant)break;p.style.opacity=1;
  const rows=Math.max(1,Math.round(p.offsetHeight/parseFloat(getComputedStyle(p).lineHeight)));
  for(let i=0;i<rows&&!instant;i++){
   const line=x=>'polygon(0 0,100% 0,100% '+i*100/rows+'%,'+x+'% '+i*100/rows+'%,'+x+'% '+(i+1)*100/rows+'%,0 '+(i+1)*100/rows+'%)';
   await move(p,[{clipPath:line(0)},{clipPath:line(100)}],870,'linear');
  }
  p.getAnimations().forEach(a=>a.cancel());
 }
 for(const p of paragraphs){p.getAnimations().forEach(a=>a.cancel());p.style.opacity=1}
 letter.onclick=null;return storeLetter(letter,again);
}
async function storeLetter(letter,again){
 const close=next('收好这封信');if(again)dismiss=()=>$('next')?.click();await close;dismiss=null;
 cue('收信');await move(letter,[{scale:1},{scale:'.52 .12'}],570);
 await collect(letter,'蜡封信封');camera.style.filter='';
 if(again)return finish(false);
 laterSave('certificate');await wait(2000);bag.hidden=true;
 cue('翻书');const notice=el(action,'div','notice','<h2>NTA魔法事务所通知</h2>经严格审核，<br>你已完成本年度全部圣诞任务。<br>现授予你以下荣誉。');
 await move(notice,[{scale:1.2,opacity:0},{scale:1,opacity:1}],460);
 await accelerate(3450,()=>{});notice.remove();await certificate();
}
function controls(labels){
 const bar=el(action,'div','controls');
 return labels.map(([id,label,fn])=>{const b=el(bar,'button',id,label);b.onclick=e=>{e.stopPropagation();fn(b)};return b});
}
async function certificate(){
 block();laterSave('certificate');camera.style.filter='brightness(.47) blur(.16cqw)';
 const canvas=el(action,'canvas','certificate');canvas.width=1800;canvas.height=1250;
 const g=canvas.getContext('2d'),paper=new Image();paper.src=paperData;await paper.decode();
 const recipient=player.identity+'（'+['老大','老二','老三'][profiles.indexOf(player.identity)]+'）';
 function print(str,x,y,size,color='#48220f',face='STKaiti,KaiTi'){
  g.font='bold '+size+'px '+face+',serif';g.fillStyle=color;g.textAlign='center';g.fillText(str,x,y);
 }
 function draw(){
  g.drawImage(paper,0,0,1800,1250);
  const gold=g.createLinearGradient(0,0,1550,850);
  ['#774013','#c99941','#733907','#b47725','#562406'].forEach((c,i)=>gold.addColorStop(i/4,c));
  for(const pad of [72,86,103]){
   g.strokeStyle=gold;g.lineWidth=pad===86?8:3;g.strokeRect(pad,pad,1800-2*pad,1250-2*pad);
  }
  for(const x of [145,1655])for(const y of [145,1105]){
   g.save();g.translate(x,y);g.strokeStyle=gold;g.lineWidth=3;
   for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.ellipse(0,33,14,42,0,0,7);g.stroke()}
   g.restore();
  }
  for(let j=-2;j<=2;j++){
   g.save();g.translate(900+j*81,185+Math.abs(j)*11);g.beginPath();
   for(let i=0;i<10;i++){const a=i*Math.PI/5,r=(i%2?12:28)*(j===0?1.45:1);g.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}
   g.closePath();g.fillStyle=gold;g.fill();g.restore();
  }
  print('NTA优秀魔法师资格证书',900,340,94,'#5e2d0b');
  g.fillStyle=gold;g.fillRect(357,385,1086,4);
  print('证书获得者：'+recipient,900,494,61);
  ['身份认证：通过','记忆档案：全部恢复','魔杖消费：2026金币','魔法事故：若干','NTA成员资格：永久有效'].forEach((s,j)=>print(s,900,616+j*83,47));
  g.save();g.translate(1455,867);g.rotate(-.19);g.lineWidth=9;g.strokeStyle='#932f1c';
  for(const r of [103,119]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
  print('NTA',0,9,63,'#932f1c','Georgia');print('魔法事务所',0,55,28,'#932f1c');g.restore();
  if(player.rejected){
   g.save();g.translate(401,758);g.rotate(-.29);g.strokeStyle='#9e2319';g.lineWidth=12;g.strokeRect(-136,-71,272,142);g.lineWidth=3;g.strokeRect(-122,-56,244,112);
   print('驳回',0,33,94,'#9e2319');g.restore();
   print('本事务所经费紧张，感谢您的理解与支持。',900,1080,43,'#912d1c');
  }
 }
 cue('证书');draw();fade(canvas,0,1,680);
 const [refund]=controls([['refund','申请报销2026金币',b=>{
  if(player.rejected)return;player.rejected=true;b.hidden=true;cue('申请报销');draw();laterSave('certificate');
  canvas.animate([{scale:1.03},{scale:1}],320).finished.then(()=>{if(canvas.isConnected)cue('驳回')});
 }],['download','保存证书',()=>{
  canvas.toBlob(blob=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='NTA优秀魔法师资格证书-'+player.identity+'.png';document.body.append(a);a.click();cue('保存成功');a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)},'image/png');
 }],['closeCert','收好证书',b=>{b.disabled=true;cue('收证书');dismiss=null;camera.style.filter='';finish(true)}]]);
 refund.hidden=!!player.rejected;dismiss=()=>$('closeCert')?.click();
}
async function finish(fly){
 block();action.innerHTML='';laterSave('end');
 if(fly){
  const b=el(world,'div','wing',item('蓝蝴蝶'));
  await journey(b,[[44,74,.8],[68,53,1.3],[52,20,.78],[22,42,1.1],[45,64,.98],[62,30,.66],[58,-8,.05]],5400);b.remove();
 }
 const title=el(action,'div','goodnight','<span>圣诞快乐。</span><strong>NTA</strong>');
 fade(title,0,1,1700);
 controls([['read','重新阅读信件',()=>{action.innerHTML='';readLetter(true)}],['albumOpen','查看回忆相册',openAlbum],['again','重新开始冒险',()=>{askRestart('确定重新开始冒险吗？当前进度将被清除。')}]]);
 saveHere('end');
}
function openAlbum(){
 if($('album'))return;
 cue('打开相册');const panel=el(stage,'div','album','<section></section><button class="back">返回广场</button>');
 const close=()=>{cue('返回');panel.remove();dismiss=null};panel.lastChild.onclick=close;dismiss=close;
 albumPhotos.forEach((src,i)=>{const b=el(panel.firstChild,'button','pic'+i,imgTag(src));b.onclick=async()=>{await inspect(albumPhotos,i);dismiss=close}});
}
async function restoreWinter(){
 const step=player.step;
 if(step==='wall'||step==='repair')return enterYear(step==='wall'?0:2,true);
 if(step==='fusion')return returnMap(true);
 if(step==='exit'){A.scene('alley');await backdrop(4,'50% 48%',true);await reveal();return exitGate()}
 if(step==='tree'||step==='lighting')return square(true);
 await square(true,true);
 if(step==='memories')return memories();
 if(step==='letter')return envelope();
 if(step==='certificate')return certificate();
 return finish(false);
}
async function trialWinter(){
 const who=Number(new URLSearchParams(location.search).get('who'));
 Object.assign(player,{identity:profiles[who]||profiles[0],done:[0,1,2],years:[],step:'alley'});
 if(years.includes(+trial)){laterSave('alley');return enterYear(years.indexOf(+trial),true)}
 if(trial==='map'||trial==='resume')return returnMap(true);
 player.years=years.slice();
 if(trial==='fusion'){player.items.push(...years.map(fragment));return returnMap(true)}
 if(trial==='tree'||trial==='fire'){
  player.items.push('记忆之星');await square(true);
  if(trial==='fire'){block();return lightTree()}return;
 }
 if(['certificate','end'].includes(trial))player.items.push('蜡封信封');
 player.step=trial;return restoreWinter();
}

if(trial&&trial!=='full'){
 point(el(action,'button','testStart','开始本地验收'),launchTrial);
}else intro();


