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
    title: ['Website and online shop', 'ওয়েবসাইট ও অনলাইন দোকান'],
    description: ['Your own website. People can find you, see your products and order.', 'আপনার জন্য একটা ওয়েবসাইট বানাই। সেখানে মানুষ আপনার ব্যবসার কথা জানতে পারবেন। দোকান হলে পণ্য দেখে অর্ডারও দিতে পারবেন।'],
    tags: [['Company website', 'Online shop', 'Booking page'], ['কোম্পানির ওয়েবসাইট', 'অনলাইন দোকান', 'বুকিং নেওয়ার পাতা']],
    problem: ['I want to sell online or show my business.', 'আমার ব্যবসাটা অনলাইনে দেখাতে চাই। সেখান থেকে বিক্রিও করতে চাই।'],
    includes: [['Pages about your business', 'Works well on mobile', 'Product list or booking', 'Contact form and Google setup'], ['আপনার ব্যবসার পরিচয় আর কী কাজ করেন, তা লিখে দিই।', 'ফোনেও যেন সহজে পড়া যায়, সেভাবে বানাই।', 'ক্রেতারা পণ্য দেখতে বা আগে থেকে বুকিং দিতে পারবেন।', 'যোগাযোগের জন্য ফর্ম বানাই। গুগলের সেটিংসও ঠিক করে দিই।']],
    example: ['Customers see your products and order from their phone.', 'একজন ক্রেতা ফোনে আপনার দোকানের জামা দেখলেন। পছন্দ হলো বলে সেখানেই অর্ডার দিলেন।'],
    goodFor: ['Shops, restaurants and companies.', 'দোকান, খাবারের ব্যবসা বা অন্য কোনো কোম্পানি চালালে এই সেবা কাজে আসবে।'],
  },
  apps: {
    title: ['Mobile and computer apps', 'মোবাইল ও কম্পিউটার অ্যাপ'],
    description: ['An app your customers or staff can use every day.', 'আপনার ক্রেতা বা কর্মীদের জন্য অ্যাপ বানাই। তাঁরা সেটা ফোনে বা কম্পিউটারে ব্যবহার করতে পারবেন।'],
    tags: [['Android and iPhone', 'Computer apps', 'Customer and staff apps'], ['অ্যান্ড্রয়েড ও আইফোন', 'কম্পিউটার অ্যাপ', 'ক্রেতা ও কর্মীদের জন্য অ্যাপ']],
    problem: ['My customers or staff need an app.', 'আমার একটা অ্যাপ দরকার। সেটা ক্রেতারা বা আমার কর্মীরা ব্যবহার করবেন।'],
    includes: [['App screens and login', 'Features you need', 'Connects to your old system', 'Tested on real devices'], ['অ্যাপে ঢুকে কাজ করার ব্যবস্থা করে দিই।', 'যে কাজের জন্য অ্যাপ চাইছেন, সেটা করার ব্যবস্থা রাখি।', 'আগে থেকে কোনো সফটওয়্যার থাকলে তার সঙ্গে অ্যাপটি জুড়ে দিই।', 'অ্যাপটি যে ফোন বা কম্পিউটারে চলবে, সেখানে চালিয়ে দেখি।']],
    example: ['Your field staff send updates from their phones.', 'ধরুন, একজন কর্মী দোকানের বাইরে কাজে গেছেন। কাজ শেষ হলে তিনি ফোন থেকেই আপনাকে জানাতে পারবেন।'],
    goodFor: ['Teams that work outside the office.', 'কর্মীরা অফিসের বাইরে কাজ করলে এই অ্যাপ কাজে লাগবে।'],
  },
  software: {
    title: ['Business software', 'ব্যবসার হিসাব রাখার সফটওয়্যার'],
    description: ['Keep sales, stock, bills and customers in one place.', 'কত টাকার বিক্রি হলো, কার কাছে কত টাকা বাকি, সব এক জায়গায় দেখতে পাবেন। দোকানে কত পণ্য আছে, সেটাও জানা যাবে।'],
    tags: [['Stock and sales', 'Bills and reports', 'Customer records'], ['পণ্যের হিসাব ও বিক্রি', 'বিল ও হিসাব', 'ক্রেতাদের তথ্য']],
    problem: ['My accounts and stock are in many files and notebooks.', 'বিক্রির হিসাব এক খাতায়, মালের হিসাব আরেক খাতায়। দুটো মেলাতে সময় লাগে।'],
    includes: [['Stock, sales and bills', 'Customer and staff records', 'Separate login for your team', 'Daily and monthly reports'], ['পণ্য, বিক্রি আর বিলের হিসাব রাখতে পারবেন।', 'ক্রেতা আর কর্মীদের তথ্য লিখে রাখতে পারবেন।', 'কর্মীরা নিজের নামে ঢুকে কাজ করতে পারবেন।', 'দিন শেষে বা মাস শেষে হিসাব দেখতে পারবেন।']],
    example: ['You sell one item. The bill and stock update together.', 'ধরুন, দশটা জামা থেকে একটা বিক্রি করলেন। বিল হবে, আর হিসাবে দেখাবে নয়টা জামা বাকি আছে।'],
    goodFor: ['Shops, offices and factories.', 'দোকান, অফিস বা কারখানার হিসাব রাখতে এটা কাজে লাগবে।'],
  },
  automation: {
    title: ['Automatic work', 'বারবার করা কাজ সহজ করি'],
    description: ['The computer does your same daily tasks for you.', 'অর্ডার এলেই সফটওয়্যার তা লিখে রাখবে আর ক্রেতাকে মেসেজ দেবে। আপনাকে বসে প্রতিটা মেসেজ পাঠাতে হবে না।'],
    tags: [['Order messages', 'Reminders', 'Data and reports'], ['অর্ডারের মেসেজ', 'মনে করিয়ে দেওয়ার মেসেজ', 'কাজের হিসাব']],
    problem: ['We do the same work again and again.', 'একই তথ্য বারবার লিখতে হয়।'],
    includes: [['We check how you work now', 'Your tools get connected', 'Automatic messages and reminders', 'A clear record if something fails'], ['কাজটা এখন কীভাবে করেন, আগে তা দেখি।', 'আপনি যে অ্যাপগুলো ব্যবহার করেন, একটার তথ্য আরেকটায় যাওয়ার ব্যবস্থা করি।', 'সময় হলে মেসেজ যাবে। কাউকে কিছু মনে করিয়ে দিতেও মেসেজ যাবে।', 'কোথাও কাজ আটকে গেলে কী হয়েছে, তা দেখতে পারবেন।']],
    example: ['An order comes. It is saved and the customer gets a message.', 'ধরুন, রাতে একটা অর্ডার এল। অর্ডারটা তালিকায় উঠে গেল আর ক্রেতাও মেসেজ পেয়ে গেলেন।'],
    goodFor: ['Busy teams with repeat tasks.', 'রোজ একই কথা লিখে পাঠাতে হলে বা একই হিসাব বারবার তুলতে হলে এটা কাজে লাগবে।'],
  },
  ai: {
    title: ['AI helper', 'এআই দিয়ে প্রশ্নের উত্তর'],
    description: ['It answers customer questions and finds information fast.', 'কেউ প্রশ্ন লিখলে এআই আপনার দেওয়া তথ্য দেখে উত্তর দেয়। যেমন, দোকান কখন খোলা থাকে বা পণ্যের দাম কত।'],
    tags: [['Website chat', 'Search your files', 'Customer help'], ['ওয়েবসাইটে চ্যাট', 'ফাইলের ভেতরে খোঁজা', 'ক্রেতার প্রশ্নের উত্তর']],
    problem: ['Customers ask the same questions all day.', 'সবাই প্রায় একই প্রশ্ন করেন। উত্তর দিতেই অনেক সময় যায়।'],
    includes: [['A chat helper for your site or team', 'Answers from your own information', 'A real person can take over', 'Testing, with clear limits'], ['ক্রেতা বা কর্মীরা চ্যাটে প্রশ্ন লিখতে পারবেন।', 'উত্তর দেওয়ার জন্য আপনার দেওয়া তথ্য ব্যবহার করবে।', 'দরকার হলে আপনার দলের একজন উত্তর দেবেন।', 'কোন প্রশ্নের জবাব এআই দেবে আর কোনটা আপনার কাছে যাবে, ঠিক করে দেখে নিই।']],
    example: ['A customer asks your opening time and gets the answer at once.', 'কেউ লিখলেন, ‘শুক্রবার দোকান কখন খুলবে?’ দোকান খোলার সময়টা মেসেজেই জানতে পারবেন।'],
    goodFor: ['Businesses with many messages.', 'রোজ অনেকের প্রশ্নের উত্তর দিতে হলে এই সেবা কাজে লাগবে।'],
  },
  support: {
    title: ['Fixing and updates', 'ওয়েবসাইট বা অ্যাপ ঠিক করি'],
    description: ['We fix problems and keep your website or app working.', 'ওয়েবসাইট বা অ্যাপে কিছু কাজ করছে না? আমরা সমস্যা খুঁজে ঠিক করি। পরে কিছু বদলাতে হলেও সাহায্য করি।'],
    tags: [['Fix errors', 'Update pages', 'Monthly care'], ['ভুল ঠিক করা', 'পাতার লেখা বদলানো', 'মাসিক দেখাশোনা']],
    problem: ['My website or app has a problem.', 'আমার ওয়েবসাইট বা অ্যাপে সমস্যা হচ্ছে।'],
    includes: [['Fix errors and small changes', 'Regular care, as agreed', 'Help for your team', 'New features planned separately'], ['ছোটখাটো ভুল ঠিক করি। কিছু বদলাতে হলেও করে দিই।', 'কত দিন পরপর দেখব, আপনার সঙ্গে আগেই ঠিক করে নিই।', 'কর্মীরা চালাতে গিয়ে আটকে গেলে বুঝিয়ে দিই।', 'নতুন কিছু যোগ করতে চাইলে আলাদা করে কথা বলি।']],
    example: ['Your contact form stops working. We fix and test it.', 'কেউ আপনার ওয়েবসাইটে মেসেজ দিলেন, কিন্তু আপনি সেটা পেলেন না। আমরা সমস্যাটা খুঁজে ঠিক করি। তারপর মেসেজ পাঠিয়ে দেখি।'],
    goodFor: ['Anyone with a live website or app.', 'আপনার ওয়েবসাইট বা অ্যাপ আগে থেকেই থাকলে এই সেবা নিতে পারেন।'],
  },
  social: {
    title: ['Facebook and Instagram pages', 'ফেসবুক ও ইনস্টাগ্রাম পেজ'],
    description: ['We plan and design posts for your page.', 'আপনার পেজে কী পোস্ট দেবেন আর কবে দেবেন, তা ঠিক করে দিই। পোস্টের ছবি আর লেখাও বানাই।'],
    tags: [['Page care', 'Post design', 'Page reports'], ['পেজ দেখাশোনা', 'পোস্টের ছবি', 'পেজের খবর']],
    problem: ['My Facebook page is quiet.', 'আমার ফেসবুক পেজে কোনো সাড়া নেই।'],
    includes: [['A monthly post plan', 'Post designs and captions', 'Posting and page updates', 'A simple report'], ['সারা মাসে কী কী পোস্ট যাবে, ঠিক করে দিই।', 'পোস্টের জন্য ছবি বানাই আর লেখা লিখি।', 'পেজে পোস্ট দিই আর দরকারি তথ্য বদলে দিই।', 'কোন পোস্টে মানুষ বেশি সাড়া দিলেন, আপনাকে জানাই।']],
    example: ['Your shop gets new product posts every week.', 'প্রতি সপ্তাহে নতুন কী পণ্য এসেছে, তার ছবি আপনার পেজে দিতে পারি।'],
    goodFor: ['Shops, brands and restaurants.', 'দোকান, ব্র্যান্ড বা রেস্টুরেন্টের পেজ থাকলে এই সেবা নিতে পারেন।'],
  },
  sqa: {
    title: ['Software testing (SQA)', 'অ্যাপ ও ওয়েবসাইট পরীক্ষা করি'],
    description: ['A tester checks your website or app and finds problems before your customers do.', 'কেউ আপনার অ্যাপে ঢুকতে, টাকা দিতে বা মেসেজ পাঠাতে গিয়ে আটকে যাচ্ছেন কি না, আমরা চালিয়ে দেখি।'],
    tags: [['Test plan', 'Bug report', 'Re-test'], ['কী কী পরীক্ষা হবে', 'কোথায় সমস্যা আছে', 'ঠিক হয়েছে কি না দেখা']],
    problem: ['I am not sure my website or app works well.', 'আমার ওয়েবসাইট বা অ্যাপ ঠিকভাবে চলছে কি না, বুঝতে পারছি না।'],
    includes: [['Test list for your main screens', 'Bug reports with steps and pictures', 'Checks on phone and computer', 'Re-test after the fix', 'Automatic tests, when they help'], ['কোন পাতায় কী কী দেখতে হবে, তার তালিকা করি।', 'কোথায় সমস্যা হচ্ছে, ছবি দিয়ে দেখাই।', 'ফোন আর কম্পিউটার দুই জায়গাতেই চালিয়ে দেখি।', 'সমস্যা ঠিক হলে আবার চালিয়ে দেখি।', 'দরকার হলে এমন ব্যবস্থা করি যাতে কম্পিউটার নিজেই বারবার পরীক্ষা করে।']],
    example: ['Before launch, we try login, payment and forms, then send you a simple list of problems.', 'ধরুন, ক্রেতা অর্ডার দিচ্ছেন, কিন্তু টাকা দিতে পারছেন না। চালুর আগেই আমরা এমন সমস্যা খুঁজে আপনাকে জানাই।'],
    goodFor: ['Teams about to launch, or teams that keep finding bugs after launch.', 'নতুন অ্যাপ বা ওয়েবসাইট চালুর আগে এই সেবা নিতে পারেন। চালুর পর বারবার সমস্যা হলেও দেখাতে পারেন।'],
  },
  licenses: {
    title: ['Business licenses and papers', 'ব্যবসার লাইসেন্স ও কাগজপত্র'],
    description: ['We help you find the papers your business needs and apply for them step by step.', 'কোন কাগজ লাগবে আর কোনটার জন্য আগে আবেদন করবেন, আমরা বুঝিয়ে বলি। আবেদন করতেও সাহায্য করি।'],
    tags: [['Trade license', 'e-TIN', 'VAT / BIN'], ['ট্রেড লাইসেন্স', 'ই-টিআইএন', 'ভ্যাট / বিআইএন']],
    problem: ['I need licenses and papers for my business.', 'আমার ব্যবসার জন্য লাইসেন্স লাগবে। কী কী কাগজ লাগবে জানতে চাই।'],
    includes: [
      ['Certificate of Incorporation / Partnership Registration', 'Trade License', 'e-TIN Certificate', 'VAT / BIN Registration', 'Chamber / Trade Association Membership', 'Import Registration Certificate (IRC)', 'Export Registration Certificate (ERC)', 'BSTI Certification (CM License)', 'Fire License', 'Environmental Clearance Certificate (ECC)'],
      ['কোম্পানি গঠনের সনদ বা অংশীদারি ব্যবসার নিবন্ধন', 'ট্রেড লাইসেন্স', 'ই-টিআইএন সনদ', 'ভ্যাট / বিআইএন নিবন্ধন', 'চেম্বার বা ব্যবসায়ী সমিতির সদস্যপদ', 'আমদানি নিবন্ধন সনদ (আইআরসি)', 'রপ্তানি নিবন্ধন সনদ (ইআরসি)', 'বিএসটিআই সনদ (সিএম লাইসেন্স)', 'ফায়ার লাইসেন্স', 'পরিবেশ ছাড়পত্র (ইসিসি)'],
    ],
    example: ['You are opening a new shop. We tell you which papers to start with and help you apply.', 'ধরুন, নতুন দোকান খুলবেন। প্রথমে কোন কাগজটা লাগবে জানিয়ে দেব। তারপর কীভাবে আবেদন করবেন, দেখিয়ে দেব।'],
    goodFor: ['New businesses, and businesses that want to import, export or grow.', 'নতুন ব্যবসা খুললে বা ব্যবসা বড় করলে এই সেবা কাজে লাগবে। বিদেশ থেকে পণ্য আনা বা বিদেশে পাঠানোর কাগজ নিয়েও সাহায্য করি।'],
    note: ['Government fees are separate. Rules and time can change, so we confirm each step with you first.', 'সরকারি ফি আলাদা করে দিতে হবে। নিয়ম বদলাতে পারে। তাই আবেদন করার আগে কী করতে হবে আর কত দিন লাগতে পারে, জানিয়ে দিই।'],
  },
  ads: {
    title: ['Facebook and Google ads', 'ফেসবুক ও গুগলে বিজ্ঞাপন'],
    description: ['Show your product to people who may buy it.', 'আপনার পণ্য যাঁরা কিনতে পারেন, ফেসবুক বা গুগলে তাঁদের বিজ্ঞাপন দেখাই।'],
    tags: [['Facebook ads', 'Google ads', 'Ad reports'], ['ফেসবুক বিজ্ঞাপন', 'গুগল বিজ্ঞাপন', 'বিজ্ঞাপনের ফলাফল']],
    problem: ['I want more people to buy or message me.', 'আমি চাই আরও মানুষ পণ্যের দাম জানতে মেসেজ দিন বা অর্ডার দিন।'],
    includes: [['Choose the goal and audience', 'Ad writing and design', 'Run and manage the ads', 'Report of cost, clicks and messages'], ['কাদের কাছে বিজ্ঞাপন দেখাবেন আর কী চান, আপনার সঙ্গে ঠিক করি।', 'বিজ্ঞাপনের ছবি বানাই আর লেখা লিখি।', 'বিজ্ঞাপন চালাই আর তাতে কেমন সাড়া আসছে দেখি।', 'কত টাকা খরচ হলো, কতজন চাপ দিলেন আর কতজন মেসেজ দিলেন, জানাই।']],
    example: ['You promote one offer and see how many people ask about it.', 'ঈদে ছাড় দিলেন। বিজ্ঞাপন দেখে কতজন দাম জানতে চাইলেন আর আপনার কত খরচ হলো, সেটা দেখতে পাবেন।'],
    goodFor: ['Businesses that want more customers.', 'নতুন ক্রেতা খুঁজলে এই সেবা কাজে লাগবে।'],
    note: ['Ad money is separate from our fee. We agree on both first.', 'বিজ্ঞাপন দেখাতে এক খরচ, আর আমাদের কাজের জন্য আরেক খরচ। শুরুর আগেই দুটো আলাদা করে বলি।'],
  },
  seo: {
    title: ['Be found on Google', 'গুগলে আপনার দোকান খুঁজে পাওয়া'],
    description: ['Help people find your business when they search.', 'কেউ গুগলে আপনার দোকান বা সেবা খুঁজলে যেন ঠিক নাম, ঠিকানা আর ফোন নম্বর পান, সে জন্য তথ্যগুলো সাজিয়ে দিই।'],
    tags: [['Website setup', 'Google map profile', 'Page writing'], ['ওয়েবসাইট গুছিয়ে দেওয়া', 'গুগল ম্যাপসে ব্যবসার তথ্য', 'পেজের লেখা']],
    problem: ['People cannot find me on Google.', 'গুগলে আমার ব্যবসা খুঁজে পাওয়া যায় না।'],
    includes: [['Check your website', 'Clear page titles and writing', 'Google Business Profile update', 'Search reports'], ['আপনার ওয়েবসাইটে কী আছে, দেখে নিই।', 'প্রতিটা পাতার নাম আর লেখা গুছিয়ে দিই।', 'গুগলে আপনার ব্যবসার নাম আর ঠিকানা ভুল থাকলে ঠিক করে দিই।', 'গুগলে আপনার ব্যবসা কতবার দেখা গেছে, তার হিসাব দেখাই।']],
    example: ['Someone searches near you and sees your business details.', 'ধরুন, কেউ গুগলে লিখলেন, ‘কাছাকাছি জুতার দোকান’। আপনার দোকানের তথ্য থাকলে তিনি ম্যাপে ঠিকানা দেখতে পাবেন।'],
    goodFor: ['Local shops and services.', 'আশপাশের মানুষ আপনার দোকানে আসেন বা আপনার সেবা নেন? তাহলে এটা কাজে লাগবে।'],
  },
};

const headline: Pair = ['We build websites\nand apps for you.', 'আপনার ব্যবসার জন্য\nওয়েবসাইট আর অ্যাপ বানাই।'];
const subheading: Pair = ['Tell us what you need. We build it and help you get customers.', 'আপনি কী বিক্রি করেন বা কী কাজ করেন, আমাদের বলুন। সেই কাজের জন্য সফটওয়্যার বানাই। আপনার ব্যবসার প্রচারেও সাহায্য করি।'];
const location: Pair = ['We are in Bangladesh. We work with businesses anywhere.', 'আমরা বাংলাদেশে থাকি। দেশে আর দেশের বাইরেও কাজ করি।'];

export const defaultCopy = { headline: headline[0], subheading: subheading[0], location: location[0] };

export const projectInfo: Record<string, { summary: Pair; features: [string[], string[]] }> = {
  utsob: { summary: ['Plan an event and find people to help.', 'অনুষ্ঠানের জন্য কী কী লাগবে, এখানে গুছিয়ে নিতে পারবেন। যাঁরা সাহায্য করতে পারেন, তাঁদেরও খুঁজে পাবেন।'], features: [['Plan your event', 'See event services', 'Send a request'], ['অনুষ্ঠানের কাজ আগে থেকে ঠিক করতে পারবেন।', 'কী কী সেবা পাওয়া যায়, দেখতে পারবেন।', 'যে সেবাটি চান, তার জন্য অনুরোধ পাঠাতে পারবেন।']] },
  'justicelink-bd': { summary: ['A phone app to report crime and corruption.', 'এই অ্যাপ দিয়ে ফোন থেকে অপরাধ বা দুর্নীতির অভিযোগ জানানো যায়।'], features: [['Report crime or corruption', 'Simple report steps', 'Made for mobile'], ['কী ঘটেছে, তা জানাতে পারবেন।', 'এক ধাপ করে অভিযোগ জমা দিতে পারবেন।', 'ফোন থেকেই কাজগুলো করতে পারবেন।']] },
  'design-source': { summary: ['A website for an interior design company.', 'এই কোম্পানি ঘর আর অফিস সাজায়। তাদের কাজ দেখানোর জন্য এই ওয়েবসাইট বানানো হয়েছে।'], features: [['Company and service pages', 'Photos of their work', 'Contact and booking details'], ['কোম্পানি কী কী কাজ করে, জানতে পারবেন।', 'আগে কী কাজ করেছে, তার ছবি দেখতে পারবেন।', 'কীভাবে যোগাযোগ করবেন বা বুকিং দেবেন, জানতে পারবেন।']] },
  'aeon-home': { summary: ['Software that helps a company manage daily work.', 'অফিসে কে কোন কাজ করছেন আর কোন কাজ বাকি, এই সফটওয়্যারে দেখা যায়।'], features: [['Projects and tasks', 'Client records', 'Daily reports'], ['কোন কাজ কত দূর এগোল, দেখতে পারবেন।', 'যাঁদের কাজ করছেন, তাঁদের তথ্য রাখতে পারবেন।', 'প্রতিদিনের কাজের হিসাব দেখতে পারবেন।']] },
  tablemint: { summary: ['Restaurant guests scan a code, see the menu and order.', 'রেস্টুরেন্টের টেবিলে বসে ফোন দিয়ে কোডটা স্ক্যান করলেই খাবারের তালিকা খুলবে। সেখান থেকেই অর্ডার দেওয়া যায়।'], features: [['Menu and order by QR code', 'Order screen for the kitchen', 'Tools for staff'], ['ফোনে খাবার দেখে অর্ডার দিতে পারবেন।', 'রান্নাঘরে নতুন অর্ডার দেখা যাবে।', 'কর্মীরা কোন টেবিল থেকে কী অর্ডার এসেছে, তা দেখতে পারবেন।']] },
};

export const companyInfo: Record<string, Pair> = {
  'design-source': ['An interior design company. We worked on its website.', 'এই কোম্পানি ঘর আর অফিস সাজায়। তাদের ওয়েবসাইট বানাতে আমরা সাহায্য করেছি।'],
  'aeon-home': ['An IT company that uses software to manage its team.', 'এটি একটি আইটি কোম্পানি। তাদের কর্মীরা সফটওয়্যারে রোজকার কাজের হিসাব রাখেন।'],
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
