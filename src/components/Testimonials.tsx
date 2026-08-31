/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isInView, setIsInView] = useState(false);
  
  const timerRef = useRef<any | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => {
      observer.disconnect();
    };
  }, []);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      handleNext();
    }, 8000);
  };

  useEffect(() => {
    if (!isInView) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isInView]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  // Sliding motion variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative py-24 md:py-32 bg-[#f5f1e9] dark:bg-[#0e0704] overflow-hidden"
    >
      {/* Background Blurs */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#d9a05b]/5 dark:bg-[#d9a05b]/1.5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-20 select-none text-center">
        
        {/* Quote Icon decorative */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[#3d2314]/5 dark:bg-[#d9a05b]/5 border border-[#d9a05b]/20 flex items-center justify-center text-[#d9a05b]">
            <Quote className="w-8 h-8 stroke-[1.5]" />
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[360px] sm:min-h-[280px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.32, 0.94, 0.6, 1] }}
              className="w-full flex flex-col items-center"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6 text-amber-500">
                {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif italic text-stone-800 dark:text-stone-100 leading-normal mb-8 max-w-3xl">
                "{currentTestimonial.review}"
              </blockquote>

              {/* Reviewer Meta info */}
              <div className="flex flex-col items-center">
                <span className="font-sans font-bold text-base text-[#3d2314] dark:text-[#fdfbf7] tracking-tight">
                  {currentTestimonial.name}
                </span>
                <span className="text-xs font-mono tracking-wider text-[#d9a05b] uppercase mt-1">
                  {currentTestimonial.role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation triggers */}
        <div className="flex items-center justify-center gap-6 mt-12">
          {/* Previous Arrow */}
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 text-stone-600 dark:text-stone-300 hover:text-[#d9a05b] hover:border-[#d9a05b]/40 shadow-sm transition-all duration-300"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Quick Dots indicator */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'bg-[#d9a05b] w-6' : 'bg-stone-300 dark:bg-stone-800'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Next Arrow */}
          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 text-stone-600 dark:text-stone-300 hover:text-[#d9a05b] hover:border-[#d9a05b]/40 shadow-sm transition-all duration-300"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
