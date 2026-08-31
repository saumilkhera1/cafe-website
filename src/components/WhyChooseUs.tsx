/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { memo } from 'react';
import { motion } from 'motion/react';
import { Coffee, Trees, BookOpen, Utensils, Zap, Award, Armchair, HelpCircle } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

// Helper component to map iconName string to Lucide component
function IconMapper({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case 'Coffee':
      return <Coffee className={className} />;
    case 'Trees':
      return <Trees className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'Utensils':
      return <Utensils className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Award':
      return <Award className={className} />;
    case 'Armchair':
      return <Armchair className={className} />;
    default:
      return <HelpCircle className={className} />;
  }
}

function WhyChooseUs() {
  // Let's add Comfort Seating which is part of the user list but wasn't in the default, to make it exactly 7 features as requested!
  const features = [
    ...WHY_CHOOSE_US,
    {
      id: 'f7',
      title: 'Comfort Ergonomic Seating',
      description: 'Plush sofas, padded chairs, and custom desks crafted specifically to keep you relaxed and pain-free during long research sessions.',
      iconName: 'Armchair',
    },
  ];

  return (
    <section
      id="why-us"
      className="relative py-24 md:py-32 bg-[#fdfbf7] dark:bg-[#0c0704] overflow-hidden"
    >
      {/* Decorative Ornaments */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#d9a05b]/5 dark:bg-[#d9a05b]/1.5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 select-none">
        {/* Title Headers */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <span className="text-[#d9a05b] font-mono text-xs font-bold tracking-[0.25em] uppercase mb-4">
            THE TREE HOUSE BENCHMARK
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-[#3d2314] dark:text-[#fdfbf7] mb-4">
            Why We Are Your <span className="font-serif italic text-[#d9a05b]">Perfect Spot</span>
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-sans text-sm md:text-base max-w-md">
            At Tree House, we craft more than just plates and beverages—we design a lifestyle of deep focus, comfort, and premium quality.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            // Give specific cards different styling/sizes for standard Bento Grid rhythm
            const isFeatured = idx === 0 || idx === 2; // Make the first and third stand out
            return (
              <motion.div
                key={feature.id}
                className={`group relative p-8 rounded-3xl bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/60 dark:border-stone-900/60 hover:border-[#d9a05b]/40 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  isFeatured ? 'md:col-span-2 lg:col-span-1 border-[#d9a05b]/15 bg-[#f5f1e9]/20' : ''
                }`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                {/* Decorative corner light */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#d9a05b]/5 dark:bg-[#d9a05b]/2 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon Wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-stone-950/80 flex items-center justify-center border border-stone-200/50 dark:border-stone-900/50 group-hover:bg-[#3d2314] dark:group-hover:bg-[#d9a05b] group-hover:scale-105 transition-all duration-300 shadow-sm">
                  <IconMapper
                    name={feature.iconName}
                    className="w-6 h-6 text-[#d9a05b] group-hover:text-[#fdfbf7] dark:group-hover:text-[#0c0704] transition-colors duration-300"
                  />
                </div>

                {/* Content Block */}
                <div className="mt-8">
                  <h3 className="text-lg font-sans font-bold text-[#3d2314] dark:text-[#fdfbf7] transition-colors group-hover:text-[#d9a05b] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-sans leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Micro corner details to reinforce craftsmanship */}
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-stone-100 dark:border-stone-900 text-[9px] font-mono tracking-widest text-stone-400 opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                  <span>THC-BENCHMARK</span>
                  <span>0{idx + 1} // CODE</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(WhyChooseUs);
