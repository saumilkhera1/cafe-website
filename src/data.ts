/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Testimonial, GalleryItem, Feature } from './types';

// Let's declare our exact generated image paths for robust referencing
export const IMAGES = {
  exterior: '/src/assets/images/cafe_exterior_1782899673445.jpg',
  latte: '/src/assets/images/coffee_latte_1782899690961.jpg',
  brownie: '/src/assets/images/walnut_brownie_1782899701883.jpg',
  signaturePasta: '/src/assets/images/signature_pasta_1782899714632.jpg',
  grilledSandwich: '/src/assets/images/grilled_sandwich_1782899731705.jpg',
  drinks: '/src/assets/images/vibrant_drinks_1782899741462.jpg',
  interior: '/src/assets/images/cafe_interior_1782899756456.jpg',
  cheesyFries: '/src/assets/images/cheesy_fries_1782899767560.jpg',
  momos: '/src/assets/images/steamed_momos_1782899786329.jpg',
  noodles: '/src/assets/images/veg_noodles_1782899798126.jpg',
};

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: 'c1',
    name: 'Coffee Latte',
    description: 'Our signature double espresso pulled from medium-dark roasted beans, harmonized with velvety microfoam. Finished with exquisite rosetta art.',
    price: 149,
    category: 'Coffee',
    image: IMAGES.latte,
    isPopular: true,
    isVegetarian: true,
    prepTime: '5 mins',
  },
  {
    id: 'c2',
    name: 'Hot Chocolate',
    description: 'Rich, Belgian dark chocolate steamed with full-cream milk, served ultra-velvety and thick with dusted cocoa and marshmallow crown.',
    price: 169,
    category: 'Coffee',
    image: IMAGES.latte, // Re-use latte or dark mocha aesthetic
    isPopular: true,
    isVegetarian: true,
    prepTime: '6 mins',
  },
  {
    id: 'c3',
    name: 'Espresso Single Shot',
    description: 'Intense and full-bodied classic Italian espresso shot, with a thick, golden hazelnut crema.',
    price: 99,
    category: 'Coffee',
    image: IMAGES.latte,
    isVegetarian: true,
    prepTime: '3 mins',
  },
  {
    id: 'c4',
    name: 'Iced Americano',
    description: 'Chilled double shot of espresso over ice cubes and purified cold water—crisp, refreshing, and rich.',
    price: 129,
    category: 'Coffee',
    image: IMAGES.drinks,
    isVegetarian: true,
    prepTime: '4 mins',
  },

  // TEA
  {
    id: 't1',
    name: 'Masala Chai',
    description: 'Authentic Indian milk tea brewed with crushed ginger, green cardamom, cloves, and fresh Assam tea leaves.',
    price: 89,
    category: 'Tea',
    image: IMAGES.latte,
    isVegetarian: true,
    prepTime: '5 mins',
  },
  {
    id: 't2',
    name: 'Green Jasmine Tea',
    description: 'Organic green tea leaves infused with the delicate sweet aroma of jasmine blossoms.',
    price: 109,
    category: 'Tea',
    image: IMAGES.drinks,
    isVegetarian: true,
    prepTime: '4 mins',
  },

  // MOCKTAILS
  {
    id: 'm1',
    name: 'Passion Fruit Mojito',
    description: 'A vibrant tropical muddle of passion fruit pulp, fresh mint leaves, lime wedges, and sparkling club soda over crushed ice.',
    price: 159,
    category: 'Mocktails',
    image: IMAGES.drinks,
    isPopular: true,
    isVegetarian: true,
    prepTime: '5 mins',
  },
  {
    id: 'm2',
    name: 'Blue Lagoon',
    description: 'Classic curacao blend featuring citrus extracts, hand-squeezed lemon juice, and icy carbonated refreshment.',
    price: 149,
    category: 'Mocktails',
    image: IMAGES.drinks,
    isVegetarian: true,
    prepTime: '4 mins',
  },

  // SHAKES
  {
    id: 'sh1',
    name: 'Belgian Chocolate Shake',
    description: 'Decadent Belgian chocolate gelato blended with fresh chilled milk, topped with rich fudge chunks and fresh whipped cream.',
    price: 179,
    category: 'Shakes',
    image: IMAGES.drinks,
    isPopular: true,
    isVegetarian: true,
    prepTime: '7 mins',
  },
  {
    id: 'sh2',
    name: 'Cold Coffee with Ice Cream',
    description: 'Creamy blend of espresso, sweetened milk, and premium vanilla ice cream, served frosted with chocolate syrup swirls.',
    price: 169,
    category: 'Shakes',
    image: IMAGES.drinks,
    isVegetarian: true,
    prepTime: '6 mins',
  },

  // SMOOTHIES
  {
    id: 'sm1',
    name: 'Berry Blast Smoothie',
    description: 'A thick, antioxidant-rich blend of blueberries, raspberries, strawberries, Greek yogurt, and a splash of natural honey.',
    price: 189,
    category: 'Smoothies',
    image: IMAGES.drinks,
    isVegetarian: true,
    prepTime: '6 mins',
  },

  // STARTERS
  {
    id: 'st1',
    name: 'Loaded Cheesy Fries',
    description: 'Crispy golden French fries layered with molten sharp cheddar sauce, house herb mayo, and freshly chopped garden parsley.',
    price: 179,
    category: 'Starters',
    image: IMAGES.cheesyFries,
    isPopular: true,
    isVegetarian: true,
    prepTime: '8 mins',
  },
  {
    id: 'st2',
    name: 'Classic Salted Fries',
    description: 'Crispy double-cooked premium potatoes lightly dusted with sea salt, served with tangy ketchup and garlic aioli.',
    price: 129,
    category: 'Starters',
    image: IMAGES.cheesyFries,
    isVegetarian: true,
    prepTime: '5 mins',
  },

  // SANDWICHES
  {
    id: 'sa1',
    name: 'Peri Peri Paneer Sandwich',
    description: 'Spicy marinated cottage cheese chunks grilled with tri-color bell peppers, cheddar melt, and peri-peri sauce in artisanal brown bread.',
    price: 189,
    category: 'Sandwiches',
    image: IMAGES.grilledSandwich,
    isPopular: true,
    isVegetarian: true,
    spicyLevel: 2,
    prepTime: '8 mins',
  },
  {
    id: 'sa2',
    name: 'Bombay Special Sandwich',
    description: 'Triple-decker sandwich layered with sliced cucumber, tomatoes, boiled potatoes, spicy mint chutney, and classic Bombay sandwich masala.',
    price: 169,
    category: 'Sandwiches',
    image: IMAGES.grilledSandwich,
    isVegetarian: true,
    prepTime: '8 mins',
  },

  // BURGER
  {
    id: 'b1',
    name: 'Crunchy Veg Burger',
    description: 'Crispy vegetable patty layered with fresh lettuce, sliced tomatoes, caramelized onions, and our secret smoked cafe sauce on a toasted brioche bun.',
    price: 139,
    category: 'Burger',
    image: IMAGES.signaturePasta, // Has burger in the photo frame
    isVegetarian: true,
    prepTime: '7 mins',
  },

  // PIZZA
  {
    id: 'p1',
    name: 'Veg Margherita Pizza',
    description: 'Thin crust sourdough topped with rich San Marzano tomato sauce, fresh mozzarella pearls, sweet basil leaves, and extra virgin olive oil drizzle.',
    price: 249,
    category: 'Pizza',
    image: IMAGES.signaturePasta,
    isVegetarian: true,
    prepTime: '12 mins',
  },
  {
    id: 'p2',
    name: 'Chicken Seekh Kebab Pizza',
    description: 'Spicy minced chicken seekh kebab wheels, red onions, bell peppers, mozzarella, and smoky barbecue base sauce over crisp crust.',
    price: 299,
    category: 'Pizza',
    image: IMAGES.signaturePasta,
    isPopular: true,
    isVegetarian: false,
    spicyLevel: 1,
    prepTime: '13 mins',
  },

  // PASTA
  {
    id: 'pa1',
    name: 'Mix Sauce Pasta',
    description: 'Penne tossed in our custom blend of creamy Alfred sauce and rich tomato Arrabbiata, baked with olives, sweet corn, and loaded mozzarella.',
    price: 229,
    category: 'Pasta',
    image: IMAGES.signaturePasta,
    isPopular: true,
    isVegetarian: true,
    prepTime: '10 mins',
  },

  // MOMOS
  {
    id: 'mo1',
    name: 'Pan-Fried Veg Momos',
    description: 'Authentic dumplings packed with finely minced garden vegetables, ginger, and garlic, pan-seared to crispy perfection. Served with hot schezwan sauce.',
    price: 149,
    category: 'Momos',
    image: IMAGES.momos,
    isVegetarian: true,
    spicyLevel: 2,
    prepTime: '9 mins',
  },
  {
    id: 'mo2',
    name: 'Steamed Chicken Momos',
    description: 'Juicy, soft dumplings loaded with spiced chicken mince, hand-crafted, steamed and served with spicy tomato-garlic chutney.',
    price: 179,
    category: 'Momos',
    image: IMAGES.momos,
    isPopular: true,
    isVegetarian: false,
    spicyLevel: 2,
    prepTime: '8 mins',
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Walnut Brownie with Ice Cream',
    description: 'Warm, rich dark chocolate fudge brownie studded with roasted walnuts, served with a velvety scoop of vanilla bean ice cream and chocolate glaze.',
    price: 159,
    category: 'Desserts',
    image: IMAGES.brownie,
    isPopular: true,
    isVegetarian: true,
    prepTime: '5 mins',
  },

  // CHINESE
  {
    id: 'ch1',
    name: 'Veg Hakka Noodles',
    description: 'Wok-tossed noodles packed with julienned carrot, cabbage, spring onion, and capsicum, seasoned with premium light soy sauce and rice vinegar.',
    price: 169,
    category: 'Chinese',
    image: IMAGES.noodles,
    isVegetarian: true,
    prepTime: '8 mins',
  },

  // ROLLS
  {
    id: 'ro1',
    name: 'Paneer Tikka Roll',
    description: 'Tandoori marinated cottage cheese chunks wrapped in a soft flaky lachha paratha with onions, mint sauce, and fresh lemon.',
    price: 159,
    category: 'Rolls',
    image: IMAGES.grilledSandwich,
    isVegetarian: true,
    spicyLevel: 1,
    prepTime: '8 mins',
  },

  // BURRITOS
  {
    id: 'bu1',
    name: 'Classic Veg Burrito',
    description: 'Warm tortilla wrapped with seasoned Mexican rice, refried beans, sweet corn, salsa, loaded cheese, and cooling sour cream.',
    price: 189,
    category: 'Burritos',
    image: IMAGES.grilledSandwich,
    isVegetarian: true,
    prepTime: '9 mins',
  },

  // TACOS
  {
    id: 'ta1',
    name: 'Crispy Paneer Tacos',
    description: 'Trio of hard shell tacos loaded with crisp shredded lettuce, spicy peri peri paneer cubes, chopped salsa, and avocado crema.',
    price: 179,
    category: 'Tacos',
    image: IMAGES.grilledSandwich,
    isVegetarian: true,
    spicyLevel: 1,
    prepTime: '8 mins',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aarav Sharma',
    role: ' यूपीएससी एस्पिरेंट (UPSC Aspirant)',
    review: 'Tree House Cafe is my absolute favorite place in Old Rajinder Nagar. The atmosphere is warm, quiet enough to study for hours, and the Coffee Latte is top notch. Plus, their Mix Sauce Pasta is an absolute lifesaver during late-night prep!',
    rating: 5,
    date: 'June 24, 2026',
  },
  {
    id: 't2',
    name: 'Priyanka Sen',
    role: 'Creative Designer',
    review: 'The design, the warm wooden aesthetics, and the plants hanging from the ceiling are so relaxing. I love working from here on my laptop. Also, the Walnut Brownie with Ice Cream is pure heaven!',
    rating: 5,
    date: 'May 12, 2026',
  },
  {
    id: 't3',
    name: 'Rohan Mehra',
    role: 'Coffee Connoisseur',
    review: 'If you appreciate real coffee, their double espresso and pour-overs are pulled perfectly. The staff is warm, the seating is comfortable, and the street-view through the wooden glass door is beautiful. A true Rajinder Nagar gem.',
    rating: 5,
    date: 'April 09, 2026',
  },
  {
    id: 't4',
    name: 'Siddharth & Meera',
    role: 'Regular Weekend Visitors',
    review: 'Such a cozy spot for a date or a quick catch-up with friends. We always order the Peri Peri Paneer Sandwich and the Blue Lagoon mocktails. Highly recommend the loaded cheesy fries too!',
    rating: 5,
    date: 'June 18, 2026',
  },
];

export const WHY_CHOOSE_US: Feature[] = [
  {
    id: 'f1',
    title: 'Artisanal Fresh Coffee',
    description: 'Every cup is brewed with ethically sourced, fresh-roasted arabica beans ground on demand for ultimate aroma and crema.',
    iconName: 'Coffee',
  },
  {
    id: 'f2',
    title: 'Cozy Organic Interior',
    description: 'Framed by premium wooden paneling, climbing ivy leaves, and soothing linear lights, creating a serene, peaceful escape.',
    iconName: 'Trees',
  },
  {
    id: 'f3',
    title: 'Perfect Study & Work Spot',
    description: 'Equipped with multiple power outlets, high-speed Wi-Fi, comfortable ergonomic seating, and a quiet, focused atmosphere.',
    iconName: 'BookOpen',
  },
  {
    id: 'f4',
    title: 'Vast & Loaded Menu',
    description: 'From Italian wood-fired style pizzas to Mexican burritos, Pan-Asian momos, and premium shakes, we satisfy every craving.',
    iconName: 'Utensils',
  },
  {
    id: 'f5',
    title: 'Ultra Fast Service',
    description: 'We value your study hours and office breaks. Enjoy hot, fresh, expertly plated food delivered to your table in minutes.',
    iconName: 'Zap',
  },
  {
    id: 'f6',
    title: 'Premium Quality & Taste',
    description: 'Zero compromises. We use authentic, fresh, high-grade ingredients to craft meals that look beautiful and taste incredible.',
    iconName: 'Award',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    image: IMAGES.exterior,
    title: 'Tree House Cafe Storefront',
    category: 'exterior',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g2',
    image: IMAGES.interior,
    title: 'Wooden Slat Ceiling & Ivy Leaves',
    category: 'interior',
    span: 'md:col-span-1 md:row-span-2',
  },
  {
    id: 'g3',
    image: IMAGES.signaturePasta,
    title: 'The Signature Culinary Spread',
    category: 'food',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g4',
    image: IMAGES.latte,
    title: 'Artisanal Double Shot Rosetta Latte',
    category: 'beverages',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g5',
    image: IMAGES.brownie,
    title: 'Gourmet Chocolate Walnut Brownie',
    category: 'food',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g6',
    image: IMAGES.drinks,
    title: 'Triple Splash Mocktails',
    category: 'beverages',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g7',
    image: IMAGES.cheesyFries,
    title: 'Gourmet Loaded Cheesy Fries',
    category: 'food',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g8',
    image: IMAGES.momos,
    title: 'Authentic Steamed Dumplings',
    category: 'food',
    span: 'md:col-span-1 md:row-span-1',
  },
];
