function jump(group){
 filter(group)
 $('#work').scrollIntoView()
}
const pile=$('.pile'),profile=$('.profile'),dock=$('nav'),eyes=$('.eyes')
pile.innerHTML=projects.slice(0,3).map(([name,g,,,img],i)=>
 '<button class="glass" style="--i:'+(i-2)+'"><img alt="" src="'+img+'.webp"><span><small>'+groups[g]+'</small><b>'+name+'</b><small>View project</small></span><strong>↗</strong></button>').join('')
pile.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 if(matchMedia('(hover:none)').matches&&!pile.classList.contains('open')){pile.classList.add('open');return}
 filter(0);show(i)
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
let x=innerWidth*.73,y=innerHeight*.2,tx=x,ty=y,frame=0,gazeX=0,gazeY=3
function follow(){
 const dx=tx-x,dy=ty-y,d=Math.max(1,Math.hypot(dx,dy))
 x+=dx*.17;y+=dy*.17
 if(d>4){gazeX=dx/d*6;gazeY=dy/d*7}
 eyes.style.transform='translate3d('+x+'px,'+y+'px,0)'
 eyes.style.setProperty('--dx',gazeX+'px')
 eyes.style.setProperty('--dy',gazeY+'px')
 if(bubble.classList.contains("visible"))placeThought()
 frame=d>1?requestAnimationFrame(follow):0
}
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduced.matches)return
 tx=Math.max(4,Math.min(innerWidth-62,e.clientX+25))
 ty=Math.max(4,Math.min(innerHeight-42,e.clientY-48))
 if(!frame)frame=requestAnimationFrame(follow)
})

// One thought per visit, after the visitor has settled into a section.
const thoughts=new Map([
 [$('.land'),'okay, the view kinda eats'],
 [$('#about'),'we’re in the lore now'],
 [$("#toolbox"),"try searching for AI"],
 [$("#services"),"pick a side quest"],
 [$('#work'),'ooh, which one caught your eye?'],
 [$('#experience'),'the character development arc'],
 [$('#contact'),'so… are we drafting that email?']
])
const bubble=document.createElement('output')
eyes.append(bubble)
function placeThought(){
 const width=bubble.offsetWidth
 bubble.style.setProperty('--offset',Math.max(10-x,Math.min(28-width/2,innerWidth-x-width-10))+'px')
 bubble.classList.toggle('low',y<74)
}
let section,waitTimer,hideTimer
function watchSection(){
 const next=document.hidden||$('dialog[open]')||$('#intro:not([hidden])')||!eyes.offsetWidth?null:
 [...thoughts.keys()].find(el=>{
  const rect=el.getBoundingClientRect()
  return rect.top<=innerHeight*.5&&rect.bottom>innerHeight*.5
 })
 if(section===next)return
 section=next
 clearTimeout(waitTimer)
 clearTimeout(hideTimer)
 bubble.classList.remove('visible')
 if(next)waitTimer=setTimeout(()=>say(thoughts.get(next)),12000)
}
addEventListener('scroll',watchSection,{passive:true})
addEventListener('resize',watchSection)
document.addEventListener('visibilitychange',watchSection)
new MutationObserver(watchSection).observe(document.body,{childList:true,attributes:true,attributeFilter:['open'],subtree:true})
watchSection()
follow()
const [month,day]=dock.querySelectorAll('text')
const today=new Date()
month.textContent=today.toLocaleString('en-US',{month:'short'}).toUpperCase()
day.textContent=today.getDate()
function say(text){
 if(!eyes.offsetWidth||$('dialog[open]')||$('#intro:not([hidden])'))return
 clearTimeout(hideTimer)
 bubble.textContent=text
 placeThought()
 bubble.classList.add('visible')
 hideTimer=setTimeout(()=>bubble.classList.remove('visible'),4300)
}
let hint
dock.addEventListener('pointerenter',()=>hint=setTimeout(()=>say('tiny dock, big main character energy'),900),{once:true})
dock.addEventListener('pointerleave',()=>clearTimeout(hint))
$('.filters').addEventListener('click',e=>{
 const i=[...$('.filters').children].indexOf(e.target)
 if(i>=0)say(['the whole collection','it runs on my machine :)','let’s zoom in on the details','poster era unlocked'][i])
})
$('footer a[href="#top"]').addEventListener('click',()=>setTimeout(()=>{if(scrollY<10)say('round two? i’m in.')},1600))
const skills=$('#skills'),searchBox=$('#skills input'),apps=$('#apps'),detail=$('#detail')
const toolkit=[
 ['React JS','react','Reusable interface components'],
 ['JavaScript','javascript','Browser interactions and animations'],
 ['HTML','html5','Semantic page structure'],
 ['CSS','css3','Responsive layouts and motion'],
 ['Figma','figma','UI/UX design and prototyping'],
 ['Canva','canva','Posters and social graphics'],
 ['Flutter','flutter','Cross-platform mobile interfaces'],
 ['Dart','dart','Application logic for Flutter'],
 ['Node JS','nodejs','Server-side JavaScript'],
 ['Express JS','express','API routes and middleware'],
 ['LLMs','Aa','Large language models for AI applications'],
 ['RAG','⌕','Retrieval-augmented generation'],
 ['LangGraph','⎇','Graph-based AI workflows'],
 ['LangChain','⛓','Connecting language models and tools'],
 ['Graphic Design','✎','Visual identities, posters and typography'],
 ['MySQL','mysql','Relational database design and queries'],
 ['PostgreSQL','postgresql','Advanced SQL and database management'],
 ['Python','python','Backend services, scripting and AI tools'],
 ['Git','git','Version control and collaborative workflows'],
 ['GitHub','github','Repository hosting, reviews and Actions'],
 ['FastAPI','fastapi','High-performance Python APIs']
]
function renderSkills(){
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
 apps.replaceChildren()
 toolkit.forEach(([name,icon,info])=>{
  if(!norm(name+info).includes(norm(searchBox.value)))return
  const app=document.createElement('button')
  app.innerHTML='<i aria-hidden="true">'+(/^[a-z0-9]+$/.test(icon)?'<img alt="" src="icons/'+icon+'.svg">':icon)+'</i>'+name
  app.onclick=()=>{
   apps.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false')
   app.setAttribute('aria-pressed','true')
   detail.textContent=name+' · '+info
  }
  apps.append(app)
 })
 detail.textContent=apps.children.length?'Select a skill to explore':'No matches. Try “design” or “AI”.'
}
const restore=$('#launch'),[closePad,minPad,zoomPad]=skills.querySelectorAll('.lights button')
function minimize(){
 if(skills.hidden)return
 skills.hidden=true
 restore.hidden=false
 if(skills.contains(document.activeElement))restore.focus({preventScroll:true})
}
function openPad(){
 restore.hidden=true
 skills.hidden=false
 skills.scrollIntoView({block:'center'})
 searchBox.focus({preventScroll:true})
 searchBox.select()
}
restore.onclick=openPad
closePad.onclick=minPad.onclick=minimize
zoomPad.onclick=()=>{
 zoomPad.setAttribute('aria-pressed',skills.classList.toggle('zoomed'))
 skills.scrollIntoView({block:'center'})
}
renderSkills()
searchBox.oninput=renderSkills
searchBox.onkeydown=e=>{
 if(e.key==='Enter')apps.firstElementChild?.click()
 if(e.key==='ArrowDown'){e.preventDefault();apps.firstElementChild?.focus()}
}
document.addEventListener('click',e=>{
 if(skills.contains(e.target)||restore.contains(e.target)||e.target.closest("#system"))return
 const r=skills.getBoundingClientRect()
 if(r.top<innerHeight&&r.bottom>0)minimize()
})
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||$('#intro:not([hidden])'))return
 if(e.key==='Escape'&&skills.contains(document.activeElement)){e.preventDefault();minimize()}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault()
  openPad()
 }
})
// Touch visitors can inspect a preview before following the link.
const services=$('#services')
services.addEventListener('click',e=>{
 const row=e.target.closest('button')
 if(!row||!matchMedia('(hover:none)').matches||!e.detail)return
 if(!row.classList.contains('peek')){
  e.stopPropagation()
  services.querySelector('.peek')?.classList.remove('peek')
  row.classList.add('peek')
 }else row.classList.remove('peek')
},true)
document.addEventListener('pointerdown',e=>{
 if(!services.contains(e.target))services.querySelector('.peek')?.classList.remove('peek')
})

// The whole page shares one backdrop. Interpolate between section centres
// so changing a project filter or resizing the window cannot expose a seam.
const scenery=$('.universe'),menu=$('#system details')
const stops=[
 [$('.land'),0,.12],[$('#about'),.34,.88],[$('#toolbox'),1,.32],
 [$('#services'),1,.83],[$('#work'),.7,.92],[$('#experience'),.86,.84],[$('footer'),1,.43]
]
const places=[...menu.querySelectorAll('a')]
let pending=false
function paintSky(){
 pending=false
 const focus=innerHeight*.5
 const bounds=stops.map(([el])=>el.getBoundingClientRect())
 const centres=bounds.map(b=>b.top+b.height/2)
 centres[0]=focus-scrollY
 centres[6]=Math.max(centres[5]+1,bounds[6].bottom-focus)
 let next=centres.findIndex(c=>c>=focus)
 if(next<0)next=6
 const prev=Math.max(0,next-1)
 const t=Math.max(0,Math.min(1,(focus-centres[prev])/(centres[next]-centres[prev]||1)))
 const ease=t*t*(3-2*t)
 const blend=i=>stops[prev][i]+(stops[next][i]-stops[prev][i])*ease
 const phase=reduced.matches?0:Math.sin(scrollY/Math.max(innerHeight,500)*1.25)
 scenery.style.setProperty('--drift',phase*4+'vh')
 scenery.style.setProperty('--tide',-phase*3+'vh')
 scenery.style.setProperty('--mix',blend(1))
 scenery.style.setProperty('--shade',blend(2))
 // Use edge distances so the dot canvas persists across long project lists.
 const radius=Math.min(240,focus*.55,bounds[1].height*.35,bounds[5].height*.35)
 const fade=distance=>{
  const p=Math.min(1,Math.max(0,.5+distance/(2*radius)))
  return p*p*(3-2*p)
 }
 const inside=(first,last=first)=>fade(Math.min(focus-bounds[first].top,bounds[last].bottom-focus))
 const dots=inside(3,4)
 const grid=inside(1)
 // Keep an opaque grid behind the dots during their shared transition.
 const experience=fade(bounds[5].bottom-focus)*fade(focus-bounds[5].top+2*radius)
 scenery.style.setProperty('--grid',Math.max(grid,experience))
 scenery.style.setProperty('--dots',dots)
 scenery.style.setProperty('--paper-shift',phase*2+'vh')
 const idx=innerHeight+scrollY>=document.documentElement.scrollHeight-3?6:bounds.findLastIndex(b=>b.top<=focus)
 const label=places[Math.max(0,idx)].textContent
 if($('#locationName').textContent!==label)$('#locationName').textContent=label
}
function scheduleSky(){
 if(!pending){pending=true;requestAnimationFrame(paintSky)}
}
addEventListener('scroll',scheduleSky,{passive:true})
addEventListener('resize',scheduleSky)
reduced.addEventListener('change',scheduleSky)
new ResizeObserver(scheduleSky).observe(document.body)
paintSky()
document.addEventListener('click',e=>{
 if(e.target.closest('a[href="#toolbox"]')){skills.hidden=false;restore.hidden=true}
 if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false})
function clock(){ $('#system time').textContent=new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }
clock()
setInterval(clock,15000)

// Desktop details
for(let i=0;i<18;i++){
 const petal=document.createElement('i')
 petal.style.cssText='--left:'+((i*37)%109-13)+'%;--size:'+(8+i%6*2)+'px;--duration:'+(11+i%7)+'s;--start:-'+(i*.93)+'s'
 $('.breeze').append(petal)
}
const kitten=$('#kitten')
kitten.onclick=()=>{
 kitten.querySelector('span').textContent='purrr…';playCat.hidden=false
 if(reduced.matches)return
 kitten.animate([{transform:'scale(1)'},{transform:'scale(1.08,.94)'},{transform:'scale(.97,1.08)'},{transform:'none'}],{duration:500})
 for(let i=-1;i<=1;i++){
  const heart=document.createElement('i')
  heart.className='heart'
  heart.textContent='♥'
  kitten.append(heart)
  heart.animate([{transform:'scale(0)'},{transform:'translate('+i*45+'px,-55px)',opacity:1},{transform:'translate('+i*78+'px,-105px) rotate('+i*25+'deg)',opacity:0}],{duration:970,delay:100*Math.abs(i),fill:'both'}).onfinish=()=>heart.remove()
 }
}
kitten.onpointermove=e=>{
 if(reduced.matches)return
 const box=kitten.getBoundingClientRect()
 $('.pupils').style.transform='translate('+((e.clientX-box.left)/box.width-.5)*16+'px,'+((e.clientY-box.top)/box.height-.5)*14+'px)'
}
kitten.onpointerleave=()=>$('.pupils').style.transform=''
const entrances=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  entrances.unobserve(target)
  if(reduced.matches)continue
  const group=target.matches('.notes,.folders,.deck,#apps')?[...target.children]:[target]
  group.forEach((el,i)=>{
   const side=i%2?-1:1
   const from=el.matches('.folders button,.card')?'translate('+side*65+'px,90px) rotate('+side*14+'deg) scale(.8)':
    el.matches('.notes a')?'translateY(-80px) rotate(-14deg)':el.matches('#apps button')?'scale(.25) translateY(80px)':
    el.matches('.experience')?'translateX(-65px)':'translateY(44px)'
   el.animate([{opacity:0,transform:from},{opacity:1,transform:'none'}],{duration:el.matches('#apps button')?475:780,delay:i*(group.length>5?32:125),fill:'backwards',easing:'cubic-bezier(.18,.84,.27,1.09)'})
  })
 }
},{rootMargin:'0px 0px -6% 0px'})
document.querySelectorAll('.story,#kitten,.notes,#apps,.folders,.deck,.experience,section>h2,.flight,#contact>a').forEach(el=>entrances.observe(el))

// Draw on a temporary transparent layer over any section (skipped when the button is absent).
const sketch=$('#sketch'),pens=$('#pens'),draw=$('#draw')
if(draw){
const brushes=[...pens.children].slice(0,3)
let stroke=null
function setDrawing(on){
 document.body.classList.toggle('drawing',on)
 draw.setAttribute('aria-pressed',on)
 pens.hidden=!on
 stroke=null
}
draw.onclick=()=>setDrawing(pens.hidden)
brushes.forEach(b=>b.onclick=()=>brushes.forEach(c=>c.setAttribute('aria-pressed',c===b)))
function undoStroke(){sketch.lastElementChild?.remove()}
pens.children[3].onclick=undoStroke
pens.children[4].onclick=()=>sketch.replaceChildren()
pens.children[5].onclick=()=>setDrawing(false)
sketch.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 sketch.setPointerCapture(e.pointerId)
 stroke=document.createElementNS(sketch.namespaceURI,'polyline')
 stroke.setAttribute('fill','none')
 stroke.setAttribute('stroke',getComputedStyle($('#pens [aria-pressed=true]')).backgroundColor)
 stroke.setAttribute('stroke-width','4')
 stroke.setAttribute('stroke-linejoin','round')
 stroke.setAttribute('stroke-linecap','round')
 sketch.append(stroke)
 sketch.onpointermove(e)
}
sketch.onpointermove=e=>{
 if(!stroke||!e.isPrimary)return
 const point=sketch.createSVGPoint();point.x=e.clientX;point.y=e.clientY;stroke.points.appendItem(point)
}
sketch.onlostpointercapture=()=>stroke=null
addEventListener('keydown',e=>{
 if(pens.hidden)return
 if(e.key==='Escape')setDrawing(false)
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undoStroke()}
})
}
// Keep notes inside the paper area. A tap still follows the project link.
const notes=[...document.querySelectorAll('.notes a')]
let layer=1
notes.forEach(note=>{
 let start,dragged=false
 note.draggable=false
 note.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  dragged=false
  const r=note.getBoundingClientRect(),area=$('.notes').getBoundingClientRect()
  start={x:e.clientX,y:e.clientY,r,area,left:parseFloat(note.style.getPropertyValue('--x'))||0,top:parseFloat(note.style.getPropertyValue('--y'))||0}
  note.setPointerCapture(e.pointerId)
 }
 note.onpointermove=e=>{
  if(!start||!e.isPrimary)return
  const dx=e.clientX-start.x,dy=e.clientY-start.y
  if(!dragged&&Math.hypot(dx,dy)<6)return
  if(!dragged)note.style.zIndex=++layer
  dragged=true
  note.classList.add('held')
  const {r,area,left,top}=start
  note.style.setProperty('--x',left+Math.max(10-r.left,Math.min(innerWidth-r.right-10,dx))+'px')
  note.style.setProperty('--y',top+Math.max(area.top-r.top-12,Math.min(area.bottom-r.bottom+65,dy))+'px')
 }
 note.onlostpointercapture=()=>{start=null;note.classList.remove('held')}
 note.addEventListener('click',e=>{
  if(dragged&&e.detail){e.stopImmediatePropagation();e.preventDefault()}
 },true)
})
function tidy(){
 notes.forEach(note=>{
  const from=getComputedStyle(note).translate
  note.removeAttribute('style')
  if(!reduced.matches)note.animate([{translate:from},{translate:'0px 0px'}],{duration:440,easing:'cubic-bezier(.2,.8,.3,1.18)'})
 })
}
$('#tidy').onclick=tidy
addEventListener('resize',tidy)

// Quick Look follows the selected category.
function projectOrder(){
 return projects.map((_,i)=>i).filter(i=>!category||projects[i][1]===category)
}
function stepProject(dir){
 const ids=projectOrder()
 show(ids[(ids.indexOf(currentProject)+dir+ids.length)%ids.length])
 if(!reduced.matches)$('article').animate([{opacity:.1,translate:dir*28+'px 0'},{opacity:1,translate:'0 0'}],{duration:240})
}
$('.pager button').onclick=()=>stepProject(-1)
$('.pager button:last-child').onclick=()=>stepProject(1)
$('dialog').onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();stepProject(e.key==='ArrowRight'?1:-1)}
}
let swipe
$('article').ontouchstart=e=>swipe=e.touches[0]
$('article').ontouchend=e=>{
 if(!swipe)return
 const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY
 if(Math.abs(dx)>Math.max(55,Math.abs(dy)*1.5))stepProject(dx<0?1:-1)
 swipe=null
}

// A tiny game unlocked by petting the laptop cat.
const playCat=$('#playCat'),game=document.createElement('dialog')
game.id='catchGame'
game.setAttribute('aria-label','Catch five fish')
game.innerHTML='<button aria-label="Close game">×</button><strong>Catch five fish</strong><output aria-live="polite"></output><div class="pond"><button aria-label="Catch fish"><svg viewBox="0 0 80 54" fill="#f3c0db" stroke="#19183f" stroke-width="3" stroke-linejoin="round"><path d="M22 27L4 10V44L22 27Q50 -11 77 27Q50 65 22 27Z"/><circle fill="#19183f" cx="59" cy="24" r="2"/><path d="M48 13Q36 27 48 41" fill="none"/></svg></button></div><button class="again" hidden>Play again</button>'
document.body.append(game)
const fish=$('.pond button'),score=$('#catchGame output')
let catches,started
function floatFish(){
 fish.getAnimations().forEach(a=>a.cancel())
 fish.style.left=[8,64,20,69,35][catches]+'%'
 fish.style.top=[36,10,62,56,16][catches]+'%'
 fish.style.scale=catches%2?'-1 1':'1'
 if(!reduced.matches)fish.animate([{translate:'0 -12px'},{translate:'10px 12px'}],{duration:950-catches*115,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})
}
function newGame(){
 catches=0
 started=performance.now()
 score.textContent='0 / 5'
 $('.again').hidden=true
 fish.hidden=false
 floatFish()
 fish.focus()
}
playCat.onclick=()=>{game.showModal();newGame()}
$('#catchGame button').onclick=()=>game.close()
$('.again').onclick=newGame
fish.onclick=()=>{
 catches++
 score.textContent=catches+' / 5'
 if(catches<5)return floatFish()
 fish.hidden=true
 const seconds=((performance.now()-started)/1000).toFixed(1)
 score.textContent='5 / 5 in '+seconds+'s'
 $('.again').hidden=false
 $('.again').focus()
 kitten.querySelector('span').textContent='well fed ♥'
}
game.onclose=()=>fish.getAnimations().forEach(a=>a.cancel())

// 2026 snapshot supplied by Shritha. Each row lists Sunday-based week
// indices by GitHub intensity level, without inferring contribution counts.
const activityRows=[
 [[19,22,24,29,33,37,40,43,50,52],[23,26,27,36],[],[30]],
 [[23,25,26,28,29,33,36,37,40,42,49],[21,22,27,30,43],[32]],
 [[8,15,16,17,21,24,26,28,32,35,36,37,43,47,48,51],[22,23,25,30,40,52]],
 [[10,18,20,26,27,29,30,33,38,42,48,50],[17,21,22,24,28],[],[25,52]],
 [[16,17,18,22,24,26,27,29,32,35,38,48,49,50],[23],[],[25]],
 [[18,21,22,23,26,28,32,38,39,40,41,46,48,50],[24,25,27,35]],
 [[11,15,19,21,26,28,29,30,31,32,36,37,38,40,45,51],[27],[22,35],[25]]
]
const year=$('.year'),days=[],readout=$('.gh-key output')
const levels=['No contributions','Low activity','Moderate activity','High activity','Peak activity']
function axis(label,col,row){
 const tag=document.createElement('span')
 tag.textContent=label
 tag.style.gridArea=row+' / '+col
 year.append(tag)
}
;['Mon','Wed','Fri'].forEach((name,i)=>axis(name,1,3+i*2))
for(let i=0;i<365;i++){
 const date=new Date(2026,0,i+1),weekday=date.getDay(),week=Math.floor((i+4)/7)
 const level=activityRows[weekday].findIndex(set=>set.includes(week))+1
 const month=date.toLocaleString('en',{month:'short'})
 if(date.getDate()===1)axis(month,2+Math.ceil((i+4)/7)-(i===0?1:0),1)
 const cell=document.createElement('button')
 const label=month+' '+date.getDate()+' · '+levels[level]
 cell.setAttribute('aria-label',label)
 cell.style.gridArea=(weekday+2)+' / '+(week+2)
 cell.dataset.level=level
 cell.tabIndex=i===0?0:-1
 cell.onpointerenter=cell.onfocus=cell.onclick=()=>{
  year.querySelector('[data-active]')?.removeAttribute('data-active')
  cell.dataset.active=''
  readout.textContent=label
 }
 cell.onkeydown=e=>{
  const move={ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}[e.key]
  if(!move)return
  e.preventDefault()
  days[i+move]?.focus()
 }
 cell.onfocusin=()=>{year.querySelector('[tabindex="0"]').tabIndex=-1;cell.tabIndex=0}
 year.append(cell)
 days.push(cell)
}
const revealCalendar=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return
 revealCalendar.disconnect()
 if(!reduced.matches)days.forEach((cell,i)=>{
  if(cell.dataset.level!=='0')cell.animate([{opacity:0,scale:.3},{opacity:1,scale:1}],{duration:380,delay:i*2.6,fill:'backwards'})
 })
})
revealCalendar.observe(year)
// A range keeps the whole paragraph readable to assistive tech and reserves its layout.
function typeAbout(paragraph) {
  if (!window.CSS?.highlights || !window.IntersectionObserver ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const key = 'shritha-intro-read'
  try { if (sessionStorage.getItem(key)) return } catch {}
  const text = paragraph.firstChild
  if (!text || text.nodeType !== Node.TEXT_NODE) return
  const range = document.createRange()
  range.selectNodeContents(text)
  CSS.highlights.set('remaining', new Highlight(range))
  let frame
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    observer.disconnect()
    try { sessionStorage.setItem(key, 'yes') } catch {}
    const start = performance.now()
    function reveal(time) {
      const length = Math.max(0, Math.floor((time - start) / 16))
      if (length >= text.length) return CSS.highlights.delete('remaining')
      range.setStart(text, length)
      frame = requestAnimationFrame(reveal)
    }
    frame = requestAnimationFrame(reveal)
  }, { threshold: 0.2 })
  observer.observe(paragraph)
  return () => {
    observer.disconnect()
    cancelAnimationFrame(frame)
    CSS.highlights.delete('remaining')
  }
}
typeAbout(document.querySelector('.story p'))
