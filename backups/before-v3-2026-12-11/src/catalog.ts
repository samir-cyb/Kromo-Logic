/** Plain-language copy for the built-in services, projects and companies, in English and Bangla. */
import type { Content, Service } from './store';
import type { Lang } from './i18n';

export type Pair = [string, string];
export type ServiceInfo = {
  title: Pair; description: Pair; tags: [string[], string[]];
  /** The visitor's own words: what a newcomer would say before knowing the service name. */
  problem: Pair; includes: [string[], string[]]; example: Pair; goodFor: Pair; note?: Pair;
};

export const serviceInfo: Record<string, ServiceInfo> = {
  web: {
    title: ['Website and online shop', 'ওয়েবসাইট ও অনলাইন শপ'],
    description: ['Your own website. People can find you, see your products and order.', 'আপনার নিজের ওয়েবসাইট। মানুষ আপনাকে খুঁজে পাবে, পণ্য দেখবে আর অর্ডার দেবে।'],
    tags: [['Company website', 'Online shop', 'Booking page'], ['কোম্পানির ওয়েবসাইট', 'অনলাইন শপ', 'বুকিং পেজ']],
    problem: ['I want to sell online or show my business.', 'আমি অনলাইনে বিক্রি করতে বা ব্যবসা দেখাতে চাই।'],
    includes: [['Pages about your business', 'Works well on mobile', 'Product list or booking', 'Contact form and Google setup'], ['আপনার ব্যবসার পেজ', 'মোবাইলে সুন্দর দেখায়', 'পণ্যের তালিকা বা বুকিং', 'যোগাযোগ ফর্ম ও গুগল সেটআপ']],
    example: ['Customers see your products and order from their phone.', 'কাস্টমার ফোন থেকে আপনার পণ্য দেখে অর্ডার দেয়।'],
    goodFor: ['Shops, restaurants and companies.', 'দোকান, রেস্টুরেন্ট ও কোম্পানি।'],
  },
  apps: {
    title: ['Mobile and computer apps', 'মোবাইল ও কম্পিউটার অ্যাপ'],
    description: ['An app your customers or staff can use every day.', 'আপনার কাস্টমার বা কর্মীদের প্রতিদিন ব্যবহারের অ্যাপ।'],
    tags: [['Android and iPhone', 'Computer apps', 'Customer and staff apps'], ['অ্যান্ড্রয়েড ও আইফোন', 'কম্পিউটার অ্যাপ', 'কাস্টমার ও কর্মীর অ্যাপ']],
    problem: ['My customers or staff need an app.', 'আমার কাস্টমার বা কর্মীদের একটা অ্যাপ দরকার।'],
    includes: [['App screens and login', 'Features you need', 'Connects to your old system', 'Tested on real devices'], ['অ্যাপের পেজ ও লগইন', 'আপনার দরকারি সুবিধা', 'পুরনো সিস্টেমের সাথে যুক্ত', 'ডিভাইসে পরীক্ষা করা']],
    example: ['Your field staff send updates from their phones.', 'মাঠের কর্মীরা ফোন থেকেই খবর পাঠায়।'],
    goodFor: ['Teams that work outside the office.', 'যে টিম অফিসের বাইরে কাজ করে।'],
  },
  software: {
    title: ['Business software', 'ব্যবসার সফটওয়্যার'],
    description: ['Keep sales, stock, bills and customers in one place.', 'বিক্রি, স্টক, বিল আর কাস্টমার—সব এক জায়গায়।'],
    tags: [['Stock and sales', 'Bills and reports', 'Customer records'], ['স্টক ও বিক্রি', 'বিল ও রিপোর্ট', 'কাস্টমারের তথ্য']],
    problem: ['My accounts and stock are in many files and notebooks.', 'আমার হিসাব আর স্টক অনেক খাতা ও ফাইলে ছড়িয়ে আছে।'],
    includes: [['Stock, sales and bills', 'Customer and staff records', 'Separate login for your team', 'Daily and monthly reports'], ['স্টক, বিক্রি ও বিল', 'কাস্টমার ও কর্মীর তথ্য', 'টিমের আলাদা লগইন', 'দৈনিক ও মাসিক রিপোর্ট']],
    example: ['You sell one item. The bill and stock update together.', 'একটা পণ্য বিক্রি করলেন। বিল আর স্টক একসাথে আপডেট হলো।'],
    goodFor: ['Shops, offices and factories.', 'দোকান, অফিস ও কারখানা।'],
  },
  automation: {
    title: ['Automatic work', 'অটোমেটিক কাজ'],
    description: ['The computer does your same daily tasks for you.', 'প্রতিদিনের একই কাজগুলো কম্পিউটার নিজে করে দেয়।'],
    tags: [['Order messages', 'Reminders', 'Data and reports'], ['অর্ডারের মেসেজ', 'রিমাইন্ডার', 'ডাটা ও রিপোর্ট']],
    problem: ['We do the same work again and again.', 'আমাদের একই কাজ বারবার করতে হয়।'],
    includes: [['We check how you work now', 'Your tools get connected', 'Automatic messages and reminders', 'A clear record if something fails'], ['এখন কীভাবে কাজ করেন তা দেখি', 'আপনার টুলগুলো যুক্ত করি', 'অটোমেটিক মেসেজ ও রিমাইন্ডার', 'সমস্যা হলে পরিষ্কার রেকর্ড']],
    example: ['An order comes. It is saved and the customer gets a message.', 'অর্ডার এলো। নিজে সেভ হলো, কাস্টমার মেসেজ পেল।'],
    goodFor: ['Busy teams with repeat tasks.', 'যাদের প্রতিদিন একই কাজ থাকে।'],
  },
  ai: {
    title: ['AI helper', 'AI সহকারী'],
    description: ['It answers customer questions and finds information fast.', 'কাস্টমারের প্রশ্নের উত্তর দেয়, তথ্য দ্রুত খুঁজে দেয়।'],
    tags: [['Website chat', 'Search your files', 'Customer help'], ['ওয়েবসাইট চ্যাট', 'ফাইলে খোঁজা', 'কাস্টমার সাহায্য']],
    problem: ['Customers ask the same questions all day.', 'কাস্টমার সারাদিন একই প্রশ্ন করে।'],
    includes: [['A chat helper for your site or team', 'Answers from your own information', 'A real person can take over', 'Testing, with clear limits'], ['ওয়েবসাইট বা টিমের জন্য চ্যাট সহকারী', 'আপনার তথ্য থেকে উত্তর', 'দরকারে মানুষ দায়িত্ব নেয়', 'পরীক্ষা ও স্পষ্ট সীমা']],
    example: ['A customer asks your opening time and gets the answer at once.', 'কাস্টমার খোলার সময় জানতে চাইল, সাথে সাথে উত্তর পেল।'],
    goodFor: ['Businesses with many messages.', 'যাদের অনেক মেসেজ আসে।'],
  },
  support: {
    title: ['Fixing and updates', 'সমস্যা সমাধান ও আপডেট'],
    description: ['We fix problems and keep your website or app working.', 'সমস্যা ঠিক করি, ওয়েবসাইট বা অ্যাপ সচল রাখি।'],
    tags: [['Fix errors', 'Update pages', 'Monthly care'], ['ভুল ঠিক করা', 'পেজ আপডেট', 'মাসিক দেখাশোনা']],
    problem: ['My website or app has a problem.', 'আমার ওয়েবসাইট বা অ্যাপে সমস্যা হচ্ছে।'],
    includes: [['Fix errors and small changes', 'Regular care, as agreed', 'Help for your team', 'New features planned separately'], ['ভুল ও ছোট পরিবর্তন ঠিক করা', 'কথা অনুযায়ী নিয়মিত দেখাশোনা', 'আপনার টিমকে সাহায্য', 'নতুন সুবিধার আলাদা পরিকল্পনা']],
    example: ['Your contact form stops working. We fix and test it.', 'যোগাযোগ ফর্ম কাজ করছে না। আমরা ঠিক করে পরীক্ষা করি।'],
    goodFor: ['Anyone with a live website or app.', 'যাদের ওয়েবসাইট বা অ্যাপ চালু আছে।'],
  },
  social: {
    title: ['Facebook and Instagram pages', 'ফেসবুক ও ইনস্টাগ্রাম পেজ'],
    description: ['We plan and design posts for your page.', 'আপনার পেজের পোস্ট পরিকল্পনা ও ডিজাইন করি।'],
    tags: [['Page care', 'Post design', 'Page reports'], ['পেজ দেখাশোনা', 'পোস্ট ডিজাইন', 'পেজ রিপোর্ট']],
    problem: ['My Facebook page is quiet.', 'আমার ফেসবুক পেজে কোনো সাড়া নেই।'],
    includes: [['A monthly post plan', 'Post designs and captions', 'Posting and page updates', 'A simple report'], ['মাসিক পোস্ট পরিকল্পনা', 'পোস্ট ডিজাইন ও ক্যাপশন', 'পোস্ট করা ও পেজ আপডেট', 'সহজ রিপোর্ট']],
    example: ['Your shop gets new product posts every week.', 'আপনার দোকানের নতুন পণ্যের পোস্ট প্রতি সপ্তাহে যায়।'],
    goodFor: ['Shops, brands and restaurants.', 'দোকান, ব্র্যান্ড ও রেস্টুরেন্ট।'],
  },
  ads: {
    title: ['Facebook and Google ads', 'ফেসবুক ও গুগল বিজ্ঞাপন'],
    description: ['Show your product to people who may buy it.', 'যারা কিনতে পারে, তাদের কাছে আপনার পণ্য দেখাই।'],
    tags: [['Facebook ads', 'Google ads', 'Ad reports'], ['ফেসবুক বিজ্ঞাপন', 'গুগল বিজ্ঞাপন', 'বিজ্ঞাপন রিপোর্ট']],
    problem: ['I want more people to buy or message me.', 'আমি চাই আরও মানুষ কিনুক বা মেসেজ দিক।'],
    includes: [['Choose the goal and audience', 'Ad writing and design', 'Run and manage the ads', 'Report of cost, clicks and messages'], ['লক্ষ্য ও দর্শক ঠিক করা', 'বিজ্ঞাপনের লেখা ও ডিজাইন', 'বিজ্ঞাপন চালানো ও দেখা', 'খরচ, ক্লিক ও মেসেজের রিপোর্ট']],
    example: ['You promote one offer and see how many people ask about it.', 'একটা অফার প্রচার করলেন, কতজন জানতে চাইল তা দেখলেন।'],
    goodFor: ['Businesses that want more customers.', 'যারা আরও কাস্টমার চান।'],
    note: ['Ad money is separate from our fee. We agree on both first.', 'বিজ্ঞাপনের টাকা আমাদের ফি থেকে আলাদা। দুটোই আগে ঠিক করি।'],
  },
  seo: {
    title: ['Be found on Google', 'গুগলে খুঁজে পাওয়া'],
    description: ['Help people find your business when they search.', 'মানুষ খুঁজলে যেন আপনার ব্যবসা পায়।'],
    tags: [['Website setup', 'Google map profile', 'Page writing'], ['ওয়েবসাইট সেটআপ', 'গুগল ম্যাপ প্রোফাইল', 'পেজের লেখা']],
    problem: ['People cannot find me on Google.', 'গুগলে আমার ব্যবসা খুঁজে পাওয়া যায় না।'],
    includes: [['Check your website', 'Clear page titles and writing', 'Google Business Profile update', 'Search reports'], ['আপনার ওয়েবসাইট পরীক্ষা', 'পরিষ্কার শিরোনাম ও লেখা', 'গুগল বিজনেস প্রোফাইল আপডেট', 'সার্চ রিপোর্ট']],
    example: ['Someone searches near you and sees your business details.', 'কাছের কেউ খুঁজল এবং আপনার ব্যবসার তথ্য দেখল।'],
    goodFor: ['Local shops and services.', 'এলাকার দোকান ও সেবা।'],
  },
};

const headline: Pair = ['We build websites\nand apps for you.', 'আপনার জন্য\nওয়েবসাইট ও অ্যাপ।'];
const subheading: Pair = ['Tell us what you need. We build it and help you get customers.', 'কী দরকার শুধু বলুন। আমরা বানিয়ে দিই, কাস্টমার পেতেও সাহায্য করি।'];
const location: Pair = ['We are in Bangladesh. We work with businesses anywhere.', 'আমরা বাংলাদেশে। যেকোনো জায়গার ব্যবসার সাথে কাজ করি।'];

export const defaultCopy = { headline: headline[0], subheading: subheading[0], location: location[0] };

export const projectInfo: Record<string, { summary: Pair; features: [string[], string[]] }> = {
  utsob: { summary: ['Plan an event and find people to help.', 'অনুষ্ঠান সাজান, দরকারি সেবা খুঁজে নিন।'], features: [['Plan your event', 'See event services', 'Send a request'], ['অনুষ্ঠানের পরিকল্পনা', 'সেবাগুলো দেখা', 'অনুরোধ পাঠানো']] },
  'justicelink-bd': { summary: ['A phone app to report crime and corruption.', 'অপরাধ ও দুর্নীতি জানানোর মোবাইল অ্যাপ।'], features: [['Report crime or corruption', 'Simple report steps', 'Made for mobile'], ['অপরাধ বা দুর্নীতি জানানো', 'সহজ ধাপে অভিযোগ', 'মোবাইলের জন্য তৈরি']] },
  'design-source': { summary: ['A website for an interior design company.', 'একটি ইন্টেরিয়র ডিজাইন কোম্পানির ওয়েবসাইট।'], features: [['Company and service pages', 'Photos of their work', 'Contact and booking details'], ['কোম্পানি ও সেবার পেজ', 'কাজের ছবি', 'যোগাযোগ ও বুকিং তথ্য']] },
  'aeon-home': { summary: ['Software that helps a company manage daily work.', 'কোম্পানির প্রতিদিনের কাজ সামলানোর সফটওয়্যার।'], features: [['Projects and tasks', 'Client records', 'Daily reports'], ['প্রজেক্ট ও কাজ', 'ক্লায়েন্টের তথ্য', 'দৈনিক রিপোর্ট']] },
  tablemint: { summary: ['Restaurant guests scan a code, see the menu and order.', 'রেস্টুরেন্টে কোড স্ক্যান করে মেনু দেখা ও অর্ডার।'], features: [['Menu and order by QR code', 'Order screen for the kitchen', 'Tools for staff'], ['QR কোডে মেনু ও অর্ডার', 'রান্নাঘরের অর্ডার স্ক্রিন', 'কর্মীদের টুল']] },
};

export const companyInfo: Record<string, Pair> = {
  'design-source': ['An interior design company. We worked on its website.', 'ইন্টেরিয়র ডিজাইন কোম্পানি। আমরা তাদের ওয়েবসাইটে কাজ করেছি।'],
  'aeon-home': ['An IT company that uses software to manage its team.', 'একটি আইটি কোম্পানি, যারা সফটওয়্যারে টিমের কাজ সামলায়।'],
};

const categories: Record<string, Pair> = {
  'SaaS product': ['Online service', 'অনলাইন সেবা'], 'Mobile app': ['Mobile app', 'মোবাইল অ্যাপ'],
  Website: ['Website', 'ওয়েবসাইট'], 'ERP software': ['Business software', 'ব্যবসার সফটওয়্যার'],
};
export const categoryLabel = (value: string, lang: Lang) => categories[value]?.[lang === 'bn' ? 1 : 0] ?? value;

const same = (a: string[], b: string[]) => a.length === b.length && a.every((v, i) => v === b[i]);

/**
 * Swaps built-in English copy for Bangla. Anything you rewrote in Admin no longer matches the
 * built-in English, so your own words are shown as typed.
 */
export function localizeContent(content: Content, lang: Lang): Content {
  if (lang === 'en') return content;
  const swap = (value: string, pair?: Pair) => pair && value === pair[0] ? pair[1] : value;
  const list = (value: string[], pair?: [string[], string[]]) => pair && same(value, pair[0]) ? pair[1] : value;
  return {
    ...content,
    headline: swap(content.headline, headline), subheading: swap(content.subheading, subheading), location: swap(content.location, location),
    services: content.services.map(s => ({ ...s, title: swap(s.title, serviceInfo[s.id]?.title), description: swap(s.description, serviceInfo[s.id]?.description), tags: list(s.tags, serviceInfo[s.id]?.tags) })),
    software: content.software?.map(p => ({ ...p, summary: swap(p.summary, projectInfo[p.id]?.summary), features: list(p.features, projectInfo[p.id]?.features) })),
    companies: content.companies?.map(c => ({ ...c, description: swap(c.description, companyInfo[c.id]) })),
  };
}

export function detailsFor(service: Service, lang: Lang) {
  const info = serviceInfo[service.id], i = lang === 'bn' ? 1 : 0;
  return info ? { problem: info.problem[i], includes: info.includes[i], example: info.example[i], goodFor: info.goodFor[i], note: info.note?.[i] }
    : { problem: service.title, includes: service.tags, example: '', goodFor: '', note: undefined };
}
