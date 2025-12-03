import { ServiceCategory, Gig, Testimonial } from './types';

export const CATEGORIES: ServiceCategory[] = [
  { id: '1', name: 'Web Design', icon: 'monitor', image: 'https://picsum.photos/seed/web/300/300' },
  { id: '2', name: 'Logo Design', icon: 'pen-tool', image: 'https://picsum.photos/seed/logo/300/300' },
  { id: '3', name: 'AI Services', icon: 'cpu', image: 'https://picsum.photos/seed/ai/300/300' },
  { id: '4', name: 'Digital Marketing', icon: 'trending-up', image: 'https://picsum.photos/seed/market/300/300' },
  { id: '5', name: 'Translation', icon: 'languages', image: 'https://picsum.photos/seed/trans/300/300' },
  { id: '6', name: 'Video Editing', icon: 'video', image: 'https://picsum.photos/seed/vid/300/300' },
];

export const POPULAR_GIGS: Gig[] = [
  {
    id: 'g1',
    title: 'I will design a modern minimalist logo for your business',
    sellerName: 'Alex Design',
    sellerLevel: 'Top Rated',
    sellerAvatar: 'https://picsum.photos/seed/u1/100/100',
    rating: 4.9,
    reviewCount: 1204,
    price: 45,
    thumbnail: 'https://picsum.photos/seed/gig1/600/400'
  },
  {
    id: 'g2',
    title: 'I will build a responsive React website with Tailwind',
    sellerName: 'CodeMaster',
    sellerLevel: 'Level 2',
    sellerAvatar: 'https://picsum.photos/seed/u2/100/100',
    rating: 5.0,
    reviewCount: 89,
    price: 150,
    thumbnail: 'https://picsum.photos/seed/gig2/600/400'
  },
  {
    id: 'g3',
    title: 'I will create stunning social media posts for your brand',
    sellerName: 'SocialSarah',
    sellerLevel: 'Level 1',
    sellerAvatar: 'https://picsum.photos/seed/u3/100/100',
    rating: 4.8,
    reviewCount: 432,
    price: 30,
    thumbnail: 'https://picsum.photos/seed/gig3/600/400'
  },
  {
    id: 'g4',
    title: 'I will write SEO optimized content for your blog',
    sellerName: 'WriterPro',
    sellerLevel: 'Top Rated',
    sellerAvatar: 'https://picsum.photos/seed/u4/100/100',
    rating: 4.9,
    reviewCount: 2100,
    price: 60,
    thumbnail: 'https://picsum.photos/seed/gig4/600/400'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Caitlin Tormey",
    role: "Chief Creative Officer",
    company: "Naadam",
    text: "We've used Koneq for Shopify web development, graphic design, and backend web development. Working with Koneq makes my job a little easier every day.",
    avatar: "https://picsum.photos/seed/t1/100/100"
  }
];
