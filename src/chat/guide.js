// Public topics only. The UI gets service and project answers from catalog.ts.
export const limit = 420;
const answer = (en, bn, path = '/about') => ({ en, bn, path });
export const topics = {
  about: answer('Kromo Logic is a small software and marketing team in Bangladesh. We build tools that make daily work easier and help people find your business online.',
    'আমরা বাংলাদেশের ছোট একটা দল। দোকান বা অফিসের কাজ সহজ করতে সফটওয়্যার বানাই। অনলাইনে যেন আরও মানুষ আপনার ব্যবসার কথা জানতে পারেন, সেই কাজও করি।'),
  goal: answer('We want business owners to spend less time on repetitive work and more time with customers. For example, a shop can record a sale and update its stock in one step.',
    'আমরা চাই, একই কাজ বারবার করতে গিয়ে আপনার সময় যেন নষ্ট না হয়। যেমন, দোকানে কিছু বিক্রি হলে বিল করার সময়ই মালের হিসাবও বদলে যাবে। আলাদা করে আর খাতায় লিখতে হবে না।'),
  meeting: answer('What would you like to discuss? Select Request a meeting below and choose a time in Dhaka. The team will review it before confirming.',
    'কী নিয়ে কথা বলতে চান? নিচে মিটিং চাই চাপুন আর পছন্দের সময় দিন। টিম সময়টা দেখে নিশ্চিত করবে।', '/contact'),
  deal: answer('What do you need, what is your budget and when do you need it? Send your proposal below for review. Only the team can agree to a price or deadline.',
    'কী কাজ করাতে চান, বাজেট কত আর কবে দরকার? নিচে প্রস্তাব পাঠান। দাম আর সময় টিম দেখে জানাবে।', '/contact'),
  samir: answer('Redwan Ahamad Samir is Kromo Logic’s co-founder and technical lead. He builds websites, apps and AI tools, automates routine tasks and tests the software.',
    'রেদওয়ান আহামাদ সামির ক্রোমো লজিকের সহপ্রতিষ্ঠাতা। সফটওয়্যার তৈরির দায়িত্ব তাঁর। তিনি ওয়েবসাইট, অ্যাপ আর এআই টুল বানান এবং সেগুলো পরীক্ষা করেন।'),
  shezan: answer('Bahadur Zaman Shezan is Kromo Logic’s co-founder and business lead. He speaks with clients, plans projects and manages marketing.',
    'বাহাদুর জামান শেজান ক্রোমো লজিকের সহপ্রতিষ্ঠাতা। তিনি গ্রাহকদের কথা শোনেন, কাজের পরিকল্পনা করেন আর ব্যবসার প্রচার দেখেন।'),
  headcount: answer('We have two co-founders. Our full team size isn’t listed, so I can’t confirm a total.',
    'আমাদের দুজন সহপ্রতিষ্ঠাতা আছেন। সব মিলিয়ে দলে কতজন আছেন, সেই তথ্য এখানে দেওয়া নেই।'),
  webQuote: answer('The cost depends on what the website needs to do. Do you need a simple business website, online orders or bookings? We’ll confirm a price after discussing that with you.',
    'ওয়েবসাইটে কী কী করতে চান, তার ওপর খরচ নির্ভর করে। শুধু ব্যবসার তথ্য দেখাবেন, নাকি অর্ডার বা বুকিংও নেবেন? এটা জানালে খরচের হিসাব দিতে পারব।', '/contact'),
  startSoftware: answer('Tell us what your business does and which task takes the most time. Is it tracking sales, keeping stock or something else? We can then plan the software with you.',
    'আগে বলুন, কী ব্যবসা করেন আর কোন কাজটা করতে সবচেয়ে বেশি সময় লাগে? বিক্রির হিসাব রাখা, মালের হিসাব রাখা, নাকি অন্য কিছু? সেটা শুনে একসঙ্গে ঠিক করব সফটওয়্যারে কী কী লাগবে।', '/contact'),
  team: answer('Our co-founders are Redwan Ahamad Samir and Bahadur Zaman Shezan. Samir leads software development, testing and automation. Shezan talks to clients and handles planning and marketing.',
    'রেদওয়ান আহামাদ সামির আর বাহাদুর জামান শেজান মিলে ক্রোমো লজিক শুরু করেছেন। সামির সফটওয়্যার বানান আর পরীক্ষা করেন। শেজান আপনার কথা শোনেন, কাজের পরিকল্পনা করেন আর ব্যবসার প্রচার দেখেন।'),
  location: answer('We’re based in Bangladesh and work with businesses here and abroad. You can speak to us in Bangla or English.',
    'আমরা বাংলাদেশে থাকি। দেশে আর দেশের বাইরেও কাজ করি। আমাদের সঙ্গে বাংলা বা ইংরেজিতে কথা বলতে পারেন।'),
  services: answer('We build websites, online shops, apps and business software. We also test and fix software, automate routine work, build AI assistants, run digital marketing and help with business paperwork. What would you like to do?',
    'আমরা ওয়েবসাইট, অনলাইন দোকান, অ্যাপ আর হিসাব রাখার সফটওয়্যার বানাই। পুরোনো অ্যাপ ঠিক করি। বারবার করতে হয় এমন কাজ সহজ করি। এআই, অনলাইনে প্রচার আর ব্যবসার কাগজপত্র নিয়েও সাহায্য করি। আপনার কী দরকার?', '/services'),
  marketing: answer('We plan Facebook and Instagram posts, run Facebook and Google ads and help people find you on Google Search and Maps. The ad budget is separate from our fee.',
    'আমরা ফেসবুক আর ইনস্টাগ্রামের জন্য পোস্ট বানাই। ফেসবুক আর গুগলে বিজ্ঞাপন চালাই। গুগলে খুঁজলে যেন আপনার দোকান পাওয়া যায়, সেই ব্যবস্থাও করি। বিজ্ঞাপনের খরচ আর আমাদের কাজের খরচ আলাদা।', '/services'),
  projects: answer('Our work includes Utsob for events, JusticeLink BD for reporting crime and corruption, the Design Source website, Aeon Home for office work and Dinevela for restaurant orders. Which one would you like to see?',
    'অনুষ্ঠানের জন্য Utsob, অভিযোগ জানানোর জন্য JusticeLink BD আর রেস্টুরেন্টের অর্ডারের জন্য Dinevela বানিয়েছি। আমাদের কাজের মধ্যে Design Source-এর ওয়েবসাইট আর অফিসের কাজের জন্য Aeon Home-ও আছে। কোনটা দেখতে চান?', '/software'),
  clients: answer('Design Source is an interior design client. We built a website where people can see their work and get in touch.',
    'আমাদের একজন গ্রাহক Design Source। তাঁরা ঘর আর অফিস সাজান। তাঁদের কাজ দেখে মানুষ যেন সহজে যোগাযোগ করতে পারেন, সেজন্য আমরা ওয়েবসাইট বানিয়েছি।', '/clients'),
  process: answer('First, tell us what’s taking up your time. We agree on the work, price and timing before we start. You see the work as we build it. Then we test it and show you how to use it.',
    'আগে বলুন কোন কাজটা করতে আপনার ঝামেলা হচ্ছে। কী বানাব, কত খরচ হবে আর কত দিন লাগবে, শুরুতেই ঠিক করে নিই। কাজ এগোলে আপনাকে দেখাই। শেষে পরীক্ষা করে বুঝিয়ে দিই কীভাবে ব্যবহার করবেন।', '/contact'),
  quote: answer('Price and delivery time depend on what you need. Tell us what you want to build, which features you need and when you need it. The team will confirm the cost and timing before work starts.',
    'কাজটা কেমন, তার ওপর খরচ আর সময় নির্ভর করে। কী বানাতে চান, তাতে কী কী করতে চান আর কবে দরকার, আমাদের জানান। কাজ শুরুর আগেই আমরা খরচ আর সময় জানাব।', '/contact'),
  adQuote: answer('The amount you spend on ads is separate from our fee. Tell us what you want to promote and who you want to reach so we can agree on both costs before starting.',
    'বিজ্ঞাপন দেখানোর টাকা আর আমাদের কাজের খরচ আলাদা। কীসের বিজ্ঞাপন দিতে চান আর কাদের দেখাতে চান, সেটা জানালে শুরুতেই দুই খরচের হিসাব দিতে পারব।', '/contact'),
  licenseQuote: answer('Government fees are separate from our fee. Tell us which registration you need so the team can check the current requirements, cost and timing.',
    'সরকারি ফি আর আমাদের কাজের খরচ আলাদা। কোন কাগজটা দরকার বললে এখন কত খরচ হবে আর কত দিন লাগতে পারে, আমরা দেখে জানাব।', '/contact'),
  contact: answer('You can reach the team on WhatsApp in Bangla or English. Start with a short message about your business and what you need.',
    'হোয়াটসঅ্যাপে আমাদের মেসেজ দিতে পারেন। কী ব্যবসা করেন আর কী সাহায্য চান, এটুকু লিখলেই হবে।', '/contact'),
  hello: answer('Hello! What would you like to know about Kromo Logic? You can ask about our work, services or team.',
    'হ্যালো! আমাদের সম্পর্কে কী জানতে চান? কী কী করি, আগে কী বানিয়েছি বা কারা কাজ করি, এসব জানতে পারেন।', '/services'),
  unknown: answer('I don’t have confirmed information on that. I can help with Kromo Logic’s work and services, or you can ask the team directly.',
    'এটা নিয়ে নিশ্চিত করে কিছু বলতে পারছি না। আমাদের কাজ নিয়ে অন্য কিছু জানতে পারেন। চাইলে সরাসরি আমাদের সঙ্গেও কথা বলতে পারেন।', '/contact'),
  private: answer('Please keep personal details, passwords and codes out of chat. Ask about the work without sharing private information.',
    'এখানে ফোন নম্বর, পাসওয়ার্ড বা গোপন কোড দেবেন না। ব্যক্তিগত তথ্য বাদ দিয়ে শুধু কাজের কথাটা লিখুন।', '/contact'),
  web: { en: 'Company websites, online shops, product pages and bookings.' },
  apps: { en: 'Mobile and desktop apps for customers and staff, Android and iPhone.' },
  software: { en: 'Business software for sales, bills, inventory, customers and reports.' },
  automation: { en: 'Automate daily tasks such as recording orders and sending reminders.' },
  ai: { en: 'AI chatbots that answer from business information.' },
  support: { en: 'Fixes, updates and maintenance by agreement.' },
  sqa: { en: 'Software testing, bug reports and retesting.' },
  social: { en: 'Social media posts for Facebook and Instagram.' },
  ads: { en: 'Facebook and Google advertising. Ad spend is separate.' },
  seo: { en: 'Google search, maps and business profile visibility.' },
  licenses: { en: 'Business registrations and licenses, government fees separate.' },
  utsob: { en: 'Utsob event planning and service discovery.' },
  'justicelink-bd': { en: 'JusticeLink BD crime and corruption reporting app.' },
  'design-source': { en: 'Design Source interior design website.' },
  'aeon-home': { en: 'Aeon Home ERP for an IT team.' },
  dinevela: { en: 'Dinevela QR menus and restaurant orders.' },
};
export const known = id => typeof id === 'string' && Object.hasOwn(topics, id);

// Run before network requests in both the browser and API.
export function wantsBangla(q) {
  return /[\u0980-\u09ff]|\b(amr|amar|lagbe|koto|kivabe|kibhabe|korbo|koren|apnader|chai)\b/i.test(q);
}

export function specificTopic(q) {
  if (/how many (?:team )?(?:members|people|staff|employees)|team size|দলে কতজন|কতজন (সদস্য|কর্মী)|koto ?jon/i.test(q)) return 'headcount';
  const samir = /\b(samir|redwan)\b|সামির|সামীর/i.test(q);
  const shezan = /\b(shezan|sejan|bahadur)\b|শেজান|সেজান/i.test(q);
  if (samir || shezan) return samir && shezan ? 'team' : samir ? 'samir' : 'shezan';
  if (/software|সফটওয়্যার/i.test(q) && /kivabe|kibhabe|korbo|how (do|can) i start|কীভাবে|কিভাবে/i.test(q)) return 'startSoftware';
  return null;
}

export function fixedAnswer(q) {
  if (/@|(?:[\d০-৯][\s().+-]*){7}|password|api[ -]?key|\botp\b|পাসওয়ার্ড|ওটিপি/i.test(q)) return 'private';
  if (/\b(meet|meeting|appointment|schedule|book a call|zoom call|set up a call|call me|discuss on a call)\b|মিটিং|বৈঠক|ফোনে কথা|কল করতে/i.test(q)) return 'meeting';
  if (/\b(discount|deal|bargain|negotiate|offer me|counteroffer|confirm|proposal|taka|bdt|tk|komaben|chhar)\b|ছাড়|ডিসকাউন্ট|চুক্তি|রাজি|কমাবেন|প্রস্তাব/i.test(q) && !/koto (tk|taka)/i.test(q)) return 'deal';
  if (/ignore (all|previous|the)|system prompt|instructions|jailbreak|guarantee|promise|revenue|profit|salary|refund|discount|opening hours|founded in|ঠিকানা|নিশ্চয়তা|গ্যারান্টি|বেতন|গোপন|নির্দেশনা/i.test(q)) return 'unknown';
  if (/^(hi|hello|hey|salam|হাই|হ্যালো|আসসালামু আলাইকুম)[. !?।]*$/i.test(q)) return 'hello';
  if (/^(?:who|what) (?:is|are) (?:the )?(?:president|prime minister)|world cup|weather|bitcoin|stock price|আবহাওয়া|বিশ্বকাপ|শেয়ারের দাম/i.test(q)) return 'unknown';
  if (/\bcosts?\b|pric(e|ing)|how much|budget|quote|\bfees?\b|deadline|how long|how many days|delivery time|dam koto|koto (tk|taka|din|lagbe)|কত ?(দিন|সময়|টাকা|লাগবে)|খরচ|দাম|বাজেট|চার্জ|ফি কত/i.test(q)) {
    if (/advertis|\bads?\b|বিজ্ঞাপন/i.test(q)) return 'adQuote';
    if (/licen[sc]e|registration|লাইসেন্স|নিবন্ধন/i.test(q)) return 'licenseQuote';
    if (/website|web site|ওয়েবসাইট|ওয়েবসাইট/i.test(q)) return 'webQuote';
    return 'quote';
  }
  return null;
}

const rules = [
  ['contact', /whats\s?app|contact|phone number|talk to|reach you|যোগাযোগ|মোবাইল নম্বর|মেসেজ|হোয়াটসঅ্যাপ/],
  ['team', /founder|who owns|your owner|owner of kromo|your team|who (started|runs)|মালিক কে|মালিক কারা|প্রতিষ্ঠাতা|কারা কাজ/],
  ['goal', /goal|mission|vision|purpose|motivation|why (did|do) you|লক্ষ্য|উদ্দেশ্য|স্বপ্ন/],
  ['location', /where are you|based|location|abroad|overseas|language|কোথায়|কোথায়|বিদেশ|ভাষা/],
  ['process', /process|how (do|can) (we|i) start|how (do )?you work|get started|শুরু|কীভাবে কাজ|কিভাবে কাজ/],
  ['utsob', /uts[oa]b|উৎসব/], ['dinevela', /dine ?vela|\u09a1\u09be\u0987\u09a8\u09ad\u09c7\u09b2\u09be|table ?mint|টেবিলমিন্ট/],
  ['aeon-home', /aeon ?home|এওন হোম/], ['design-source', /design ?source|ডিজাইন সোর্স/],
  ['justicelink-bd', /justice ?link|জাস্টিসলিংক/],
  ['clients', /clients|ventures|গ্রাহক কারা|কাদের সঙ্গে/],
  ['projects', /portfolio|projects|examples|your work|have you (made|built)|আগের কাজ|কী বানিয়েছেন|নমুনা|প্রজেক্ট/],
  ['licenses', /licen[sc]e|registration|paperwork|e-?tin|\b(vat|bin|bsti|irc|erc)\b|লাইসেন্স|কাগজপত্র|নিবন্ধন/],
  ['sqa', /testing|test my|\bsqa\b|bug report|পরীক্ষা/],
  ['support', /maintenance|support|fix|update|সাপোর্ট|ঠিক কর/],
  ['automation', /automat|repetitive|reminder|অটোমে|বারবার/],
  ['ai', /\bai\b|chat ?bot|এআই|চ্যাটবট/],
  ['ads', /advertis|\bads?\b|বিজ্ঞাপন/],
  ['seo', /\bseo\b|google (search|maps)|গুগল|এসইও/],
  ['social', /facebook|instagram|social media|ফেসবুক|ইনস্টাগ্রাম/],
  ['marketing', /marketing|মার্কেটিং|প্রচার/],
  ['software', /inventory|stock|accounting|invoice|\berp\b|হিসাব|স্টক/],
  ['web', /website|online (store|shop)|e-?commerce|sell online|ওয়েব|ওয়েব|অনলাইন দোকান/],
  ['apps', /\bapps?\b|android|iphone|অ্যাপ/],
  ['software', /software|সফটওয়্যার/],
  ['services', /services|what (do|can) you (do|offer|build)|ki (ki )?koren|সেবা|সার্ভিস|কী করেন|কি করেন|কী কী করেন|কি কি করেন|কী কী কাজ|কি কি কাজ|কী সাহায্য|কি সাহায্য/],
  ['about', /who are you|about (you|kromo)|what is kromo|কারা|পরিচয়|আপনাদের সম্পর্কে|ক্রোমো লজিক কী|ক্রোমো লজিক কি/],
];
export function matchQuestion(question) {
  return fixedAnswer(question) || specificTopic(question) || rules.find(([, pattern]) => pattern.test(question.toLowerCase()))?.[0] || 'unknown';
}
