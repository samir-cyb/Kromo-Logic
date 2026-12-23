/**
 * One picture per service. Each has its own colour, shape and motion so a visitor can tell them
 * apart at a glance. All motion is CSS on transform and opacity; the base styles are the end state.
 */
import { BadgeCheck, Bell, Bot, Check, FileText, Footprints, Heart, ListChecks, MapPin, Megaphone, MessageCircle, MessageSquare, Save, Search, Send, Share2, Shirt, ShoppingBag, ShoppingCart, Stamp, Star, ThumbsUp, TriangleAlert, User, Watch, Wrench } from 'lucide-react';
import { useLang } from './i18n';
import './scenes.css';

function Shop() {
  const { t } = useLang();
  return <div className="sc sc-shop">
    <div className="shop-bar"><b>{t('Your shop', 'আপনার দোকান')}</b><span className="shop-cart"><ShoppingCart /><i>{t('1', '১')}</i></span></div>
    <div className="shop-items">{[[Shirt, t('Shirt', 'শার্ট')], [Watch, t('Watch', 'ঘড়ি')], [Footprints, t('Shoes', 'জুতা')]].map(([Icon, name], i) => {
      const Picture = Icon as typeof Shirt;
      return <div className={`shop-item item-${i}`} key={i}><span><Picture /></span><b>{name as string}</b><em>{t('Add to cart', 'কেনার তালিকায় রাখুন')}</em></div>;
    })}</div>
    <div className="shop-fly"><ShoppingBag /></div>
    <div className="shop-toast"><span><Check /></span><b>{t('New order received!', 'নতুন অর্ডার এসেছে!')}</b></div>
  </div>;
}

function PhoneApp() {
  const { t } = useLang();
  return <div className="sc sc-app">
    <div className="app-phone"><em />
      <div className="app-map"><svg viewBox="0 0 120 130" preserveAspectRatio="none"><path className="road" d="M-5 28H125M-5 92H125M30 -5V135M88 -5V135" /><path className="route" pathLength="1" d="M30 118V92H88V28" /></svg><span className="app-dot" /><MapPin className="app-pin" /></div>
      <div className="app-sheet"><b>{t('Today’s visit', 'আজ কোথায় যাবেন')}</b><span><Check />{t('Mark as done', 'কাজ শেষ হয়েছে')}</span></div>
    </div>
    <div className="app-note note-one"><Bell /><div><b>{t('Office got the update', 'অফিসে খবর পাঠানো হয়েছে')}</b><small>{t('Just now', 'এইমাত্র')}</small></div></div>
    <div className="app-note note-two"><User /><div><b>{t('Staff on the way', 'কর্মী রওনা দিয়েছেন')}</b><small>{t('Live on the map', 'ম্যাপে জায়গাটা দেখা যাচ্ছে')}</small></div></div>
  </div>;
}

function Dashboard() {
  const { t } = useLang();
  return <div className="sc sc-biz">
    <div className="biz-main">
      <div className="biz-stats">{[t('Sales', 'বিক্রি'), t('Stock', 'মজুত'), t('Due', 'বাকি')].map((label, i) => <div key={label}><span>{label}</span><i className={`bar-${i}`} /></div>)}</div>
      <div className="biz-chart"><span>{t('This week', 'এই সপ্তাহে')}</span><div>{[38, 56, 46, 70, 58, 86, 96].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 110}ms` }} />)}</div></div>
    </div>
    <div className="biz-bill"><FileText /><b>{t('Bill', 'বিল')}</b><i /><i /><i /><i className="short" /><strong>{t('PAID', 'টাকা দেওয়া হয়েছে')}</strong></div>
  </div>;
}

function Flow() {
  const { t } = useLang();
  const steps: [typeof Check, string][] = [[ShoppingBag, t('Order comes', 'অর্ডার এলো')], [Save, t('Saved', 'লেখা হয়েছে')], [Send, t('Message sent', 'মেসেজ গেল')], [BadgeCheck, t('Done', 'শেষ')]];
  return <div className="sc sc-flow">
    <p>{t('No hands needed', 'নিজে লিখতে হয় না।')}</p>
    <div className="flow-line"><i className="flow-fill" /><i className="flow-spark" />{steps.map(([Icon, label], i) => <div className={`flow-node node-${i}`} key={label}><span><Icon /></span><b>{label}</b></div>)}</div>
    <div className="flow-log">{[t('Order saved to your list', 'অর্ডারটা তালিকায় আছে।'), t('Customer got a message', 'ক্রেতা মেসেজ পেয়েছেন।')].map((line, i) => <span className={`log-${i}`} key={line}><Check />{line}</span>)}</div>
  </div>;
}

function Chat() {
  const { t } = useLang();
  return <div className="sc sc-chat">
    <div className="chat-head"><span><Bot /></span><b>{t('AI helper', 'প্রশ্ন করুন')}</b><small>{t('Online now', 'এখন কথা বলা যাবে')}</small></div>
    <p className="msg ask m0">{t('Are you open on Friday?', 'শুক্রবার দোকান খোলা থাকে?')}</p>
    <p className="msg reply m1">{t('Yes. We are open from 3 PM to 9 PM.', 'জি, বিকেল ৩টা থেকে রাত ৯টা পর্যন্ত খোলা।')}</p>
    <p className="msg ask m2">{t('Can I talk to a person?', 'কারও সঙ্গে একটু কথা বলা যাবে?')}</p>
    <p className="msg reply m3">{t('Sure. I am calling our team now.', 'জি, আমাদের একজনকে ডেকে দিচ্ছি।')}</p>
  </div>;
}

function Social() {
  const { t } = useLang();
  return <div className="sc sc-social">
    <div className="post">
      <div className="post-top"><span><ShoppingBag /></span><div><b>{t('Your page', 'আপনার পেজ')}</b><small>{t('New post', 'নতুন পোস্ট')}</small></div></div>
      <div className="post-art"><strong>{t('Eid collection', 'ঈদের নতুন কালেকশন')}</strong><Shirt /></div>
      <div className="post-actions"><span><ThumbsUp />{t('Like', 'লাইক')}</span><span><MessageCircle />{t('Comment', 'কমেন্ট')}</span><span><Share2 />{t('Share', 'শেয়ার')}</span></div>
    </div>
    <div className="post-week">{[t('Sat', 'শনি'), t('Mon', 'সোম'), t('Wed', 'বুধ'), t('Fri', 'শুক্র')].map((day, i) => <span className={`week-${i}`} key={day}><b>{day}</b><Check /></span>)}</div>
    {[0, 1, 2, 3].map(i => <Heart className={`float-heart heart-${i}`} key={i} />)}
  </div>;
}

function Ads() {
  const { t } = useLang();
  return <div className="sc sc-ads">
    <div className="ad-card"><small>{t('Sponsored', 'বিজ্ঞাপন')}</small><span><Megaphone /></span><b>{t('Your best offer', 'আপনার সেরা অফার')}</b><em>{t('Send message', 'মেসেজ দিন')}</em></div>
    <div className="ad-waves"><i /><i /><i /></div>
    <div className="ad-people">{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ animationDelay: `${(i * 7 % 12) * 220}ms` }}><User /></span>)}<b>{t('More people see you', 'আরও মানুষ আপনার বিজ্ঞাপন দেখবেন।')}</b></div>
  </div>;
}

function Google() {
  const { t } = useLang();
  return <div className="sc sc-google">
    <div className="g-search"><Search /><span>{t('shoe shop near me', 'কাছাকাছি জুতার দোকান')}</span><i /></div>
    <div className="g-results">
      <div className="g-row g-you"><span><MapPin /></span><div><b>{t('Your business', 'আপনার ব্যবসা')}</b><small>{t('Open now · Call · Directions', 'এখন খোলা · ফোন · পথ দেখুন')}</small></div><Star /></div>
      <div className="g-row g-other o1"><span /><div><i /><i /></div></div>
      <div className="g-row g-other o2"><span /><div><i /><i /></div></div>
    </div>
  </div>;
}

function Fix() {
  const { t } = useLang();
  return <div className="sc sc-fix">
    <div className="fix-card fix-before"><TriangleAlert /><div><b>{t('Contact form is not working', 'ফর্ম দিয়ে মেসেজ যাচ্ছে না।')}</b><small>{t('Problem found', 'সমস্যাটা খুঁজে পেয়েছি।')}</small></div></div>
    <div className="fix-tool"><Wrench /></div>
    <div className="fix-card fix-after"><BadgeCheck /><div><b>{t('Fixed and tested', 'ঠিক করে আবার চালিয়ে দেখেছি।')}</b><small>{t('Working again', 'আবার কাজ করছে।')}</small></div></div>
    <div className="fix-chat"><MessageSquare />{t('We tell you when it is done.', 'ঠিক হয়ে গেলে আপনাকে জানাব।')}</div>
  </div>;
}

function Qa() {
  const { t } = useLang();
  const rows = [t('Login page', 'অ্যাপে ঢোকা'), t('Payment', 'টাকা দেওয়া'), t('Phone screen', 'ফোনের স্ক্রিন'), t('Contact form', 'যোগাযোগের ফর্ম')];
  return <div className="sc sc-qa">
    <div className="qa-list">
      <p className="qa-head"><ListChecks />{t('Test list', 'পরীক্ষার তালিকা')}</p>
      {rows.map((label, i) => <div className={`qa-row qa-r${i + 1}`} key={label}>
        <span className="qa-slot">
          {i === 3 && <svg className="qa-x" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17" /></svg>}
          <svg className="qa-ok" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <b>{label}</b>
      </div>)}
      <div className="qa-bar"><i /></div>
    </div>
    <div className="qa-lens">
      <div className="qa-screen">
        <svg className="qa-bug" viewBox="0 0 48 48"><path d="M24 14c-5 0-8 3-8 8v8c0 5 3.6 9 8 9s8-4 8-9v-8c0-5-3-8-8-8z" /><path d="M19 13c0-3 2-5 5-5s5 2 5 5M20 9l-3-4M28 9l3-4M24 14v25M16 22H9M16 30H9M32 22h7M32 30h7M17 37l-6 4M31 37l6 4" /></svg>
        <svg className="qa-shield" viewBox="0 0 48 48"><path d="M24 6 10 11v11c0 9 6 15 14 19 8-4 14-10 14-19V11L24 6z" /><path d="M17 24l5 5 9-10" /></svg>
        <svg className="qa-glass" viewBox="0 0 48 48"><path d="M20 8a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM29 29l12 12" /></svg>
      </div>
      <div className="qa-tags">
        <p className="qa-tag qa-found"><TriangleAlert />{t('Problem found', 'এখানে সমস্যা আছে।')}</p>
        <p className="qa-tag qa-fixed"><BadgeCheck />{t('Fixed and tested again', 'ঠিক করে আবার দেখি।')}</p>
      </div>
    </div>
  </div>;
}

function Papers() {
  const { t } = useLang();
  const cards = [t('Trade license', 'ট্রেড লাইসেন্স'), t('e-TIN', 'ই-টিআইএন'), t('VAT / BIN', 'ভ্যাট / বিআইএন')];
  return <div className="sc sc-lic">
    <div className="lic-stack">
      {cards.map((label, i) => <div className={`lic-card lic-${i + 1}`} key={label}>
        <span className="lic-icon"><FileText /></span>
        <div><b>{label}</b><i /><i /></div>
        <svg className="lic-tick" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </div>)}
      <div className="lic-stamp"><Stamp /><b>{t('Checked', 'দেখা হয়েছে')}</b></div>
    </div>
    <div className="lic-count">
      <div className="lic-dots">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ '--i': i } as React.CSSProperties} />)}</div>
      <small>{t('10 kinds of papers we can help with', 'এই ১০ ধরনের কাগজ করতে সাহায্য করি।')}</small>
    </div>
  </div>;
}

const scenes: Record<string, () => React.JSX.Element> = { web: Shop, apps: PhoneApp, software: Dashboard, automation: Flow, ai: Chat, social: Social, ads: Ads, seo: Google, support: Fix, sqa: Qa, licenses: Papers };

export default function Scene({ id }: { id: string }) {
  const Picture = scenes[id] ?? Shop;
  return <div className="scene" aria-hidden="true"><Picture /></div>;
}
