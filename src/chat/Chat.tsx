import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, RotateCcw, X } from 'lucide-react';
import { serviceInfo } from '../catalog';
import { useLang } from '../i18n';
import { projectDetails } from '../projectDetails';
import { WHATSAPP_DISPLAY } from '../siteConfig';
import { whatsappLink } from '../send';
import { fixedAnswer, known, limit, matchQuestion, topics, wantsBangla } from './guide.js';
import './chat.css';
import { cleanHistory, followUp } from './context.js';
import Request from './Request';

function Bot({ id }: { id: string }) {
  return <svg className="kl-bot" viewBox="0 0 64 64" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id={id} x1="15" x2="48" y1="13" y2="55" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fff"/><stop offset=".55" stopColor="#c4f4ff"/><stop offset="1" stopColor="#51caff"/>
      </linearGradient>
    </defs>
    <path d="M32 20V10" stroke="#c9f5ff" strokeWidth="3"/>
    <circle cx="32" cy="8" r="4" fill="#73faff"/>
    <path d="M8 33Q8 16 26 16H38Q56 16 56 33Q56 50 38 50H30L18 57V49Q8 46 8 33Z" fill={'url(#' + id + ')'} stroke="#efffff" strokeWidth="1.3"/>
    <rect x="14" y="22" width="36" height="22" rx="11" fill="#042138"/>
    <g className="kl-eyes" stroke="#55f3ff" strokeWidth="4" strokeLinecap="round">
      <path d="M24 30V34M40 30V34"/>
    </g>
    <path d="M29 37Q32 40 35 37" stroke="#b5faff" strokeWidth="2" strokeLinecap="round"/>
    <path className="kl-star" d="M53 2Q54 10 61 10Q54 11 53 18Q52 11 45 10Q52 9 53 2" fill="white"/>
  </svg>;
}

type Turn = { question: string; topic: string; answer?: string; bn: boolean };

const memoryKey='kromix.chat.v1';
function restore(): Turn[] {
  try {
    const data=JSON.parse(sessionStorage.getItem(memoryKey)||'[]');
    if (!Array.isArray(data)) return [];
    return data.slice(-40).filter(x=>known(x?.topic) && x.topic!=='private' &&
      typeof x.question==='string' && fixedAnswer(x.question)!=='private' &&
      typeof x.bn==='boolean' && (!x.answer || typeof x.answer==='string'));
  } catch { return []; }
}

function Reply({ turn, close }: { turn: Turn; close: () => void }) {
  const { hrefFor } = useLang();
  const { topic, bn } = turn;
  const i = bn ? 1 : 0;
  const service = serviceInfo[topic], project = projectDetails[topic], entry = topics[topic];
  const path = service ? '/services#' + topic : project ? '/software/' + topic : entry.path!;
  const message = service ? [service.description[i], service.note?.[i] || service.example[i]].join(' ')
    : project ? project.description[i] : (bn ? entry.bn : entry.en);
  const contact = path === '/contact' && !['meeting','deal'].includes(topic);
  const link = contact ? (bn ? 'যোগাযোগ করুন' : 'Contact the team')
    : service ? service.title[i] : project ? (bn ? 'কাজটা দেখুন' : 'View project')
    : path === '/services' ? (bn ? 'সব সেবা' : 'All services')
    : path === '/software' ? (bn ? 'আমাদের কাজ' : 'Our projects')
    : path === '/clients' ? (bn ? 'আমাদের গ্রাহক' : 'Our clients') : (bn ? 'আমাদের পরিচয়' : 'About us');
  return <div className="kl-answer" lang={bn ? 'bn' : 'en'}>
    {turn.answer || message}
    {topic !== 'meeting' && topic !== 'deal' && <a href={hrefFor(path)} onClick={close}>{link}<ArrowUpRight size={15}/></a>}
    {contact && topic !== 'private' && <a href={whatsappLink(bn ? 'হ্যালো, কাজ নিয়ে কথা বলতে চাই।' : 'Hello Kromo Logic, I’d like to discuss a project.')} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}<ArrowUpRight size={15}/></a>}
  </div>;
}

async function resolveTopic(question: string, turns: Turn[], signal: AbortSignal, bn: boolean): Promise<{ topic: string; answer?: string }> {
  const recent = cleanHistory(turns);
  const contextual = followUp(question,recent,bn);
  if (contextual) return contextual;
  const history = recent.map(({question,topic,answer})=>({question,topic,answer:answer||''}));
  const previous=history.at(-1)?.topic;
  const fixed = fixedAnswer(question);
  if (fixed) return { topic: fixed };
  if (location.protocol !== 'file:') {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, previous, history, bn }), signal,
      });
      if (response.ok) {
        const { topic, answer, source } = await response.json();
        if (!known(topic)) return { topic: 'unknown' };
        return { topic, answer: source === 'gemini' && typeof answer === 'string' ? answer : undefined };
      }
    } catch { /* Offline, timed out or static hosting. */ }
  }
  return { topic: matchQuestion(question) };
}

export default function Chat() {
  const { lang, t } = useLang();
  const panel = useRef<HTMLDialogElement>(null);
  const feed = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const pending = useRef<AbortController | null>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState<Turn[]>(restore);
  const [waiting, setWaiting] = useState('');

  useEffect(() => () => pending.current?.abort(), []);
  useEffect(()=>{
    try {
      if (turns.length) sessionStorage.setItem(memoryKey,JSON.stringify(turns.filter(turn=>turn.topic!=='private')));
      else sessionStorage.removeItem(memoryKey);
    } catch { /* Keep chat usable without storage. */ }
  },[turns]);
  useEffect(()=>{
    const input=field.current;
    if (!input || !open) return;
    const resize=()=>{
      const stream=feed.current;
      const atBottom=stream && stream.scrollHeight-stream.scrollTop-stream.clientHeight<8;
      input.style.height='auto';
      input.style.height=input.scrollHeight+'px';
      if (stream && atBottom) stream.scrollTop=stream.scrollHeight;
    };
    resize();
    window.addEventListener('resize',resize);
    return ()=>window.removeEventListener('resize',resize);
  },[draft,open]);
  useEffect(() => {
    if (open && feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [turns, waiting, open]);
  useEffect(() => {
    const screen = window.visualViewport;
    if (!open || !screen) return;
    const resize = () => {
      panel.current?.style.setProperty('--chat-height', screen.height + 'px');
      panel.current?.style.setProperty('--chat-inset', Math.max(0, innerHeight - screen.offsetTop - screen.height) + 'px');
    };
    resize();
    screen.addEventListener('resize', resize);
    screen.addEventListener('scroll', resize);
    return () => {
      screen.removeEventListener('resize', resize);
      screen.removeEventListener('scroll', resize);
    };
  }, [open]);

  function clear() {
    pending.current?.abort();
    pending.current = null;
    setTurns([]);
    setWaiting('');
    setDraft('');
    field.current?.focus();
  }

  async function ask(text: string, shortcut?: string) {
    const question = text.trim();
    if (!question || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    const timer = window.setTimeout(() => controller.abort(), 9500);
    const shown = fixedAnswer(question) === 'private' ? t('Personal details hidden', 'ব্যক্তিগত তথ্য লুকানো হয়েছে') : question;
    setWaiting(shown);
    if (!shortcut) setDraft('');
    const bn = lang === 'bn' || wantsBangla(question);
    const result = shortcut ? { topic: shortcut } : await resolveTopic(question, turns, controller.signal, bn);
    window.clearTimeout(timer);
    if (pending.current !== controller) return;
    pending.current = null;
    setTurns(old => [...old.slice(-39), { question: shown, ...result, bn }]);
    setWaiting('');
  }

  const close = () => panel.current?.close();
  const label = t('Ask Kromo Logic', 'ক্রোমো লজিককে জিজ্ঞেস করুন');
  const prompts = [
    ['services', t('What do you do?', 'কী কী কাজ করেন?')],
    ['projects', t('Show me your work', 'আগের কাজ দেখব')],
    ['team', t('Who’s on the team?', 'কারা কাজ করেন?')],
    ['quote', t('How much will it cost?', 'কত খরচ হবে?')],
  ];
  return <>
    <button type="button" className="kl-launch" aria-haspopup="dialog" aria-label={label} title={label}
      onClick={() => { panel.current?.showModal(); setOpen(true); field.current?.focus(); }}>
      <Bot id="kl-launch-paint"/>
    </button>
    <dialog ref={panel} className="kl-chat" aria-labelledby="kl-chat-title" onClose={() => setOpen(false)}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="kl-shell">
        <div className="kl-heading">
          <Bot id="kl-panel-paint"/>
          <div><strong id="kl-chat-title">Kromix · Kromo Logic</strong><span>{t('Virtual assistant', 'আপনার সহকারী')}</span></div>
          <button type="button" onClick={clear} aria-label={t('Clear chat', 'কথা মুছুন')} title={t('Clear chat', 'কথা মুছুন')}><RotateCcw size={18}/></button>
          <button type="button" onClick={close} aria-label={t('Close chat', 'বন্ধ করুন')}><X size={23}/></button>
        </div>
        <div className="kl-feed" ref={feed} role="log" aria-label={label} aria-live="polite" data-lenis-prevent>
          <div className="kl-answer">{t('Hi! I can help you explore our services, meet the team or find a project like yours. What would you like to know?', 'হ্যালো! আমাদের কাজ নিয়ে কী জানতে চান? বাংলায় বা ইংরেজিতে লিখতে পারেন।')}</div>
          {!turns.length && !waiting && <div className="kl-prompts">
            {prompts.map(([id, text]) => <button type="button" key={id} onClick={() => ask(text, id)}>{text}<ArrowUpRight size={15}/></button>)}
          </div>}
          {turns.map((turn, i) => <div key={i} className="kl-turn">
            <div className="kl-question" dir="auto">{turn.question}</div>
            <Reply turn={turn} close={close}/>
          </div>)}
          {waiting && <><div className="kl-question" dir="auto">{waiting}</div><div className="kl-thinking">{t('Checking our information…', 'দেখে বলছি…')}</div></>}
          <Request turns={turns} open={open} reset={turns.length===0}/>
        </div>
        <div className="kl-bottom">
          <form onSubmit={event => { event.preventDefault(); void ask(draft); field.current?.focus(); }}>
            <textarea rows={1} wrap="soft" ref={field}
              onKeyDown={event=>{
                if (event.key==='Enter' && !event.shiftKey && !event.nativeEvent.isComposing && !matchMedia('(pointer:coarse)').matches) {
                  event.preventDefault();
                  void ask(draft);
                }
              }} value={draft} onChange={e => setDraft(e.target.value)} maxLength={limit} dir="auto" autoComplete="off"
              aria-label={t('Your question', 'আপনার প্রশ্ন')} placeholder={t('Ask a question…', 'এখানে প্রশ্ন লিখুন…')}/>
            <button type="submit" disabled={!draft.trim() || !!waiting} aria-label={t('Send question', 'পাঠান')}><ArrowUp size={21}/></button>
          </form>
          <small>{t('Chat context may go to Gemini. Keep personal details out.', 'কথোপকথন Gemini-তে যেতে পারে। ব্যক্তিগত তথ্য দেবেন না।')}</small>
        </div>
      </div>
    </dialog>
  </>;
}
