/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, Clock, Sparkles, Filter, Check, Heart } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuCategory } from '../types';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories: (MenuCategory | 'ALL')[] = [
    'ALL',
    'Coffee',
    'Tea',
    'Mocktails',
    'Shakes',
    'Smoothies',
    'Starters',
    'Sandwiches',
    'Burger',
    'Pizza',
    'Pasta',
    'Momos',
    'Desserts',
    'Chinese',
    'Rolls',
    'Burritos',
    'Tacos',
  ];

  // Perform filtering memoized
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVeg = !vegOnly || item.isVegetarian;
      return matchesCategory && matchesSearch && matchesVeg;
    });
  }, [selectedCategory, searchQuery, vegOnly]);

  return (
    <section
      id="menu"
      className="relative py-24 md:py-32 bg-[#fdfbf7] dark:bg-[#0c0704] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 select-none">
        
        {/* Title Sequence */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[#d9a05b] font-mono text-xs font-bold tracking-[0.25em] uppercase mb-4">
            CURATED GASTRONOMY
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-[#3d2314] dark:text-[#fdfbf7] mb-4">
            Explore Our <span className="font-serif italic text-[#d9a05b]">Complete Menu</span>
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-sans text-sm md:text-base max-w-md">
            From single-origin roasts to quick snacks and heavy platters, explore Tree House's diverse menu built with organic local ingredients.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col gap-6 mb-12">
          
          {/* Top Line: Search & Quick Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input Box */}
            <div className="relative w-full md:max-w-md">
              <span className="absolute inset-y-0 left-4 flex items-center text-stone-400 dark:text-stone-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coffee, pasta, rolls, burgers..."
                className="w-full pl-11 pr-5 py-3.5 rounded-full border border-stone-200 dark:border-stone-800 bg-[#fdfbf7]/80 dark:bg-[#120a06]/80 text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:border-[#d9a05b] focus:ring-1 focus:ring-[#d9a05b]/30 transition-all duration-300 font-sans text-sm shadow-sm"
              />
            </div>

            {/* Quick Preference Filter Toggle (Veg only) */}
            <div className="flex items-center gap-3 self-end md:self-auto">
              <button
                onClick={() => setVegOnly(!vegOnly)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-sans font-semibold border uppercase tracking-wider transition-all duration-300 ${
                  vegOnly
                    ? 'bg-green-600 border-green-600 text-white shadow-md'
                    : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-green-600/50 hover:text-green-600'
                }`}
              >
                <div className={`w-4 h-4 rounded-md border flex items-center justify-center ${vegOnly ? 'bg-white border-white text-green-600' : 'border-current'}`}>
                  {vegOnly && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                Pure Vegetarian (Veg)
              </button>
            </div>
          </div>

          {/* Category Rail (Horizontal Scrolling list of categories with layout animations) */}
          <div className="relative">
            <div className="absolute left-0 inset-y-0 w-8 bg-gradient-to-r from-[#fdfbf7] dark:from-[#0c0704] to-transparent pointer-events-none z-10 hidden sm:block" />
            <div className="absolute right-0 inset-y-0 w-8 bg-gradient-to-l from-[#fdfbf7] dark:from-[#0c0704] to-transparent pointer-events-none z-10 hidden sm:block" />
            
            <div
              ref={scrollRef}
              className="flex gap-2.5 overflow-x-auto scrollbar-none py-2 px-1 select-none"
              style={{ scrollBehavior: 'smooth' }}
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className="relative px-5 py-3 rounded-full text-xs font-sans font-semibold tracking-wider uppercase shrink-0 transition-colors duration-300 focus:outline-none"
                  >
                    {/* Active Background pill (smoothly glides using layoutId) */}
                    {isActive && (
                      <motion.div
                        layoutId="activeCategoryPill"
                        className="absolute inset-0 bg-[#3d2314] dark:bg-[#d9a05b] rounded-full shadow-md z-0"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    
                    <span
                      className={`relative z-10 transition-colors duration-300 ${
                        isActive
                          ? 'text-[#fdfbf7] dark:text-[#0c0704]'
                          : 'text-stone-600 dark:text-stone-400 hover:text-[#d9a05b]'
                      }`}
                    >
                      {cat}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Menu Grid Block */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="group flex gap-4 p-4 rounded-2xl bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 hover:border-[#d9a05b]/40 hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Product Thumbnail with hover effect */}
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-stone-100 dark:bg-stone-950 border border-stone-100 dark:border-stone-900 relative">
                  {/* Veg tag */}
                  <div className={`absolute top-1.5 left-1.5 z-10 w-4 h-4 rounded border flex items-center justify-center bg-white/90 ${item.isVegetarian ? 'border-green-600' : 'border-red-600'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${item.isVegetarian ? 'bg-green-600' : 'bg-red-600'}`} />
                  </div>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>

                {/* Info details */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-baseline gap-2 mb-1">
                      <h4 className="font-sans font-bold text-base text-[#3d2314] dark:text-[#fdfbf7] transition-colors group-hover:text-[#d9a05b] line-clamp-1">
                        {item.name}
                      </h4>
                      <span className="font-sans font-bold text-sm text-[#d9a05b] shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="text-xs text-stone-500 dark:text-stone-400 font-sans leading-relaxed line-clamp-2 pr-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Badges footer */}
                  <div className="flex items-center gap-4 text-[9px] font-mono tracking-wider uppercase text-stone-400 mt-2">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#d9a05b]" />
                      <span>{item.prepTime || '8m'}</span>
                    </div>
                    {item.isPopular && (
                      <div className="flex items-center gap-1 text-[#d9a05b]">
                        <Sparkles className="w-3 h-3" />
                        <span>POPULAR</span>
                      </div>
                    )}
                    {item.spicyLevel && item.spicyLevel > 0 ? (
                      <div className="flex items-center gap-0.5 text-red-500">
                        <Flame className="w-3 h-3 fill-current" />
                        <span>SPICY</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-green-500">
                        <Heart className="w-3 h-3 fill-current" />
                        <span>SOFT</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search Handler */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center text-center py-24"
          >
            <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-950 flex items-center justify-center border border-stone-200/50 dark:border-stone-900/50 mb-4">
              <Filter className="w-6 h-6 text-stone-400" />
            </div>
            <h4 className="text-lg font-sans font-semibold text-[#3d2314] dark:text-[#fdfbf7] mb-1">
              No Dishes Found
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 max-w-xs leading-relaxed">
              We couldn't find any items matching your filters. Try tweaking your keywords or category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
