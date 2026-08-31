/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'interior' | 'food' | 'beverages' | 'exterior'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    return activeCategory === 'all' || item.category === activeCategory;
  });

  const handleOpenLightbox = (item: GalleryItem) => {
    const globalIdx = GALLERY_ITEMS.findIndex((gi) => gi.id === item.id);
    if (globalIdx !== -1) {
      setLightboxIndex(globalIdx);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : (prev ?? 0) + 1));
    }
  };

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-32 bg-[#f5f1e9] dark:bg-[#0e0704] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 select-none">
        
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#d9a05b]/25 bg-[#d9a05b]/5 text-[#d9a05b] mb-4 shadow-sm"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Camera className="w-3.5 h-3.5" />
            <span className="font-mono text-[10px] tracking-widest uppercase font-bold">
              THE STORY IN FRAME
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-[#3d2314] dark:text-[#fdfbf7] mb-4">
            Our Cafe <span className="font-serif italic text-[#d9a05b]">Visual Gallery</span>
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-sans text-sm md:text-base max-w-md">
            Step inside our cozy corners, view the raw ingredients, and admire the crafted culinary creations of Tree House.
          </p>
        </div>

        {/* Gallery Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {['all', 'exterior', 'interior', 'food', 'beverages'].map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'bg-[#3d2314] dark:bg-[#d9a05b] text-[#fdfbf7] dark:text-[#0c0704] shadow-md'
                    : 'bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 text-stone-600 dark:text-stone-400 hover:border-[#d9a05b]/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry-style Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, delay: idx * 0.02 }}
                className={`relative group overflow-hidden rounded-3xl bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 cursor-pointer shadow-md hover:shadow-2xl aspect-square`}
                onClick={() => handleOpenLightbox(item)}
              >
                {/* Image wrap */}
                <div className="w-full h-full relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out scale-102 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />

                  {/* Dark Glassmorphic hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-between p-6 z-10 text-[#fdfbf7]">
                    
                    {/* Top trigger button icon */}
                    <div className="self-end w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>

                    {/* Title and Category info */}
                    <div>
                      <span className="text-[10px] font-mono tracking-wider uppercase text-[#d9a05b]">
                        {item.category}
                      </span>
                      <h4 className="text-base font-sans font-bold leading-snug tracking-tight">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Interactive Lightbox Overlay */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              id="gallery-lightbox"
              className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-md flex flex-col justify-between p-6 md:p-12 select-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Top Navigation */}
              <div className="flex justify-between items-center w-full relative z-50">
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-mono text-[#d9a05b] tracking-[0.2em] uppercase">
                    GALLERY PREVIEW // {lightboxIndex + 1} OF {GALLERY_ITEMS.length}
                  </span>
                  <h3 className="text-lg md:text-xl font-sans font-medium text-white tracking-tight">
                    {GALLERY_ITEMS[lightboxIndex].title}
                  </h3>
                </div>

                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-3 rounded-full bg-white/10 border border-white/10 text-stone-200 hover:text-white hover:bg-white/20 transition-all duration-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Center Slider and Image */}
              <div className="relative flex-grow flex items-center justify-center p-4">
                {/* Left arrow trigger */}
                <button
                  onClick={handlePrev}
                  className="absolute left-0 md:left-4 z-50 p-4 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white transition-all duration-300"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Main Lightbox Image Frame */}
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="max-w-4xl max-h-[65vh] md:max-h-[75vh] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative"
                >
                  <img
                    src={GALLERY_ITEMS[lightboxIndex].image}
                    alt={GALLERY_ITEMS[lightboxIndex].title}
                    className="w-full h-full object-contain mx-auto"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Right arrow trigger */}
                <button
                  onClick={handleNext}
                  className="absolute right-0 md:right-4 z-50 p-4 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white transition-all duration-300"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom Category tags info */}
              <div className="w-full text-center relative z-50">
                <span className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[#d9a05b] font-mono text-xs uppercase tracking-widest">
                  CATEGORY: {GALLERY_ITEMS[lightboxIndex].category}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
