/**
 * One picture per service. Each has its own colour, shape and motion so a visitor can tell them
 * apart at a glance. All motion is CSS on transform and opacity; the base styles are the end state.
 */
import { BadgeCheck, Bell, Bot, Check, FileText, Heart, MapPin, MessageCircle, MessageSquare, Search, Send, Share2, ShoppingBag, ShoppingCart, Shirt, Star, ThumbsUp, TriangleAlert, User, Watch, Wrench, Footprints, Save, Megaphone } from 'lucide-react';
import { useLang } from './i18n';
import './scenes.css';

function Shop() {
  const { t } = useLang();
  return <div className="sc sc-shop">
    <div className="shop-bar"><b>{t('Your shop', 'আপনার দোকান')}</b><span className="shop-cart"><ShoppingCart /><i>{t('1', '১')}</i></span></div>
    <div className="shop-items">{[[Shirt, t('Shirt', 'শার্ট')], [Watch, t('Watch', 'ঘড়ি')], [Footprints, t('Shoes', 'জুতা')]].map(([Icon, name], i) => {
      const Picture = Icon as typeof Shirt;
      return <div className={`shop-item item-${i}`} key={i}><span><Picture /></span><b>{name as string}</b><em>{t('Add to cart', 'কার্টে নিন')}</em></div>;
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
      <div className="app-sheet"><b>{t('Today’s visit', 'আজকের ভিজিট')}</b><span><Check />{t('Mark as done', 'কাজ শেষ')}</span></div>
    </div>
    <div className="app-note note-one"><Bell /><div><b>{t('Office got the update', 'অফিসে খবর পৌঁছেছে')}</b><small>{t('Just now', 'এইমাত্র')}</small></div></div>
    <div className="app-note note-two"><User /><div><b>{t('Staff on the way', 'কর্মী রওনা দিয়েছেন')}</b><small>{t('Live on the map', 'ম্যাপে দেখা যাচ্ছে')}</small></div></div>
  </div>;
}

function Dashboard() {
  const { t } = useLang();
  return <div className="sc sc-biz">
    <div className="biz-main">
      <div className="biz-stats">{[t('Sales', 'বিক্রি'), t('Stock', 'স্টক'), t('Due', 'বাকি')].map((label, i) => <div key={label}><span>{label}</span><i className={`bar-${i}`} /></div>)}</div>
      <div className="biz-chart"><span>{t('This week', 'এই সপ্তাহ')}</span><div>{[38, 56, 46, 70, 58, 86, 96].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 110}ms` }} />)}</div></div>
    </div>
    <div className="biz-bill"><FileText /><b>{t('Bill', 'বিল')}</b><i /><i /><i /><i className="short" /><strong>{t('PAID', 'পরিশোধিত')}</strong></div>
  </div>;
}

function Flow() {
  const { t } = useLang();
  const steps: [typeof Check, string][] = [[ShoppingBag, t('Order comes', 'অর্ডার এলো')], [Save, t('Saved', 'সেভ হলো')], [Send, t('Message sent', 'মেসেজ গেল')], [BadgeCheck, t('Done', 'শেষ')]];
  return <div className="sc sc-flow">
    <p>{t('No hands needed', 'হাতে কিছু করতে হয় না')}</p>
    <div className="flow-line"><i className="flow-fill" /><i className="flow-spark" />{steps.map(([Icon, label], i) => <div className={`flow-node node-${i}`} key={label}><span><Icon /></span><b>{label}</b></div>)}</div>
    <div className="flow-log">{[t('Order saved to your list', 'অর্ডার তালিকায় উঠেছে'), t('Customer got a message', 'কাস্টমার মেসেজ পেয়েছে')].map((line, i) => <span className={`log-${i}`} key={line}><Check />{line}</span>)}</div>
  </div>;
}

function Chat() {
  const { t } = useLang();
  return <div className="sc sc-chat">
    <div className="chat-head"><span><Bot /></span><b>{t('AI helper', 'AI সহকারী')}</b><small>{t('Online now', 'এখন অনলাইন')}</small></div>
    <p className="msg ask m0">{t('Are you open on Friday?', 'শুক্রবার কি খোলা থাকে?')}</p>
    <p className="msg reply m1">{t('Yes. We are open from 3 PM to 9 PM.', 'জি, বিকাল ৩টা থেকে রাত ৯টা পর্যন্ত।')}</p>
    <p className="msg ask m2">{t('Can I talk to a person?', 'কারো সাথে কথা বলা যাবে?')}</p>
    <p className="msg reply m3">{t('Sure. I am calling our team now.', 'অবশ্যই। টিমকে এখনই জানাচ্ছি।')}</p>
  </div>;
}

function Social() {
  const { t } = useLang();
  return <div className="sc sc-social">
    <div className="post">
      <div className="post-top"><span><ShoppingBag /></span><div><b>{t('Your page', 'আপনার পেজ')}</b><small>{t('New post', 'নতুন পোস্ট')}</small></div></div>
      <div className="post-art"><strong>{t('Eid collection', 'ঈদ কালেকশন')}</strong><Shirt /></div>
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
    <div className="ad-people">{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ animationDelay: `${(i * 7 % 12) * 220}ms` }}><User /></span>)}<b>{t('More people see you', 'আরও মানুষ আপনাকে দেখে')}</b></div>
  </div>;
}

function Google() {
  const { t } = useLang();
  return <div className="sc sc-google">
    <div className="g-search"><Search /><span>{t('shoe shop near me', 'কাছের জুতার দোকান')}</span><i /></div>
    <div className="g-results">
      <div className="g-row g-you"><span><MapPin /></span><div><b>{t('Your business', 'আপনার ব্যবসা')}</b><small>{t('Open now · Call · Directions', 'এখন খোলা · কল · রাস্তা')}</small></div><Star /></div>
      <div className="g-row g-other o1"><span /><div><i /><i /></div></div>
      <div className="g-row g-other o2"><span /><div><i /><i /></div></div>
    </div>
  </div>;
}

function Fix() {
  const { t } = useLang();
  return <div className="sc sc-fix">
    <div className="fix-card fix-before"><TriangleAlert /><div><b>{t('Contact form is not working', 'যোগাযোগ ফর্ম কাজ করছে না')}</b><small>{t('Problem found', 'সমস্যা ধরা পড়েছে')}</small></div></div>
    <div className="fix-tool"><Wrench /></div>
    <div className="fix-card fix-after"><BadgeCheck /><div><b>{t('Fixed and tested', 'ঠিক করে পরীক্ষা করা হয়েছে')}</b><small>{t('Working again', 'আবার চালু')}</small></div></div>
    <div className="fix-chat"><MessageSquare />{t('We tell you when it is done.', 'কাজ শেষ হলে আপনাকে জানাই।')}</div>
  </div>;
}

const scenes: Record<string, () => React.JSX.Element> = { web: Shop, apps: PhoneApp, software: Dashboard, automation: Flow, ai: Chat, social: Social, ads: Ads, seo: Google, support: Fix };

export default function Scene({ id }: { id: string }) {
  const Picture = scenes[id] ?? Shop;
  return <div className="scene" aria-hidden="true"><Picture /></div>;
}
