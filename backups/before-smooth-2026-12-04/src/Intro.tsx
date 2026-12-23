import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ArrowRight, Check, Code2, FileText, LayoutDashboard, Megaphone, MessageSquare, MousePointer2, Package, SkipForward, Users } from 'lucide-react';
import './intro-live.css';
import brandMark from './assets/kromo-mark.svg';

gsap.registerPlugin(useGSAP);

export default function Intro({name,done}:{name:string;done:()=>void}){
 const root=useRef<HTMLDivElement>(null),skip=useRef<HTMLButtonElement>(null),ended=useRef(false);
 const finish=()=>{if(ended.current)return;ended.current=true;try{sessionStorage.setItem('orbit-forge:intro:v3','seen');}catch{/* The introduction also works without browser storage. */}done();requestAnimationFrame(()=>document.querySelector<HTMLAnchorElement>('.site-header .brand')?.focus({preventScroll:true}));};
 useGSAP(()=>{
  const element=root.current!,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(reduced.matches){const timeout=window.setTimeout(finish,80);return()=>clearTimeout(timeout);}
  const tl=gsap.timeline({defaults:{ease:'power3.inOut'},onComplete:finish});
  tl.set(element,{attr:{'data-phase':'understand'}},0)
   .from('.opening-header',{y:-10,opacity:0,duration:.5},0)
   .from('.opening-copy-first .opening-line>span',{yPercent:108,duration:.85,stagger:.09,ease:'expo.out'},.08)
   .from('.opening-copy-first>p',{opacity:0,y:12,duration:.65},.3)
   .from('.opening-workspace',{rotationY:-18,rotationX:14,y:32,z:-160,opacity:.3,duration:1.1,ease:'expo.out'},.12)
   .from('.opening-loose-card',{y:28,z:65,opacity:0,stagger:.10,duration:.7,ease:'expo.out'},.25)
   .to('.opening-loose-card',{x:12,rotationZ:0,stagger:.05,duration:.65,ease:'power2.out'},.85)
   .to('.opening-copy-first',{y:-18,opacity:0,duration:.4},1.55)
   .to('.opening-loose-card',{x:55,y:20,z:-40,scale:.88,opacity:0,stagger:.06,duration:.6},1.55)
   .set(element,{attr:{'data-phase':'build'}},1.85)
   .fromTo('.opening-copy-second',{y:20,opacity:0},{y:0,opacity:1,duration:.65,ease:'expo.out'},1.8)
   .to('.opening-dashboard',{opacity:1,duration:.6},1.7)
   .to('.opening-workspace',{rotationY:-5,rotationX:4,y:-5,duration:1.05,ease:'expo.out'},1.7)
   .from('.opening-app-row',{x:16,opacity:.35,stagger:.09,duration:.6,ease:'expo.out'},1.95)
   .fromTo('.opening-auto-cursor',{x:70,y:55,opacity:0},{x:0,y:0,opacity:1,duration:.7,ease:'power2.out'},2.25)
   .to('.opening-auto-cursor',{scale:.84,duration:.12,ease:'power2.in'},2.97)
   .to('.opening-save',{scale:.965,backgroundColor:'#0876a6',duration:.12},2.97)
   .to('.opening-auto-cursor',{scale:1,duration:.18,ease:'power2.out'},3.09)
   .to('.opening-save',{scale:1,backgroundColor:'#0d5278',duration:.18},3.09)
   .to('.opening-save-before',{opacity:0,duration:.15},3.1)
   .to('.opening-save-after',{opacity:1,duration:.2},3.2)
   .fromTo('.opening-toast',{opacity:0,y:14,z:20},{opacity:1,y:0,z:20,duration:.5,ease:'expo.out'},3.2)
   .fromTo('.opening-row-check',{scale:.3,opacity:0},{scale:1,opacity:1,stagger:.07,duration:.35,ease:'power3.out'},3.25)
   .to('.opening-auto-cursor',{x:25,y:18,opacity:0,duration:.4},3.65)
   .set(element,{attr:{'data-phase':'grow'}},4.05)
   .to('.opening-copy-second',{opacity:0,y:-16,duration:.4},4)
   .fromTo('.opening-copy-third',{y:18,opacity:0},{y:0,opacity:1,duration:.65,ease:'expo.out'},4.15)
   .to('.opening-workspace',{rotationY:1,rotationX:0,y:-12,scale:1.025,duration:1.15,ease:'power2.out'},4)
   .to('.opening-toast',{opacity:0,y:-8,duration:.4},4.5)
   .to('.opening-copy-third,.opening-scene',{opacity:0,y:-16,duration:.4},5.22)
   .to('.opening-header,.opening-footer',{opacity:0,duration:.3},5.4)
   .to(element,{yPercent:-100,duration:.85,ease:'power3.inOut'},5.4)
   .fromTo('.opening-progress-fill',{scaleX:0},{scaleX:1,duration:5.4,ease:'none'},0);
  const parallax=element.querySelector('.opening-parallax')!;
  const rx=gsap.quickTo(parallax,'rotationX',{duration:.9,ease:'power3.out'}),ry=gsap.quickTo(parallax,'rotationY',{duration:.9,ease:'power3.out'});
  let bounds=element.getBoundingClientRect();const enter=()=>{bounds=element.getBoundingClientRect();};
  const move=(e:PointerEvent)=>{if(e.pointerType==='touch')return;rx(-(e.clientY/bounds.height-.5)*3);ry((e.clientX/bounds.width-.5)*4);};
  const leave=()=>{rx(0);ry(0);};
  const visibility=()=>{if(document.hidden){tl.pause();rx.tween.pause();ry.tween.pause();}else tl.resume();};
  const preference=()=>{if(reduced.matches)finish();};
  element.addEventListener('pointerenter',enter);element.addEventListener('pointermove',move);element.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',preference);
  const timeout=window.setTimeout(finish,7800);
  return()=>{clearTimeout(timeout);element.removeEventListener('pointerenter',enter);element.removeEventListener('pointermove',move);element.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',preference);};
 },{scope:root});
 useEffect(()=>{const before=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=before;};},[]);
 return <div ref={root} className="story-intro opening-intro" role="dialog" aria-modal="true" aria-label={`Welcome to ${name}`} aria-describedby="opening-description" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();finish();}if(e.key==='Tab'){e.preventDefault();skip.current?.focus();}}}>
  <p className="sr-only" id="opening-description">{name} builds websites, business software, and digital marketing. This short introduction closes automatically. Press Escape or choose Skip intro to continue.</p>
  <header className="opening-header"><div className="opening-brand"><img src={brandMark} alt="" width="42" height="38"/>{name}</div><button ref={skip} className="story-skip opening-skip" autoFocus onClick={finish}>Skip intro <SkipForward size={15}/></button></header>
  <div className="opening-layout" aria-hidden="true">
   <div className="opening-copy-stack">
    <div className="opening-copy opening-copy-first"><h2><span className="opening-line"><span>Your day.</span></span><span className="opening-line"><span>A little too busy.</span></span></h2><p>Orders here. Messages there.<br/>Let’s make work easier.</p></div>
    <div className="opening-copy opening-copy-second"><h2>Bring it<br/><em>all together.</em></h2><p>The right tools.<br/>A clear way to work.</p></div>
    <div className="opening-copy opening-copy-third"><h2>Build better.<br/><em>Grow together.</em></h2><p>Websites. Software. Marketing.<br/>One team, working with you.</p></div>
   </div>
   <div className="opening-scene"><div className="opening-floor"/><div className="opening-parallax"><div className="opening-workspace">
    <div className="opening-window-chrome"><div className="opening-window-dots"><i/><i/><i/></div><span>Example business tools</span><span className="opening-window-icon"><LayoutDashboard size={13}/></span></div>
    <div className="opening-dashboard"><div className="opening-app-header"><div><span className="opening-app-logo"><Code2 size={17}/></span><strong>Your workspace</strong></div><span className="opening-app-avatar"><Users size={16}/></span></div>
     <div className="opening-app-tabs"><span><Code2 size={13}/>Website</span><span><Megaphone size={13}/>Marketing</span><span><LayoutDashboard size={13}/>Software</span></div>
     <div className="opening-app-body"><div className="opening-app-title"><div><strong>A clearer day.</strong><span>Your work, in one place.</span></div><span className="opening-preview-tag">Preview</span></div>
      <div className="opening-app-row"><span className="opening-app-row-icon"><MessageSquare size={18}/></span><div><strong>Customer enquiry</strong><small>Ready to follow up</small></div><Check className="opening-row-check" size={16}/></div>
      <div className="opening-app-row"><span className="opening-app-row-icon"><Package size={18}/></span><div><strong>Order details</strong><small>Saved for your team</small></div><Check className="opening-row-check" size={16}/></div>
      <div className="opening-app-row"><span className="opening-app-row-icon"><Megaphone size={18}/></span><div><strong>Marketing plan</strong><small>Your next step, made clear</small></div><Check className="opening-row-check" size={16}/></div>
      <div className="opening-save"><span className="opening-save-before">Save enquiry <ArrowRight size={15}/></span><span className="opening-save-after">Enquiry saved <Check size={15}/></span></div>
     </div>
    </div>
    <div className="opening-auto-cursor"><MousePointer2 size={26} fill="currentColor"/><span>Your team</span></div>
    <div className="opening-toast"><span><Check size={16}/></span><div><strong>Saved. Ready for your team.</strong><small>One less thing to keep track of.</small></div></div>
    <div className="opening-loose-card loose-order"><FileText size={22}/><div><strong>New order</strong><span>Which file was it in?</span></div></div>
    <div className="opening-loose-card loose-message"><MessageSquare size={22}/><div><strong>Customer message</strong><span>Waiting for a reply</span></div></div>
    <div className="opening-loose-card loose-marketing"><Megaphone size={22}/><div><strong>Next post</strong><span>Still on the to-do list</span></div></div>
   </div></div></div>
  </div>
  <footer className="opening-footer"><div className="opening-steps" aria-hidden="true"><span className="opening-step-understand">Understand</span><ArrowRight size={13}/><span className="opening-step-build">Build</span><ArrowRight size={13}/><span className="opening-step-grow">Grow</span></div><span className="opening-footer-note">A short introduction.</span><div className="opening-progress" aria-hidden="true"><div className="opening-progress-fill"/></div></footer>
 </div>;
}
