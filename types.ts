export interface NavItem {
  label: string;
  href: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  icon: string;
  price: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  title: string;
}