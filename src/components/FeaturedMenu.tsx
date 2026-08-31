/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { memo } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Flame, Clock, Heart } from 'lucide-react';
import { MENU_ITEMS } from '../data';

function FeaturedMenu() {
  // Select the exact 9 signature dishes requested by the client
  const signatureIds = ['pa1', 'sa1', 'sa2', 'c2', 'c1', 'm1', 'p1', 'p2', 'd1'];
  const signatureDishes = MENU_ITEMS.filter((item) => signatureIds.includes(item.id));

  return (
    <section
      id="signatures"
      className="relative py-24 md:py-32 bg-[#f5f1e9] dark:bg-[#0e0704] overflow-hidden"
    >
      {/* Decorative Warm Backlights */}
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-[#d9a05b]/10 dark:bg-[#d9a05b]/4 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] bg-[#3d2314]/10 dark:bg-[#3d2314]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 select-none">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <motion.div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#d9a05b]/25 bg-[#d9a05b]/5 text-[#d9a05b] mb-4 shadow-sm"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-mono text-[10px] tracking-widest uppercase font-bold">
              HOUSE MASTERPIECES
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-5xl font-sans font-light tracking-tight text-[#3d2314] dark:text-[#fdfbf7] mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our <span className="font-serif italic text-[#d9a05b]">Signature</span> Craft
          </motion.h2>

          <motion.p
            className="text-stone-600 dark:text-stone-400 font-sans text-sm md:text-base max-w-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            The ultimate crowd-pleasers. Handpicked recipes prepared with love, showcasing the authentic flavor profile of Tree House.
          </motion.p>
        </div>

        {/* 3x3 Bento-Grid or Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {signatureDishes.map((dish, idx) => (
            <motion.div
              key={dish.id}
              className="group relative flex flex-col rounded-3xl bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
            >
              {/* Image Frame with crop / zoom effect */}
              <div className="w-full aspect-[4/3] overflow-hidden relative border-b border-stone-100 dark:border-stone-950">
                {/* Popular Badge */}
                {dish.isPopular && (
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-1 px-3 py-1 rounded-full bg-[#3d2314]/80 dark:bg-[#d9a05b]/90 backdrop-blur-md text-[#fdfbf7] dark:text-[#0c0704] text-[10px] font-sans font-semibold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    Bestseller
                  </div>
                )}

                {/* Vegetarian Indicator */}
                <div className={`absolute top-4 right-4 z-20 w-5 h-5 rounded-md border flex items-center justify-center bg-white/90 backdrop-blur-md ${dish.isVegetarian ? 'border-green-600' : 'border-red-600'}`}>
                  <div className={`w-2 h-2 rounded-full ${dish.isVegetarian ? 'bg-green-600' : 'bg-red-600'}`} />
                </div>

                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Black gradient mask inside image bottom */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              </div>

              {/* Card content block */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-baseline gap-2 mb-2">
                    <h3 className="font-sans font-bold text-lg md:text-xl text-[#3d2314] dark:text-[#fdfbf7] transition-colors group-hover:text-[#d9a05b]">
                      {dish.name}
                    </h3>
                    <span className="font-sans font-bold text-lg text-[#d9a05b] shrink-0">
                      ₹{dish.price}
                    </span>
                  </div>

                  <p className="text-xs text-stone-500 dark:text-stone-400 font-sans leading-relaxed mb-6">
                    {dish.description}
                  </p>
                </div>

                {/* Card footer details */}
                <div className="flex justify-between items-center pt-4 border-t border-stone-100 dark:border-stone-900 text-[10px] font-mono tracking-wider uppercase text-stone-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#d9a05b]" />
                    <span>PREP: {dish.prepTime || '8 mins'}</span>
                  </div>

                  {dish.spicyLevel && dish.spicyLevel > 0 ? (
                    <div className="flex items-center gap-0.5 text-red-500">
                      <Flame className="w-3.5 h-3.5 fill-current" />
                      <span className="text-[9px] font-bold">SPICY</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-green-500">
                      <Heart className="w-3.5 h-3.5 fill-current" />
                      <span className="text-[9px] font-bold">GENTLE</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(FeaturedMenu);
