const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const sizes=['R16','R17','R18','R19–20','R21–22'], prices=[9000,10000,11500,13500,16000]
const finishes=['Тёмный графит сатин','Чёрный глянец','Матовая бронза','Алмазная проточка','Кэнди-лак']
const colors=['#717783','#202127','#b38151','#e5e8ec','#b82b1d']
const services=[
 ['paintbrush','Порошковая покраска','Комплект из четырёх дисков. Выберите диаметр и финиш, чтобы узнать базовую стоимость.','от 9 000 ₽'],
 ['focus','Алмазная проточка','Обрабатываем лицевую часть на станке с ЧПУ. Тонкие линии резца подчёркивают рисунок спиц.','По оценке'],
 ['wrench','Сварка и правка','Проверяем диск на биение и трещины. После осмотра согласуем правку геометрии и аргонную сварку.','По оценке'],
 ['disc-3','Комплекс «Под ключ»','Покраска, шиномонтаж и бесплатные подменные колёса на время работ.','По оценке']]
$('.services').innerHTML=services.map(([icon,name,desc,price])=>`<article><i data-lucide="${icon}"></i><h3>${name}</h3><p>${desc}</p><a href="#calc"><b>${price}</b><span>Выбрать <i data-lucide="arrow-up-right"></i></span></a></article>`).join('')
let size=2,finish=0,updateMetal=()=>{}
const extra=all('#extras input')
function update(){
 const price='от '+prices[size].toLocaleString('ru-RU')+' ₽'
 all('.price').forEach(e=>e.textContent=price)
 all('.sizes').forEach(e=>[...e.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===size)))
 all('#finishes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===finish))
 $('#paint').textContent=finishes[finish]
 $('#coat').selectedIndex=finish
 const plus=extra.filter(e=>e.checked).map(e=>e.value)
 if(finish>2)plus.unshift(finishes[finish])
 const summary=sizes[size]+' · '+finishes[finish]+'\nПокраска 4 дисков '+price+(plus.length?'\nОтдельный расчёт — '+plus.join(', '):'')
 all('.summary').forEach(e=>e.textContent=summary)
 $('#draft').hidden=true
 $('#car').style.setProperty('--metal',colors[finish])
 updateMetal()
}
all('.sizes').forEach(e=>sizes.forEach((v,i)=>{
 let b=document.createElement('button');b.textContent=v;b.onclick=()=>{size=i;update()};e.append(b)
}))
finishes.slice(0,4).forEach((v,i)=>{
 let b=document.createElement('button');b.title=v;b.setAttribute('aria-label',v)
 b.style.background='linear-gradient(145deg,#000,'+colors[i]+' 35%,'+['#b0b5bc','#555','#edc894','#fff'][i]+' 47%,'+colors[i]+' 54%,#090909)'
 b.onclick=()=>{finish=i;update()};$('#finishes').append(b)
})
$('#coat').onchange=e=>{finish=e.target.selectedIndex;update()}
extra.forEach(e=>e.onchange=update)
all('.services a').forEach((a,i)=>a.onclick=()=>{
 extra.forEach((e,j)=>e.checked=i===2?j!==1:i===3&&j===1)
 finish=i===1?3:0;update()
})
$('#fix').onclick=()=>{extra.forEach(e=>e.checked=false);update()}
const form=$('form')
form.oninput=()=>{$('#draft').hidden=true;form.elements.phone.setCustomValidity('')}
form.onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(form),tel=f.get('phone')
 if(!/^\d{10,11}$/.test(tel.replace(/\D/g,''))){form.elements.phone.setCustomValidity('Проверьте номер телефона');form.reportValidity();return}
 $('textarea').value=['Здравствуйте! Хочу уточнить стоимость и записаться.',f.get('client'),tel,f.get('car'),$('form .summary').textContent].join('\n')
 $('#draft').hidden=false;$('#copy').textContent='Скопировать заявку';$('#draft').scrollIntoView({block:'nearest'})
}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('textarea').value);$('#copy').textContent='Скопировано ✓'}
 catch{$('textarea').select();$('#copy').textContent='Выделено — скопируйте текст'}
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
$('.compare input').oninput=e=>$('.compare').style.setProperty('--pos',e.target.value+'%')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function wheel(id,worn=false){
 const metal=worn?'#706c63':id==='clean'?'#d6dbe1':'var(--metal)'
 return `<defs>
 <linearGradient id="m${id}" x2=".7" y2="1"><stop stop-color="#fff"/><stop offset=".14" stop-color="${metal}"/><stop offset=".38" stop-color="#22252a"/><stop offset=".54" stop-color="${metal}"/><stop offset=".69" stop-color="#fafafa"/><stop offset=".76" stop-color="${metal}"/><stop offset="1" stop-color="#16171c"/></linearGradient>
 <radialGradient id="t${id}"><stop offset=".74" stop-color="#000"/><stop offset=".82" stop-color="#191a1d"/><stop offset=".93" stop-color="#0b0c10"/><stop offset="1"/></radialGradient></defs>
 <circle r="100" fill="url(#t${id})"/><circle r="81" stroke="url(#m${id})" stroke-width="4" fill="#08090b"/>
 <circle r="62" fill="url(#m${id})" opacity=".42"/>${repeat(48,i=>`<circle r="1.6" fill="#080808" cy="${49+i%3*4}" transform="rotate(${7.5*i})"/>`)}
 <rect x="36" y="-31" width="30" height="62" rx="10" fill="#ff4c0b"/>
 <g class="spin">${repeat(10,i=>`<g transform="rotate(${i*36})"><path d="M-7 -14 -9 -49 -21 -78 -12 -79 0 -53 10 -79 17 -78 5 -44 7 -14Z" fill="${metal}" stroke="#101116" stroke-width="3"/><path d="M-5 -14 -6 -46 -18 -78 -14 -79 0 -51 12 -79 15 -78 2 -44 4 -14Z" fill="url(#m${id})" opacity=".8"/></g>`).replaceAll('</g>','</g>')}
 <circle r="22" fill="#16181c" stroke="url(#m${id})" stroke-width="3"/>${repeat(5,i=>`<circle cy="15" r="3.2" transform="rotate(${72*i})" stroke="#999" fill="black"/>`)}<circle r="8" fill="url(#m${id})"/></g>
 ${worn?repeat(210,i=>`<path transform="rotate(${i*137})" d="M0 ${i%3?80:22+i%57}l${i%9} -${i%5}" stroke="${i%2?'#ddd3bd':'#6d4833'}" stroke-width="${i%4}" opacity=".8"/>`):''}`
}
;['before','after'].forEach((id,i)=>$('#'+id).innerHTML='<svg viewBox="-108 -108 216 216"><g '+(i?'':'style="filter:grayscale(.75) brightness(.7)"')+'>'+wheel(i?'clean':'dirty',!i)+'</g></svg>')
const car=$('#car')
car.innerHTML=`<svg viewBox="0 0 1000 475" xmlns="http://www.w3.org/2000/svg">
<defs>
${Object.entries({
 body:['#11141a','#90959d','#343944','#16191f','#4c515d','#191c22','#08090c','#292c31','#040506'],
 hood:['#d1d6e1','#4e5662','#1e2127','#101216','#393e47','#15181e'],
 window:['#6b737e','#2c3038','#101317','#060709'],
 edge:['#ff5922','#712510','#282931','#090a0c','#30343a','#101217','#050508'],
 lamp:['#85939e','#17191c','#000'],
 side:['#bdbfc4','#3a3f46','#0a0b0e','#282a30','#040405'],
}).map(([id,c])=>`<linearGradient id="${id}" x1="0" y1="0" x2="${id==='hood'?'.25':'0'}" y2="1">${c.map((v,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`).join('')}
<filter id="blur" x="-100%" y="-200%" width="300%" height="500%"><feGaussianBlur stdDeviation="9"/></filter>
<pattern id="mesh" width="7" height="5" patternUnits="userSpaceOnUse"><path d="M0 0L3.5 4 7 0" stroke="#292b31" fill="none"/></pattern>
</defs>
<ellipse cx="502" cy="379" rx="465" ry="55" transform="rotate(-5 502 379)" filter="url(#blur)"/>
<path d="M74 382L946 291 901 343 463 435 87 407Z"/>
<g id="shell">
<path fill="url(#body)" stroke="#101115" stroke-width="3" d="M37 384L44 361 38 308Q28 284 59 255Q80 204 161 191L292 159Q397 81 486 61Q573 41 675 57Q744 66 824 112L947 134 964 165 949 272 921 304 822 324 558 394 358 424 69 405Z"/>
<path fill="url(#window)" stroke="#11141b" stroke-width="5" d="M295 165Q411 76 500 67Q567 57 623 67Q571 97 494 174Z"/>
<path fill="#090a0d" d="M521 174Q605 82 648 70Q713 62 807 128L734 155Z"/>
<path fill="url(#window)" d="M546 163Q606 91 648 79L680 78 710 144Z"/>
<path fill="#17181b" d="M692 80Q740 91 789 126L722 142Z"/>
<path fill="none" stroke="#ffc29a" stroke-width="2" d="M517 57Q661 33 773 87L829 115 942 134"/>
<path fill="none" stroke="#737780" stroke-width="3" d="M292 159Q414 75 496 61Q558 53 628 64Q586 79 510 169"/>
<path fill="url(#hood)" d="M47 270Q79 200 180 192L292 157 497 171Q414 185 386 203L324 254 204 282Z"/>
<path fill="#14171c" d="M97 229L273 174 196 207ZM210 263L368 192 402 191 302 231Z"/>
<path fill="none" stroke="#9ca5b1" opacity=".75" stroke-width="2" d="M47 258Q84 196 176 192L292 158M200 272Q348 224 387 199Q449 144 522 174"/>
<path fill="url(#edge)" d="M514 182L793 131Q888 112 951 144L960 171 932 295 817 321 553 390 483 210Z"/>
<path fill="url(#side)" d="M551 206L791 148 748 198 661 310 566 357Z"/>
<path fill="#050608" d="M581 349Q678 265 734 212L798 175 738 304Z"/>
<path fill="url(#edge)" d="M583 361L750 288 795 181 819 178 811 308Z"/>
<path fill="none" stroke="#090a0c" stroke-width="3" d="M576 176L590 347 725 304 758 156"/>
<path fill="#07090c" d="M547 382L821 308 817 325 553 399Z"/>
<path fill="none" stroke="#ff6a28" stroke-width="3" d="M550 393L823 322M603 189L796 146 888 133"/>
<path d="M681 190L724 180" stroke="#070708" stroke-width="7"/>
<path fill="url(#side)" stroke="#101115" stroke-width="3" d="M528 182L559 161Q555 128 611 140Q641 154 594 167L566 169Z"/>
<path d="M925 152L964 147 958 158 926 164Z" fill="#ff2910"/><path d="M925 156H966" stroke="#ff2701" stroke-width="13" filter="url(#blur)"/>
<path fill="#070709" d="M351 410C342 149 564 128 572 354L563 396ZM808 324C797 127 941 97 949 269L933 301Z"/>
<path fill="none" stroke="url(#side)" stroke-width="7" d="M350 405C341 143 564 129 572 354M808 324C797 127 941 97 949 269"/>
<path fill="url(#side)" d="M41 281L199 297 355 251 344 395 310 414 55 395 37 343Z"/>
<path fill="#040507" stroke="#36383e" stroke-width="3" d="M54 311L212 323 246 389 54 377Z"/>
<path fill="url(#mesh)" d="M54 311L212 323 246 389 54 377Z"/>
<path d="M255 327L336 296 318 391 269 395Z" fill="#030407"/>
<path d="M256 340L326 319M263 357L322 341M269 375L318 363" stroke="#303238" stroke-width="5"/>
<path fill="#030406" stroke="#52535a" stroke-width="2" d="M23 385L228 398 350 385 367 412 322 425 51 403Z"/>
<path d="M42 398L318 420 352 410" stroke="#fc5623" stroke-width="3" fill="none"/>
<path fill="url(#lamp)" stroke="#08090b" stroke-width="3" d="M183 278L357 227 322 287 237 303ZM46 271L85 279 67 299 39 290Z"/>
<g id="led" stroke="white" stroke-width="5" fill="none"><path d="M200 280L314 267 347 237M233 289L311 279 328 264M44 274L77 281 66 291 41 285"/></g>
<use href="#led" filter="url(#blur)" stroke-width="12"/>
<path d="M110 274L124 275 116 282Z" fill="#f67940"/>
<path d="M52 289L-190 341 65 300M280 277L-160 365 253 292" fill="#c2dbff" opacity=".18" filter="url(#blur)"/>
</g>
<g id="backup"><g transform="translate(465 324) scale(.95 1.14)">${wheel('front')}</g><g transform="translate(882 262) scale(.61 .91)">${wheel('rear')}</g></g>
</svg>`
update()
window.lucide?.createIcons()

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let paused=reduced,visible=true,time=0,last=0,px=0,py=0,render3D=null
const road=$('#road'),ctx=road.getContext('2d'),spin=all('#backup .spin')
const trails=Array.from({length:195},(_,i)=>[Math.random(),Math.random(),Math.random(),i%4])
function street(t){
 const w=road.width,h=road.height,box=car.getBoundingClientRect(),base=road.getBoundingClientRect()
 ctx.clearRect(0,0,w,h)
 for(let i=0;i<trails.length;i++){
  const [a,b,c,d]=trails[i],sky=i<55,spark=i>=154
  let phase=(a+t*(spark?1.1:sky?.34:.68))%1
  let x=w*phase,y=h*(sky?.16+.44*b-.17*phase:.71+.44*b-.21*phase),len=w*(sky?.13+c*.47:.05+.36*c),dy=-len*(sky?.12:.18)
  if(spark){
   
   x=(box.left-base.left+box.width*(.49+phase*.54))*w/base.width
   y=(box.top-base.top+box.height*(.89-phase*(.21+b*.22)+phase*phase*.32))*h/base.height
   len=w*c*.013;dy=-len*b*.48
  }
  const color=d===1&&!spark?'178,200,230':'255,85,18'
  const alpha=spark?.96*(1-phase):sky?c*c*.92:c*.38
  const g=ctx.createLinearGradient(x-len,y-dy,x+len,y+dy)
  g.addColorStop(0,'rgba('+color+',0)');g.addColorStop(.5,'rgba('+color+','+alpha+')');g.addColorStop(1,'rgba('+color+',0)')
  ctx.strokeStyle=g;ctx.lineWidth=spark?2:1+(i%7===0?6:1)*c
  ctx.beginPath();ctx.moveTo(x-len,y-dy);ctx.lineTo(x+len,y+dy);ctx.stroke()
 }
}
function frame(now){
 requestAnimationFrame(frame)
 if(!visible||paused||now-last<16)return
 time+=Math.min(.05,(now-last)/1000);last=now;draw()
}
function draw(){
 street(time)
 car.style.translate=px*7+'px '+(py*6+Math.sin(time*8)*1.3)+'px'
 car.style.rotate='y '+px*3+'deg'
 if(render3D)render3D(time)
 else spin.forEach(g=>g.setAttribute('transform','rotate('+time*310+')'))
}
new ResizeObserver(()=>{road.width=road.clientWidth;road.height=road.clientHeight;draw()}).observe(road)
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe($('#home'))
$('#home').onpointermove=e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5}
function motion(){ $('#pause').textContent=paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-label',paused?'Запустить движение':'Остановить движение') }
$('#pause').onclick=()=>{paused=!paused;motion()}
motion();draw();requestAnimationFrame(frame)
if(!reduced){
 if(window.Lenis)new Lenis({autoRaf:true,anchors:true,lerp:.115})
 if(window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger)
  gsap.from('h1',{duration:.7,x:-55,opacity:0,ease:'power4.out'})
  all('.block').forEach(e=>gsap.from(e,{y:42,opacity:.1,duration:.65,scrollTrigger:{trigger:e,start:'top 96%'}}))
  all('.btn').forEach(e=>{
   e.onpointermove=v=>{const r=e.getBoundingClientRect();gsap.to(e,{x:(v.clientX-r.left-r.width/2)*.065,y:(v.clientY-r.top-r.height/2)*.16,duration:.22})}
   e.onpointerleave=()=>gsap.to(e,{x:0,y:0})
  })
 }
 all('.services article').forEach(e=>{
  e.onpointermove=v=>{
   const r=e.getBoundingClientRect(),x=v.clientX-r.left,y=v.clientY-r.top
   e.style.setProperty('--x',x+'px');e.style.setProperty('--y',y+'px')
   e.style.transform='perspective(900px) rotateX('+(3-y/r.height*6)+'deg) rotateY('+(x/r.width*6-3)+'deg)'
  };e.onpointerleave=()=>e.style.transform=''
 })
}
async function setup(){
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl)return
 const [T,{RoomEnvironment},{EffectComposer},{RenderPass},{UnrealBloomPass},{OutputPass},{ShaderPass}]=await Promise.all([
 import('three'),import('three/addons/environments/RoomEnvironment.js'),import('three/addons/postprocessing/EffectComposer.js'),import('three/addons/postprocessing/RenderPass.js'),import('three/addons/postprocessing/UnrealBloomPass.js'),import('three/addons/postprocessing/OutputPass.js'),import('three/addons/postprocessing/ShaderPass.js')])
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,1000,475,0,1,2000)
 camera.position.z=1000
 const pmrem=new T.PMREMGenerator(renderer)
 scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;pmrem.dispose()
 const key=new T.DirectionalLight(0xe1edff,3);key.position.set(-2,4,3);scene.add(key)
 // Procedural bodywork projected onto a curved relief, viewed from the front quarter.
 const skin=car.querySelector('svg').cloneNode(true)
 skin.setAttribute('width',2000);skin.setAttribute('height',950)
 skin.querySelector('#backup').remove()
 const uri='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(skin))
 const map=await new T.TextureLoader().loadAsync(uri)
 map.colorSpace=T.SRGBColorSpace
 const bodyGeometry=new T.PlaneGeometry(1000,475,110,56)
 const pos=bodyGeometry.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i)+500,y=237.5-pos.getY(i)
  const hood=Math.max(0,380-x)*.46,door=Math.max(0,x-400)*.34
  const cabin=Math.max(0,200-y)*.92
  pos.setZ(i,-hood-door-cabin+12*Math.cos(y/35))
 }
 bodyGeometry.computeVertexNormals()
 const shell=mesh(scene,bodyGeometry,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),500,237.5,-45)
 const matte=new T.WebGLRenderTarget(1,1)
 const compose=new EffectComposer(renderer)
 compose.addPass(new RenderPass(scene,camera))
 compose.addPass(new UnrealBloomPass(new T.Vector2(800,380),.23,.38,.93))
 // Restore the silhouette after the additive bloom pass.
 compose.addPass(new ShaderPass({
  uniforms:{tDiffuse:{value:null},matte:{value:null}},
  vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D tDiffuse,matte; varying vec2 vUv; void main(){vec4 c=texture2D(tDiffuse,vUv);float a=texture2D(matte,vUv).a;gl_FragColor=vec4(c.rgb*a,a);}'
 }))
 compose.passes.at(-1).uniforms.matte.value=matte.texture
 compose.addPass(new OutputPass())
 const alloy=new T.MeshStandardMaterial(),black=new T.MeshStandardMaterial({color:0x111216,metalness:.6,roughness:.45})
 const steel=new T.MeshStandardMaterial({color:0x303134,metalness:.84,roughness:.35})
 const hot=new T.MeshStandardMaterial({color:0xff4200,emissive:0xff2600,emissiveIntensity:1.45})
 function mesh(parent,geo,mat,x=0,y=0,z=0){
  const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m
 }
 const disc=(r,d)=>new T.CylinderGeometry(r,r,d,80).rotateX(Math.PI/2)
 const wheels=[]
 for(const [x,y,s,angle] of [[465,151,1.14,.58],[882,213,.91,.83]]){
  const hub=new T.Group();hub.position.set(x,y,0);hub.scale.setScalar(s);hub.rotation.y=-angle;scene.add(hub)
  mesh(hub,new T.TorusGeometry(89,11,18,96),new T.MeshStandardMaterial({color:0x070809,roughness:.74,envMapIntensity:.18}),0,0,9)
  mesh(hub,disc(82,8),black,0,0,0)
  mesh(hub,disc(61,3),steel,0,0,5)
  mesh(hub,new T.BoxGeometry(20,50,9),hot,49,1,5)
  const rotor=new T.Group();hub.add(rotor);wheels.push(rotor)
  for(let j=0;j<42;j++){
   const a=j*Math.PI/21,r=48+j%3*5
   mesh(rotor,disc(1.5,1),black,r*Math.sin(a),r*Math.cos(a),7)
  }
  mesh(rotor,new T.TorusGeometry(78,3,10,96),alloy,0,0,12)
  for(let j=0;j<10;j++){
   const arm=new T.Group();arm.rotation.z=Math.PI*j/5;rotor.add(arm)
   for(const sign of [-1,1]){
    const profile=new T.Shape()
    profile.moveTo(0,14);profile.lineTo(sign*6,18);profile.lineTo(sign*5,45);profile.lineTo(sign*20,75);profile.lineTo(sign*15,76);profile.lineTo(0,46)
    const spoke=mesh(arm,new T.ExtrudeGeometry(profile,{depth:4,bevelThickness:1,bevelSize:.48,bevelSegments:2}),alloy,0,0,10)
    spoke.rotation.y=sign*.18
   }
   if(j%2===0)mesh(arm,disc(3,4),steel,0,14,17)
  }
  mesh(rotor,disc(20,8),alloy,0,0,11);mesh(rotor,disc(9,6),black,0,0,15)
  mesh(rotor,new T.TorusGeometry(9,1,6,32),steel,0,0,18)
 }
 // The illuminated contours sit on the front and rear planes of the body.
 const led=new T.MeshBasicMaterial({color:new T.Color(3,3.6,4)})
 for(const [a,b,c,d] of [[200,280,314,267],[314,267,347,237],[233,289,311,279],[44,274,77,281],[926,156,960,152]]){
  const line=mesh(scene,new T.BoxGeometry(Math.hypot(c-a,d-b),3,2),a>900?hot:led,(a+c)/2,475-(b+d)/2,12)
  line.rotation.z=Math.atan2(b-d,c-a)
 }
 function resize(){
  const width=Math.min(1500,Math.round(car.clientWidth*Math.min(devicePixelRatio*1.4,2)))
  matte.setSize(width,Math.round(width*.475));renderer.setSize(width,Math.round(width*.475),false);compose.setSize(width,Math.round(width*.475))
 }
 resize()
 render3D=t=>{
  wheels.forEach(r=>r.rotation.z=t*5.4)
  shell.rotation.y=px*.027;shell.rotation.x=py*.016
  shell.position.y=237.5+Math.sin(t*8)*1.3
  renderer.setRenderTarget(matte);renderer.render(scene,camera);renderer.setRenderTarget(null)
  compose.render()
 }
 updateMetal=()=>{
  alloy.color.set(colors[finish]);alloy.metalness=[.78,.82,.68,.95,.65][finish];alloy.roughness=[.32,.1,.52,.14,.21][finish]
  render3D(time)
 }
 updateMetal();car.append(canvas)
 car.querySelector('svg').style.visibility='hidden'
 all('#backup g.spin').forEach(g=>g.style.display='none')
 new ResizeObserver(()=>{resize();draw()}).observe(car)
 canvas.addEventListener('webglcontextlost',()=>{render3D=null;updateMetal=()=>{};canvas.remove();car.querySelector('svg').style.visibility='';spin.forEach(g=>g.style.display='')})
}
setup().catch(()=>{render3D=null;updateMetal=()=>{}})


