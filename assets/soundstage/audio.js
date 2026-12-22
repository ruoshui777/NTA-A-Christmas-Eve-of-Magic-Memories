(()=>{'use strict'
const root=new URL('.',document.currentScript.src),music={merry:'圣诞夜 · 慢版','sugar-plum-fairy':'圣诞魔法街 · 糖梅仙子之舞',memoris:'星图档案馆',alley:'冬日旧相册',camera:'相机小恶作剧',reel:'散场之前',tree:'记忆圆舞曲',letter:'顺问冬安'}
const fx={step1:'木阶一',step2:'木阶二',step3:'木阶三',step4:'木阶四',creak:'木头轻响',choose:'选择身份',next:'继续',back:'返回',inspect:'查看物品',paint:'涂鸦蔓延',focus:'对焦',memory:'碎片',join:'碎片合成',wish:'树顶亮星',input:'输入',save:'保存',portrait1:'射手座',portrait2:'双子座',portrait3:'摩羯座',ribbon:'蝴蝶结',gem:'宝石',turn:'怀表',sing:'唱歌',restart:'重启',openbag:'开包',closebag:'合包',photo:'相纸',fly:'飞入',doorwood:'木门',fall:'物件落下',zoom:'放大',return:'收回',sizzle:'烤肉',box:'开盒',footSnow:'雪地',meow:'墩墩',bag:'道具入袋',lamp:'灯火亮起',door:'店门铃',spark:'星光',flower:'小红花',unlock:'开锁',star:'记忆之星',oops:'出错',switch:'金属开合',shutter:'快门',tick:'机械齿轮',stall:'熄灯器失灵',seal:'蜡封脱开',stamp:'盖章',page:'抽出信纸',fold:'展开一折',wing:'蝶翼',film:'放映机',rewind:'时光倒转',coin:'金币',glass:'镜面碎裂',cast:'挥杖',blackout:'熄灯',patronus:'银蓝守护',oracle:'水晶球',firework:'烟花'}
const tracks={},effects=new Set(),last={},hold=new Set()
let current='',bg=.24,vol=.44,mute=false,duck=0,restore=0
// 连点时只保留最近的同类反馈，收掉上一声的尾音。
const tails=new Set()
const groups=[['openbag','closebag','inspect','back','focus'],['zoom','photo','return','sing','sizzle','meow'],['input','oops','coin','unlock','patronus']]
function release(a){
 effects.delete(a)
 if(a.paused||document.hidden)a.pause()
 else {tails.add(a);fade(a,0,48)}
}
const clamp=n=>Math.max(0,Math.min(1,n))
function file(u){const a=new Audio(new URL(u,root).href);a.preload='auto';return a}
function start(a){if(a.paused)a.play().catch(()=>{})}
function fade(a,v,ms){cancelAnimationFrame(a.raf);let from=a.volume,t=performance.now()
 function step(now){const k=ms?clamp((now-t)/ms):1;a.volume=clamp(from+(v-from)*k);if(k<1)a.raf=requestAnimationFrame(step);else if(v===0){a.pause();tails.delete(a)}}step(t)}
function mix(time=450,onlyCurrent=false){for(const [key,a] of Object.entries(tracks)){
if(onlyCurrent&&key!==current)continue
const active=key===current&&!hold.size&&!mute&&bg>0&&!document.hidden
if(active)start(a)
else if(a.paused&&a.volume===0)continue
fade(a,active?bg*(performance.now()<duck?.29:1):0,time)}}
function scene(k,time=850){if(k&&!music[k])throw Error('Unknown music '+k)
if(k&&!tracks[k]){let a=tracks[k]=file('music/'+k+'.mp3');a.volume=0;a.loop=true}
current=k||'';mix(time)}
function pause(id='action',ms=240){hold.add(id);mix(ms)}
function resume(id='action',ms=700){hold.delete(id);mix(ms)}
function stopFX(){clearTimeout(restore);duck=0;for(let a of tails){cancelAnimationFrame(a.raf);a.pause()}tails.clear();for(let a of effects)a.pause();effects.clear();mix(300,true)}
function sound(k,gain=1,duckMs=650){
 if(mute||document.hidden||!fx[k]||vol===0)return
 const now=performance.now();if(now-(last[k]??-1000)<(k==='tick'?65:115))return;last[k]=now
 const group=groups.find(g=>g.includes(k))
 for(const old of effects)if(old.cue===k||group?.includes(old.cue))release(old)
 if(effects.size>=4)release(effects.values().next().value)
 const a=file('fx/'+k+'.wav');a.cue=k;a.volume=clamp(vol*gain/Math.sqrt(1+.34*effects.size));a.onended=a.onerror=()=>effects.delete(a);effects.add(a);a.play().catch(()=>effects.delete(a))
 if(duckMs){duck=Math.max(duck,now+duckMs);mix(85,true);clearTimeout(restore);restore=setTimeout(()=>mix(520,true),duck-now+10)}
 return a
}
function silence(v){mute=!!v;if(mute)stopFX();mix(mute?0:320)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopFX();mix(document.hidden?0:450)})
function wake(){if(!document.hidden&&current&&tracks[current]?.paused&&!hold.size&&!mute)mix(380)}
for(let e of ['click','keydown'])document.addEventListener(e,wake,true)
window.NTAAudio={music,fx,get state(){return {current,muted:mute,holds:[...hold],playing:Object.entries(tracks).filter(([,a])=>!a.paused).map(([id,a])=>[id,a.volume,a.currentTime]),effects:[...effects].map(a=>a.cue)}},
scene,pause,resume,sound,stopFX,silence,level(m,e){bg=clamp(m);vol=clamp(e);mix(150)},reset(){stopFX();hold.clear();clearTimeout(restore);duck=0;scene('',0);for(let a of Object.values(tracks))a.currentTime=0}}
})()
