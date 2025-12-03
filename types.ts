export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export interface Gig {
  id: string;
  title: string;
  sellerName: string;
  sellerLevel: string;
  sellerAvatar: string;
  rating: number;
  reviewCount: number;
  price: number;
  thumbnail: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
}