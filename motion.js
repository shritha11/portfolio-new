const sky=$('.sky'), hero=$('.hero')
const cloud='<svg class="horizon" viewBox="0 0 1440 500" preserveAspectRatio="none"><path fill="#fffdf7" d="M0 25Q143 -10 185 125Q310 88 322 222Q424 197 461 290Q503 268 552 323Q701 257 807 344Q831 278 925 292Q962 201 1074 215Q1083 108 1180 134Q1210 18 1330 73Q1381 4 1440 23V500H0Z"/></svg>'
sky.innerHTML=cloud.replace('horizon','horizon far')+cloud
;[[8,31,36],[26,21,21],[72,22,38],[91,37,48],[20,53,30],[79,52,24],[39,15,16],[15,20,14],[87,19,15]].forEach(([x,y,size],i)=>{
 sky.insertAdjacentHTML('beforeend','<span class="spark" style="left:'+x+'%;top:'+y+'%;font-size:'+size+'px;animation-delay:-'+i*.45+'s">✦</span>')
})
new ResizeObserver(()=>sky.style.height=hero.offsetTop+hero.offsetHeight+$('.deck').offsetHeight*.6+'px').observe(document.body)
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
if(motion.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('seen');observer.unobserve(entry.target)}
 }))
 document.querySelectorAll('section,.experience,footer>a').forEach(node=>{node.classList.add('enter');observer.observe(node)})
 hero.onpointermove=e=>{
 if(e.pointerType!=='mouse')return
 hero.style.setProperty('--x',(e.clientX/innerWidth-.5)*40+'px')
 hero.style.setProperty('--y',(e.clientY/innerHeight-.5)*32+'px')
 }
 document.querySelectorAll('.card').forEach(card=>{
 card.onpointermove=e=>{
 if(e.pointerType!=='mouse')return
 const r=card.getBoundingClientRect()
 card.style.setProperty('--rx',(0.5-(e.clientY-r.top)/r.height)*19+'deg')
 card.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*19+'deg')
 }
 })
}
