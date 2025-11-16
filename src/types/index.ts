import { ReactNode } from 'react';

export interface Tour {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  rating: number;
  location: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  quote: string;
  location: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  label: string;
  path: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: ReactNode;
} 