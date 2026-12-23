import type { Service } from './store';

export const marketingServices: Service[] = [
  { id: 'social', title: 'Social media & content', description: 'Keep your Facebook and Instagram pages active with useful posts, designs, and a clear content plan.', tags: ['Facebook & Instagram pages', 'Post planning & design', 'Page reports'] },
  { id: 'ads', title: 'Facebook & Google ads', description: 'Reach people who may need your products or services. We plan the ads, budget, and reports with you.', tags: ['Facebook & Instagram ads', 'Google search ads', 'Campaign reports'] },
  { id: 'seo', title: 'Get found on Google', description: 'Help people find your business with clear website content, better search setup, and an updated business profile.', tags: ['Website search setup', 'Google Business Profile', 'Website content'] }
];

export function isMarketing(service: { id: string }) {
  return ['social', 'ads', 'seo'].includes(service.id);
}

export const marketingDetails = {
  social: { bangla: 'সোশ্যাল মিডিয়া ও কনটেন্ট', for: 'Shops, restaurants, brands, and service businesses that want active social pages.', example: 'A shop gets a monthly post plan, product designs, and captions for Facebook and Instagram.', includes: ['A content plan for your pages', 'Post designs and simple captions', 'Agreed posting and page updates', 'A report showing how the posts did'] },
  ads: { bangla: 'ফেসবুক ও গুগল বিজ্ঞাপন', for: 'Businesses that want to promote products, get enquiries, or bring more people to their website.', example: 'A local business runs ads for a service and checks how many people ask about it.', includes: ['A clear campaign goal and audience', 'Ad text and creative planning', 'Campaign setup and management', 'Reports on spend, clicks, and enquiries'], note: 'Your ad budget is separate from our service fee. We agree on both before starting.' },
  seo: { bangla: 'গুগলে আপনার ব্যবসা খুঁজে পেতে সাহায্য', for: 'Local businesses and companies that want people to find them on Google.', example: 'A customer searches for a service in your area and finds clear information about your business.', includes: ['A check of your website search setup', 'Clear page titles and website content', 'Google Business Profile updates', 'Search visibility reports'] }
};
