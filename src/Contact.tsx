import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Mail, MessageCircle, Plus, Send } from 'lucide-react';
import type { Content } from './store';
import { getEnquiries, saveEnquiries } from './store';
import { detailsFor } from './catalog';
import { composeMessage, emailEnabled, sendEmail, whatsappLink } from './send';
import { INBOX_EMAIL, WHATSAPP_DISPLAY } from './siteConfig';
import { useLang } from './i18n';
import './contact.css';

const budgets = [['Under ৳50,000', '৫০ হাজার টাকার কম'], ['৳50,000–৳1,00,000', '৫০ হাজার থেকে ১ লাখ টাকা'], ['৳1,00,000–৳3,00,000', '১ লাখ থেকে ৩ লাখ টাকা'], ['Above ৳3,00,000', '৩ লাখ টাকার বেশি']];
type Result = { kind: 'whatsapp' | 'email'; link: string } | null;
type Problem = { field: 'name' | 'message' | 'reach' | 'send'; text: [string, string] } | null;

export default function Contact({ content }: { content: Content }) {
  const { lang, t, n } = useLang();
  const language = lang === 'bn' ? 1 : 0;
  const params = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
  const project = params.get('project');
  const brief = (params.get('brief') || '').slice(0, 600);
  const asked = params.get('service') || '';
  const [form, setForm] = useState(() => ({ name: '', email: '', phone: '', company: '', budget: '', service: content.services.some(s => s.id === asked) ? asked : '',
    message: brief || (project ? t(`I want something like ${project}.`, `আমি ${project}-এর মতো কিছু চাই।`) : '') }));
  const [result, setResult] = useState<Result>(null);
  const [problem, setProblem] = useState<Problem>(null);
  const [busy, setBusy] = useState(false);
  const set = (key: keyof typeof form, value: string) => { setForm(current => ({ ...current, [key]: value })); setProblem(null); };
  const service = content.services.find(s => s.id === form.service);

  const check = (byEmail: boolean): Problem => {
    if (!form.name.trim()) return { field: 'name', text: ['Please write your name.', 'আপনার নাম লিখুন।'] };
    if (form.message.trim().length < 5) return { field: 'message', text: ['Please write what you need.', 'কী করতে চান, কয়েকটা কথায় লিখুন।'] };
    if (form.phone.trim() && form.phone.replace(/[^0-9০-৯]/g, '').length < 7) return { field: 'reach', text: ['Please check your phone number.', 'ফোন নম্বরটা আরেকবার মিলিয়ে নিন।'] };
    if (byEmail && !form.phone.trim() && !form.email.trim()) return { field: 'reach', text: ['Add a phone number or email, so we can reply.', 'আপনাকে উত্তর দেওয়ার জন্য একটা ফোন নম্বর বা ইমেইল লিখুন।'] };
    return null;
  };
  const lines = (): [string, string | undefined][] => [
    [t('Name', 'নাম'), form.name], [t('Service', 'কাজের ধরন'), service?.title], [t('What I need', 'আমি যা করতে চাই'), form.message],
    [t('Business', 'ব্যবসা'), form.company], [t('Budget', 'কত টাকা খরচ করতে চাই'), budgets.find(b => b[0] === form.budget)?.[language]], [t('Phone', 'ফোন'), form.phone], [t('Email', 'ইমেইল'), form.email],
  ];
  /** Keeps a copy for the Admin page in this browser. Sending never depends on it. */
  const keep = () => {
    try { saveEnquiries([{ ...form, name: form.name.trim(), message: form.message.trim(), service: service?.title || 'Help me choose', id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'New' }, ...getEnquiries()]); }
    catch { /* Storage may be full or blocked. */ }
  };

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const byEmail = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'email';
    const found = check(byEmail);
    if (found) {
      setProblem(found);
      const target = event.currentTarget.querySelector<HTMLElement>(found.field === 'reach' ? '[name=phone]' : `[name=${found.field}]`);
      target?.closest('details')?.setAttribute('open', '');
      target?.focus();
      return;
    }
    const link = whatsappLink(composeMessage(lines(), t('Hello Kromo Logic, I need help.', 'হ্যালো Kromo Logic, আমার ব্যবসার একটা কাজ নিয়ে কথা বলতে চাই।')));
    keep();
    if (!byEmail) {
      // Must run straight from the tap, or phones block the new window.
      window.open(link, '_blank', 'noopener,noreferrer');
      setResult({ kind: 'whatsapp', link });
      return;
    }
    setBusy(true);
    try {
      await sendEmail({ name: form.name, service: service?.title || 'Help me choose', message: form.message, business: form.company, budget: form.budget, phone: form.phone, email: form.email });
      setResult({ kind: 'email', link });
    } catch { setProblem({ field: 'send', text: ['Email did not go. Please send it on WhatsApp.', 'ইমেইল যায়নি। WhatsApp দিয়ে আবার পাঠাতে পারেন।'] }); }
    finally { setBusy(false); }
  };

  const error = (field: NonNullable<Problem>['field']) => problem?.field === field && <p className="form-error" role="alert">{problem.text[language]}</p>;
  const hello = whatsappLink(composeMessage([], t('Hello Kromo Logic, I need help.', 'হ্যালো Kromo Logic, আমার ব্যবসার একটা কাজ নিয়ে কথা বলতে চাই।')));
  const steps = [
    [t('Press the green button', '‘WhatsApp-এ পাঠান’ চাপুন।'), t('WhatsApp opens with your message ready.', 'আপনি যা লিখেছেন, সেটা WhatsApp-এ দেখতে পাবেন।')],
    [t('Press Send in WhatsApp', 'এবার পাঠানোর তীর চিহ্নে চাপুন।'), t('Then your message reaches us.', 'এবার মেসেজটা আমাদের কাছে আসবে।')],
    [t('We reply to you', 'আমরা আপনার মেসেজের উত্তর দেব।'), t('We ask a few easy questions and give you a plan.', 'কী করতে চান, তা নিয়ে কথা বলব। তারপর কোথা থেকে শুরু করবেন, বুঝিয়ে বলব।')],
  ];

  return <>
    <section className="page-lead contact-lead">
      <h1 className="page-title"><span className="title-line"><span>{t('Send us a message.', 'আমাদের কী জানাতে চান?')}</span></span></h1>
      <p className="page-description">{t('Write two things: your name and what you need. That is enough.', 'আগে আপনার নাম লিখুন। তারপর কী করতে চান, এক লাইনে বলুন।')}</p>
      <p className="page-actions"><a className="button button-whatsapp" href={hello} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{t('Or chat now:', 'চাইলে এখানেও কথা বলতে পারেন।')} <span lang="en">{WHATSAPP_DISPLAY}</span></a></p>
    </section>
    <section className="section contact-layout">
      <aside className="contact-guide">
        <h2>{t('What happens next?', 'এরপর কী হবে?')}</h2>
        {steps.map(([title, text], i) => <div key={i}><span>{n(i + 1)}</span><h3>{title}</h3><p>{text}</p></div>)}
        {content.email && <a href={`mailto:${content.email}`}><Mail size={17} />{content.email}</a>}
      </aside>
      <div className="contact-form-panel">
        {result ? <div className="form-success" role="status">
          <span><Check size={32} /></span>
          {result.kind === 'whatsapp' ? <>
            <h2>{t('One last step.', 'আর একবার চাপলেই মেসেজ যাবে।')}</h2>
            <p>{t('WhatsApp should be open now. Press Send there. If it did not open, use the green button.', 'WhatsApp খুললে পাঠানোর তীর চিহ্নে চাপুন। না খুললে নিচে ‘WhatsApp খুলুন’ চাপুন।')}</p>
            <a className="button button-whatsapp" href={result.link} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{t('Open WhatsApp', 'WhatsApp খুলুন')}</a>
          </> : <>
            <h2>{t('Your message is sent.', 'আপনার মেসেজ পাঠানো হয়েছে।')}</h2>
            <p>{t('We will reply by phone or email.', 'আমরা ফোন বা ইমেইলে উত্তর দেব।')}</p>
          </>}
          <button type="button" className="button button-dark" onClick={() => { setResult(null); setForm({ ...form, message: '' }); }}>{t('Write another message', 'আরেকটি মেসেজ লিখুন')}</button>
        </div> : <form onSubmit={send} noValidate>
          <label>{t('Your name', 'আপনার নাম')}<input name="name" required maxLength={100} autoComplete="name" value={form.name} onChange={e => set('name', e.target.value)} aria-invalid={problem?.field === 'name' || undefined} placeholder={t('Write your name', 'নাম লিখুন')} /></label>
          {error('name')}
          <label>{t('What do you need?', 'আপনি কী করতে চান?')}<textarea name="message" required maxLength={5000} rows={4} value={form.message} onChange={e => set('message', e.target.value)} aria-invalid={problem?.field === 'message' || undefined} placeholder={t('Example: I have a shop. I need a website.', 'যেমন, আমি কাপড় বিক্রি করি। চাই মানুষ ফোনেই আমার দোকানের জামা দেখে অর্ডার দিক।')} /></label>
          {error('message')}
          <fieldset>
            <legend>{t('Choose a service (if you know)', 'কোন কাজে সাহায্য চান? চাইলে বেছে নিন।')}</legend>
            <div className="service-choices">
              {content.services.map(s => <button type="button" key={s.id} aria-pressed={form.service === s.id} className={form.service === s.id ? 'chosen' : ''} onClick={() => set('service', s.id)} title={detailsFor(s, lang).problem}>{s.title}{form.service === s.id && <Check size={15} />}</button>)}
              <button type="button" aria-pressed={!form.service} className={!form.service ? 'chosen' : ''} onClick={() => set('service', '')}>{t('Not sure', 'এখনও ঠিক করিনি')}{!form.service && <Check size={15} />}</button>
            </div>
          </fieldset>
          <details className="more-details">
            <summary><Plus size={17} aria-hidden="true" />{t('Add more (you can skip this)', 'চাইলে ফোন নম্বর বা ব্যবসার নামও দিতে পারেন।')}</summary>
            <div className="field-pair">
              <label>{t('Phone number', 'ফোন নম্বর')}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={30} value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="01XXXXXXXXX" /></label>
              <label>{t('Email', 'ইমেইল')}<input name="email" type="email" autoComplete="email" maxLength={200} value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" /></label>
              <label>{t('Business name', 'ব্যবসার নাম')}<input name="company" maxLength={150} autoComplete="organization" value={form.company} onChange={e => set('company', e.target.value)} /></label>
              <label>{t('Budget', 'কত টাকা খরচ করতে চান?')}<select name="budget" value={form.budget} onChange={e => set('budget', e.target.value)}><option value="">{t('Let’s talk about it', 'কথা বলে ঠিক করব')}</option>{budgets.map(b => <option key={b[0]} value={b[0]}>{b[language]}</option>)}</select></label>
            </div>
          </details>
          {error('reach')}{error('send')}
          <button className="button button-whatsapp submit-enquiry" type="submit" value="whatsapp"><MessageCircle size={19} aria-hidden="true" />{t('Send on WhatsApp', 'WhatsApp-এ পাঠান')}</button>
          {emailEnabled && <button className="button button-dark submit-enquiry" type="submit" value="email" disabled={busy}><Send size={18} aria-hidden="true" />{busy ? t('Sending…', 'পাঠানো হচ্ছে…') : t('Send by email', 'ইমেইলে পাঠান')}</button>}
          <p className="contact-privacy">{emailEnabled
            ? t(`WhatsApp opens on your device. Email goes through FormSubmit to ${INBOX_EMAIL}. Never send passwords.`, `WhatsApp বেছে নিলে সেখানে আপনার লেখা খুলবে। ইমেইল বেছে নিলে FormSubmit আপনার মেসেজ পাঠাবে ${INBOX_EMAIL} ঠিকানায়। পাসওয়ার্ড লিখবেন না।`)
            : t('The message is sent only after you press Send in WhatsApp. Never send passwords.', 'WhatsApp খুললে মেসেজটা পড়ে পাঠানোর তীর চিহ্নে চাপুন। পাসওয়ার্ড লিখবেন না।')}</p>
        </form>}
      </div>
    </section>
  </>;
}
