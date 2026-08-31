/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { memo } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Coffee, Cpu, Users } from 'lucide-react';
import { IMAGES } from '../data';

function About() {
  const highlights = [
    {
      icon: <BookOpen className="w-5 h-5 text-[#d9a05b]" />,
      title: 'Ultimate Study Haven',
      desc: 'Engineered for focus. Peaceful seating, high-speed Wi-Fi, and multiple charging outlets make it Old Rajinder Nagar’s favorite workspace.',
    },
    {
      icon: <Coffee className="w-5 h-5 text-[#d9a05b]" />,
      title: 'Artisanal Single Origin',
      desc: 'Expertly roasted coffee, crafted from single-origin arabica beans and served in beautiful designs by passionate baristas.',
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#d9a05b]" />,
      title: 'Organic Architecture',
      desc: 'Featuring natural wood-slat ceilings, hanging ivy plants, and soothing lighting that bring the tranquility of nature indoors.',
    },
    {
      icon: <Users className="w-5 h-5 text-[#d9a05b]" />,
      title: 'Vibrant Community',
      desc: 'Where students, designers, civil service aspirants, and friends gather to share ideas, stories, and great food.',
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-[#fdfbf7] dark:bg-[#0c0704] overflow-hidden border-t border-stone-100 dark:border-stone-950"
    >
      {/* Decorative Ornaments */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#3d2314]/5 dark:bg-[#d9a05b]/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          {/* Left Column: Asymmetrical Photo Grid */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 relative">
            {/* Top Leafy Organic Decor */}
            <div className="absolute -top-10 -left-10 w-24 h-24 text-[#d9a05b]/20 pointer-events-none hidden md:block">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                <path d="M50 0 C40 30 10 40 10 50 C10 60 40 70 50 100 C60 70 90 60 90 50 C90 40 60 30 50 0 Z" />
              </svg>
            </div>

            {/* Main Wide Image: Ceiling Detail */}
            <motion.div
              className="col-span-12 rounded-3xl overflow-hidden shadow-xl aspect-16/10 border border-stone-200/60 dark:border-stone-900/60"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={IMAGES.interior}
                alt="Tree House Cafe wood-slat ceiling with ivy leaves"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </motion.div>

            {/* Secondary Left Image: Cup art */}
            <motion.div
              className="col-span-6 rounded-2xl overflow-hidden shadow-lg aspect-square border border-stone-200/60 dark:border-stone-900/60 mt-2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src={IMAGES.latte}
                alt="Hot latte cup close-up"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </motion.div>

            {/* Secondary Right Image: Signature food spread */}
            <motion.div
              className="col-span-6 rounded-2xl overflow-hidden shadow-lg aspect-square border border-stone-200/60 dark:border-stone-900/60 mt-2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <img
                src={IMAGES.signaturePasta}
                alt="Signature dishes spread"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </motion.div>
          </div>

          {/* Right Column: Narrative Block */}
          <div className="lg:col-span-6 flex flex-col items-start select-none">
            {/* Tag label */}
            <span className="text-[#d9a05b] font-mono text-xs font-bold tracking-[0.25em] uppercase mb-4">
              WELCOME TO TREE HOUSE
            </span>

            {/* Main Title */}
            <h2 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-[#3d2314] dark:text-[#fdfbf7] mb-6">
              Our Little Slice of{' '}
              <span className="font-serif italic text-[#d9a05b]">Cozy Sanctuary</span>
            </h2>

            {/* Body */}
            <p className="text-base text-stone-600 dark:text-stone-300 font-sans leading-relaxed mb-10">
              Tree House Cafe was born out of a simple vision: to create an organic, peaceful refuge in the bustling energy of Delhi's Rajinder Nagar. By pairing the natural, comforting warmth of natural wooden interiors with premium, hand-crafted food, we provide an inspiring backdrop where ideas grow and connections flourish. 
              <br />
              <br />
              Whether you are deep in UPSC preparation, designing your next digital project, or catching up on deep weekend conversations, our green-covered wooden rafters welcome you.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex gap-4"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-950 flex items-center justify-center border border-stone-200/50 dark:border-stone-900/50">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-sans font-semibold text-[#3d2314] dark:text-[#fdfbf7] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-500 dark:text-stone-400 font-sans leading-normal">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(About);
