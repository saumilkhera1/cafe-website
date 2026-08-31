/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { Coffee, Sun, Moon, Menu, X } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Signatures', href: '#signatures' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Visit Us', href: '#visit' },
  ];

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        id="main-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-4 bg-[#fdfbf7]/80 dark:bg-[#0c0704]/80 backdrop-blur-md border-b border-stone-200/50 dark:border-stone-900/50 shadow-sm'
            : 'py-6 bg-transparent'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
          >
            <div className="w-10 h-10 rounded-full bg-[#3d2314] dark:bg-[#d9a05b] flex items-center justify-center transition-all duration-300 group-hover:scale-105 shadow-md">
              <Coffee className="w-5 h-5 text-[#fdfbf7] dark:text-[#0c0704]" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-lg leading-tight tracking-tight text-[#3d2314] dark:text-[#fdfbf7] transition-colors">
                Tree House
              </span>
              <span className="font-serif italic text-xs leading-none text-[#d9a05b]">
                Cafe & Kitchen
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-sans font-medium tracking-wider uppercase text-stone-600 dark:text-stone-300 hover:text-[#d9a05b] dark:hover:text-[#d9a05b] transition-colors relative group py-1"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#d9a05b] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Control Actions: Theme, CTAs, Mobile Hamburger */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-stone-200 dark:border-stone-800/80 bg-stone-100/50 dark:bg-stone-950/40 text-stone-700 dark:text-stone-300 hover:text-[#d9a05b] dark:hover:text-[#d9a05b] hover:border-[#d9a05b]/40 transition-all duration-300 cursor-pointer"
              aria-label="Toggle Theme"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Quick Visit CTA Button (Desktop Only) */}
            <a
              href="#visit"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#visit');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-[#3d2314] hover:bg-[#d9a05b] text-[#fdfbf7] hover:text-[#0c0704] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Visit Cafe
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full border border-stone-200 dark:border-stone-800/80 bg-stone-100/50 dark:bg-stone-950/40 text-stone-700 dark:text-stone-300 hover:text-[#d9a05b]"
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Top Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-stone-200/20">
          <motion.div
            className="h-full bg-[#d9a05b] origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            className="fixed inset-0 z-40 bg-[#fdfbf7] dark:bg-[#0c0704] lg:hidden flex flex-col justify-between pt-28 pb-12 px-8"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Nav List */}
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-mono text-[#d9a05b] tracking-[0.25em] uppercase">
                MAIN NAVIGATION
              </span>
              <div className="flex flex-col gap-5">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="text-3xl font-sans font-light text-[#3d2314] dark:text-[#fdfbf7] hover:text-[#d9a05b] dark:hover:text-[#d9a05b] transition-colors"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 + 0.1, duration: 0.4 }}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Bottom Meta info */}
            <div className="flex flex-col gap-6 pt-8 border-t border-stone-200 dark:border-stone-900">
              <div className="flex flex-col gap-1 text-xs text-stone-500 dark:text-stone-400">
                <p className="font-bold text-[#3d2314] dark:text-stone-200">TREE HOUSE CAFE</p>
                <p>Old Rajinder Nagar Market, Rajinder Nagar, Delhi</p>
                <p>Open Daily: 11:00 AM - 11:00 PM</p>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-4">
                <a
                  href="#visit"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('#visit');
                  }}
                  className="flex-1 py-3.5 text-center text-xs font-sans font-bold uppercase tracking-wider rounded-full bg-[#3d2314] dark:bg-[#d9a05b] text-[#fdfbf7] dark:text-[#0c0704]"
                >
                  Visit Cafe
                </a>
                <button
                  onClick={toggleTheme}
                  className="p-3.5 rounded-full border border-stone-200 dark:border-stone-800 bg-stone-100/50 dark:bg-stone-950/40 text-stone-700 dark:text-stone-300 cursor-pointer"
                  aria-label="Toggle Theme"
                  title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
