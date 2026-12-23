import { useEffect, useRef, useState } from 'react';
import { CalendarDays, MessagesSquare } from 'lucide-react';
import { useLang } from '../i18n';
import { whatsappLink } from '../send';
import { serviceInfo } from '../catalog';
import { brief, services, schedules, type ContextTurn } from './context.js';
import './request.css';

type Kind = 'meeting' | 'deal' | 'question';
type Decision = { state: string; kind?: Kind; time?: number; answer?: string };
const storage = 'kromix.request';
const remember = (key:string) => {
  try { if (key) sessionStorage.setItem(storage,key); else sessionStorage.removeItem(storage); } catch { /* tab-only */ }
};
function saved() {
  try { return sessionStorage.getItem(storage) || ''; } catch { return ''; }
}
async function request(data:object) {
  const res = await fetch('/api/requests',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(data),signal:AbortSignal.timeout(20000)});
  const result = await res.json();
  if (!res.ok) throw Error(result?.error || 'offline');
  return result;
}

export default function Request({ turns, open, reset }: {turns:ContextTurn[];open:boolean;reset:boolean}) {
  const topic=turns.at(-1)?.topic;
  const {t,lang} = useLang();
  const [key,setKey] = useState(saved);
  const [kind,setKind] = useState<Kind|null>(null);
  const [decision,setDecision] = useState<Decision|null>(null);
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  const [detail,setDetail] = useState('');
  const [service,setService] = useState('other');
  const [budget,setBudget] = useState('');
  const [schedule,setSchedule] = useState('discuss');
  const [name,setName] = useState('');
  const [contact,setContact] = useState('');
  const [date,setDate] = useState('');
  const [clock,setClock] = useState('10:00');
  const box = useRef<HTMLDivElement>(null);
  const pending = !decision || ['pending','sending'].includes(decision.state);
  const preferred = topic==='meeting'?'meeting':topic && ['quote','adQuote','licenseQuote','webQuote','deal'].includes(topic)?'deal':'question';
  const fallback = <a href={whatsappLink(t('Hello Kromo Logic, I need help with a request.','আমার কাজ নিয়ে কথা বলতে চাই।'))} target="_blank" rel="noreferrer">WhatsApp ↗</a>;

  useEffect(()=>{
    if (kind || decision) box.current?.scrollIntoView({block:kind?'start':'nearest'});
  },[kind,decision?.state,error]);
  useEffect(()=>{
    if (!open || !key || !pending) return;
    let stopped=false;
    let timer:number;
    let count=0;
    async function check() {
      if (!document.hidden) {
        try {
          const item:Decision = await request({op:'status',key});
          if (stopped) return;
          setDecision(item); setError('');
          if (item.state!=='sending' && item.state!=='pending') return;
        } catch (e) {
          if (stopped) return;
          if (e instanceof Error && e.message==='expired') {
            setDecision({state:'expired'}); setError(''); return;
          }
          setError('retry');
        }
      }
      if (!stopped) timer=window.setTimeout(check,++count<12?10000:60000);
    }
    void check();
    return ()=>{stopped=true;clearTimeout(timer);};
  },[open,key,pending]);

  useEffect(()=>{
    if (reset) {
      setKind(null); setDetail(''); setName(''); setContact(''); setBudget('');
      setDate(''); setSchedule('discuss'); setService('other');
    }
  },[reset]);

  function start(type: Kind) {
    setKind(type); setError('');
    const project = brief(turns);
    setService(project.service);
    setBudget(project.budget);
    setDetail(topic==='private' ? '' : project.detail);
  }
  async function submit() {
    if (busy || !kind) return;
    if (!/[\p{L}]/u.test(detail)) {setError('details');return;}
    const time = kind==='meeting' ? Date.parse(date+'T'+clock+':00+06:00') : null;
    if (kind==='meeting' && (!time || time<Date.now()+900000 || time>Date.now()+30*86400000)) {setError('time'); return;}
    setBusy(true); setError('');
    const id=crypto.randomUUID().replaceAll('-','');
    try {
      await request({op:'submit',consent:true,kind,detail,contact,time,key:id,service,budget:budget.trim(),schedule,name:name.trim()});
      remember(id); setKey(id); setContact(''); setName(''); setSchedule('discuss'); setDate(''); setDetail(''); setKind(null);
      setDecision({state:'pending',kind,time:time||undefined});
    } catch (e) { setError(e instanceof Error ? e.message : 'offline'); }
    finally {setBusy(false);}
  }
  const controls = <div className="kx-actions">
    <button type="button" onClick={()=>start(preferred==='meeting'?'meeting':preferred)}>{preferred==='meeting'?<CalendarDays size={15}/>:<MessagesSquare size={15}/>}
      {preferred==='meeting'?t('Request a meeting','মিটিং চাই'):preferred==='deal'?t('Ask for a quote','দাম জানতে চাই'):t('Ask the team','টিমকে জিজ্ঞেস করুন')}</button>
    {preferred!=='meeting' && <button type="button" onClick={()=>start('meeting')}><CalendarDays size={15}/>{t('Meeting','মিটিং')}</button>}
  </div>;
  if (!key && !kind) return <div className="kx">{controls}</div>;
  const dateBD = (time:number)=>new Date(time).toLocaleString(lang==='bn'?'bn-BD':'en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Dhaka'});
  return <div ref={box} className="kx kx-card">
    {key && <div role="status">
      <strong>{t('Team response','টিমের উত্তর')}</strong>
      {pending && <p>{t('Waiting for the team. Nothing is confirmed yet. Reopen chat in this tab to check back.','টিমের উত্তরের অপেক্ষায় আছি। এখনও কিছু চূড়ান্ত হয়নি। এই ট্যাবেই চ্যাট খুলে উত্তর দেখতে পারবেন।')}</p>}
      {decision?.state==='approved' && <p>{decision.kind==='meeting'?t('Your 30-minute call is confirmed. The team will use the contact you provided.','৩০ মিনিটের মিটিং ঠিক হয়েছে। আপনার দেওয়া নম্বর বা ইমেইলে টিম যোগাযোগ করবে।'):t('The team approved your proposal. Please agree on the final scope in writing before starting.','টিম আপনার প্রস্তাবে রাজি হয়েছে। কাজ শুরুর আগে কী কী কাজ হবে, লিখে ঠিক করে নিন।')}</p>}
      {decision?.state==='declined' && <p>{t('The team couldn’t accept this request. You can send another option.','টিম এই প্রস্তাবে রাজি হয়নি। চাইলে অন্য প্রস্তাব পাঠাতে পারেন।')}</p>}
      {decision?.state==='answered' && <p>{decision.answer}</p>}
      {decision?.state==='expired' && <p>{t('This request has expired.','এই অনুরোধের সময় শেষ।')}</p>}
      {!!decision?.time && <p>{dateBD(decision.time)} · {t('Dhaka time','বাংলাদেশ সময়')}</p>}
      {error && <p>{t('Trying to reconnect…','আবার চেষ্টা করছি…')} {fallback}</p>}
      {!pending && <button type="button" onClick={()=>{remember('');setKey('');setDecision(null);setError('');}}>{t('New request','নতুন অনুরোধ')}</button>}
    </div>}
    {!key && kind && <form onSubmit={event=>{event.preventDefault();void submit();}}>
      <label>{t('Send to Kromo Logic','ক্রোমো লজিককে পাঠান')}
        <select value={kind} onChange={e=>setKind(e.target.value as Kind)}>
          <option value="deal">{t('Price or proposal','দাম বা প্রস্তাব')}</option>
          <option value="meeting">{t('30-minute call','৩০ মিনিটের মিটিং')}</option>
          <option value="question">{t('Ask the team','টিমকে প্রশ্ন করুন')}</option>
        </select>
      </label>
      <label>{t('Which service do you need?', 'কোন সেবা লাগবে?')}
        <select value={service} onChange={e=>setService(e.target.value)}>
          {Object.entries(services).map(([id,label])=><option key={id} value={id}>{lang==='en'?label:
            serviceInfo[id]?.title[1] || (id==='marketing'?'অনলাইনে প্রচার':'অন্য কিছু বা এখনও ঠিক করিনি')}</option>)}
        </select>
      </label>
      <div className="kx-row">
        <label>{t('Budget (optional)','বাজেট (যদি ঠিক থাকে)')}
          <input value={budget} maxLength={60} placeholder={t('e.g. 30,000 BDT','যেমন ৩০,০০০ টাকা')} onChange={e=>setBudget(e.target.value)}/>
        </label>
        <label>{t('Project timeline','কবে কাজ দরকার?')}
          <select value={schedule} onChange={e=>setSchedule(e.target.value)}>
            {Object.entries(schedules).map(([id,label],i)=><option key={id} value={id}>{t(label,['সময় নিয়ে সমস্যা নেই','যত তাড়াতাড়ি সম্ভব','দুই সপ্তাহে','এক মাসে','এক মাসের বেশি','কথা বলে ঠিক করব'][i])}</option>)}
          </select>
        </label>
      </div>
      <label>{t('Project details · review before sending','কাজের বিবরণ · পাঠানোর আগে দেখে নিন')}
        <textarea value={detail} required minLength={3} maxLength={700} rows={4} onChange={e=>setDetail(e.target.value)} />
      </label>
      {kind==='meeting' && <label>{t('Preferred time in Dhaka · next 30 days','বাংলাদেশ সময় · আগামী ৩০ দিনের মধ্যে')}
        <span className="kx-times"><input type="date" aria-label={t('Date','তারিখ')} required value={date} onChange={e=>setDate(e.target.value)}/>
        <select aria-label={t('Time','সময়')} value={clock} onChange={e=>setClock(e.target.value)}>
          {Array.from({length:48},(_,i)=>String(Math.floor(i/2)).padStart(2,'0')+(i%2?':30':':00')).map(x=><option key={x}>{x}</option>)}
        </select></span>
      </label>}
      <label>{t('Name or business (optional)','আপনার বা ব্যবসার নাম (ঐচ্ছিক)')}
        <input value={name} maxLength={70} onChange={e=>setName(e.target.value)}/>
      </label>
      <label>{t('Your WhatsApp number or email','আপনার হোয়াটসঅ্যাপ নম্বর বা ইমেইল')}
        <input name="contact" required minLength={3} maxLength={100} value={contact} onChange={e=>setContact(e.target.value)} pattern="[^@\s]+@[^@\s]+\.[^@\s]+|[+0-9০-৯ ]{7,25}"/>
      </label>
      <small>{t('Send these details privately to our team on Telegram for review. Only the team can confirm.','এই তথ্য টেলিগ্রামে আমাদের টিমের কাছে যাবে। টিম রাজি হলে তবেই কাজ বা মিটিং চূড়ান্ত হবে।')}</small>
      {error && <div role="alert">{error==='details'?t('Describe the work you need.','কী কাজ দরকার লিখুন।'):error==='time'||error==='busy'?t('Choose a free time at least 15 minutes ahead within 30 days.','আগামী ৩০ দিনের মধ্যে অন্তত ১৫ মিনিট পরের অন্য সময় দিন।'):error==='limit'?t('Too many requests. Try later.','পরে আবার চেষ্টা করুন।'):t('Delivery not confirmed. Contact us on','পাঠানো নিশ্চিত হয়নি। যোগাযোগ করুন')} {fallback}</div>}
      <div className="kx-actions"><button type="submit" disabled={busy}>{busy?t('Sending…','পাঠাচ্ছি…'):t('Send for review','অনুরোধ পাঠান')}</button>
        <button type="button" disabled={busy} onClick={()=>setKind(null)}>{t('Cancel','বাদ দিন')}</button></div>
    </form>}
  </div>;
}
