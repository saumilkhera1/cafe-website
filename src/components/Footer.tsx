/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Coffee, MapPin, Phone, Mail, Instagram, Facebook, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="footer"
      className="bg-[#0c0704] text-stone-400 font-sans border-t border-stone-900 select-none"
    >
      {/* Top Main Directory block */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        
        {/* Col 1: Brand details (4 columns) */}
        <div className="lg:col-span-4 flex flex-col items-start text-left">
          <div className="flex items-center gap-2.5 group cursor-pointer mb-6">
            <div className="w-10 h-10 rounded-full bg-[#d9a05b] flex items-center justify-center transition-all duration-300">
              <Coffee className="w-5 h-5 text-[#0c0704]" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-lg leading-tight tracking-tight text-white">
                Tree House
              </span>
              <span className="font-serif italic text-xs leading-none text-[#d9a05b]">
                Cafe & Kitchen
              </span>
            </div>
          </div>

          <p className="text-xs text-stone-500 leading-relaxed mb-6 max-w-sm">
            Nestled in Delhi's UPSC study hub, Tree House Cafe pairs the organic comfort of natural wood aesthetics with fresh single-origin espresso, gourmet bites, and a space curated specifically for focus and connection.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-stone-900 hover:bg-[#d9a05b] text-stone-400 hover:text-[#0c0704] flex items-center justify-center border border-stone-800 hover:border-[#d9a05b]/40 transition-all duration-300"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-stone-900 hover:bg-[#d9a05b] text-stone-400 hover:text-[#0c0704] flex items-center justify-center border border-stone-800 hover:border-[#d9a05b]/40 transition-all duration-300"
              aria-label="Facebook Page"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Quick Navigation Links (2 columns) */}
        <div className="lg:col-span-2 flex flex-col items-start text-left">
          <h4 className="text-xs font-mono font-bold tracking-widest text-white uppercase mb-6">
            EXPLORE
          </h4>
          <div className="flex flex-col gap-3.5 text-xs text-stone-500">
            {[
              { name: 'Home', href: '#home' },
              { name: 'About Us', href: '#about' },
              { name: 'Signatures', href: '#signatures' },
              { name: 'Full Menu', href: '#menu' },
              { name: 'Gallery', href: '#gallery' },
              { name: 'Why Choose Us', href: '#why-us' },
              { name: 'Reviews', href: '#reviews' },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="hover:text-[#d9a05b] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Col 3: Opening Hours (3 columns) */}
        <div className="lg:col-span-3 flex flex-col items-start text-left">
          <h4 className="text-xs font-mono font-bold tracking-widest text-white uppercase mb-6">
            OPENING HOURS
          </h4>
          <div className="flex flex-col gap-3.5 text-xs">
            <div className="flex justify-between w-full gap-4 pb-2.5 border-b border-stone-900/60">
              <span className="text-stone-500">Monday - Friday</span>
              <span className="text-[#d9a05b] font-mono">11:00 AM - 11:00 PM</span>
            </div>
            <div className="flex justify-between w-full gap-4 pb-2.5 border-b border-stone-900/60">
              <span className="text-stone-500">Saturday</span>
              <span className="text-[#d9a05b] font-mono">11:00 AM - 11:00 PM</span>
            </div>
            <div className="flex justify-between w-full gap-4">
              <span className="text-stone-500">Sunday</span>
              <span className="text-[#d9a05b] font-mono">11:00 AM - 11:00 PM</span>
            </div>
          </div>
        </div>

        {/* Col 4: Contacts & Address (3 columns) */}
        <div className="lg:col-span-3 flex flex-col items-start text-left">
          <h4 className="text-xs font-mono font-bold tracking-widest text-white uppercase mb-6">
            CONTACT DETAILS
          </h4>
          <div className="flex flex-col gap-4 text-xs">
            <div className="flex gap-3 items-start leading-relaxed">
              <MapPin className="w-4 h-4 text-[#d9a05b] shrink-0 mt-0.5" />
              <p className="text-stone-500">
                J5RP+G2W, Block 55, Old Rajinder Nagar Market, Rajinder Nagar, Delhi 110060
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <Phone className="w-4 h-4 text-[#d9a05b] shrink-0" />
              <a href="tel:+919999999999" className="text-stone-500 hover:text-white transition-colors">
                +91 99999 99999
              </a>
            </div>
            <div className="flex gap-3 items-center">
              <Mail className="w-4 h-4 text-[#d9a05b] shrink-0" />
              <a href="mailto:hello@treehousecafe.in" className="text-stone-500 hover:text-white transition-colors">
                hello@treehousecafe.in
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright bar */}
      <div className="border-t border-stone-900/85 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-600 text-xs">
          <p>© {currentYear} Tree House Cafe. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase">
            CRAFTED WITH <Heart className="w-3 h-3 text-red-500 fill-current" /> IN DELHI, INDIA
          </p>
        </div>
      </div>
    </footer>
  );
}
