import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Code2, MessageCircle, Pause, Play } from 'lucide-react';
import type { Content } from './store';
import { mainChoices, matchScenario, scenarios } from './heroScenarios';
import type { Scenario } from './heroScenarios';
import { detailsFor } from './catalog';
import { composeMessage, whatsappLink } from './send';
import { iconMap } from './icons';
import { useLang } from './i18n';
import Scene from './HeroScenes';
import './hero.css';

const ROTATE_MS = 5600;
type Answer = { kind: 'empty' | 'found' | 'unknown'; stamp: number };

export default function HeroDeck({ content, active }: { content: Content; active: boolean }) {
  const { lang, t, hrefFor } = useLang();
  const language = lang === 'bn' ? 1 : 0;
  const available = useMemo(() => scenarios.filter(s => content.services.some(service => service.id === s.id)), [content.services]);
  const choices = useMemo(() => {
    const main = available.filter(s => mainChoices.includes(s.id));
    return main.length ? main : available.slice(0, 6);
  }, [available]);
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [id, setId] = useState(choices[0]?.id ?? '');
  const [text, setText] = useState('');
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(true);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [reduced] = useState(() => typeof window === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches);

  const scenario: Scenario | undefined = available.find(s => s.id === id) ?? available[0];
  const service = content.services.find(s => s.id === scenario?.id);
  const project = content.software?.find(p => p.id === scenario?.projectId && p.image);
  const detail = service ? detailsFor(service, lang) : undefined;
  const running = active && visible && !reduced && !touched;
  const example = t('I want to sell clothes online', 'আমি অনলাইনে কাপড় বিক্রি করতে চাই');

  useEffect(() => {
    const element = root.current!;
    let onScreen = true;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { threshold: 0.15 });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  // Until the visitor touches something, the hero shows one service after another.
  useEffect(() => {
    if (!running || !scenario) return;
    const timer = window.setTimeout(() => {
      const index = choices.indexOf(scenario);
      setId(choices[(index + 1) % choices.length].id);
    }, ROTATE_MS);
    return () => clearTimeout(timer);
  }, [running, scenario, choices]);

  /** Brings the result card on screen when it is mostly below the fold (phones). */
  const showCard = () => requestAnimationFrame(() => {
    const element = card.current;
    if (element && element.getBoundingClientRect().top > innerHeight * 0.45) element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  });

  const choose = (next: Scenario) => {
    setTouched(true); setAnswer(null); setText(''); setId(next.id); showCard();
  };
  const ask = (value: string) => {
    setTouched(true);
    const stamp = Date.now();
    if (!value.trim()) { setAnswer({ kind: 'empty', stamp }); input.current?.focus(); return; }
    const match = matchScenario(value, available);
    setAnswer({ kind: match ? 'found' : 'unknown', stamp });
    if (match) { setId(match); input.current?.blur(); showCard(); }
  };
  const submit = (event: FormEvent) => { event.preventDefault(); ask(text); };

  const brief = text.trim().slice(0, 600);
  const query = new URLSearchParams();
  if (scenario && answer?.kind !== 'unknown') query.set('service', scenario.id);
  if (brief) query.set('brief', brief);
  const contact = hrefFor(`/contact${query.toString() ? `?${query}` : ''}`);
  const greeting = t('Hello Kromo Logic, I need help.', 'হ্যালো Kromo Logic, আমার ব্যবসার একটা কাজ নিয়ে কথা বলতে চাই।');
  const chat = whatsappLink(composeMessage([
    [t('Service', 'কাজের ধরন'), answer?.kind === 'unknown' ? undefined : service?.title],
    [t('What I need', 'যে কাজে সাহায্য চাই'), brief],
  ], greeting));

  return <section className={`deck-hero${visible ? '' : ' is-offscreen'}${active ? ' is-ready' : ''}`} ref={root} aria-labelledby="kromo-title">
    <div className="deck-backdrop" aria-hidden="true"><i className="aurora aurora-a" /><i className="aurora aurora-b" /><i className="deck-grid" /></div>
    <div className="deck-inner">
      <div className="deck-copy">
        <h1 className="page-title kinetic-title" id="kromo-title">{content.headline.split('\n').map((line, i) =>
          <span className="title-line" key={i}><span>{line}</span></span>)}</h1>
        <p className="page-description">{content.subheading}</p>

        <div className="pick page-actions">
          <div className="pick-head">
            <h2>{t('What do you need? Tap one.', 'কী করতে চান? নিচে একটি বেছে নিন।')}</h2>
            {!reduced && <button type="button" className="deck-pause" onClick={() => { if (touched) { setAnswer(null); setText(''); } setTouched(!touched); }}
              aria-label={touched ? t('Start the examples again', 'আবার দেখান') : t('Stop the examples', 'বদলানো থামান')}>{touched ? <Play size={14} /> : <Pause size={14} />}</button>}
          </div>
          <div className="pick-grid" role="group" aria-label={t('Services', 'কাজের ধরন')}>
            {choices.map(choice => {
              const Icon = iconMap[choice.id] ?? Code2;
              const selected = scenario?.id === choice.id;
              return <button type="button" key={choice.id} data-choice={choice.id} aria-pressed={selected} onClick={() => choose(choice)}>
                <Icon size={22} aria-hidden="true" /><span>{choice.label[language]}</span>
                {selected && running && <i className="pick-timer" aria-hidden="true" style={{ animationDuration: `${ROTATE_MS}ms` } as CSSProperties} />}
              </button>;
            })}
          </div>
        </div>

        <form className="ask page-actions" onSubmit={submit} noValidate>
          <label htmlFor="need">{t('Or write it in your own words', 'চাইলে কী করতে চান, লিখেও বলতে পারেন।')}</label>
          <div className={`ask-field${answer?.kind === 'empty' ? ' is-missing' : ''}`}>
            <input id="need" name="need" type="text" ref={input} value={text} maxLength={600} autoComplete="off" enterKeyHint="go"
              placeholder={t('Type here…', 'এখানে লিখুন…')} aria-describedby="ask-answer"
              onFocus={() => setTouched(true)} onChange={event => { setText(event.target.value); setAnswer(null); }} />
            <button type="submit">{t('Show plan', 'আমাকে দেখান')}<ArrowRight size={16} aria-hidden="true" /></button>
          </div>
          <div id="ask-answer" className="ask-answer" role="status">
            {!answer && <p className="ask-hint">{t('Example:', 'যেমন:')} <button type="button" onClick={() => { setText(example); ask(example); }}>{example}</button></p>}
            {answer?.kind === 'empty' && <div className="answer answer-empty" key={answer.stamp}>
              <p>{t('Please write something first.', 'খালি ঘরে আগে লিখুন কী করতে চান।')}</p>
              <button type="button" onClick={() => { setText(example); ask(example); }}>{t('Show me an example', 'একটা উদাহরণ দেখুন')}</button>
            </div>}
            {answer?.kind === 'found' && service && <div className="answer answer-found" key={answer.stamp}>
              <p><Check size={17} aria-hidden="true" /><span>{t('You may need:', 'এটা আপনার কাজে লাগতে পারে:')} <strong>{service.title}</strong></span></p>
              <a href={chat} target="_blank" rel="noopener noreferrer">{t('Send on WhatsApp', 'WhatsApp-এ পাঠান')}</a>
            </div>}
            {answer?.kind === 'unknown' && <div className="answer answer-unknown" key={answer.stamp}>
              <p>{t('We are not sure yet. Send it to us and we will help.', 'ঠিক কী দরকার, বুঝতে পারিনি। আমাদের মেসেজে একটু বলবেন?')}</p>
              <a href={chat} target="_blank" rel="noopener noreferrer">{t('Send on WhatsApp', 'WhatsApp-এ পাঠান')}</a>
            </div>}
          </div>
        </form>
      </div>

      {scenario && service && detail && <article className={`need-view${answer?.kind === 'found' ? ' is-answer' : ''}`} ref={card} data-service={scenario.id} aria-label={service.title}>
        {answer?.kind === 'found' && <span className="view-flash" key={answer.stamp} aria-hidden="true" />}
        <header key={`h-${scenario.id}`}>
          <h2>{service.title}</h2>
          <span>{answer?.kind === 'found' ? t('Your plan', 'যা করতে পারেন') : t('Example picture', 'নমুনা ছবি')}</span>
        </header>
        <div className="view-picture" key={`s-${scenario.id}-${lang}`}><Scene id={scenario.id} /></div>
        <div className="view-body" key={`b-${scenario.id}`}>
          <p>{detail.example || service.description}</p>
          <ul>{detail.includes.slice(0, 3).map(item => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
        </div>
        <div className="view-actions">
          <a className="button button-whatsapp" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{t('Ask on WhatsApp', 'WhatsApp-এ জিজ্ঞেস করুন')}</a>
          <a className="button kromo-outline" href={contact}>{t('Send a message', 'মেসেজ পাঠান')}</a>
        </div>
        <a className="view-more" href={hrefFor(`/services#${scenario.id}`)}>{t('See full details', 'কাজটা বুঝে নিন')}<ArrowRight size={14} aria-hidden="true" /></a>
        {project && <a className="view-project" href={hrefFor(`/software/${project.id}`)}>
          <img src={project.image} alt="" width="64" height="40" decoding="async" />
          <span>{t('A real project by our team:', 'আমাদের বানানো একটি উদাহরণ দেখুন:')} <strong>{project.title}</strong></span><ArrowUpRight size={16} aria-hidden="true" />
        </a>}
      </article>}
    </div>
  </section>;
}
