'use strict';
const $=id=>document.getElementById(id);
const [stage,camera,scene,world,action,speech,bag,sound,skip,modal]=
 'stage camera scene world action speech bag sound skip modal'.split(' ').map($);
const item=name=>'<img alt="'+name+'" src="assets/items/'+name+'.png">';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const fade=(el,from,to,ms)=>el.animate([{opacity:from},{opacity:to}],{duration:ms,fill:'forwards'}).finished;
const paths=['01-christmas-street','02-wand-shop','03-memoris-exterior'].map(x=>'assets/scenes/'+x+'.png');
const ready=paths.slice(0,2).map(src=>{let im=new Image();im.src=src;return im.decode()});
const profiles=['黄瓜','西瓜','西红柿'];
const descriptions={熄灯器:'有时候，熄灭灯火的东西，也能将光明带回来。',魔杖:'一根选择了你的魔杖。'};
const player={identity:'',items:[],step:'intro'};
const trial=false;
const key=trial?(new URLSearchParams(location.search).get('group')==='winter'?'nta.check.winter':'nta.local.check'):'nta.eve.1';
let saved,locked=true,advance=null,mode='',snow=false,lightTime=0;
try{saved=JSON.parse(localStorage.getItem(key))}catch{}
function checkpoint(step){
 player.step=step;
 try{localStorage.setItem(key,JSON.stringify(player))}catch{}
 locked=false;
}
async function restart(){
 if(restart.busy)return;
 restart.busy=true;locked=true;stage.inert=true;A.reset();cue('重新开始');await wait(650);
 try{localStorage.removeItem(key)}catch{}
 if(trial)location.replace('index.html?trial=full&group='+new URLSearchParams(location.search).get('group'));else location.reload();
}
function once(el,fn){
 el.onclick=e=>{
  e.stopPropagation();
  if(locked||!modal.hidden)return;
  locked=true;el.onclick=null;fn();
 };
}
async function lines(list,center=false,hold=1900){
 speech.className=center?'center':'';
 for(const s of list){
  speech.innerHTML=s;
  let hurry;
  const fast=new Promise(r=>hurry=r);
  advance=hurry;
  await Promise.race([fade(speech,0,1,850).then(()=>wait(hold)),fast]);
  advance=null;
  speech.getAnimations().forEach(a=>a.finish());
  await fade(speech,1,0,550);
  speech.innerHTML='';
 }
}
const A=window.NTAAudio,cue=window.NTACue;
Object.assign(cue.events,{
  跳过:['next',.23,0],继续旅程:['focus',.3,0],署名:['page',.37,0],恢复声音:['spark',.23,0],
  收证书:['return',.43,0],展开二次:['fold',.65],打开相册:['page',.54,0],
  重读:['page',.48],查看全文:['next',.19,0],星图闪现:['spark',.32,0],宝石变形:['spark',.45],
  相机启动:['tick',.42,0],碎片凝聚:['spark',.38,0]
});
const muteKey=key+'.mute';
let muted=false;
try{muted=localStorage.getItem(muteKey)==='1'}catch{}
function setMute(on){
 muted=on;A.silence(on);
 sound.classList.toggle('muted',on);sound.title=on?'恢复声音':'静音';
 sound.setAttribute('aria-label',sound.title);sound.setAttribute('aria-pressed',String(on));
}
setMute(muted);
sound.onclick=e=>{
 e.stopPropagation();setMute(!muted);if(!muted)cue('恢复声音');
 try{localStorage.setItem(muteKey,muted?'1':'0')}catch{}
};
stage.addEventListener('click',()=>{
 if(modal.hidden&&advance){if(player.identity&&!$('bless'))cue('继续');advance()}
});
function skipAction(){A.stopFX();cue('跳过')}
function askRestart(message){cue('确认');if(confirm(message))restart();else cue('返回')}
function inputSound(input){
 let length=0;
 input.addEventListener('input',e=>{
  const n=input.value.length;
  if(n!==length||n&&e.inputType?.startsWith('insert')&&(!input.inputMode||/^\d+$/.test(e.data)))cue(e.inputType?.startsWith('delete')?'删除一位':'输入一位');
  length=n;
 });
 return ()=>length=0;
}
function show(html){
 modal.innerHTML='<section class="paper pack"><button class="close" aria-label="关闭">×</button>'+html+'</section>';
 modal.hidden=false;modal.querySelector('.close').onclick=()=>closePanel(true);
}
function closePanel(user=false){if(user)cue($('detail')?'关闭背包':'返回');modal.hidden=true;modal.innerHTML=''}
bag.onclick=e=>{
 e.stopPropagation();
 if(locked)return;
 if(player.step==='fusion')return fuse();
 if(!modal.hidden)return closePanel(true);
 cue('打开背包');
 show('<h2>魔法背包</h2><div class="slots">'+player.items.map(n=>'<button>'+packArt(n)+'</button>').join('')+'</div><div id="detail">请选择一件物品</div><footer><span>'+player.identity+' · '+['老大','老二','老三'][profiles.indexOf(player.identity)]+'</span><button id="credit">音乐署名</button><button id="reset">重新开始</button></footer>');
 $('reset').onclick=()=>{askRestart('清除本地进度，重新开始？')};
 $('credit').onclick=()=>{cue('署名');show('<h2>音乐署名</h2><p>《糖梅仙子之舞》 · 柴可夫斯基</p>Dance of the Sugar Plum Fairy — Kevin MacLeod (incompetech.com)<p>CC BY 3.0</p>https://creativecommons.org/licenses/by/3.0/<p>播放时循环并淡入淡出</p><p>《圣诞夜》· 传统圣诞旋律慢版改编<br>FluidSynth · TimGM6mb</p>')};
 modal.querySelectorAll('.slots button').forEach((b,i)=>b.classList.toggle('beckon',player.step!=='bag'&&player.items[i]===activeTool()));
 modal.querySelectorAll('.slots button').forEach((b,i)=>b.onclick=()=>{
  cue('选道具');const n=player.items[i],usable=activeTool()===n;
  $('detail').innerHTML=packArt(n)+'<b>'+n+'</b><br>'+descriptions[n]+'<br>'+(usable?'<button id="use" class="ink">使用</button>':'');
  if(usable)$('use').onclick=()=>{locked=true;closePanel();if(player.step==='bag')illuminate();else if(['dark','wand'].includes(player.step))castTool();else useLater()};
 });
};
document.onkeydown=e=>{if(e.key==='Escape'&&modal.querySelector('.close'))closePanel(true)};
async function collect(el,n){
 cue('物件飞起');bag.hidden=false;
 const a=el.getBoundingClientRect(),b=bag.getBoundingClientRect();
 const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
 await el.animate([{transform:'none'},{transform:'translate('+dx*.56+'px,'+dy*.08+'px) scale(.62) rotate(16deg)'},{transform:'translate('+dx+'px,'+dy+'px) scale(.08)',opacity:.4}],{duration:1100,easing:'ease-in-out',fill:'forwards'}).finished;
 action.innerHTML='';speech.innerHTML='';
 if(!player.items.includes(n))player.items.push(n);
 bag.animate([{scale:1},{scale:1.23},{scale:.95},{scale:1}],500);
 cue('收道具');
}
async function intro(){
 await wait(2000);
 await lines(['嘘……'],true,1500);
 await lines(['你似乎来到了一处不该出现的地方。','不过，既然你是NTA的一名成员……','那么，请证明你的身份。'],true);
 mode='choices';locked=false;sound.hidden=false;
 action.innerHTML='<div id="choices">'+profiles.map(n=>'<button class="choice"><div class="float">'+item(n)+'</div><span>'+n+'</span></button>').join('')+'</div>';
 fade($('choices'),0,1,1300);
 const buttons=[...action.querySelectorAll('button')];
 buttons.forEach((b,i)=>once(b,async()=>{
  $('resume')?.remove();
  cue('选身份');player.identity=profiles[i];mode='gold';
  buttons.forEach(other=>{other.disabled=true;if(other!==b)fade(other,1,0,750)});
  b.querySelector('span').remove();
  await b.animate([{transform:'none'},{transform:'translateX('+(1-i)*25+'cqw)'}],{duration:950,fill:'forwards',easing:'ease-in-out'}).finished;
  await lines(['身份验证通过。','很好，看来你还记得自己是谁。']);
  await fade($('choices'),1,0,650);
  obtain();
 }));
 if(saved&&profiles.includes(saved.identity)){
  action.insertAdjacentHTML('beforeend','<button id="resume">继续上次的旅程 · '+saved.identity+'</button>');
  once($('resume'),resume);
 }
}
async function obtain(){
 mode='gather';gatherStart=performance.now();
 action.innerHTML='<button id="treasure" disabled class="float">'+item('熄灯器')+'</button>';
 const obj=$('treasure');
 await fade(obj,0,1,1900);
 obj.firstChild.animate([{filter:'brightness(1)'},{filter:'brightness(1.55)'},{filter:'brightness(1)'}],{duration:3200,iterations:Infinity});
 mode='gold';speech.innerHTML='你获得了——熄灯器。<br><small>'+descriptions.熄灯器+'</small>';
 fade(speech,0,1,800);locked=false;obj.disabled=false;
 once(obj,async()=>{mode='';await collect(obj,'熄灯器');checkpoint('bag')});
}

