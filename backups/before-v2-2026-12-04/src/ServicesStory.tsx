import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import type { MouseEvent } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, FileText, Megaphone, MessageSquare, Pause, Play, Search, Send, Users } from 'lucide-react';
import type { Content, Service } from './store';
import { isMarketing } from './marketing';
import { hrefFor } from './navigation';

gsap.registerPlugin(ScrollTrigger,ScrollToPlugin,useGSAP);
type Details=Record<string,{bangla:string;for:string;example:string;includes:string[];note?:string}>;
type Icons=Record<string,typeof Code2>;

function ServiceKeywords({services,icons,label}:{services:Service[];icons:Icons;label:string}){
 const root=useRef<HTMLDivElement>(null),manual=useRef(false),sync=useRef<()=>void>(()=>{});const [paused,setPaused]=useState(false);
 useEffect(()=>{manual.current=paused;sync.current();},[paused]);
 useGSAP(()=>{const element=root.current!;const media=gsap.matchMedia();media.add('(prefers-reduced-motion: no-preference)',()=>{
  const track=element.querySelector<HTMLElement>('.keyword-track')!;let visible=false,hover=false,focus=false;
  const tween=gsap.fromTo(track,{xPercent:0},{xPercent:-50,repeat:-1,duration:100,ease:'none',paused:true});
  const update=()=>tween.paused(!visible||hover||focus||manual.current||document.hidden);sync.current=update;
  const resize=new ResizeObserver(()=>tween.duration(Math.max(35,track.scrollWidth/2/20)));resize.observe(track);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();});observer.observe(element);
  const enter=()=>{hover=true;update();},leave=()=>{hover=false;update();},focusIn=()=>{focus=true;update();},focusOut=(e:FocusEvent)=>{focus=element.contains(e.relatedTarget as Node);update();};
  element.addEventListener('pointerenter',enter);element.addEventListener('pointerleave',leave);element.addEventListener('focusin',focusIn);element.addEventListener('focusout',focusOut);document.addEventListener('visibilitychange',update);
  return()=>{resize.disconnect();observer.disconnect();element.removeEventListener('pointerenter',enter);element.removeEventListener('pointerleave',leave);element.removeEventListener('focusin',focusIn);element.removeEventListener('focusout',focusOut);document.removeEventListener('visibilitychange',update);sync.current=()=>{};};
 });return()=>media.revert();},{scope:root});
 if(!services.length)return null;
 return <div className="service-keywords" ref={root} aria-label={label}><div className="keyword-window"><div className="keyword-track">{[0,1].map(group=><div className="keyword-group" key={group} aria-hidden={group===1?true:undefined}>{[0,1,2].map(repeat=>services.map(service=>{const Icon=icons[service.id]||Code2,copy=group>0||repeat>0;return <a className={`keyword-button ${copy?'keyword-copy':''}`} href={`#${service.id}`} tabIndex={copy?-1:undefined} aria-hidden={copy?true:undefined} onPointerDown={copy?e=>e.preventDefault():undefined} key={`${repeat}-${service.id}`}><Icon size={17} aria-hidden="true"/>{service.title}<ArrowDown size={14} aria-hidden="true"/></a>;}))}</div>)}</div></div><div className="keyword-controls"><span>Choose a service. Hover to pause.</span><button aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?<Play size={13}/>:<Pause size={13}/>}<span>{paused?'Resume':'Pause'}</span></button></div></div>;
}

function StoryPreview({area,content}:{area:'development'|'marketing';content:Content}){
 const project=content.software?.find(p=>p.id==='utsob')||content.software?.find(p=>p.image);
 if(area==='development'&&project?.image)return <a className="chapter-project tilt-card" href={hrefFor(`/software/${project.id}`)}><div className="chapter-project-top"><Code2 size={16}/><span>A real project from our team</span><ArrowUpRight size={17}/></div><img src={project.image} alt={`${project.title} website preview`} loading="lazy"/><div className="chapter-project-bottom"><strong>{project.title}</strong><span>See what we built <ArrowUpRight size={15}/></span></div></a>;
 return <div className="chapter-marketing-preview tilt-card"><div className="marketing-preview-title"><Megaphone size={23}/><strong>A plan to reach people</strong></div><div className="marketing-preview-row"><span><FileText size={20}/></span><div><strong>Useful content</strong><small>Show what your business offers.</small></div><Check size={16}/></div><div className="marketing-preview-row"><span><Send size={20}/></span><div><strong>Clear campaigns</strong><small>Reach the people you want to help.</small></div><Check size={16}/></div><div className="marketing-preview-row"><span><Search size={20}/></span><div><strong>Easy to find</strong><small>Help customers find you on Google.</small></div><Check size={16}/></div><p>Example plan. We agree on your work together.</p></div>;
}

export default function ServicesStory({content,details,icons}:{content:Content;details:Details;icons:Icons}){
 const root=useRef<HTMLDivElement>(null);
 const {contextSafe}=useGSAP(()=>{const media=gsap.matchMedia();media.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.from('.services-story-map>div',{y:22,rotationY:-5,stagger:.12,duration:1,ease:'expo.out'});
  gsap.utils.toArray<HTMLElement>('.chapter-header').forEach(header=>{gsap.from(header.querySelector('.chapter-heading-copy'),{y:16,opacity:.7,duration:.8,ease:'expo.out',scrollTrigger:{trigger:header,start:'top 82%',once:true}});});
  gsap.utils.toArray<HTMLElement>('.story-service').forEach(section=>{const tl=gsap.timeline({scrollTrigger:{trigger:section,start:'top 80%',once:true},defaults:{ease:'expo.out'}});tl.from(section.querySelector('.story-service-copy'),{y:16,opacity:.7,duration:.75}).from(section.querySelector('.story-service-facts'),{x:12,opacity:.75,rotationY:-2,duration:.75},'-.65').from(section.querySelectorAll('.story-service-facts li svg'),{scale:.65,stagger:.045,duration:.4},'-.4');ScrollTrigger.create({trigger:section,start:'top 65%',end:'bottom 35%',toggleClass:'is-reading'});});
  gsap.from('.chapter-bridge .bridge-arrow',{y:-15,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.chapter-bridge',start:'top 82%',once:true}});
 });return()=>media.revert();},{scope:root});
 const navigate=contextSafe((event:MouseEvent<HTMLDivElement>)=>{
  const link=(event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if(!link||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const hash=link.getAttribute('href')!,target=document.getElementById(decodeURIComponent(hash.slice(1)));if(!target)return;
  event.preventDefault();const keyboard=event.detail===0;
  if(location.hash!==hash)history.pushState(null,'',hash);
  const finish=()=>{if(keyboard)target.focus({preventScroll:true});};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){target.scrollIntoView({behavior:'instant',block:'start'});finish();}
  else gsap.to(window,{scrollTo:{y:target,offsetY:112,autoKill:true},duration:.85,ease:'power3.inOut',overwrite:'auto',onComplete:finish});
 });
 return <div className="services-story" ref={root} onClick={navigate}>
  <section className="services-story-hero section"><div><h1 className="page-title"><span className="title-line"><span>Build your tools.</span></span><span className="title-line"><span>Reach your customers.</span></span></h1><p className="page-description">Two kinds of service. One team. We build the tools your business needs and help more people find you.</p><p className="story-bangla" lang="bn">আপনার কাজ সহজ করুন। নতুন কাস্টমারের কাছে পৌঁছান।</p><div className="story-hero-actions"><a className="button button-primary" href="#development"><Code2 size={18}/>Development services <ArrowDown size={16}/></a><a className="button button-outline" href="#marketing"><Megaphone size={18}/>Marketing services <ArrowDown size={16}/></a></div></div><div className="services-story-map"><div className="story-map-development"><Code2 size={30}/><h2>Make work easier.</h2><p>Websites, apps, and software.</p><span>Your tools <ArrowRight size={17}/>Your team</span></div><ArrowDown className="story-map-arrow" size={22} aria-hidden="true"/><div className="story-map-marketing"><Megaphone size={30}/><h2>Help people find you.</h2><p>Content, online ads, and Google.</p><span>Your business <ArrowRight size={17}/>Your customers</span></div></div></section>
  {(['development','marketing'] as const).map(area=>{const marketing=area==='marketing',services=content.services.filter(s=>isMarketing(s)===marketing),Icon=marketing?Megaphone:Code2;return <div key={area}>
   {marketing&&<section className="chapter-bridge section"><span className="bridge-arrow" aria-hidden="true"><ArrowDown size={30}/></span><div><h2>Your tools are ready.<br/>Now help people find you.</h2><p>Already have a website or app? You can start with marketing. Choose one part or work with us on both.</p></div><a href="#marketing" className="simple-link">Explore marketing <ArrowDown size={17}/></a></section>}
   <section id={area} className={`service-chapter chapter-${area}`} tabIndex={-1} aria-labelledby={`${area}-heading`}>
    <div className="chapter-header section"><div className="chapter-heading-copy"><span className="chapter-icon" aria-hidden="true"><Icon size={35}/></span><h2 id={`${area}-heading`}>{marketing?'Digital marketing':'Development'}<br/><span>services.</span></h2><p className="chapter-purpose">{marketing?'Reach people. Start more conversations.':'Build better tools. Make daily work easier.'}</p><p>{marketing?'Content, ads, and Google search help customers understand what you offer and get in touch. We agree on the goal, budget, and plan before starting.':'A website, an app, or software built around your business. We first understand the problem, then agree on the features, cost, and timeline.'}</p><div className="chapter-owner"><Users size={17}/>{marketing?'Client planning & marketing with Shezan':'Development & technical work with Samir'}</div></div><StoryPreview area={area} content={content}/></div>
    <ServiceKeywords services={services} icons={icons} label={`${marketing?'Marketing':'Development'} service shortcuts`}/>
    <div className="chapter-services">{services.map(service=>{const detail=details[service.id],ServiceIcon=icons[service.id]||Code2;return <article className="story-service section" tabIndex={-1} id={service.id} key={service.id}><div className="story-service-copy"><div className="story-service-heading"><span aria-hidden="true"><ServiceIcon size={28}/></span><h3>{service.title}</h3></div>{detail&&<p className="story-service-bangla" lang="bn">{detail.bangla}</p>}<p className="story-service-summary">{service.description}</p>{detail&&<div className="story-example"><strong>A simple example</strong><p>{detail.example}</p></div>}<a className="button button-story" href={hrefFor(`/contact?service=${service.id}`)}>Ask about this service <MessageSquare size={17}/></a></div><div className="story-service-facts"><div className="story-facts-inner tilt-card"><h4>What you can get</h4><ul>{(detail?.includes||service.tags).map(item=><li key={item}><Check size={17}/>{item}</li>)}</ul><h4>Who it helps</h4><p>{detail?.for||'Businesses that need help with their tools or marketing.'}</p></div>{detail?.note&&<p className="story-budget-note"><FileText size={17}/><span>{detail.note}</span></p>}</div></article>;})}</div>
   </section>
  </div>;})}
  <section className="section story-help"><MessageSquare size={34} aria-hidden="true"/><h2>Start with your problem.<br/>We’ll help with the plan.</h2><p>You don’t need to choose the right software or marketing words. Tell us what is happening in your business, in Bangla or English.</p><a className="button button-primary" href={hrefFor('/contact')}>Help me choose <ArrowUpRight size={18}/></a></section>
 </div>;
}
