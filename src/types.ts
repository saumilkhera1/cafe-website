/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MenuCategory =
  | 'Coffee'
  | 'Tea'
  | 'Mocktails'
  | 'Shakes'
  | 'Smoothies'
  | 'Starters'
  | 'Sandwiches'
  | 'Burger'
  | 'Pizza'
  | 'Pasta'
  | 'Momos'
  | 'Desserts'
  | 'Chinese'
  | 'Rolls'
  | 'Burritos'
  | 'Tacos';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  isPopular?: boolean;
  isVegetarian?: boolean;
  spicyLevel?: 0 | 1 | 2 | 3; // 0 = not spicy, 3 = very spicy
  prepTime?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  date: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: 'interior' | 'food' | 'beverages' | 'exterior';
  span?: string; // tailwind grid spans
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string; // references lucide icons
}
