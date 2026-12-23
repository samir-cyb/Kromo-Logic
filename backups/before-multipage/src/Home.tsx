import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Aperture, Check, ChevronDown, Code2, Command, Layers3, Menu, Mouse, Play, Plus, Send, Sparkles, Workflow, X } from 'lucide-react';
import type { FormEvent } from 'react';
import type { Content, Project } from './store';
import { getEnquiries, saveEnquiries } from './store';
import { homeHref, adminHref } from './navigation';
const Sculpture = lazy(() => import('./Sculpture'));
gsap.registerPlugin(ScrollTrigger,useGSAP);

export function Brand({name, light=false}:{name:string;light?:boolean}) { return <a href={homeHref} className={`brand ${light?'brand-light':''}`} aria-label={`${name} home`}><span className="brand-symbol"><span/><span/><i/></span><span>{name}</span></a>; }

function Intro({name,done}:{name:string;done:()=>void}) {
  const root=useRef<HTMLDivElement>(null);
  const completed=useRef(false);
  const finish=()=>{if(completed.current)return;completed.current=true;try{sessionStorage.setItem('orbit-forge:intro','seen');}catch{/* Playback still works without storage. */}done();};
  useGSAP(()=>{
    const timeline=gsap.timeline({onComplete:finish,defaults:{ease:'expo.out'}});
    timeline.from('.intro-logo',{opacity:0,y:14,duration:0.6},0)
      .from('.story-one span',{yPercent:110,stagger:0.12,duration:0.85},0.15)
      .to('.intro-orbit',{rotation:130,scale:1.15,duration:3.5,ease:'power2.inOut'},0)
      .to('.story-one',{y:-30,opacity:0,duration:0.4},1.5)
      .fromTo('.story-two',{y:35,opacity:0},{y:0,opacity:1,duration:0.75},1.75)
      .to('.intro-copy',{opacity:0,y:-25,duration:0.5},2.9)
      .to('.intro-logo',{opacity:0,duration:0.3},2.9)
      .to('.intro-top',{yPercent:-102,duration:1.05,ease:'power3.inOut'},3.05)
      .to('.intro-bottom',{yPercent:102,duration:1.05,ease:'power3.inOut'},3.05)
      .to('.intro-orbit',{opacity:0,scale:1.8,duration:0.65},2.9);
    const failSafe=window.setTimeout(finish,5500);
    return ()=>window.clearTimeout(failSafe);
  },{scope:root});
  useEffect(()=>{const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous;};},[]);
  return <div className="intro" ref={root} role="dialog" aria-modal="true" aria-label={`Welcome to ${name}`} onKeyDown={e=>{if(e.key==='Escape')finish();}}><div className="intro-top"/><div className="intro-bottom"/><div className="intro-logo"><Aperture size={22}/>{name}</div><div className="intro-orbit" aria-hidden="true"/><div className="intro-copy"><div className="story-one"><div><span>Every business</span></div><div><span>starts with an idea.</span></div></div><div className="story-two">Let’s build<br/>what comes next.<small>Websites. Software. Automation.</small></div></div><button className="intro-skip" onClick={finish} autoFocus>Skip intro <X size={15}/></button><span className="intro-foot">A little imagination. A lot of possibility.</span></div>;
}

export function ProjectArt({style}:{style:Project['style']}) {
  if(style==='commerce')return <div className="project-art commerce-art" aria-hidden="true"><div className="shop-window"><div className="shop-nav"><b>form & field</b><span>Objects for everyday living</span><span>Bag (0)</span></div><div className="shop-body"><div><span>Made to feel<br/>at home.</span><small>Considered objects.<br/>Everyday rituals.</small><i>Explore the collection</i></div><div className="vase-scene"><div className="vase-shadow"/><div className="vase vase-back"/><div className="vase vase-front"/><div className="branch"><i/><i/><i/><i/></div></div></div><div className="shop-bottom">Thoughtful by nature.<span>Something worth keeping.</span></div></div><span className="art-label">Storefront exploration</span></div>;
  if(style==='workspace')return <div className="project-art workspace-art" aria-hidden="true"><div className="mini-dashboard"><div className="mini-sidebar"><Command size={18}/><i/><i/><i/><i/></div><div className="mini-main"><div className="mini-header"><b>Good morning, Alex.</b><span>A little clarity for your day.</span></div><div className="mini-summary"><div><small>Orders today</small><b>24</b><span>Ready to move</span></div><div><small>In progress</small><b>08</b><span>Everything on track</span></div></div><div className="mini-table"><div><span>Recent orders</span><span>Status</span></div><div><span>OF–2048 <i>Studio essentials</i></span><em>Ready</em></div><div><span>OF–2047 <i>Weekend collection</i></span><em>Ready</em></div><div><span>OF–2046 <i>Everyday objects</i></span><em className="pending">Packing</em></div></div></div></div><span className="art-label">Synthetic interface demo</span></div>;
  return <div className="project-art assistant-art" aria-hidden="true"><div className="chat-window"><div className="chat-header"><span className="chat-avatar"><Sparkles size={17}/></span><div><b>A little help, on hand.</b><small>Your business assistant</small></div></div><div className="chat-bubble user-bubble">Can you help me book a consultation?</div><div className="chat-bubble">Of course. What are you hoping to work on?</div><div className="chat-options"><span>A new website</span><span>Automate a workflow</span></div><div className="chat-input">Tell me a little about it…<Send size={16}/></div></div><span className="art-label">Illustrative conversation</span></div>;
}

const faqs=[
  ['What can we build together?','Websites, online stores, mobile and desktop apps, custom business tools, and AI-powered automations. We start with the problem, then choose the right way to solve it.'],
  ['Do I need a fully formed idea?','Not at all. Tell us what is slowing your business down or what you want to make possible. We can work through the requirements together.'],
  ['How do pricing and timelines work?','They depend on the scope. After discovery, we propose clear deliverables, milestones, a timeline, and a price before development begins.'],
  ['What happens after launch?','We plan the handover, training, and support with you. Ongoing maintenance and improvements can be scoped separately, so you know what is covered.']
];

export function Home({content}:{content:Content}) {
  const root=useRef<HTMLDivElement>(null);
  const spotlight=useRef<HTMLDivElement>(null);
  const [intro,setIntro]=useState(()=>{try{return !sessionStorage.getItem('orbit-forge:intro') && !matchMedia('(prefers-reduced-motion: reduce)').matches && !location.hash;}catch{return false;}});
  const [menu,setMenu]=useState(false);
  const [activeService,setActiveService]=useState(0);
  const [activeFaq,setActiveFaq]=useState<number|null>(0);
  const [sent,setSent]=useState(false);
  const [formError,setFormError]=useState('');
  const [form,setForm]=useState({name:'',email:'',company:'',service:'',message:''});
  useGSAP(()=>{
    if(intro)return;
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.from('.hero-line > span',{yPercent:108,rotation:2,stagger:0.12,duration:1.1,ease:'expo.out'});
      gsap.from('.hero-copy,.hero-actions,.hero-foot',{opacity:0,y:18,stagger:0.09,duration:0.7,delay:0.3});
      gsap.from('.sculpture-stage',{opacity:0,scale:0.86,duration:1.6,ease:'expo.out'});
      gsap.to('.sculpture-stage',{y:65,rotation:5,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
      gsap.from('.statement-word',{opacity:0.6,stagger:0.08,scrollTrigger:{trigger:'.manifesto',start:'top 80%',end:'bottom 50%',scrub:1}});
      gsap.from('.project-item .project-art',{clipPath:'inset(12% 0 0 0 round 16px)',y:35,stagger:0.12,scrollTrigger:{trigger:'.projects-grid',start:'top 85%'},duration:1.1,ease:'expo.out'});
      gsap.to('.process-track',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.process-steps',start:'top 80%',end:'bottom 45%',scrub:0.8}});
    });
    mm.add('(pointer:fine) and (prefers-reduced-motion: no-preference)',()=>{
      if(!spotlight.current)return;
      const x=gsap.quickTo(spotlight.current,'x',{duration:0.7,ease:'power3.out'});
      const y=gsap.quickTo(spotlight.current,'y',{duration:0.7,ease:'power3.out'});
      const move=(e:PointerEvent)=>{x(e.clientX);y(e.clientY);};window.addEventListener('pointermove',move,{passive:true});
      return()=>window.removeEventListener('pointermove',move);
    });
    const refresh=()=>ScrollTrigger.refresh();document.fonts.ready.then(refresh);
    return()=>mm.revert();
  },{scope:root,dependencies:[intro],revertOnUpdate:true});
  useEffect(()=>{document.documentElement.style.scrollBehavior=intro?'auto':'smooth';return()=>{document.documentElement.style.scrollBehavior='';};},[intro]);
  const submit=(e:FormEvent)=>{
    e.preventDefault();setFormError('');
    if(!form.name.trim() || !form.email.trim() || !form.message.trim()){setFormError('Please add your name, email, and a little about your project.');return;}
    try {saveEnquiries([{...form,name:form.name.trim(),message:form.message.trim(),id:crypto.randomUUID(),createdAt:new Date().toISOString(),status:'New'},...getEnquiries()]);setSent(true);}
    catch{setFormError('Your browser could not save this enquiry. Allow local storage and try again.');}
  };
  const currentService=content.services[Math.min(activeService,content.services.length-1)];
  return <div className="site" ref={root}>
    <div className="cursor-spotlight" ref={spotlight} aria-hidden="true"/>
    {intro && <Intro name={content.name} done={()=>setIntro(false)}/>}
    <div inert={intro || undefined}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><Brand name={content.name}/><nav aria-label="Main navigation" className={menu?'nav-open':''}><a onClick={()=>setMenu(false)} href="#services">What we do</a><a onClick={()=>setMenu(false)} href="#work">Our playground</a><a onClick={()=>setMenu(false)} href="#about">The studio</a></nav><a href="#contact" className="button button-small header-cta">Let’s talk <span className="button-orbit"><Plus size={15}/></span></a><button className="menu-toggle" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        
        <div className="hero-layout"><div className="hero-content"><h1 id="hero-title">{content.headline.split('\n').map((line,i)=><span className="hero-line" key={i}><span>{line}</span></span>)}</h1><p className="hero-copy">{content.subheading}</p><div className="hero-actions"><a href="#contact" className="button button-primary">Build something with us <span className="button-orbit"><Plus size={17}/></span></a><a href="#work" className="text-link">Explore our thinking</a></div></div><div className="sculpture-stage"><div className="sculpture-halo"/><Suspense fallback={<div className="sculpture-fallback"><i/><i/></div>}><Sculpture/></Suspense><span className="sculpture-caption"><span className="caption-stroke"/>A new perspective.<br/>A better way forward.</span><span className="sculpture-coordinate">Ideas, set in motion.</span></div></div>
        <div className="hero-foot"><a href="#services" className="scroll-cue"><Mouse size={17}/><span>Good things below</span><ChevronDown size={15}/></a><p>Built with intention.<br/>Made for real life.</p><span className="hero-footmark">Thought meets possibility <Aperture size={18}/></span></div>
      </section>
      <section className="manifesto" id="about"><div className="manifesto-heading"><span className="small-orbit"/><h2>More than a website.<br/>A way forward.</h2></div><div className="manifesto-copy"><p>{'Your business has its own rhythm. Its own challenges. Its own next big thing. We bring design and development together to build what moves you forward.'.split(' ').map((word,i)=><span className="statement-word" key={i}>{word} </span>)}</p><div className="manifesto-bottom"><span>Small team.<br/>Thoughtful, hands-on work.</span><span>From the first conversation<br/>to what comes after launch.</span></div></div></section>
      <section className="services light-section" id="services"><div className="section-heading"><h2>A little imagination.<br/>The right expertise.</h2><p>From the thing you’ve been thinking about<br className="desktop-br"/> to the thing your business runs on.</p></div><div className="service-layout"><div className="service-list" role="tablist" aria-label="Our services">{content.services.map((service,i)=><button className={`service-tab ${i===activeService?'active':''}`} key={service.id} role="tab" aria-selected={i===activeService} aria-controls={`service-panel-${service.id}`} id={`service-tab-${service.id}`} tabIndex={i===activeService?0:-1} onClick={()=>setActiveService(i)} onKeyDown={e=>{if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?content.services.length-1:(i+(e.key==='ArrowDown'?1:-1)+content.services.length)%content.services.length;setActiveService(next);document.getElementById(`service-tab-${content.services[next].id}`)?.focus();}}}><span>{service.title}</span><span className="service-plus">{i===activeService?<X size={19}/>:<Plus size={19}/>}</span></button>)}</div><div className="service-panel" id={`service-panel-${currentService.id}`} role="tabpanel" aria-labelledby={`service-tab-${currentService.id}`} key={currentService.id}><div className={`service-graphic graphic-${activeService}`} aria-hidden="true">{activeService===0?<><div className="browser-shape"><div><i/><i/><i/></div><span/><span/><span/></div><div className="phone-shape"><span/><i/></div><span className="floating-code"><Code2 size={25}/></span></>:activeService===1?<><div className="connected-core"><Layers3 size={46}/></div><span className="connection-point cp1">Orders</span><span className="connection-point cp2">Inventory</span><span className="connection-point cp3">Your team</span><span className="connection-point cp4">Customers</span></>:<><div className="automation-line"/><span className="automation-node"><Workflow size={27}/></span><span className="automation-node"><Sparkles size={30}/></span><span className="automation-node"><Check size={27}/></span></>}</div><p>{currentService.description}</p><ul>{currentService.tags.map(tag=><li key={tag}>{tag}</li>)}</ul><a href="#contact" className="text-link dark-link">Let’s explore the possibilities <Plus size={16}/></a></div></div></section>
      <section className="work section-pad" id="work"><div className="section-heading"><h2>Some possibilities,<br/>made tangible.</h2><div><p>A glimpse of what we can build together.</p><span className="concept-note">Concept explorations, not client commissions.</span></div></div><div className="projects-grid">{content.projects.map(project=><article key={project.id} className={`project-item project-${project.style}`}><ProjectArt style={project.style}/><div className="project-meta"><span>{project.category}</span><span>Concept study</span></div><h3>{project.title}</h3><p>{project.description}</p></article>)}</div>{content.projects.length===0 && <p className="empty-projects">New explorations are taking shape. Tell us what you would like to build.</p>}</section>
      <section className="process section-pad" id="process"><div className="section-heading"><h2>Big ideas.<br/>Clear next steps.</h2><p>You’ll always know where we are,<br/>what’s next, and why it matters.</p></div><div className="process-steps"><div className="process-track"/>{[['Discover','First, we listen. Your business, your challenges, and what better could look like.'],['Shape','We turn the conversation into a clear plan, scope, and design you can see.'],['Build','Ideas become something real. We develop, test, and refine it with you.'],['Keep growing','Launch is a beginning. We hand over, support, and plan what comes next.']].map(([title,description],i)=><article key={title}><span className="step-number">{i+1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="faq section-pad"><h2>A few things<br/>you might be wondering.</h2><div>{faqs.map(([question,answer],i)=><div className={`faq-item ${activeFaq===i?'faq-active':''}`} key={question}><h3><button aria-expanded={activeFaq===i} aria-controls={`faq-${i}`} onClick={()=>setActiveFaq(activeFaq===i?null:i)}>{question}<Plus size={20}/></button></h3><div id={`faq-${i}`} hidden={activeFaq!==i}><p>{answer}</p></div></div>)}</div></section>
      <section className="contact" id="contact"><div className="contact-intro"><div className="contact-orbit" aria-hidden="true"><span/><span/><i/></div><h2>Your next chapter<br/>starts with a hello.</h2><p>A new idea. A stubborn problem. A better way to work.<br/>We’d love to hear what’s on your mind.</p><span className="contact-location">{content.location}</span>{content.email && <a href={`mailto:${content.email}`} className="contact-email">{content.email}</a>}</div><div className="contact-form-wrap">{sent?<div className="form-success" role="status"><span><Check size={30}/></span><h3>Your idea has a home.</h3><p>This preview saved your enquiry in this browser. It has not been sent to the team yet.</p><button className="button button-dark" onClick={()=>{setSent(false);setForm({name:'',email:'',company:'',service:'',message:''});}}>Write another enquiry <Plus size={16}/></button></div>:<form onSubmit={submit}><div className="form-row"><label>Your name<input autoComplete="name" required maxLength={100} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="What should we call you?"/></label><label>Email address<input autoComplete="email" type="email" required maxLength={200} value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@company.com"/></label></div><label>Company <span>(optional)</span><input autoComplete="organization" maxLength={150} value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="A little context helps"/></label><label>What are you thinking?<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option value="">Let’s figure it out together</option>{content.services.map(service=><option key={service.id}>{service.title}</option>)}</select></label><label>A little about your project<textarea required minLength={10} maxLength={5000} rows={3} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="The idea, the challenge, or the thing you wish worked better…"/></label>{formError && <p className="form-error" role="alert">{formError}</p>}<div className="form-submit"><button type="submit" className="button button-dark">Start the conversation <span className="button-orbit"><Plus size={18}/></span></button><small>Local preview: enquiries stay in this browser.<br/>No email is sent.</small></div></form>}</div></section>
    </main>
    <footer className="footer"><div><Brand name={content.name}/><p>Thoughtful software.<br/>A little more possibility.</p></div><div className="footer-links"><a href="#services">Our expertise</a><a href="#work">Our playground</a><a href="#contact">Say hello</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {content.name}</span><span>Made with intention, in Bangladesh.</span><div><button onClick={()=>{window.scrollTo({top:0,behavior:'instant'});setIntro(true);}}><Play size={12}/>Replay intro</button><a href={adminHref}>Studio admin</a></div></div></footer>
    </div>
  </div>;
}
