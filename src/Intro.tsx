import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ArrowRight, Check, Code2, FileText, LayoutDashboard, Megaphone, MessageSquare, MousePointer2, Package, SkipForward, Users } from 'lucide-react';
import './intro-live.css';
import './intro-fx.css';
import brandMark from './assets/kromo-mark.svg';
import { useLang } from './i18n';

gsap.registerPlugin(useGSAP);

/** Each word sits in its own mask so headlines can rise word by word. */
function Words({text}:{text:string}){return <>{text.split(' ').map((word,i)=><span className="ow" key={i}><span>{word}</span></span>)}</>;}

export default function Intro({name,reveal,done}:{name:string;reveal:()=>void;done:()=>void}){
 const {t}=useLang();
 const root=useRef<HTMLDivElement>(null),skip=useRef<HTMLButtonElement>(null),ended=useRef(false);
 const finish=()=>{if(ended.current)return;ended.current=true;reveal();try{sessionStorage.setItem('orbit-forge:intro:v3','seen');}catch{/* The introduction also works without browser storage. */}done();requestAnimationFrame(()=>document.getElementById('main')?.focus({preventScroll:true}));};
 useGSAP(()=>{
  const element=root.current!,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(reduced.matches){const timeout=window.setTimeout(finish,80);return()=>clearTimeout(timeout);}
  // Measured from layout offsets, so 3D transforms on the workspace do not skew the targets.
  const toward=(card:string,row:number)=>{const from=element.querySelector<HTMLElement>(card)!,to=element.querySelectorAll<HTMLElement>('.opening-app-row')[row];return{x:to.offsetLeft+to.offsetWidth/2-from.offsetLeft-from.offsetWidth/2,y:to.offsetTop+to.offsetHeight/2-from.offsetTop-from.offsetHeight/2};};
  const spark=element.querySelector<HTMLElement>('.opening-spark')!;
  const home=()=>{const target=element.querySelector('.opening-brand img')!.getBoundingClientRect(),box=spark.getBoundingClientRect();return{x:target.left+target.width/2-(box.left+box.width/2),y:target.top+target.height/2-(box.top+box.height/2),scale:target.width/box.width};};
  const flight=home();
  const tl=gsap.timeline({paused:true,defaults:{ease:'expo.out'},onComplete:finish});
  tl.set(element,{attr:{'data-phase':'understand'}},0)
   // 0.0 — the mark ignites in the centre, then flies into the header while the grid draws itself.
   .fromTo('.opening-lines i',{scaleY:0},{scaleY:1,duration:1.1,stagger:{each:.05,from:'center'}},0)
   .fromTo(spark,{scale:.35,rotation:-35,opacity:0},{scale:1,rotation:0,opacity:1,duration:.5},0)
   .fromTo('.opening-flare',{scale:.2,opacity:.9},{scale:2.4,opacity:0,duration:.85,ease:'power2.out'},.08)
   .to(spark,{x:flight.x,y:flight.y,scale:flight.scale,duration:.55,ease:'power3.inOut'},.36)
   .set(spark,{opacity:0},.91)
   .fromTo('.opening-brand img',{opacity:0},{opacity:1,duration:.01},.9)
   .fromTo('.opening-brand span.opening-name',{x:-14,opacity:0},{x:0,opacity:1,duration:.55},.72)
   .from('.opening-skip,.opening-footer',{y:10,opacity:0,duration:.5,stagger:.08},.3)
   // 0.45 — a busy day: words rise, loose tasks fly in from every side.
   .from('.opening-copy-first .ow>span',{yPercent:118,rotation:7,duration:.8,stagger:.05},.42)
   .from('.opening-copy-first>p',{opacity:0,y:14,duration:.55},.72)
   .from('.opening-workspace',{rotationY:-34,rotationX:22,y:90,z:-320,opacity:0,duration:1.2},.3)
   .from('.loose-order',{x:-260,y:-130,z:260,rotationZ:-32,opacity:0,duration:.85},.5)
   .from('.loose-message',{x:270,y:-60,z:220,rotationZ:28,opacity:0,duration:.85},.6)
   .from('.loose-marketing',{x:-180,y:170,z:240,rotationZ:22,opacity:0,duration:.85},.7)
   .from('.opening-ping',{scale:0,duration:.35,stagger:.09,ease:'back.out(2.2)'},.95)
   .to('.opening-loose-card>svg',{rotation:11,duration:.09,repeat:3,yoyo:true,stagger:.07,ease:'sine.inOut'},1.08)
   // 1.5 — every loose task is pulled into its own row.
   .to('.opening-copy-first',{y:-26,opacity:0,duration:.32,ease:'power2.in'},1.45)
   .to('.opening-ping',{scale:0,duration:.18},1.48)
   .to('.loose-message',{x:()=>toward('.loose-message',0).x,y:()=>toward('.loose-message',0).y,z:6,rotationZ:0,scaleX:.9,scaleY:.45,duration:.52,ease:'power3.inOut'},1.46)
   .to('.loose-order',{x:()=>toward('.loose-order',1).x,y:()=>toward('.loose-order',1).y,z:6,rotationZ:0,scaleX:.9,scaleY:.45,duration:.52,ease:'power3.inOut'},1.54)
   .to('.loose-marketing',{x:()=>toward('.loose-marketing',2).x,y:()=>toward('.loose-marketing',2).y,z:6,rotationZ:0,scaleX:.9,scaleY:.45,duration:.52,ease:'power3.inOut'},1.62)
   .to('.loose-message',{opacity:0,duration:.16},1.86).to('.loose-order',{opacity:0,duration:.16},1.94).to('.loose-marketing',{opacity:0,duration:.16},2.02)
   .set(element,{attr:{'data-phase':'build'}},1.72)
   .to('.opening-dashboard',{opacity:1,duration:.45},1.7)
   .from('.opening-app-row>:not(.opening-flash)',{x:20,opacity:0,duration:.5,stagger:.025},1.84)
   .fromTo('.opening-flash',{scaleX:0,opacity:.95},{scaleX:1,opacity:0,duration:.6,stagger:.08,ease:'power2.out'},1.86)
   .from('.opening-app-tabs>span',{y:9,opacity:0,duration:.45,stagger:.06},1.75)
   .fromTo('.opening-tab-line',{scaleX:0},{scaleX:1,duration:.5},1.95)
   .from('.opening-copy-second .ow>span',{yPercent:118,rotation:6,duration:.75,stagger:.055},1.76)
   .fromTo('.opening-copy-second',{opacity:0},{opacity:1,duration:.1},1.76)
   .from('.opening-copy-second>p',{y:12,opacity:0,duration:.5},2.05)
   .to('.opening-workspace',{rotationY:-6,rotationX:4,y:-5,duration:1.1},1.72)
   .fromTo('.opening-sheen',{xPercent:0},{xPercent:335,duration:.95,ease:'power2.inOut'},1.98)
   .fromTo('.opening-chart',{x:-70,y:30,z:90,rotationY:30,opacity:0},{x:0,y:0,z:90,rotationY:8,opacity:1,duration:.8},2.12)
   .fromTo('.opening-chart b',{scaleY:0},{scaleY:1,duration:.65,stagger:.055},2.3)
   // 2.45 — someone on the team saves it. The cursor travels on a curve.
   .fromTo('.opening-auto-cursor',{x:120,opacity:0},{x:0,opacity:1,duration:.6,ease:'power2.out'},2.4)
   .fromTo('.opening-auto-cursor',{y:40},{y:0,duration:.6,ease:'back.out(1.7)'},2.4)
   .to('.opening-auto-cursor',{scale:.82,duration:.1,ease:'power2.in'},3.01)
   .to('.opening-save',{scale:.955,duration:.1},3.01)
   .to('.opening-auto-cursor,.opening-save',{scale:1,duration:.24,ease:'power2.out'},3.11)
   .fromTo('.opening-ripple',{scale:0,opacity:.7},{scale:1,opacity:0,duration:.6,ease:'power2.out'},3.06)
   .to('.opening-save-before',{y:-12,opacity:0,duration:.18},3.1)
   .fromTo('.opening-save-after',{y:12,opacity:0},{y:0,opacity:1,duration:.35},3.16)
   .fromTo('.opening-toast',{opacity:0,y:26,x:24,scale:.86,z:20},{opacity:1,y:0,x:0,scale:1,z:20,duration:.55},3.17)
   .fromTo('.opening-row-check',{scale:0,rotation:-60,opacity:0},{scale:1,rotation:0,opacity:1,stagger:.08,duration:.4,ease:'back.out(2)'},3.2)
   .to('.opening-auto-cursor',{x:30,y:22,opacity:0,duration:.35},3.55)
   // 3.75 — growth: services unfold around the workspace and the line climbs.
   .set(element,{attr:{'data-phase':'grow'}},3.78)
   .to('.opening-copy-second',{opacity:0,y:-24,duration:.3,ease:'power2.in'},3.62)
   .fromTo('.opening-copy-third',{opacity:0},{opacity:1,duration:.1},3.84)
   .from('.opening-copy-third .ow>span',{yPercent:118,rotation:6,duration:.7,stagger:.05},3.84)
   .from('.opening-copy-third>p',{y:12,opacity:0,duration:.45},4.04)
   .to('.opening-toast',{opacity:0,y:-10,duration:.3},3.95)
   .to('.opening-workspace',{rotationY:3,rotationX:0,y:-12,scale:.965,duration:.9},3.74)
   .fromTo('.opening-orbit-chip',{x:(i:number)=>[110,-120,-40][i],y:(i:number)=>[60,20,-120][i],z:20,scale:.4,opacity:0},{x:0,y:0,z:110,scale:1,opacity:1,duration:.7,stagger:.08},3.82)
   .fromTo('.opening-trend path',{strokeDashoffset:1},{strokeDashoffset:0,duration:.75,ease:'power2.inOut'},3.86)
   // 4.6 — fly through the workspace; the curtain splits and the homepage starts underneath.
   .to('.opening-copy-third',{y:-30,opacity:0,duration:.28,ease:'power2.in'},4.56)
   .to('.opening-scene',{scale:1.2,opacity:0,duration:.42,ease:'power2.in'},4.56)
   .to('.opening-header,.opening-footer,.opening-lines,.opening-glow',{opacity:0,duration:.3,ease:'power1.in'},4.62)
   .set(element,{attr:{'data-primed':''}},4.42)
   .call(reveal,undefined,4.86)
   .to('.opening-curtain>i',{yPercent:-101,duration:.58,stagger:{each:.04,from:'center'},ease:'power4.inOut'},4.83)
   .fromTo('.opening-progress-fill',{scaleX:0},{scaleX:1,duration:4.8,ease:'none'},0);
  // Start once the display font is ready so words never reflow mid-flight (capped so a slow font cannot stall).
  let started=false;const start=()=>{if(started)return;started=true;if(!document.hidden)tl.play();};
  const fontCap=window.setTimeout(start,260);void document.fonts.ready.then(start);
  const parallax=element.querySelector('.opening-parallax')!;
  const rx=gsap.quickTo(parallax,'rotationX',{duration:.9,ease:'power3.out'}),ry=gsap.quickTo(parallax,'rotationY',{duration:.9,ease:'power3.out'});
  let bounds=element.getBoundingClientRect();const enter=()=>{bounds=element.getBoundingClientRect();};
  const move=(e:PointerEvent)=>{if(e.pointerType==='touch')return;rx(-(e.clientY/bounds.height-.5)*3);ry((e.clientX/bounds.width-.5)*4);};
  const leave=()=>{rx(0);ry(0);};
  const visibility=()=>{if(document.hidden){tl.pause();rx.tween.pause();ry.tween.pause();}else if(started)tl.play();};
  const preference=()=>{if(reduced.matches)finish();};
  element.addEventListener('pointerenter',enter);element.addEventListener('pointermove',move);element.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',preference);
  const timeout=window.setTimeout(()=>{if(!document.hidden)finish();},8200);
  return()=>{started=true;clearTimeout(fontCap);clearTimeout(timeout);element.removeEventListener('pointerenter',enter);element.removeEventListener('pointermove',move);element.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',preference);};
 },{scope:root});
 useEffect(()=>{const before=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=before;};},[]);
 return <div ref={root} className="story-intro opening-intro opening-fx-on" role="dialog" aria-modal="true" aria-label={t(`Welcome to ${name}`,`${name}-এ স্বাগতম`)} aria-describedby="opening-description" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();finish();}if(e.key==='Tab'){e.preventDefault();skip.current?.focus();}}}>
  <p className="sr-only" id="opening-description">{t(`${name} builds websites and software, and helps you get customers. This short intro closes by itself. Press Escape or Skip to continue.`,`${name} আপনার ব্যবসার জন্য ওয়েবসাইট আর অ্যাপ বানায়। নতুন ক্রেতা পেতেও সাহায্য করে। একটু পরেই প্রথম পাতা খুলবে। এখনই খুলতে চাইলে “প্রথম পাতায় যান” চাপুন। কিবোর্ডে Escape চাপলেও হবে।`)}</p>
  <div className="opening-curtain" aria-hidden="true"><i/><i/><i/><i/><i/></div><div className="opening-glow" aria-hidden="true"/><div className="opening-lines" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/></div><div className="opening-spark-wrap" aria-hidden="true"><span className="opening-flare"/><img className="opening-spark" src={brandMark} alt=""/></div>
  <header className="opening-header"><div className="opening-brand"><img src={brandMark} alt="" width="42" height="38"/><span className="opening-name">{name}</span></div><button ref={skip} className="story-skip opening-skip" autoFocus onClick={finish}>{t('Skip','প্রথম পাতায় যান')} <SkipForward size={15}/></button></header>
  <div className="opening-layout" aria-hidden="true">
   <div className="opening-copy-stack">
    <div className="opening-copy opening-copy-first"><h2><span className="opening-line"><Words text={t('Your day.','দিনভর কত কাজ')}/></span><span className="opening-line"><Words text={t('Too busy.','সামলাতে হয়?')}/></span></h2><p>{t('Orders here. Messages there.','কেউ অর্ডার দেন, কেউ দাম জানতে চান।')}<br/>{t('Let’s make work easy.','সব মনে রাখতে গিয়ে ঝামেলা হয়?')}</p></div>
    <div className="opening-copy opening-copy-second"><h2><span className="opening-line"><Words text={t('Put it','সব হিসাব')}/></span><em className="opening-line"><Words text={t('all together.','একসঙ্গে দেখুন।')}/></em></h2><p>{t('Good tools.','কে অর্ডার দিলেন, কে মেসেজ দিলেন,')}<br/>{t('Easy work.','এক জায়গাতেই পাবেন।')}</p></div>
    <div className="opening-copy opening-copy-third"><h2><span className="opening-line"><Words text={t('We build.','আপনার কী লাগবে,')}/></span><em className="opening-line"><Words text={t('You grow.','আমাদের বলুন।')}/></em></h2><p>{t('Websites. Software. Marketing.','ওয়েবসাইট বা সফটওয়্যার আমরা বানিয়ে দেব।')}<br/>{t('One team, with you.','আপনার ব্যবসার প্রচারও করব।')}</p></div>
   </div>
   <div className="opening-scene"><div className="opening-floor"/><div className="opening-parallax"><div className="opening-workspace">
    <div className="opening-window-chrome"><div className="opening-window-dots"><i/><i/><i/></div><span>{t('Example business tools','ব্যবসার হিসাব এমন দেখাবে')}</span><span className="opening-window-icon"><LayoutDashboard size={13}/></span></div>
    <div className="opening-dashboard"><div className="opening-app-header"><div><span className="opening-app-logo"><Code2 size={17}/></span><strong>{t('Your work screen','আজকের কাজ দেখুন')}</strong></div><span className="opening-app-avatar"><Users size={16}/></span></div>
     <div className="opening-app-tabs"><span><Code2 size={13}/>{t('Website','ওয়েবসাইট')}</span><span><Megaphone size={13}/>{t('Marketing','প্রচার')}</span><span><LayoutDashboard size={13}/>{t('Software','সফটওয়্যার')}</span><i className="opening-tab-line"/></div>
     <div className="opening-app-body"><div className="opening-app-title"><div><strong>{t('An easy day.','আজকের কাজ')}</strong><span>{t('All work in one place.','আজ কে অর্ডার দিলেন আর কে মেসেজ দিলেন, দেখুন।')}</span></div><span className="opening-preview-tag">{t('Example','উদাহরণ')}</span></div>
      <div className="opening-app-row"><i className="opening-flash"/><span className="opening-app-row-icon"><MessageSquare size={18}/></span><div><strong>{t('Customer message','ক্রেতার মেসেজ')}</strong><small>{t('Ready to call back','ফোন করা বাকি আছে।')}</small></div><Check className="opening-row-check" size={16}/></div>
      <div className="opening-app-row"><i className="opening-flash"/><span className="opening-app-row-icon"><Package size={18}/></span><div><strong>{t('Order details','অর্ডারের তথ্য')}</strong><small>{t('Saved for your team','কর্মীরা দেখতে পাবেন।')}</small></div><Check className="opening-row-check" size={16}/></div>
      <div className="opening-app-row"><i className="opening-flash"/><span className="opening-app-row-icon"><Megaphone size={18}/></span><div><strong>{t('Marketing plan','প্রচারের কাজ')}</strong><small>{t('You know the next step','পরের কাজটা ঠিক করা আছে।')}</small></div><Check className="opening-row-check" size={16}/></div>
      <div className="opening-save"><i className="opening-ripple"/><span className="opening-save-before">{t('Save message','জমা রাখুন')} <ArrowRight size={15}/></span><span className="opening-save-after">{t('Message saved','জমা হয়েছে')} <Check size={15}/></span></div>
     </div>
    </div>
    <i className="opening-sheen-clip"><i className="opening-sheen"/></i>
    <div className="opening-chart"><small>{t('Example chart','হিসাবের ছবি')}</small><div><b/><b/><b/><b/><b/><b/></div><svg className="opening-trend" viewBox="0 0 120 50" preserveAspectRatio="none"><path pathLength="1" d="M2 44 C22 42 28 30 46 32 S72 36 84 20 S104 12 118 4"/></svg></div>
    <span className="opening-orbit-chip chip-web"><Code2 size={15}/>{t('Websites','ওয়েবসাইট')}</span><span className="opening-orbit-chip chip-soft"><LayoutDashboard size={15}/>{t('Software','সফটওয়্যার')}</span><span className="opening-orbit-chip chip-market"><Megaphone size={15}/>{t('Marketing','প্রচার')}</span>
    <div className="opening-auto-cursor"><MousePointer2 size={26} fill="currentColor"/><span>{t('Your team','আপনার কর্মীরা')}</span></div>
    <div className="opening-toast"><span><Check size={16}/></span><div><strong>{t('Saved. Your team can see it.','তথ্য জমা হয়েছে। আপনার কর্মীরাও দেখতে পাবেন।')}</strong><small>{t('One less thing to remember.','এখন আর সব মনে রাখতে হবে না।')}</small></div></div>
    <div className="opening-loose-card loose-order"><i className="opening-ping"/><FileText size={22}/><div><strong>{t('New order','নতুন অর্ডার')}</strong><span>{t('Which file was it in?','কোন ফাইলে ছিল?')}</span></div></div>
    <div className="opening-loose-card loose-message"><i className="opening-ping"/><MessageSquare size={22}/><div><strong>{t('Customer message','ক্রেতার মেসেজ')}</strong><span>{t('Waiting for a reply','উত্তর দেওয়া বাকি আছে।')}</span></div></div>
    <div className="opening-loose-card loose-marketing"><i className="opening-ping"/><Megaphone size={22}/><div><strong>{t('Next post','পরের পোস্ট')}</strong><span>{t('Not done yet','এখনও দেওয়া হয়নি।')}</span></div></div>
   </div></div></div>
  </div>
  <footer className="opening-footer"><div className="opening-steps" aria-hidden="true"><span className="opening-step-understand">{t('Listen','শুনি')}</span><ArrowRight size={13}/><span className="opening-step-build">{t('Build','বানাই')}</span><ArrowRight size={13}/><span className="opening-step-grow">{t('Grow','প্রচার করি')}</span></div><span className="opening-footer-note">{t('A short intro.','আমাদের পরিচয়')}</span><div className="opening-progress" aria-hidden="true"><div className="opening-progress-fill"/></div></footer>
 </div>;
}
