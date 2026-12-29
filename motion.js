function jump(group){
 filter(group)
 $('#work').scrollIntoView()
}
const pile=$('.pile'),profile=$('.profile'),dock=$('nav'),eyes=$('.eyes')
pile.innerHTML=projects.slice(0,3).map(([name,g,,,img],i)=>
 '<button class="glass" style="--i:'+(i-2)+'"><img alt="" src="'+img+'.webp"><span><small>'+groups[g]+'</small><b>'+name+'</b><small>View project</small></span><strong>↗</strong></button>').join('')
pile.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 if(matchMedia('(hover:none)').matches&&!pile.classList.contains('open')){pile.classList.add('open');return}
 show(i)
})
profile.onclick=()=>profile.setAttribute('aria-expanded',profile.getAttribute('aria-expanded')!=='true')
document.addEventListener('pointerdown',e=>{
 if(!pile.contains(e.target))pile.classList.remove('open')
 if(!profile.contains(e.target))profile.setAttribute('aria-expanded','false')
})
const icons=[...dock.children]
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
dock.onpointermove=e=>{
 if(e.pointerType!=='mouse'||reduced.matches)return
 const box=dock.getBoundingClientRect()
 icons.forEach((a,i)=>{
 const distance=Math.abs((e.clientX-box.left)/box.width*4-i-.5)
 const weight=Math.max(0,1-distance/1.65)**2
 a.style.setProperty('--zoom',1+.48*weight)
 a.style.setProperty('--gap',weight*a.offsetWidth*.24+'px')
 })
}
dock.onpointerleave=()=>icons.forEach(a=>a.removeAttribute('style'))
function active(){
 const line=innerHeight*.45
 const current=innerHeight+scrollY>=document.documentElement.scrollHeight-4?'#contact':icons.filter(a=>$(a.hash).getBoundingClientRect().top<=line).at(-1)?.hash
 icons.forEach(a=>a.hash===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',active,{passive:true})
active()
let x=innerWidth*.54,y=innerHeight*.2,tx=x,ty=y,frame=0,gazeX=0,gazeY=3
function follow(){
 const dx=tx-x,dy=ty-y,d=Math.max(1,Math.hypot(dx,dy))
 x+=dx*.17;y+=dy*.17
 if(d>4){gazeX=dx/d*6;gazeY=dy/d*7}
 eyes.style.transform='translate3d('+x+'px,'+y+'px,0)'
 eyes.style.setProperty('--dx',gazeX+'px')
 eyes.style.setProperty('--dy',gazeY+'px')
 frame=d>1?requestAnimationFrame(follow):0
}
follow()
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduced.matches)return
 tx=Math.max(4,Math.min(innerWidth-62,e.clientX+25))
 ty=Math.max(4,Math.min(innerHeight-42,e.clientY-48))
 if(!frame)frame=requestAnimationFrame(follow)
})
