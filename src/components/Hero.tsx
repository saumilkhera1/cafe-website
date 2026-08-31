/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { IMAGES } from '../data';

const ThreeBackground = lazy(() => import('./ThreeBackground'));

interface HeroProps {
  onViewMenu: () => void;
  onVisitCafe: () => void;
}

export default function Hero({ onViewMenu, onVisitCafe }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-[#fbf9f5] to-[#f5f1e9] dark:from-[#0d0704] dark:to-[#160e0a]"
    >
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      {/* Decorative Warm Light Flares */}
      <div className="absolute top-1/4 left-1/10 w-[40vw] h-[40vw] bg-[#d9a05b]/10 dark:bg-[#d9a05b]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/10 w-[30vw] h-[30vw] bg-[#3d2314]/10 dark:bg-[#3d2314]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-20">
        {/* Left: Text & Content Block */}
        <div className="lg:col-span-7 flex flex-col items-start text-left select-none">
          {/* Tagline / Sub-badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-stone-200/60 dark:border-stone-800/80 bg-[#fdfbf7]/80 dark:bg-[#1c120c]/60 backdrop-blur-md mb-6 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#d9a05b]" />
            <span className="font-mono text-[10px] md:text-xs tracking-widest text-stone-600 dark:text-stone-300 uppercase">
              DELHI'S CHIC COFFEE OASIS
            </span>
          </motion.div>

          {/* Premium Headline */}
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-light tracking-tight text-[#3d2314] dark:text-[#fdfbf7] leading-[1.08] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          >
            Where Great Coffee
            <br />
            Meets Great{' '}
            <span className="font-serif italic text-[#d9a05b] relative inline-block">
              Conversations
              <motion.span 
                className="absolute left-0 bottom-1 w-full h-[3px] bg-[#d9a05b]/30 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.8, duration: 1 }}
              />
            </span>
          </motion.h2>

          {/* Brief Body Text */}
          <motion.p
            className="text-base md:text-lg text-stone-600 dark:text-stone-300 font-sans font-normal leading-relaxed max-w-xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Nestled in the heart of Old Rajinder Nagar, <strong className="text-[#3d2314] dark:text-[#fdfbf7] font-semibold">Tree House Cafe</strong> offers an architectural blend of wooden aesthetics, fresh-brewed single origin coffees, and a cozy space perfect for studying, networking, or unwinding.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button
              onClick={onViewMenu}
              className="px-8 py-4 rounded-full font-sans font-semibold text-xs uppercase tracking-wider bg-[#3d2314] hover:bg-[#d9a05b] text-[#fdfbf7] hover:text-[#0c0704] flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              View Menu
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onVisitCafe}
              className="px-8 py-4 rounded-full font-sans font-semibold text-xs uppercase tracking-wider border border-stone-300 dark:border-stone-800 hover:border-[#d9a05b] bg-[#fdfbf7]/50 dark:bg-[#120a06]/40 backdrop-blur-sm text-stone-700 dark:text-stone-300 hover:text-[#d9a05b] flex items-center justify-center gap-2.5 shadow-sm hover:-translate-y-0.5 transition-all duration-300"
            >
              <MapPin className="w-3.5 h-3.5" />
              Visit Cafe
            </button>
          </motion.div>

          {/* Opening hours badge */}
          <motion.div
            className="mt-12 flex items-center gap-6 text-stone-500 dark:text-stone-400 font-mono text-[11px] tracking-wider uppercase border-t border-stone-200/80 dark:border-stone-900/80 pt-6 w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <div>
              <span className="text-[#d9a05b] font-bold mr-1">OPEN DAILY:</span>
              11:00 AM - 11:00 PM
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <div className="hidden sm:block">
              <span className="text-[#d9a05b] font-bold mr-1">LOCATION:</span>
              OLD RAJINDER NAGAR MARKET, DELHI
            </div>
          </motion.div>
        </div>

        {/* Right: Layered Parallax Cafe Graphic (The REAL storefront) */}
        <div className="lg:col-span-5 relative w-full h-[50vh] lg:h-[65vh] flex items-center justify-center">
          {/* Ambient organic outline frame */}
          <motion.div
            className="absolute -inset-2 rounded-[2.5rem] border border-[#d9a05b]/20 dark:border-[#d9a05b]/10 p-2 pointer-events-none"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          />

          {/* Main Visual Frame (The Real Exterior) */}
          <motion.div
            className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-2xl group border border-stone-200 dark:border-stone-900"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Dark mask overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-stone-950/20 z-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-80" />

            <motion.img
              src={IMAGES.exterior}
              alt="Real Tree House Cafe Exterior"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out scale-105 group-hover:scale-100"
              referrerPolicy="no-referrer"
              loading="eager"
              fetchPriority="high"
            />

            {/* Float Floating tag on the image */}
            <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-1 text-[#fdfbf7] pointer-events-none">
              <span className="font-serif italic text-lg leading-none text-[#d9a05b]">
                Real Photo
              </span>
              <span className="font-sans font-bold tracking-widest text-[10px] uppercase text-stone-300">
                Tree House Cafe Entrance
              </span>
            </div>

            {/* Decorative Glassmorphic Tag */}
            <div className="absolute top-6 right-6 z-20 px-3.5 py-1.5 rounded-full bg-[#fdfbf7]/10 dark:bg-[#0c0704]/20 backdrop-blur-md border border-[#fdfbf7]/20 flex items-center gap-1.5 text-stone-200 text-[10px] font-mono uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#d9a05b]" />
              Authentic Vibe
            </div>
          </motion.div>

          {/* Mini floating elements for 3D depth */}
          <motion.div
            className="absolute -bottom-6 -left-6 z-30 w-36 h-36 rounded-2xl overflow-hidden shadow-xl border border-stone-100 dark:border-stone-900 hidden sm:block"
            initial={{ x: -30, y: 30, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            whileHover={{ y: -5, scale: 1.05 }}
          >
            <img
              src={IMAGES.interior}
              alt="Cozy interior ceiling"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="absolute -top-6 -right-6 z-30 w-28 h-28 rounded-2xl overflow-hidden shadow-xl border border-stone-100 dark:border-stone-900 hidden sm:block"
            initial={{ x: 30, y: -30, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            whileHover={{ y: -5, scale: 1.05 }}
          >
            <img
              src={IMAGES.latte}
              alt="Signature Latte Art"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
