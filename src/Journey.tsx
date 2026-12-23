import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Check, Code2, FileText, MessageSquare, Pause, Play, Rocket } from 'lucide-react';
import { useLang } from './i18n';
import './journey.css';

const STEP_MS = 3400;

/** Four steps with a live status bar. It plays by itself while on screen; tapping a step takes over. */
export default function Journey() {
  const { t, n } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced] = useState(() => typeof window === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches);
  const running = visible && !paused && !reduced;

  const steps = [
    { icon: MessageSquare, short: t('Talk', 'কথা বলি'), title: t('Tell us your problem', 'কোন কাজটা করতে চান?'), text: t('Write or call. Use your own words.', 'আমাদের ফোন করুন বা মেসেজ দিন। এখন কাজটা কীভাবে করেন, একটু বলুন।'), result: t('We understand your need', 'আমরা আগে আপনার কথা শুনব।') },
    { icon: FileText, short: t('Plan', 'কাজ ঠিক করি'), title: t('Get a simple plan', 'আগে জেনে নিন কী বানাব।'), text: t('We tell you what we will build, the price and the time.', 'কত টাকা লাগবে আর কত দিন সময় লাগবে, আমরা জানাব।'), result: t('You say yes before we start', 'আপনি রাজি হলে কাজ শুরু করব।') },
    { icon: Code2, short: t('Build', 'বানাই'), title: t('We build and show you', 'কতটা বানালাম, দেখে নিন।'), text: t('You see the work as it grows. Ask for changes.', 'পুরো কাজ শেষ হওয়ার আগেই আপনাকে দেখাব। কিছু বদলাতে চাইলে তখনই বলুন।'), result: t('We test it together', 'চালিয়ে দেখব ঠিকমতো কাজ করছে কি না।') },
    { icon: Rocket, short: t('Start', 'চালু করি'), title: t('Start using it', 'এবার ব্যবহার করুন।'), text: t('We switch it on and teach your team.', 'আপনার জন্য চালু করে দেব। আপনি আর আপনার কর্মীরা কীভাবে চালাবেন, দেখিয়ে দেব।'), result: t('We help after that too', 'পরেও দরকার হলে সাহায্য করব।') },
  ];

  useEffect(() => {
    const element = root.current!;
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { threshold: 0.3 });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive(value => (value + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, active, steps.length]);

  const select = (index: number) => { setActive(index); setPaused(true); };
  const percent = (active + 1) * 25;
  // Node centres sit at 12.5%, 37.5%, 62.5% and 87.5% of the track; the last step fills it completely.
  const reach = active === steps.length - 1 ? 1 : 0.125 + active * 0.25;

  return <div className={`journey${running ? ' is-running' : ''}${reduced ? ' is-still' : ''}`} ref={root} data-step={active + 1}>
    <div className="journey-status">
      <div className="journey-label">
        <span className="journey-count">{t(`Step ${n(active + 1)} of ${n(4)}`, `ধাপ ${n(active + 1)} / ${n(4)}`)}</span>
        <strong key={active}>{steps[active].title}</strong>
        <em key={`p${active}`}>{t(`${n(percent)}% done`, `${n(percent)}% শেষ`)}</em>
        {!reduced && <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? t('Play the steps', 'ধাপগুলো একে একে দেখুন') : t('Pause the steps', 'আপাতত থামান')}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
      </div>
      <div className="journey-track">
        <div className="journey-bar" aria-hidden="true">
          <i className="journey-fill" style={{ transform: `scaleX(${reach})` }} />
          {active < steps.length - 1 && <i className="journey-charge" key={`${active}-${running}`} style={{ left: `${reach * 100}%`, width: `${active === steps.length - 2 ? 37.5 : 25}%`, animationDuration: `${STEP_MS}ms` }} />}
        </div>
        <span className="journey-runner" aria-hidden="true" style={{ transform: `translateX(${(0.125 + active * 0.25) * 100}%)` }}><i /></span>
        {steps.map(({ icon: Icon, short }, index) => <button type="button" key={index} className={`journey-node${index < active ? ' is-done' : ''}${index === active ? ' is-now' : ''}`} aria-current={index === active ? 'step' : undefined} onClick={() => select(index)} aria-label={`${t('Step', 'ধাপ')} ${n(index + 1)}: ${steps[index].title}`}>
          <span>{index < active ? <Check size={22} /> : <Icon size={22} />}</span><b>{short}</b>
        </button>)}
      </div>
    </div>
    <ol className="journey-cards">
      {steps.map(({ icon: Icon, title, text, result }, index) => <li key={index} className={`${index < active ? 'is-done' : ''}${index === active ? 'is-now' : ''}`} style={{ '--i': index } as CSSProperties} onClick={() => select(index)}>
        <div className="journey-card-top"><Icon size={26} aria-hidden="true" /><span>{n(index + 1)}</span></div>
        <h3>{title}</h3><p>{text}</p>
        <div className="journey-result"><Check size={15} aria-hidden="true" />{result}</div>
        {index === active && running && <i className="journey-card-timer" aria-hidden="true" style={{ animationDuration: `${STEP_MS}ms` }} />}
      </li>)}
    </ol>
  </div>;
}
