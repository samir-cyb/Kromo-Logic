import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, PointerEvent as ReactPointerEvent } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, Check, Pause, Play, Sparkles } from 'lucide-react';
import type { Content } from './store';
import { hrefFor } from './navigation';
import { isMarketing } from './marketing';
import { matchScenario, scenarios } from './heroScenarios';
import type { PreviewKind, Scenario } from './heroScenarios';
import brandMark from './assets/kromo-mark.svg';
import shezanPortrait from './assets/team/shezan.jpeg';
import './hero.css';

gsap.registerPlugin(useGSAP);

type Details = Record<string, { includes: string[]; note?: string }>;
const ROTATE_MS = 4800;

function Preview({ kind }: { kind: PreviewKind }) {
  const bars = [46, 68, 54, 82, 63, 94, 76];
  switch (kind) {
    case 'store':
      return <div className="pv pv-store">
        <div className="pv-nav deck-pop"><b>Your shop</b><i /><i /><span>Cart</span></div>
        <div className="pv-banner deck-pop"><strong>New arrivals</strong><span>Order online</span></div>
        <div className="pv-products">{[0, 1, 2].map(n => <div className="pv-product deck-pop" key={n}><i /><b /><span /></div>)}</div>
      </div>;
    case 'app':
      return <div className="pv pv-app">
        {['Today’s visit', 'Update'].map((title, n) => <div className={`pv-phone deck-pop phone-${n}`} key={title}>
          <em /><strong>{title}</strong>
          {n === 0 ? <><div className="pv-row"><i /><b /></div><div className="pv-row"><i /><b /></div><div className="pv-row"><i /><b /></div></>
            : <><div className="pv-field" /><div className="pv-field tall" /></>}
          <span>{n === 0 ? 'Add update' : 'Send'}</span>
        </div>)}
      </div>;
    case 'software':
      return <div className="pv pv-software">
        <div className="pv-side">{[0, 1, 2, 3, 4].map(n => <i key={n} />)}</div>
        <div className="pv-main">
          <div className="pv-stats">{['Sales', 'Stock', 'Invoices'].map(label => <div className="deck-pop" key={label}><span>{label}</span><b /></div>)}</div>
          <div className="pv-chart deck-pop">{bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />)}</div>
        </div>
      </div>;
    case 'automation':
      return <div className="pv pv-auto">
        <svg viewBox="0 0 400 200" preserveAspectRatio="none"><path pathLength="1" d="M60 100 C130 100 130 44 200 44 S270 100 340 100" /><path pathLength="1" d="M60 100 C130 100 130 156 200 156 S270 100 340 100" /></svg>
        <span className="node n-a deck-pop">New order</span><span className="node n-b deck-pop">Save record</span><span className="node n-c deck-pop">Notify team</span><span className="node n-d deck-pop">Done <Check size={13} /></span>
      </div>;
    case 'assistant':
      return <div className="pv pv-chat">
        <p className="bubble ask deck-pop">Are you open on Friday?</p>
        <p className="bubble reply deck-pop">Let me check your business hours for that.</p>
        <p className="bubble ask deck-pop">Can I talk to someone?</p>
        <p className="bubble reply deck-pop typing"><i /><i /><i /></p>
      </div>;
    case 'support':
      return <div className="pv pv-support">
        {['Contact form not sending', 'Update product page', 'Add new opening hours'].map((task, i) => <div className="ticket deck-pop" key={task}><span className={`tick tick-${i}`}><Check size={13} /></span><b>{task}</b><small>{['Fixed', 'Testing', 'Planned'][i]}</small></div>)}
      </div>;
    default:
      return <div className="pv pv-calendar">
        {Array.from({ length: 14 }, (_, i) => <div className={`day deck-pop${[1, 4, 8, 11].includes(i) ? ' posted' : ''}`} key={i}>{[1, 4, 8, 11].includes(i) && <><i /><b /></>}</div>)}
      </div>;
  }
}

export default function HeroDeck({ content, details, active }: { content: Content; details: Details; active: boolean }) {
  const available = useMemo(() => scenarios.filter(s => content.services.some(service => service.id === s.id)), [content.services]);
  const root = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [id, setId] = useState(available[0]?.id ?? '');
  const [text, setText] = useState('');
  const [touched, setTouched] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [message, setMessage] = useState('');
  const [unmatched, setUnmatched] = useState(false);
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const first = useRef(true);

  const scenario: Scenario | undefined = available.find(s => s.id === id) ?? available[0];
  const service = content.services.find(s => s.id === scenario?.id);
  const project = content.software?.find(p => p.id === scenario?.projectId && p.image);
  const detail = scenario ? details[scenario.id] : undefined;
  const includes = (detail?.includes ?? service?.tags ?? []).slice(0, 4);
  const marketing = service ? isMarketing(service) : false;
  const running = active && visible && !reduced && !paused && !touched;

  useEffect(() => {
    const element = root.current!;
    let onScreen = true;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { threshold: 0.2 });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  // Until the visitor interacts, the deck demonstrates itself: type a sample, then move on.
  useEffect(() => {
    if (!running || !scenario) return;
    let length = 0;
    const field = input.current!;
    const typing = window.setInterval(() => {
      length += 1;
      field.placeholder = scenario.sample.slice(0, length);
      if (length >= scenario.sample.length) clearInterval(typing);
    }, 34);
    const next = window.setTimeout(() => {
      const index = available.indexOf(scenario);
      setId(available[(index + 1) % available.length].id);
    }, ROTATE_MS);
    return () => { clearInterval(typing); clearTimeout(next); };
  }, [running, scenario, available]);

  useEffect(() => {
    if (!running && input.current) input.current.placeholder = 'Example: I need a website for my shop…';
  }, [running]);

  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (reduced) return;
    gsap.fromTo('.deck-swap', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: 'power3.out', overwrite: true });
    gsap.fromTo('.deck-pop', { y: 16, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.6, stagger: 0.035, ease: 'expo.out', clearProps: 'transform,opacity' });
    gsap.fromTo('.roll-word', { yPercent: 105, rotationX: -50 }, { yPercent: 0, rotationX: 0, duration: 0.7, ease: 'expo.out' });
  }, { scope: root, dependencies: [scenario?.id] });

  // Pointer light and a small tilt, written straight to transforms. Bounds are read once per hover.
  const bounds = useRef<DOMRect | null>(null);
  const tilt = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc; lx: gsap.QuickToFunc; ly: gsap.QuickToFunc } | null>(null);
  const { contextSafe } = useGSAP({ scope: root });
  const move = contextSafe((event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch') return;
    const stage = event.currentTarget;
    if (!tilt.current) {
      const options = { duration: 0.7, ease: 'power3.out' };
      gsap.set('.bento', { transformPerspective: 1400 });
      tilt.current = { x: gsap.quickTo('.bento', 'rotationX', options), y: gsap.quickTo('.bento', 'rotationY', options), lx: gsap.quickTo('.deck-light', 'x', options), ly: gsap.quickTo('.deck-light', 'y', options) };
    }
    bounds.current ??= stage.getBoundingClientRect();
    const box = bounds.current;
    const px = (event.clientX - box.left) / box.width, py = (event.clientY - box.top) / box.height;
    tilt.current.x((0.5 - py) * 3.2); tilt.current.y((px - 0.5) * 4);
    tilt.current.lx(px * box.width); tilt.current.ly(py * box.height);
  });
  const leave = () => { bounds.current = null; tilt.current?.x(0); tilt.current?.y(0); };
  useEffect(() => {
    const stale = () => { bounds.current = null; };
    window.addEventListener('scroll', stale, { passive: true });
    window.addEventListener('resize', stale);
    return () => { window.removeEventListener('scroll', stale); window.removeEventListener('resize', stale); };
  }, []);

  const choose = (next: Scenario) => {
    setTouched(true); setUnmatched(false); setText(''); setId(next.id);
    setMessage(`Showing a plan preview for ${next.chip}.`);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (!text.trim()) { input.current?.focus(); setMessage('Write what you need, or choose an option.'); return; }
    const match = matchScenario(text, available);
    setUnmatched(!match);
    if (match) setId(match);
    const found = available.find(s => s.id === match);
    setMessage(found ? `Closest match: ${found.chip}.` : 'No close match. Send us your note and we will help you choose.');
  };

  const query = new URLSearchParams();
  if (scenario && !unmatched) query.set('service', scenario.id);
  if (text.trim()) query.set('brief', text.trim().slice(0, 600));
  const contact = hrefFor(`/contact${query.toString() ? `?${query}` : ''}`);

  return <section className={`deck-hero${visible ? '' : ' is-offscreen'}`} ref={root} aria-labelledby="kromo-title">
    <div className="deck-backdrop" aria-hidden="true"><i className="aurora aurora-a" /><i className="aurora aurora-b" /><i className="deck-grid" /></div>
    <div className="deck-inner">
      <div className="deck-copy">
        <h1 className="page-title kinetic-title" id="kromo-title">{content.headline.split('\n').map((line, i) =>
          <span className="title-line" key={i}><span>{line}</span></span>)}</h1>
        {scenario && <p className="roll" aria-hidden="true">We build <span className="roll-window"><span className="roll-word" key={scenario.id}>{scenario.word}</span></span></p>}
        <p className="page-description">{content.subheading}</p>

        <form className="composer page-actions" onSubmit={submit}>
          <label htmlFor="need"><Sparkles size={15} aria-hidden="true" />What does your business need?</label>
          <div className="composer-field">
            <input id="need" name="need" type="text" ref={input} value={text} maxLength={600} autoComplete="off" placeholder="Example: I need a website for my shop…"
              onFocus={() => setTouched(true)} onChange={e => { setText(e.target.value); setUnmatched(false); }} />
            <button type="submit"><span>Show plan</span><ArrowRight size={16} aria-hidden="true" /></button>
          </div>
          <div className="composer-chips" role="group" aria-label="Choose a type of project">
            {available.filter(s => !['ads', 'seo', 'support'].includes(s.id)).map(s =>
              <button type="button" key={s.id} aria-pressed={scenario?.id === s.id && !unmatched} onClick={() => choose(s)}>{s.chip}</button>)}
          </div>
          <p className="composer-note">{unmatched ? 'No close match yet. Send your note and we will help you choose.' : 'A quick preview from our service list. A person confirms your real plan.'}</p>
          <p className="sr-only" role="status">{message}</p>
        </form>

        <div className="deck-actions page-actions">
          <a className="button button-primary" href={contact}>Discuss this plan <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className="button kromo-outline" href={hrefFor('/services')}>All services <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>

      {scenario && service && <div className="deck-stage" onPointerMove={move} onPointerLeave={leave}>
        <div className="bento">
          <i className="deck-light" aria-hidden="true" />
          <article className="tile tile-preview" aria-label={`Example preview: ${service.title}`}>
            <header><img src={brandMark} alt="" width="26" height="24" /><div className="deck-swap"><strong>{service.title}</strong><small>Example preview</small></div>
              {!reduced && <button type="button" className="deck-pause" onClick={() => { if (touched) { setTouched(false); setPaused(false); setText(''); setUnmatched(false); } else setPaused(!paused); }} aria-label={paused || touched ? 'Play the preview tour' : 'Pause the preview tour'}>{paused || touched ? <Play size={13} /> : <Pause size={13} />}</button>}
            </header>
            <div className="preview-frame" aria-hidden="true"><Preview kind={scenario.preview} /></div>
            <div className="tour-progress" aria-hidden="true">{running && <i key={scenario.id} style={{ animationDuration: `${ROTATE_MS}ms` }} />}</div>
          </article>

          <article className="tile tile-flow">
            <h2>How it flows</h2>
            <ol>{scenario.flow.map((step, i) => <li className="deck-swap" key={step}><span aria-hidden="true">{i + 1}</span>{step}</li>)}</ol>
            <i className="flow-pulse" aria-hidden="true" />
          </article>

          <article className="tile tile-includes">
            <h2>What you can get</h2>
            <ul>{includes.map(item => <li className="deck-swap" key={item}><Check size={14} aria-hidden="true" />{item}</li>)}</ul>
          </article>

          {project && !marketing
            ? <a className="tile tile-proof" href={hrefFor(`/software/${project.id}`)}>
              <img className="deck-swap" key={project.id} src={project.image} alt="" width="640" height="400" decoding="async" />
              <span className="deck-swap"><small>A project from our team</small><strong>{project.title} <ArrowUpRight size={15} aria-hidden="true" /></strong></span>
            </a>
            : <a className="tile tile-proof tile-person" href={hrefFor(marketing ? '/about' : '/software')}>
              {marketing ? <img className="deck-swap" src={shezanPortrait} alt="" width="896" height="1195" decoding="async" /> : <img className="deck-swap plain" src={brandMark} alt="" width="520" height="470" />}
              <span className="deck-swap"><small>{marketing ? 'Client planning & marketing' : 'Our work'}</small><strong>{marketing ? 'With Shezan' : 'See our software'} <ArrowUpRight size={15} aria-hidden="true" /></strong>{detail?.note && <em>Ad budget is separate.</em>}</span>
            </a>}
        </div>
      </div>}
    </div>
  </section>;
}
