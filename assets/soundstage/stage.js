(()=>{const A=window.NTAAudio,root=new URL('scenes/',document.currentScript.src)
const frames=[[481,203,207,320],[779,203,207,320],[1076,203,205,320]]
const times=[80,560,1040,1510,2030,2530,3060]
function walk(el,land,finish){
 let timers=[],stopped=false
 const later=(t,f)=>timers.push(setTimeout(f,t))
 const zoom=el.animate([{transform:'scale(1)'},{transform:'scale(1.24)',offset:.52},{transform:'scale(1.67)',filter:'brightness(.25)'}],{duration:2680,fill:'forwards',easing:'ease-in-out'})
 el.style.transformOrigin='54% 40%'
 A.pause('stairs',550)
 times.forEach((t,i)=>later(t,()=>{A.sound('step'+(1+i%4),.63,0)
 if(i===2)A.sound('creak',.19,0)
 if(i===5){land.style.visibility='visible';land.animate([{opacity:0,transform:'scale(1.02) translateY(2%)'},{opacity:1,transform:'none'}],{duration:830,fill:'both'});}
 }))
 function end(){if(stopped)return;stopped=true;timers.forEach(clearTimeout);zoom.cancel();el.style.visibility='hidden';land.getAnimations().forEach(a=>a.finish());land.style.visibility='visible';A.resume('stairs',950);A.sound('wing',.32,0);finish?.(frames)}
 later(3450,end)
 return {skip:end,cancel(){if(stopped)return;stopped=true;timers.forEach(clearTimeout);zoom.cancel();A.resume('stairs',300)}}
}
function finale(){A.scene('merry',420);A.sound('firework',.19,0)}
window.NTAStage={walk,frames,times,finale,root}
})()
