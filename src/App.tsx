/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence, useScroll, MotionConfig } from 'motion/react';
import { ChevronUp, Sparkles, MessageCircle } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedMenu from './components/FeaturedMenu';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('thc_theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollY } = useScroll();

  useEffect(() => {
    // Check if device is mobile to turn off animations & cursor
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Sync HTML dark class
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Listen for OS system theme changes if user hasn't explicitly set a preference
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('thc_theme')) {
        setIsDark(e.matches);
        if (e.matches) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
    } else {
      mediaQuery.addListener(handleSystemThemeChange);
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleSystemThemeChange);
      } else {
        mediaQuery.removeListener(handleSystemThemeChange);
      }
    };
  }, [isDark]);

  // Highly optimized scroll position listener using Framer Motion's internal loop
  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setShowScrollTop(latest > 500);
    });
  }, [scrollY]);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem('thc_theme', next ? 'dark' : 'light');
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  const handleScrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Intro Loading screen */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <MotionConfig reducedMotion={isMobile ? 'always' : 'never'}>
          <div className="bg-[#fdfbf7] dark:bg-[#0c0704] text-stone-800 dark:text-[#fdfbf7] min-h-screen relative font-sans transition-colors duration-300">
            
            {/* Custom Mouse Follower */}
            <CustomCursor />

            {/* Sticky Header Navbar */}
            <Navbar isDark={isDark} toggleTheme={toggleTheme} />

            {/* Core Visual Sections */}
            <main className="relative z-20">
              {/* 1. Hero Section */}
              <Hero
                onViewMenu={() => handleScrollToSection('#menu')}
                onVisitCafe={() => handleScrollToSection('#visit')}
              />

              {/* 2. About Us Section */}
              <About />

              {/* 3. Featured Masterpieces */}
              <FeaturedMenu />

              {/* 4. Complete Categories Menu */}
              <MenuSection />

              {/* 5. Masonry Gallery */}
              <GallerySection />

              {/* 6. Why Choose Us (Bento) */}
              <WhyChooseUs />

              {/* 7. Sliding Testimonials */}
              <Testimonials />

              {/* 8. Address & Sticky reviews Wall */}
              <LocationSection />

              {/* 9. Booking/Contact Form */}
              <ContactSection />
            </main>

            {/* Elegant Footer */}
            <Footer />

            {/* Quick sticky widgets (Back to Top & Live WhatsApp Mock) */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.div
                  className="fixed bottom-8 right-8 z-[80] flex flex-col gap-3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  {/* Back to top arrow */}
                  <button
                    onClick={handleScrollToTop}
                    className="p-3.5 rounded-full bg-[#3d2314] dark:bg-[#d9a05b] text-[#fdfbf7] dark:text-[#0c0704] shadow-xl border border-stone-800/20 dark:border-white/10 hover:scale-108 transition-all duration-300"
                    aria-label="Back to top"
                  >
                    <ChevronUp className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </MotionConfig>
      )}
    </>
  );
}
