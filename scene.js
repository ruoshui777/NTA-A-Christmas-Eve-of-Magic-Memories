const mask=$('shade').getContext('2d'),fx=$('fx').getContext('2d');
let gatherStart=0,street=false,zoom=1;
// Coordinates on the half-scale 836 x 470.5 reference frame
const lamps=[
 [409,250,1.5,24],[521,257,1.76,24],[394,235,2,36],[535,251,2.3,32],[431,220,2.62,44],[551,250,2.85,25],
 [366,268,3,47],[575,265,3.16,44],[308,250,3.34,65],[639,252,3.53,60],[287,215,3.65,74],[592,226,3.81,70],
 [206,212,3.95,102],[725,173,4.07,92],[200,266,4.14,80],[776,234,4.24,98],[67,240,4.37,90],[797,137,4.47,114],
 [50,146,4.62,120],[619,124,4.8,117],[302,127,4.92,74],[169,16,5,60],[291,19,5.08,59],
 [467,273,5.43,56],[449,252,5.65,36],[482,240,5.88,35],[466,217,6.08,36],[464,191,6.29,32],[467,160,6.56,37]
];
function glow(ctx,x,y,r,color,strength){
 const grad=ctx.createRadialGradient(x,y,0,x,y,r);
 grad.addColorStop(0,color);grad.addColorStop(.35,color+'70');grad.addColorStop(1,color+'00');
 ctx.globalAlpha=strength;ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);
}
const clamp=x=>Math.min(1,Math.max(0,x));
mask.scale(2,2);fx.scale(2,2);
function exposure(t){
 mask.globalCompositeOperation='source-over';mask.globalAlpha=1;
 mask.clearRect(0,0,836,471);mask.fillStyle='#000';
 mask.globalAlpha=1-.15*clamp((t-1.5)/3)-.85*clamp((t-5)/2);mask.fillRect(0,0,836,471);
 mask.globalCompositeOperation='destination-out';
 for(const [x,y,start,r] of lamps)if(t>start)glow(mask,x,y,r,'#ffffff',clamp((t-start)*3));
}
const motes=Array.from({length:170},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
function render(now){
 const t=now/1000;
 if(!mode&&!street&&!snow){if(render.active)fx.clearRect(0,0,836,471);render.active=false;requestAnimationFrame(render);return}render.active=true;fx.clearRect(0,0,836,471);
 if(street){
  for(const [x,y,start,r] of lamps){
   if(lightTime<start)continue;
   const age=lightTime-start;
   glow(fx,x,y,r*.42,'#ffb745',clamp(age*5)*(.18+.05*Math.sin(t*3+x)+.56*Math.exp(-age*4)));
  }
  if(lightTime<1.6&&lightTime>.5)for(let i=0;i<6;i++){
   const x=405+i*23,y=245+Math.sin(i*4)*15;
   glow(fx,x,y,9,'#ffbb49',clamp((lightTime-.5-i*.12)*4));
  }
 }
 for(let i=0;i<motes.length;i++){
  const [u,v,w,a]=motes[i];
  if(snow){
   fx.fillStyle='#f2fbff';fx.globalAlpha=.18+w*.55;
   fx.beginPath();fx.arc(u*860-12+10*Math.sin(t*.6+a),(v*490+t*(7+22*w))%490-10,.32+w*w*1.14,0,7);fx.fill();
  }
  if(mode){
   let R=55+u*56;
   if(mode==='gather')R+=clamp(1-(now-gatherStart)/1900)*u*320;
   const x=418+(mode==='choices'?(i%3-1)*209:0)+Math.cos(a+t*.1)*R;
   const y=223+Math.sin(a+t*.1)*R*.8+8*Math.sin(t+v*6);
   glow(fx,x,y,1.1+w*2.1,'#ffd380',(.5+.5*Math.sin(t*1.7+a*12))*w*.87);
  }
 }
 requestAnimationFrame(render);
}
requestAnimationFrame(render);
stage.onpointermove=e=>{
 if(zoom<=1||locked)return;
 const b=stage.getBoundingClientRect();
 camera.style.setProperty('--x',(.5-(e.clientX-b.left)/b.width)*.62+'%');
 camera.style.setProperty('--y',(.5-(e.clientY-b.top)/b.height)*.62+'%');
};
function setZoom(n){
 zoom=n;camera.style.setProperty('--zoom',n);
 if(n===1){camera.style.setProperty('--x','0px');camera.style.setProperty('--y','0px')}
}
async function transition(index){
 camera.style.transformOrigin=index===1?'87% 56%':'50% 50%';
 camera.style.transitionDuration='1.45s';setZoom(index===1?1.23:1.06);
 await wait(500);await fade(camera,1,0,950);
 world.innerHTML='';snow=street=index===0;
 scene.src=paths[index];await scene.decode();
 camera.style.transitionDuration='0s';setZoom(1);camera.style.transformOrigin='center';
 await fade(camera,0,1,1000);camera.style.transitionDuration='.65s';
}
async function illuminate(){
 cue('点熄灯器');A.scene('sugar-plum-fairy',4400);bag.hidden=true;sound.hidden=false;
 await ready[0];camera.append(fx);scene.src=paths[0];street=true;exposure(0);camera.style.opacity=1;
 skip.hidden=false;
 await new Promise(resolve=>{
  const start=performance.now();
  let done=false,lit=false;
  skip.onclick=e=>{e.stopPropagation();if(!done)skipAction();done=true};
  function frame(t){
   lightTime=done?7:Math.min(7,(t-start)/1000);exposure(lightTime);if(!lit&&!done&&lightTime>=1.5){lit=true;cue('点灯')}
   if(lightTime<7)requestAnimationFrame(frame);else resolve();
  }
  requestAnimationFrame(frame);
 });
 skip.hidden=true;snow=true;
 camera.style.transitionDuration='6s';setZoom(1.04);
 await lines(['欢迎来到圣诞魔法街。'],false,2350);
 await wait(2050);
 openStreet();
}
function hotspot(label,x,y,w,h,fn){
 world.innerHTML='<button class="hot" style="left:'+x/8.36+'%;top:'+y/4.705+'%;width:'+w/8.36+'%;height:'+h/4.705+'%"><span>'+label+'</span></button>';
 once(world.firstChild,async()=>{world.firstChild.remove();bag.hidden=true;await fn()});
}
function openStreet(){
 bag.hidden=false;checkpoint('street');
 hotspot('进入魔杖商店',670,155,151,197,async()=>{
  cue('门铃');await transition(1);shop();
 });
}
function shop(){
 bag.hidden=false;checkpoint('shop');
 hotspot('打开魔杖盒',305,299,241,43,async()=>{
  cue('魔杖盒');action.innerHTML='<div class="float" id="treasure">'+item('魔杖')+'</div>';
  await $('treasure').animate([{transform:'translateY(12cqw) scale(.56) rotate(44deg)',opacity:0},{transform:'none',opacity:1}],{duration:1800,easing:'ease-out'}).finished;
  await lines(['不错的选择。','显然，魔杖也没有其他选择。','售价：2026金币。']);
  action.insertAdjacentHTML('beforeend','<button id="buy">购买魔杖</button>');
  locked=false;once($('buy'),payment);
 });
}
function payment(){
 cue('翻书');$('buy').remove();
 modal.hidden=false;
 modal.innerHTML=`<form autocomplete="off" class="paper receipt">
 <div class="coin">${item('金币')}</div><h2>魔法商行</h2>
 <div class="bill"><span>商品：魔杖 × 1</span><span>应付金额：2026金币</span></div>
 <label>请输入8位魔法支付密码<input inputmode="numeric" maxlength="8" autocomplete="off" spellcheck="false"></label>
 <button type="button" id="hint" hidden>${item('灯泡')}</button><p id="err" role="status"></p>
 <button class="ink" type="submit">确认支付</button></form>`;
 let failures=0,paid=false;
 const form=modal.firstChild,input=form.querySelector('input');
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!e.repeat)form.requestSubmit()}};input.focus();input.oninput=()=>input.value=input.value.replace(/[^0-9]/g,'').slice(0,8);
 const resetLength=inputSound(input);
 $('hint').onclick=()=>{cue('查看提示');$('err').textContent='也许，圣诞节本身就是答案。';input.focus()};
 form.onsubmit=async e=>{
  e.preventDefault();if(paid)return;
  if(input.value.length!==8){cue('错误');$('err').textContent='请输入8位魔法支付密码';return}
  const correct=input.value==='20261225';input.value='';resetLength();
  if(!correct){cue('错误');
   $('err').textContent='支付失败。看来你还没有掌握财富魔法。';
   if(++failures>=2)$('hint').hidden=false;
   input.focus();return;
  }
  paid=true;cue('支付');
  form.querySelector('label').remove();$('hint').remove();form.querySelector('.ink').remove();
  $('err').innerHTML='<h2>支付成功。</h2>感谢惠顾，本店概不退换。';
  form.insertAdjacentHTML('beforeend','<div id="stamp">支付<br>成功</div>');
  const seal=$('stamp').animate([{scale:3,opacity:0},{scale:.9,opacity:1},{scale:1}],420);
  seal.finished.then(()=>cue('盖章'));
  await wait(2900);closePanel();
  await collect($('treasure'),'魔杖');
  cue('门铃');await transition(0);await ending();
 };
}
async function ending(){
 world.innerHTML='<div id="fly">'+item('蓝蝴蝶')+'</div>';
 await journey($('fly'),[[53,50,.14],[42,36,.42],[30,51,1],[21,39,1.2],[12,50,.86]],5400);
 $('fly').className='float';
 const light=document.createElement('div');light.style.cssText='position:absolute;left:0;top:21%;width:30%;height:60%;background:radial-gradient(ellipse,#ffbd4738,transparent 70%);animation:pulse 2s infinite alternate';
 world.prepend(light);
 world.insertAdjacentHTML('beforeend','<div id="sign"><strong>Memoris</strong>营业时间不详，办事效率随缘。</div>');
 bag.hidden=false;checkpoint('memoris');
 stage.dispatchEvent(new CustomEvent('act-two-ready',{detail:{player,photos,background:paths[2]}}));
}
async function resume(){
 A.reset();cue('继续旅程');Object.assign(player,saved);mode='';action.innerHTML='';bag.hidden=false;
 if(player.step==='bag'){locked=false;return}
 sound.hidden=false;await Promise.all(ready);camera.append(fx);
 if(!['shop','street','memoris'].includes(player.step))return restoreArchive();
 A.scene('sugar-plum-fairy');street=snow=player.step!=='shop';lightTime=7;scene.src=paths[street?0:1];camera.style.opacity=1;
 if(!street)shop();else if(player.step==='street')openStreet();else ending();
}



