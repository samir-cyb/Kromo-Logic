// Rules-based matching for the hero examples. Nothing here calls a model or a server.
import type { Pair } from './catalog';

export type Scenario = { id: string; label: Pair; projectId?: string; keywords: string[] };

/** The big choices. Typing can also reach the others. Business papers are not here: they live on the Services page only. */
export const mainChoices = ['web', 'apps', 'software', 'automation', 'ai', 'social', 'sqa'];

export const scenarios: Scenario[] = [
  { id: 'web', label: ['Website / shop', 'ওয়েবসাইট ও দোকান'], projectId: 'design-source', keywords: ['website', 'web site', 'shop', 'store', 'ecommerce', 'e-commerce', 'sell online', 'online sell', 'booking', 'restaurant', 'landing', 'dokan', 'sell', 'ওয়েবসাইট', 'ওয়েব সাইট', 'দোকান', 'শপ', 'অনলাইনে বিক্রি', 'বিক্রি করতে', 'অর্ডার নিতে'] },
  { id: 'apps', label: ['Mobile app', 'মোবাইল অ্যাপ'], projectId: 'justicelink-bd', keywords: ['app', 'android', 'iphone', 'ios', 'mobile', 'desktop', 'অ্যাপ', 'এপ', 'মোবাইল'] },
  { id: 'software', label: ['Business software', 'ব্যবসার হিসাব'], projectId: 'aeon-home', keywords: ['software', 'softwear', 'stock', 'inventory', 'invoice', 'bill', 'erp', 'crm', 'pos', 'account', 'sales report', 'report', 'file', 'hisab', 'hishab', 'khata', 'সফটওয়্যার', 'সফটওয়ার', 'হিসাব', 'স্টক', 'বিল', 'ইনভয়েস', 'খাতা'] },
  { id: 'automation', label: ['Automatic work', 'বারবার করতে হয় এমন কাজ'], projectId: 'tablemint', keywords: ['automat', 'auto', 'repeat', 'every day', 'again and again', 'manual', 'reminder', 'workflow', 'same task', 'same work', 'save time', 'অটোমে', 'অটোমেটিক', 'বারবার', 'একই কাজ', 'সময় বাঁচা'] },
  { id: 'ai', label: ['AI helper', 'প্রশ্নের উত্তর দেওয়া'], projectId: 'utsob', keywords: ['ai', 'chatbot', 'chat bot', 'assistant', 'question', 'answer', 'reply', 'document search', 'proshno', 'চ্যাটবট', 'প্রশ্ন', 'উত্তর', 'রিপ্লাই', 'সহকারী'] },
  { id: 'social', label: ['Facebook page', 'ফেসবুক পেজ'], keywords: ['facebook page', 'instagram', 'social', 'post', 'content', 'marketing', 'grow', 'follower', 'page', 'পোস্ট', 'পেজ', 'মার্কেটিং', 'ফলোয়ার'] },
  { id: 'ads', label: ['Online ads', 'অনলাইন বিজ্ঞাপন'], keywords: ['ads', 'advert', 'campaign', 'boost', 'promot', 'more customer', 'বিজ্ঞাপন', 'বুস্ট', 'প্রচার', 'কাস্টমার বাড়া'] },
  { id: 'seo', label: ['Google search', 'গুগল সার্চ'], keywords: ['google', 'seo', 'search', 'find us', 'find me', 'rank', 'map', 'গুগল', 'সার্চ', 'খুঁজে'] },
  { id: 'sqa', label: ['Testing (SQA)', 'অ্যাপ পরীক্ষা'], keywords: ['qa', 'sqa', 'test', 'tester', 'quality', 'regression', 'selenium', 'cypress', 'bug report', 'find bug', 'before launch', 'before we launch', 'টেস্ট', 'টেস্টিং', 'কোয়ালিটি', 'পরীক্ষা', 'লঞ্চের আগে'] },
  { id: 'support', label: ['Fix a problem', 'অ্যাপ ঠিক করা'], projectId: 'design-source', keywords: ['fix', 'bug', 'support', 'update', 'maintain', 'broken', 'slow', 'error', 'problem', 'somossa', 'সমস্যা', 'আপডেট', 'ঠিক কর', 'কাজ করছে না', 'নষ্ট'] },
];

const isLatin = (value: string) => /^[a-z0-9 -]+$/.test(value);
// Bangla can be typed with composed or decomposed letters; compare them in one form.
const plain = (value: string) => value.normalize('NFC').toLowerCase();

/** Returns the best matching scenario id, or null when nothing in the text is recognised. */
export function matchScenario(text: string, available: Scenario[]): string | null {
  const input = plain(text);
  let best: { id: string; score: number } | null = null;
  for (const scenario of available) {
    let score = 0;
    for (const word of scenario.keywords) {
      // Short English words must start on a word boundary ("ai" must not match "daily").
      const hit = isLatin(word)
        ? new RegExp(`\\b${word}${word.length <= 3 ? 's?\\b' : ''}`).test(input)
        : input.includes(plain(word));
      if (hit) score += word.length > 3 ? 2 : 1.5;
    }
    if (score > (best?.score ?? 0)) best = { id: scenario.id, score };
  }
  return best?.id ?? null;
}
