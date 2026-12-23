import type { Pair } from './catalog';

type ProjectDetail = { service: string; title: Pair; description: Pair };

export const projectDetails: Record<string, ProjectDetail> = {
  utsob: {
    service: 'web',
    title: ['Event Planning Platform', 'অনুষ্ঠান আয়োজনের ওয়েবসাইট'],
    description: [
      'An event organizer can plan an occasion in Utsob, browse services for the event and send a request to the people who can help.',
      'ধরুন, বাড়িতে একটা অনুষ্ঠান হবে। কী কী লাগবে, Utsob-এ আগে থেকে গুছিয়ে নিতে পারেন। সেখানেই সেবা খুঁজে অনুরোধ পাঠাতে পারবেন।'
    ]
  },
  'justicelink-bd': {
    service: 'apps',
    title: ['Crime and Corruption Reporting App', 'অভিযোগ জানানোর অ্যাপ'],
    description: [
      'JusticeLink BD guides people through reporting a crime or corruption from a phone. They can describe what happened and submit the complaint step by step.',
      'কোনো অপরাধ বা দুর্নীতির অভিযোগ জানাতে চাইলে ফোনেই কী ঘটেছে লিখতে পারবেন। JusticeLink BD এক ধাপ করে দেখায় কীভাবে অভিযোগ জমা দেবেন।'
    ]
  },
  'design-source': {
    service: 'web',
    title: ['Interior Design Website', 'ঘর সাজানোর কাজ দেখার ওয়েবসাইট'],
    description: [
      'Someone planning a room can browse photos of previous interiors on the Design Source website, check the services available and find out how to book a visit.',
      'ঘর সাজানোর আগে Design Source-এর আগের কাজের ছবি দেখে নিতে পারেন। কী কী কাজ করে আর কীভাবে বুকিং দেবেন, এখানে জানতে পারবেন।'
    ]
  },
  'aeon-home': {
    service: 'software',
    title: ['ERP Software for an IT Team', 'অফিসের কাজের হিসাব রাখার সফটওয়্যার'],
    description: [
      'Aeon Home uses one workspace to track project tasks, keep client records and review daily reports. The team can check which jobs are still open.',
      'Aeon Home-এর কর্মীরা কার কী কাজ বাকি আছে তা দেখতে পারেন। যাঁদের কাজ করছেন তাঁদের তথ্য আর রোজকার কাজের হিসাবও এখানে রাখেন।'
    ]
  },
  tablemint: {
    service: 'automation',
    title: ['QR Menu and Restaurant Ordering System', 'ফোনে খাবার দেখার ও অর্ডার দেওয়ার ব্যবস্থা'],
    description: [
      'With Tablemint, guests scan the QR code at their table to see the menu and order on their phones. Kitchen staff see incoming orders and the table they came from.',
      'টেবিলের কোডটা ফোনে স্ক্যান করলে খাবারের তালিকা খুলে যায়। অতিথি অর্ডার দিলেই রান্নাঘরে দেখা যায় কোন টেবিল থেকে কী চেয়েছেন।'
    ]
  }
};
