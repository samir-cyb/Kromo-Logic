// Rules-based matching for the hero plan preview. Nothing here calls a model or a server.
export type PreviewKind = 'store' | 'app' | 'software' | 'automation' | 'assistant' | 'support' | 'marketing';

export type Scenario = {
  id: string;
  chip: string;
  word: string;
  sample: string;
  preview: PreviewKind;
  flow: [string, string, string];
  projectId?: string;
  keywords: string[];
};

export const scenarios: Scenario[] = [
  { id: 'web', chip: 'Online store', word: 'online stores', sample: 'I run a shop and want to sell online', preview: 'store', flow: ['A customer visits', 'Places an order', 'You get the details'], projectId: 'design-source', keywords: ['website', 'web site', 'shop', 'store', 'ecommerce', 'e-commerce', 'sell online', 'booking', 'restaurant', 'landing', 'ওয়েবসাইট', 'দোকান', 'শপ', 'অনলাইনে বিক্রি'] },
  { id: 'apps', chip: 'Mobile app', word: 'mobile apps', sample: 'My field team needs a phone app', preview: 'app', flow: ['Staff open the app', 'Send an update', 'The office sees it'], projectId: 'justicelink-bd', keywords: ['app', 'android', 'iphone', 'ios', 'mobile', 'desktop', 'অ্যাপ', 'মোবাইল'] },
  { id: 'software', chip: 'Business software', word: 'business software', sample: 'Stock and invoices are in too many files', preview: 'software', flow: ['Record a sale', 'Invoice is created', 'Reports update'], projectId: 'aeon-home', keywords: ['software', 'stock', 'inventory', 'invoice', 'erp', 'crm', 'pos', 'accounts', 'sales', 'report', 'file', 'সফটওয়্যার', 'হিসাব', 'স্টক', 'ইনভয়েস'] },
  { id: 'automation', chip: 'Automation', word: 'automations', sample: 'We repeat the same order updates every day', preview: 'automation', flow: ['An order arrives', 'It saves itself', 'An update is sent'], projectId: 'tablemint', keywords: ['automat', 'repeat', 'every day', 'manual', 'reminder', 'workflow', 'same task', 'অটোমে', 'বারবার'] },
  { id: 'ai', chip: 'AI assistant', word: 'AI assistants', sample: 'Customers keep asking the same questions', preview: 'assistant', flow: ['A customer asks', 'Your information answers', 'A person can take over'], projectId: 'utsob', keywords: ['ai', 'chatbot', 'chat bot', 'assistant', 'question', 'answer', 'document search', 'চ্যাটবট', 'প্রশ্ন'] },
  { id: 'social', chip: 'Marketing', word: 'social content', sample: 'Our Facebook page has gone quiet', preview: 'marketing', flow: ['Plan the posts', 'Design and caption', 'Review the report'], keywords: ['facebook page', 'instagram', 'social', 'post', 'content', 'marketing', 'পোস্ট', 'পেজ', 'মার্কেটিং'] },
  { id: 'ads', chip: 'Online ads', word: 'online ads', sample: 'We want more enquiries from Facebook ads', preview: 'marketing', flow: ['Agree goal and budget', 'Run the campaign', 'Report the results'], keywords: ['ads', 'advert', 'campaign', 'boost', 'promot', 'বিজ্ঞাপন', 'বুস্ট'] },
  { id: 'seo', chip: 'Google search', word: 'Google visibility', sample: 'People cannot find us on Google', preview: 'marketing', flow: ['Check the website', 'Fix pages and profile', 'Report visibility'], keywords: ['google', 'seo', 'search', 'find us', 'rank', 'map', 'গুগল', 'সার্চ'] },
  { id: 'support', chip: 'Support', word: 'ongoing support', sample: 'Our website needs fixes and updates', preview: 'support', flow: ['Report the issue', 'We fix and test', 'The update goes live'], projectId: 'design-source', keywords: ['fix', 'bug', 'support', 'update', 'maintain', 'broken', 'slow', 'সমস্যা', 'আপডেট', 'ঠিক'] },
];

const isLatin = (value: string) => /^[a-z0-9 -]+$/.test(value);

/** Returns the best matching scenario id, or null when nothing in the text is recognised. */
export function matchScenario(text: string, available: Scenario[]): string | null {
  const input = text.toLowerCase();
  let best: { id: string; score: number } | null = null;
  for (const scenario of available) {
    let score = 0;
    for (const word of scenario.keywords) {
      // Short English words must start on a word boundary ("ai" must not match "daily").
      const hit = isLatin(word)
        ? new RegExp(`\\b${word}${word.length <= 3 ? 's?\\b' : ''}`).test(input)
        : input.includes(word);
      if (hit) score += word.length > 3 ? 2 : 1.5;
    }
    if (score > (best?.score ?? 0)) best = { id: scenario.id, score };
  }
  return best?.id ?? null;
}
