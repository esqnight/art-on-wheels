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
update()
window.lucide?.createIcons()
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let paused=reduced,visible=true,time=0,last=0,px=0,py=0,render3D=null
const road=$('#road'),ctx=road.getContext('2d')
const trails=Array.from({length:13},(_,i)=>[Math.random(),.26+Math.random()*.34,i%4===0])
function street(t){
 const w=road.width,h=road.height
 ctx.clearRect(0,0,w,h)
 for(const [offset,level,warm] of trails){
  const x=w*((offset+t*.19)%1),y=h*level
  const g=ctx.createLinearGradient(x-w*.34,y,x+w*.34,y)
  g.addColorStop(0,'transparent')
  g.addColorStop(.5,warm?'rgba(255,108,45,.36)':'rgba(204,218,251,.14)')
  g.addColorStop(1,'transparent')
  ctx.strokeStyle=g;ctx.lineWidth=warm?1.6:1
  ctx.beginPath();ctx.moveTo(x-w*.34,y+h*.035);ctx.lineTo(x+w*.34,y-h*.035);ctx.stroke()
 }
}
function frame(now){
 requestAnimationFrame(frame)
 if(!visible||paused||now-last<16)return
 time+=Math.min(.05,(now-last)/1000);last=now;draw()
}
function draw(){
 street(time)
 if(render3D)render3D(time)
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
 const [T,{GLTFLoader},{DRACOLoader},{RoomEnvironment}]=await Promise.all([
  import('three'),import('three/addons/loaders/GLTFLoader.js'),
  import('three/addons/loaders/DRACOLoader.js'),import('three/addons/environments/RoomEnvironment.js')
 ])
 const draco=new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/')
 const loader=new GLTFLoader().setDRACOLoader(draco)
 const model=await loader.loadAsync('https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/ferrari.glb')
  .catch(()=>loader.loadAsync('https://threejs.org/examples/models/gltf/ferrari.glb'))
  .finally(()=>draco.dispose())
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(17.5,1000/475,.1,60)
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.14
 const studio=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer)
 scene.environment=pmrem.fromScene(studio,.035).texture
 studio.dispose();pmrem.dispose()
 const ferrari=model.scene
 scene.add(ferrari)
 const body=new T.MeshPhysicalMaterial({
  color:0x14161b,metalness:.72,roughness:.25,clearcoat:1.0,clearcoatRoughness:.17,envMapIntensity:1.05
 })
 ferrari.getObjectByName('body').material=body
 ferrari.getObjectByName('glass').material=new T.MeshPhysicalMaterial({
  color:0x111720,metalness:.28,roughness:.08,transparent:true,opacity:.8,clearcoat:1,depthWrite:false
 })
 const alloy=new T.MeshPhysicalMaterial({envMapIntensity:1.32})
 const rotor=new T.MeshStandardMaterial({color:0x55585c,metalness:.8,roughness:.43})
 const caliper=new T.MeshPhysicalMaterial({color:0xff450b,clearcoat:.8,roughness:.28,emissive:0x8e1400})
 const wheels=['fl','fr','rl','rr'].map(id=>{
  const hub=ferrari.getObjectByName('wheel_'+id)
  for(const part of hub.children){
   if(/^(rim_|wheel)/.test(part.name))part.material=alloy
   if(/^brake/.test(part.name))part.material=rotor
  }
  // The GLB has round brake rotors only. Mount a fixed caliper on each axle.
  const side=Math.sign(hub.position.x)
  const arc=new T.Shape()
  arc.absarc(0,0,.228,-.56,.56,false)
  arc.absarc(0,0,.151,.56,-.56,true)
  arc.closePath()
  const pad=new T.Mesh(new T.ExtrudeGeometry(arc,{depth:.042,bevelSize:.008,bevelThickness:.006,bevelSegments:3}),caliper)
  pad.rotation.y=id[0]==='f'?-Math.PI/2:Math.PI/2
  pad.position.copy(hub.position)
  pad.position.x+=side*.055-Math.sin(pad.rotation.y)*.021
  hub.parent.add(pad)
  return [hub,hub.rotation.x]
 })
 function light(color,power,x,y,z){
  const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)
 }
 light(0xe6efff,2.2,-4,5,-3)
 light(0xff9865,1.8,2,2,4)
 const floor=new T.Mesh(new T.PlaneGeometry(18,18),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 p;
   void main(){
    vec2 ground=p+vec2(0.,.17);
    vec2 under=ground/vec2(.94,2.09);
    float shade=exp(-1.2*pow(dot(under,under),2.));
    vec2 contact=(abs(ground)-vec2(.83,1.325))/vec2(.24,.34);
    float tyre=exp(-dot(contact,contact)*1.5);
    float opacity=1.-(1.-.78*shade)*(1.-.96*tyre);
    gl_FragColor=vec4(.002,.003,.005,opacity);   }`
 }))
 floor.rotation.x=-Math.PI/2;floor.position.y=-.004;scene.add(floor)
 let yaw=0,pitch=0
 render3D=t=>{
  yaw+=(px-yaw)*.065;pitch+=(py-pitch)*.065
  const angle=1.02+yaw*.12
  camera.position.set(-8.55*Math.sin(angle),1.63-pitch*.55,-8.55*Math.cos(angle))
  camera.lookAt(0,.59,-.08)
  for(const [hub,start] of wheels)hub.rotation.x=start-t*4.6
  ferrari.getObjectByName('main').position.y=baseY+Math.sin(t*7)*.006
  renderer.render(scene,camera)
 }
 const baseY=ferrari.getObjectByName('main').position.y
 function fit(){
  renderer.setSize(car.clientWidth,car.clientHeight,false)
  camera.aspect=car.clientWidth/car.clientHeight
  camera.updateProjectionMatrix();draw()
 }
 updateMetal=()=>{
  alloy.color.set(colors[finish])
  alloy.metalness=[.81,.66,.76,.96,.73][finish]
  alloy.roughness=[.34,.105,.51,.12,.19][finish]
  alloy.clearcoat=[.15,1,.04,.5,.95][finish]
  draw()
 }
 car.replaceChildren(renderer.domElement)
 fit();updateMetal()
 new ResizeObserver(fit).observe(car)
}
setup().catch(()=>{
 render3D=null;updateMetal=()=>{}
 car.innerHTML='<button type="button">Загрузить 3D-модель ещё раз</button>'
 car.firstElementChild.onclick=()=>location.reload()
})
