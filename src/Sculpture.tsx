import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Pause, Play } from 'lucide-react';
import { gsap } from 'gsap';
import { devicePose, frameDeviceCamera } from './deviceLayout';
import { useLang } from './i18n';

// Animated, explicitly illustrative business interfaces, painted locally.
function screenTexture(phone:boolean,bangla:()=>boolean){
 // Layout is authored at full size, then rasterised smaller: the screens are only a few hundred CSS pixels wide.
 const width=phone?600:1440,height=phone?1200:900,scale=phone?.55:.64;
 const canvas=document.createElement('canvas');canvas.width=width*scale;canvas.height=height*scale;
 const c=canvas.getContext('2d')!;c.scale(scale,scale);
 const rect=(x:number,y:number,w:number,h:number,color:string,r=12)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();};
 const text=(value:string,x:number,y:number,size=24,color='#2e404f',weight=500)=>{c.fillStyle=color;c.font=`${weight} ${size}px 'Kromo Bangla', Manrope, sans-serif`;c.fillText(value,x,y);};
 const paint=(time=0)=>{
  const s=(en:string,bn:string)=>bangla()?bn:en;
  c.clearRect(0,0,width,height);rect(0,0,width,height,'#f5f3f9',phone?42:9);
  if(phone){
   text('9:41',35,55,22,'#243340',650);rect(487,36,55,20,'#2e3f4d',6);rect(546,42,5,9,'#2e3f4d',2);
   text(s('Your business','আপনার ব্যবসা'),32,157,34,'#243340',700);text(s('A good day to get things done.','আজ কোন কাজগুলো বাকি?'),32,202,21,'#687d8e');
   rect(30,250,540,210,'#083450',22);text(s('Today','আজ'),54,296,24,'#bcd0e1');text(s('12 orders','১২টি অর্ডার'),54,368,52,'#ffffff',600);text(s('Example screen','এমন দেখা যাবে'),54,417,20,'#acc6db');
   const active=Math.floor(time/3)%3;
   text(s('Your work','আপনার কাজ'),32,527,30,'#2a3c4b',650);
   [s('New customer message','নতুন মেসেজ এসেছে'),s('Bill ready to send','বিল পাঠানো যাবে'),s('Stock saved','পণ্যের হিসাব রাখা হয়েছে।')].forEach((item,i)=>{const y=563+i*138;rect(30,y,540,115,active===i?'#d4e6f4':'#ffffff',15);rect(51,y+27,48,48,'#c8dced',12);text('✓',61,y+59,27,'#3e6584',650);text(item,119,y+48,23,'#314351',600);text(i===active?s('Just now','এইমাত্র'):s('On your screen','আপনার কাজের পাতা'),119,y+81,19,'#637b8e');});
   rect(30,1010,540,72,'#b5d7f2',15);text(s('Open your work screen','আজকের কাজ দেখুন'),132,1056,25,'#223b4f',650);
   rect(170,1148,260,7,'#283947',4);
  }else{
   rect(0,0,1440,62,'#e1eaf1',0);[30,52,74].forEach((x,i)=>rect(x,25,10,10,['#8dadc8','#a6bed1','#bcccda'][i],5));rect(455,15,530,32,'#f7f3fb',7);text(s('your business / today','আজকের হিসাব'),590,37,16,'#728696');
   rect(0,62,245,838,'#082339',0);rect(28,95,35,35,'#199fdf',8);text('KL',33,119,19,'#ffffff',700);text('Kromo Logic',79,120,23,'#e3f1fc',650);text(s('MENU','মেনু'),30,191,14,'#91adc4',600);
   [s('Home','শুরু'),s('Orders','অর্ডার'),s('Customers','ক্রেতা'),s('Stock','পণ্যের হিসাব'),s('Reports','হিসাব দেখুন'),s('Settings','সেটিংস')].forEach((item,i)=>{const y=224+i*71;if(!i)rect(17,y,211,53,'#0d4669',9);rect(33,y+17,19,19,!i?'#b7d7f1':'#7f9ab0',4);text(item,68,y+35,20,!i?'#e9f3fb':'#adc2d4',!i?650:450);});
   text(s('YOUR BUSINESS','আপনার ব্যবসা'),287,111,14,'#6f899f',600);text(s('Everything in one place.','আজকের হিসাব দেখুন।'),285,166,38,'#283b4b',650);text(s('Orders, customers and team together.','অর্ডার দেখুন আর কে কোন কাজ করছেন, জেনে নিন।'),287,208,20,'#6e8191');
   rect(1230,116,162,43,'#d8e7f4',9);text(s('Example data','বোঝানোর জন্য দেখানো'),1250,144,17,'#4f708b');
   [[s('Orders today','আজকের অর্ডার'),s('12','১২'),s('3 ready to send','৩টি পাঠানো বাকি')],[s('Work left','বাকি কাজ'),s('04','০৪'),s('Keep going','কাজ চলছে')],[s('Your team','আপনার কর্মীরা'),s('06','০৬'),s('Working together','একসঙ্গে কাজ করছেন')]].forEach(([label,num,small],i)=>{const x=285+i*376;rect(x,250,353,150,i===0?'#c0dbf1':'#ffffff',15);text(label,x+22,286,18,'#557289');text(num,x+22,342,42,'#273c4e',650);text(small,x+106,334,17,'#60798d');});
   rect(285,428,721,221,'#ffffff',15);text(s('Orders this week','এই সপ্তাহের অর্ডার'),310,464,21,'#324b5f',650);text(s('Example','উদাহরণ'),860,464,15,'#778fa2');
   const bars=[40,65,51,84,64,96,77];bars.forEach((v,i)=>{const h=v+Math.sin(time*1.3+i)*9;rect(324+i*92,603-h,39,h,i===4?'#6a9fcb':'#c1dbf0',7);text(s('M T W T F S S','সো ম বু বৃ শু শ র').split(' ')[i],337+i*92,631,14,'#798e9f');});
   rect(1030,428,367,221,'#e4eef6',15);text(s('Team news','কর্মীদের খবর'),1054,465,21,'#334c60',650);rect(1053,490,320,52,'#faf7fd',9);text(s('New message came','নতুন মেসেজ এসেছে'),1070,523,18,'#4a677f');text(s('All details here.','বিস্তারিত এখানে দেখুন।'),1054,580,24,'#334d62',600);text(s('Ready for next step.','পরের কাজ শুরু করা যাবে।'),1054,615,19,'#617b91');
   rect(285,675,1112,194,'#ffffff',15);text(s('New work','শেষ কয়েকটি কাজ'),310,712,22,'#324b5f',650);
   [s('Customer message','ক্রেতার মেসেজ'),s('Stock updated','পণ্যের হিসাব রাখা হয়েছে'),s('Bill made','বিল তৈরি হয়েছে')].forEach((item,i)=>{const y=737+i*40;rect(307,y,1067,33,Math.floor(time/3)%3===i?'#deecf8':'#f7f4fa',6);text(item,323,y+23,17,'#4c6a82');text(s('Done','শেষ'),1220,y+23,15,'#6b7d72');});
  }
 };
 paint();const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;texture.generateMipmaps=false;texture.minFilter=THREE.LinearFilter;texture.userData.paint=paint;return texture;
}

export default function Sculpture(){
 const {lang,t}=useLang(),language=useRef(lang),repaint=useRef<()=>void>(()=>{});
 const host=useRef<HTMLDivElement>(null),paused=useRef(false),syncMotion=useRef<()=>void>(()=>{});const [fallback,setFallback]=useState(false),[motionPaused,setMotionPaused]=useState(false);
 useEffect(()=>{paused.current=motionPaused;syncMotion.current();},[motionPaused]);
 // Changing language only repaints the two screens; the 3D scene itself stays.
 useEffect(()=>{language.current=lang;let live=true;repaint.current();void document.fonts.load("600 24px 'Kromo Bangla'",'বাংলা').then(()=>{if(live)repaint.current();}).catch(()=>{});return()=>{live=false;};},[lang]);
 useEffect(()=>{
  const element=host.current!;let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});}catch{setFallback(true);return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.setClearColor(0,0);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;element.appendChild(renderer.domElement);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,.1,100);camera.position.set(0,2.1,12.8);camera.lookAt(0,-.05,0);
  const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment(),environment=pmrem.fromScene(room,.04);scene.environment=environment.texture;
  const group=new THREE.Group();scene.add(group);
  const laptop=new THREE.Group();group.add(laptop);
  const metal=new THREE.MeshStandardMaterial({color:0x9eafbc,metalness:.96,roughness:.22});
  const dark=new THREE.MeshStandardMaterial({color:0x101018,metalness:.45,roughness:.32});
  const edge=new THREE.MeshStandardMaterial({color:0xc6c0ce,metalness:.85,roughness:.22});
  const keys=new THREE.MeshStandardMaterial({color:0x292631,roughness:.44,metalness:.2});
  const geometries:THREE.BufferGeometry[]=[],materials:THREE.Material[]=[metal,dark,edge,keys],textures:THREE.Texture[]=[];
  function box(w:number,h:number,d:number,mat:THREE.Material,parent=laptop,r=.045){const geometry=new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/4,h/4,d/4));geometries.push(geometry);const mesh=new THREE.Mesh(geometry,mat);parent.add(mesh);return mesh;}
  function repeatedBoxes(w:number,h:number,d:number,mat:THREE.Material,positions:number[][]){const geometry=new RoundedBoxGeometry(w,h,d,2,Math.min(.025,w/4,h/4,d/4));geometries.push(geometry);const mesh=new THREE.InstancedMesh(geometry,mat,positions.length);const matrix=new THREE.Matrix4();positions.forEach(([x,y,z],i)=>{matrix.makeTranslation(x,y,z);mesh.setMatrixAt(i,matrix);});laptop.add(mesh);}
  const hingePivot=new THREE.Group();hingePivot.position.set(-.45,-1.23,-.42);laptop.add(hingePivot);
  const lid=new THREE.Group();lid.position.y=1.68;hingePivot.add(lid);
  box(5,3.36,.15,metal,lid);const bezel=box(4.88,3.25,.033,dark,lid);bezel.position.z=.09;
  const laptopTexture=screenTexture(false,()=>language.current==='bn');textures.push(laptopTexture);const screenMat=new THREE.MeshBasicMaterial({map:laptopTexture});materials.push(screenMat);
  const screenGeometry=new THREE.PlaneGeometry(4.63,2.895);geometries.push(screenGeometry);const screen=new THREE.Mesh(screenGeometry,screenMat);screen.position.set(0,.005,.112);lid.add(screen);
  const webcam=box(.045,.045,.015,dark,lid);webcam.position.set(0,1.55,.115);
  const cameraGlass=new THREE.MeshPhysicalMaterial({color:0x243b4e,metalness:.3,roughness:.1});materials.push(cameraGlass);const webcamLens=box(.018,.018,.016,cameraGlass,lid);webcamLens.position.set(0,1.55,.127);
  const base=box(5.14,.15,3.2,metal);base.position.set(-.45,-1.265,1.05);const frontLip=box(5.02,.055,.08,edge);frontLip.position.set(-.45,-1.29,2.62);
  const hinge=box(4.5,.13,.18,dark);hinge.position.set(-.45,-1.12,-.35);
  const keyboard=box(4.25,.025,1.38,dark);keyboard.position.set(-.45,-1.178,.65);
  const keyPositions:number[][]=[];for(let row=0;row<5;row++)for(let col=0;col<13;col++)keyPositions.push([-2.37+col*.32,-1.15,.05+row*.255]);repeatedBoxes(.257,.035,.2,keys,keyPositions);
  const spacebar=box(1.55,.035,.18,keys);spacebar.position.set(-.45,-1.15,1.29);
  const trackpad=box(1.55,.012,.79,edge);trackpad.position.set(-.45,-1.182,2.02);
  const speakerPositions:number[][]=[];for(const x of[-2.78,1.88])for(let i=0;i<11;i++)speakerPositions.push([x,-1.18,.18+i*.09]);repeatedBoxes(.075,.009,.025,dark,speakerPositions);
  for(const z of[.25,.72]){const port=box(.012,.045,.23,dark);port.position.set(-3.025,-1.26,z);}
  const notch=box(.7,.025,.06,dark);notch.position.set(-.45,-1.215,2.64);
  const phone=new THREE.Group();group.add(phone);
  box(1.3,2.65,.16,edge,phone,.08);const phoneBezel=box(1.25,2.6,.04,dark,phone,.08);phoneBezel.position.z=.09;
  const phoneTexture=screenTexture(true,()=>language.current==='bn');textures.push(phoneTexture);const phoneMaterial=new THREE.MeshBasicMaterial({map:phoneTexture});materials.push(phoneMaterial);
  const phoneGeometry=new THREE.PlaneGeometry(1.16,2.32);geometries.push(phoneGeometry);const phoneScreen=new THREE.Mesh(phoneGeometry,phoneMaterial);phoneScreen.position.set(0,0,.115);phone.add(phoneScreen);
  const island=box(.37,.07,.014,dark,phone);island.position.set(0,1.035,.128);
  const phoneLens=box(.035,.035,.015,cameraGlass,phone);phoneLens.position.set(.115,1.035,.14);
  const power=box(.025,.29,.055,edge,phone);power.position.set(.66,.42,.01);
  const volume=box(.025,.35,.055,edge,phone);volume.position.set(-.66,.35,.01);
  scene.add(new THREE.AmbientLight(0xe9ddfb,1.6));const keyLight=new THREE.DirectionalLight(0xfff8ee,4);keyLight.position.set(-3,5,6);scene.add(keyLight);const rim=new THREE.PointLight(0x539ac1,30,18);rim.position.set(4,2,3);scene.add(rim);
  let visible=true,coveredByIntro=Boolean(element.closest('[inert]')),frame=0,last=0,elapsed=0,needsRender=true;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // Idle float renders at ~30fps; direct interaction gets the full refresh rate.
  // Software renderers draw a still frame only, so weak machines keep scrolling smoothly.
  const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info');
  const software=/swiftshader|llvmpipe|software|basic render/i.test(String(info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):''));
  const idleInterval=31,activeInterval=15;let activeUntil=0,slowFrames=0,lowPower=false,ready=false,disposed=false,previousTick=0;
  let paintedStep=0;const repaintQueue:THREE.CanvasTexture[]=[];
  const pointer={yaw:0,pitch:0,roll:0,lift:0,phoneYaw:0,phonePitch:0,phoneRoll:0,phoneLift:0};
  const reveal={laptopY:0,phoneX:0,lidTilt:0};
  const drift={laptopY:0,phoneY:0,laptopYaw:0,phoneYaw:0,phoneRoll:0,lidTilt:0};
  // GSAP owns choreography; the renderer only applies the bounded pose.
  const entrance=gsap.timeline({paused:true,defaults:{ease:'expo.out'}})
   .fromTo(reveal,{laptopY:-.18,lidTilt:-.07},{laptopY:0,lidTilt:0,duration:1.65},0)
   .fromTo(reveal,{phoneX:.42},{phoneX:0,duration:1.45},.18);
  const idle=gsap.timeline({paused:true,repeat:-1,yoyo:true,defaults:{ease:'sine.inOut'}})
   .to(drift,{laptopY:.15,laptopYaw:.055,lidTilt:-.045,duration:3.1},0)
   .to(drift,{phoneY:.26,phoneYaw:.15,phoneRoll:.065,duration:2.7},0);
  const follow=Object.fromEntries(Object.keys(pointer).map(key=>[key,gsap.quickTo(pointer,key,{duration:.45,ease:'power3.out'})])) as Record<keyof typeof pointer,ReturnType<typeof gsap.quickTo>>;
  const resetLaptop=()=>{follow.yaw(0);follow.pitch(0);follow.roll(0);follow.lift(0);};
  const resetPhone=()=>{follow.phoneYaw(0);follow.phonePitch(0);follow.phoneRoll(0);follow.phoneLift(0);};
  function applyPose(){
   const pose=devicePose(pointer,drift,reveal);
   laptop.position.set(pose.laptop.x,pose.laptop.y,pose.laptop.z);
   laptop.rotation.set(pose.laptop.rx,pose.laptop.ry,pose.laptop.rz);
   phone.position.set(pose.phone.x,pose.phone.y,pose.phone.z);
   phone.rotation.set(pose.phone.rx,pose.phone.ry,pose.phone.rz);
   hingePivot.rotation.x=pose.hinge;
  }
  const sync=()=>{coveredByIntro=Boolean(element.closest('[inert]'));const running=visible&&!coveredByIntro&&!document.hidden&&!paused.current&&!reduced.matches&&!software&&!lowPower;
   if(software||lowPower)entrance.progress(1);
   if(reduced.matches){entrance.progress(1).pause();idle.progress(0).pause();Object.keys(pointer).forEach(key=>{pointer[key as keyof typeof pointer]=0;});element.dataset.laptopHover='false';element.dataset.phoneHover='false';}
   entrance.paused(!running);idle.paused(!running);
   if(!running){Object.values(follow).forEach(tween=>tween.tween.pause());}
   needsRender=true;wake();
  };syncMotion.current=sync;
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});observer.observe(element);
  const resize=new ResizeObserver(()=>{const w=element.clientWidth,h=element.clientHeight;if(!w||!h)return;renderer.setSize(w,h);frameDeviceCamera(camera,w/h);needsRender=true;wake();});resize.observe(element);
  const interaction=element.parentElement!;let bounds=element.getBoundingClientRect();
  const raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2();
  let pendingPointer:{x:number;y:number}|null=null;
  const hoverBounds=new THREE.Box3(new THREE.Vector3(-3.04,-1.35,-1.1),new THREE.Vector3(2.13,2.16,2.7));
  const phoneHoverBounds=new THREE.Box3(new THREE.Vector3(-.68,-1.34,-.1),new THREE.Vector3(.68,1.34,.16));
  const projected=new THREE.Vector3();
  const leave=()=>{pendingPointer=null;element.dataset.laptopHover='false';element.dataset.phoneHover='false';if(!reduced.matches&&!paused.current){resetLaptop();resetPhone();}};
  const enter=()=>{bounds=element.getBoundingClientRect();};
  const move=(e:PointerEvent)=>{if(reduced.matches||paused.current||coveredByIntro||e.pointerType==='touch')return;if((e.target as Element).closest('button,a')){leave();return;}pendingPointer={x:e.clientX,y:e.clientY};activeUntil=performance.now()+700;wake();};
  // Hit testing is batched with rendering, rather than running per pointer event.
  function trackDevices(){
   if(!pendingPointer)return;const point=pendingPointer;pendingPointer=null;if(boundsStale){bounds=element.getBoundingClientRect();boundsStale=false;}
   mouse.set((point.x-bounds.left)/bounds.width*2-1,-((point.y-bounds.top)/bounds.height)*2+1);
   group.updateWorldMatrix(true,true);raycaster.setFromCamera(mouse,camera);
   const laptopHit=raycaster.intersectObject(laptop,true)[0],phoneHit=raycaster.intersectObject(phone,true)[0];
   if(!laptopHit&&!phoneHit){leave();return;}
   const isPhone=Boolean(phoneHit&&(!laptopHit||phoneHit.distance<laptopHit.distance));
   const rig=isPhone?phone:laptop,rigBounds=isPhone?phoneHoverBounds:hoverBounds;
   let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
   for(const x of[rigBounds.min.x,rigBounds.max.x])for(const y of[rigBounds.min.y,rigBounds.max.y])for(const z of[rigBounds.min.z,rigBounds.max.z]){
    projected.set(x,y,z).applyMatrix4(rig.matrixWorld).project(camera);
    minX=Math.min(minX,projected.x);maxX=Math.max(maxX,projected.x);minY=Math.min(minY,projected.y);maxY=Math.max(maxY,projected.y);
   }
   const x=THREE.MathUtils.clamp((mouse.x-(minX+maxX)/2)/((maxX-minX)/2),-1,1);
   const y=THREE.MathUtils.clamp((mouse.y-(minY+maxY)/2)/((maxY-minY)/2),-1,1);
   element.dataset.laptopHover=String(!isPhone);element.dataset.phoneHover=String(isPhone);
   if(isPhone){resetLaptop();follow.phoneYaw(x*.50);follow.phonePitch(y*.32);follow.phoneRoll(-x*.085);follow.phoneLift(.16);}
   else{resetPhone();follow.yaw(x*.32);follow.pitch(y*.18);follow.roll(-x*.045);follow.lift(.16);}
  }
  // No layout reads while scrolling: bounds are refreshed lazily on the next pointer event.
  let boundsStale=false;const scroll=()=>{if(boundsStale)return;boundsStale=true;if(element.dataset.laptopHover==='true'||element.dataset.phoneHover==='true')leave();pendingPointer=null;};
  interaction.addEventListener('pointerenter',enter);interaction.addEventListener('pointermove',move);interaction.addEventListener('pointerleave',leave);window.addEventListener('scroll',scroll,{passive:true});
  const introObserver=new MutationObserver(sync);introObserver.observe(element.closest('.site')||element,{subtree:true,attributes:true,attributeFilter:['inert']});
  reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);sync();applyPose();
  const live=()=>!reduced.matches&&!paused.current&&!software&&!lowPower;
  // The loop stops entirely when there is nothing to draw, instead of idling every frame.
  function wake(){if(!frame&&ready&&!disposed&&visible&&!coveredByIntro&&!document.hidden){previousTick=0;frame=requestAnimationFrame(draw);}}
  function draw(time:number){
   frame=0;if(!visible||coveredByIntro||document.hidden)return;
   const running=live();
   if(running)frame=requestAnimationFrame(draw);
   // Sustained slow frames while we are drawing means this GPU cannot keep up.
   if(running&&previousTick){slowFrames=time-previousTick>34?slowFrames+1:Math.max(0,slowFrames-1);if(slowFrames>45){lowPower=true;sync();}}
   previousTick=time;
   if(!needsRender&&time-last<(time<activeUntil?activeInterval:idleInterval))return;
   const delta=Math.min((time-last)/1000,.05);last=time;
   if(running){
    trackDevices();elapsed+=delta;
    const step=Math.floor(elapsed/3);if(step!==paintedStep){paintedStep=step;repaintQueue.push(...textures as THREE.CanvasTexture[]);}
    // At most one canvas repaint and texture upload per rendered frame.
    const texture=repaintQueue.shift();if(texture){texture.userData.paint(elapsed);texture.needsUpdate=true;}
   }
   if(running||needsRender){applyPose();renderer.render(scene,camera);needsRender=false;}
  }
  repaint.current=()=>{textures.forEach(item=>{item.userData.paint(elapsed);item.needsUpdate=true;});needsRender=true;wake();};
  if(language.current==='bn')void document.fonts.load("600 24px 'Kromo Bangla'",'বাংলা').then(()=>{if(!disposed)repaint.current();}).catch(()=>{});
  // Compile shaders off the critical path before the first visible frame.
  renderer.compileAsync(scene,camera).catch(()=>{}).then(()=>{if(disposed)return;ready=true;needsRender=true;
   // One warm-up frame uploads textures and buffers now, not at the moment the section scrolls into view.
   applyPose();renderer.render(scene,camera);wake();});
  return()=>{disposed=true;repaint.current=()=>{};syncMotion.current=()=>{};cancelAnimationFrame(frame);entrance.kill();idle.kill();Object.values(follow).forEach(tween=>tween.tween.kill());observer.disconnect();introObserver.disconnect();resize.disconnect();interaction.removeEventListener('pointerenter',enter);interaction.removeEventListener('pointermove',move);interaction.removeEventListener('pointerleave',leave);window.removeEventListener('scroll',scroll);delete element.dataset.laptopHover;delete element.dataset.phoneHover;reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());environment.dispose();room.dispose();pmrem.dispose();renderer.dispose();renderer.domElement.remove();};
 },[]);
 return <><div className="device-scene" ref={host} aria-label={t('A 3D laptop and phone showing an example business screen','ল্যাপটপ আর ফোনে অর্ডারের হিসাব কেমন দেখায়, এই ছবিতে তা দেখানো হয়েছে।')} role="img">{fallback&&<div className="device-fallback"><div className="fallback-screen"><strong>{t('Your business','আপনার ব্যবসা')}</strong><span>{t('Orders','অর্ডার')}</span><span>{t('Stock','পণ্যের হিসাব')}</span><span>{t('Customers','ক্রেতা')}</span></div><div className="fallback-base"/></div>}</div>{!fallback&&<button className="device-motion-toggle" aria-pressed={motionPaused} onClick={()=>setMotionPaused(!motionPaused)}>{motionPaused?<Play size={13}/>:<Pause size={13}/>}<span>{motionPaused?t('Start movement','আবার চালান'):t('Stop movement','থামান')}</span></button>}</>;
}
