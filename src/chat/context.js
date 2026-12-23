import {fixedAnswer, known} from './guide.js';

// Stable IDs are shared by the site, API validation and private Telegram messages.
export const services = {
  web:'Website & online store', apps:'Mobile & desktop apps', software:'Business software & ERP',
  automation:'Automation', ai:'AI assistant', sqa:'Testing & QA', support:'Maintenance & support',
  social:'Social media', ads:'Paid ads', seo:'Google search & SEO', marketing:'Digital marketing',
  licenses:'Business registration', other:'Other / not sure',
};
export const schedules = {
  flexible:'Flexible', asap:'As soon as possible', fortnight:'Within two weeks',
  month:'Within a month', later:'More than a month', discuss:'To discuss',
};
export function cleanHistory(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(-40).flatMap(item => {
    if (!known(item?.topic) || item.topic === 'private' || typeof item.question !== 'string') return [];
    const question = item.question.trim().slice(0,420);
    if (!question || fixedAnswer(question)==='private') return [];
    const answer = typeof item.answer==='string' ? item.answer.slice(0,450) : '';
    return [{question, topic:item.topic, answer:fixedAnswer(answer)==='private'?'':answer}];
  });
}

const budgetRE = /(?:৳|bdt|\$|budget(?: is| of)?|বাজেট)\s*[:=]?\s*[0-9০-৯][0-9০-৯,.]*\s*(?:k\b|lakh|হাজার|লাখ|টাকা|bdt|tk|usd)?|[0-9০-৯][0-9০-৯,.]*\s*(?:k\b|lakh|হাজার|লাখ)?\s*(?:bdt|tk\b|taka|টাকা|৳|usd)|\b\d{1,3}k\b/i;
const onlyBudget = /^(?:in|within|around|for|under|about|my|is|of|budget|আমার|বাজেট|মধ্যে|এর|\s|[.?:,-])*$/i;
const projectTopics = new Set(['quote','adQuote','licenseQuote','webQuote','startSoftware','deal','meeting','process']);
function serviceOf({topic,question}) {
  if (topic==='webQuote' || /website|web site|online (?:shop|store)|ওয়েবসাইট|ওয়েবসাইট/i.test(question)) return 'web';
  if (topic==='adQuote') return 'ads';
  if (topic==='licenseQuote') return 'licenses';
  if (topic==='startSoftware') return 'software';
  if (Object.hasOwn(services,topic)) return topic;
  if (/\b(app|apps|android|ios)\b|অ্যাপ/i.test(question)) return 'apps';
  if (/software|\berp\b|সফটওয়্যার/i.test(question)) return 'software';
  return '';
}
export function brief(turns) {
  const history=cleanHistory(turns);
  let service='',budget='',intent=false;
  const lines=[];
  for (const turn of history) {
    const {question,topic}=turn;
    if (/^(?:new project|another project|নতুন প্রজেক্ট)/i.test(question)) {
      service=''; budget=''; intent=false; lines.length=0;
    }
    const next=serviceOf(turn);
    if (next && !(service==='web' && next==='automation' && /order|book/i.test(question))) service=next;
    const amount=question.match(budgetRE)?.[0]?.trim();
    if (amount) budget=amount.slice(0,60);
    if (projectTopics.has(topic) || amount) intent=true;
    if (amount && onlyBudget.test(question.replace(amount,''))) continue;
    if (!next && !projectTopics.has(topic) && topic!=='unknown' && turn!==history.at(-1)) continue;
    if (['hello','services','team','about','headcount','samir','shezan'].includes(topic) && lines.length) continue;
    if (!/[\p{L}\p{N}]/u.test(question) || /^(?:yes|ok|okay|thanks|হ্যাঁ|জি)[.! ]*$/i.test(question)) continue;
    if (!lines.includes(question)) lines.push(question);
  }
  const summary=lines.join('\n');
  return { service:service||'other',budget,intent,detail:summary.length<=700?summary:summary.slice(0,320)+'\n…\n'+summary.slice(-375) };
}

// Keep deal decisions with a person, but remember which work the customer described.
export function followUp(question,turns,bn) {
  const fixed=fixedAnswer(question);
  if (fixed && !['deal','quote','webQuote'].includes(fixed)) return null;
  const history=cleanHistory(turns);
  const before=brief(history);
  const amount=question.match(budgetRE);
  const features=/online orders?|bookings?|appointments?|অর্ডার|বুকিং/i.test(question);
  if (!amount && !(before.intent && features && before.service==='web') &&
      !(before.service==='web' && ['webQuote','quote'].includes(fixed))) return null;
  const current=brief([...history,{question,topic:fixed||'deal'}]);
  const web=current.service==='web';
  const all=current.detail;
  const orders=/online orders?|অর্ডার/i.test(all);
  const bookings=/bookings?|বুকিং/i.test(all);
  let answer;
  if (amount && current.service==='other') {
    answer=bn?'আপনার বাজেট বুঝেছি। এই বাজেটে কী কাজ করাতে চান?':'I have your budget. What would you like us to build or do for it?';
  } else if (amount) {
    answer=bn?'আপনার বাজেট আর কাজের কথা একসঙ্গে রেখেছি। নিচের ফর্মে দেখে পাঠান। এই বাজেটে কাজটা করা যাবে কি না টিম জানাবে।':'I’ve added your budget to the project details. Review them below and send them to the team to check what’s possible within that budget.';
  } else if (web && (orders || bookings)) {
    answer=bn?'আপনার ওয়েবসাইটে কী লাগবে বুঝেছি। আনুমানিক বাজেট কত?':'I’ve noted '+(orders && bookings?'online orders and bookings':orders?'online orders':'bookings')+' for your website. What budget do you have in mind?';
  }
  return answer ? {topic:'deal',answer} : null;
}
