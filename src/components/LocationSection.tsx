/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, ExternalLink, StickyNote, Plus, Send, RefreshCw, Star } from 'lucide-react';

interface Note {
  id: string;
  text: string;
  author: string;
  color: 'yellow' | 'pink' | 'green' | 'blue';
  rotation: number;
}

function LocationSection() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      text: 'Best place to study for IAS prelims. Quiet corners and amazing hot chocolate! ☕📖',
      author: 'Aman V.',
      color: 'yellow',
      rotation: -3,
    },
    {
      id: '2',
      text: 'Their peri peri sandwich is absolutely addictive. My daily evening study break spot! 🥪',
      author: 'Sneha R.',
      color: 'pink',
      rotation: 4,
    },
    {
      id: '3',
      text: 'Love the hanging ivy leaves on the ceiling. Feels so calming! 🌿💚',
      author: 'Siddharth M.',
      color: 'green',
      rotation: -2,
    },
    {
      id: '4',
      text: 'I passed my exam! Thank you Tree House for the endless caffeine supply! 🎉☕',
      author: 'Pooja Sharma',
      color: 'blue',
      rotation: 5,
    },
  ]);

  const [newNoteText, setNewNoteText] = useState('');
  const [newNoteAuthor, setNewNoteAuthor] = useState('');
  const [selectedColor, setSelectedColor] = useState<'yellow' | 'pink' | 'green' | 'blue'>('yellow');

  // Load sticky notes from localStorage to support persistent client-side reviews as requested
  useEffect(() => {
    const saved = localStorage.getItem('thc_sticky_notes');
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      text: newNoteText,
      author: newNoteAuthor.trim() || 'Anonymous Regular',
      color: selectedColor,
      rotation: Math.floor(Math.random() * 10) - 5, // random tilt between -5 and 5
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    localStorage.setItem('thc_sticky_notes', JSON.stringify(updated));

    setNewNoteText('');
    setNewNoteAuthor('');
  };

  const colorStyles = {
    yellow: 'bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 border-amber-200/50 dark:border-amber-700/30',
    pink: 'bg-rose-100 dark:bg-rose-900/40 text-rose-900 dark:text-rose-200 border-rose-200/50 dark:border-rose-700/30',
    green: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-200 border-emerald-200/50 dark:border-emerald-700/30',
    blue: 'bg-sky-100 dark:bg-sky-900/40 text-sky-900 dark:text-sky-200 border-sky-200/50 dark:border-sky-700/30',
  };

  const dotColors = {
    yellow: 'bg-amber-400',
    pink: 'bg-rose-400',
    green: 'bg-emerald-400',
    blue: 'bg-sky-400',
  };

  return (
    <section
      id="visit"
      className="relative py-24 md:py-32 bg-[#fdfbf7] dark:bg-[#0c0704] overflow-hidden border-t border-stone-100 dark:border-stone-950"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 select-none">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <span className="text-[#d9a05b] font-mono text-xs font-bold tracking-[0.25em] uppercase mb-4">
            VISIT OUR HAVEN
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-[#3d2314] dark:text-[#fdfbf7] mb-4">
            Location & <span className="font-serif italic text-[#d9a05b]">Sticky-Note Wall</span>
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-sans text-sm md:text-base max-w-lg">
            Find us in Old Rajinder Nagar Market or write a digital review and post it on our legendary sticky door!
          </p>
        </div>

        {/* Layout: Grid of Location and Review wall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Location details and Google Map Embed */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-[#fbf9f5] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 p-8 shadow-sm">
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-950 flex items-center justify-center text-[#d9a05b] shrink-0 border border-stone-200/50 dark:border-stone-900/50">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-[#3d2314] dark:text-[#fdfbf7] mb-1">
                    Tree House Cafe
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 leading-normal font-sans">
                    J5RP+G2W, Old Rajinder Nagar Market, Block 55, Rajinder Nagar, Delhi 110060
                  </p>
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap gap-4 mb-8">
                <a
                  href="https://maps.google.com/?q=Tree+House+Cafe+Old+Rajinder+Nagar+Delhi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider bg-[#3d2314] text-[#fdfbf7] hover:bg-[#d9a05b] hover:text-[#0c0704] flex items-center gap-2 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Get Directions
                </a>
                <a
                  href="tel:+919999999999" // Mock official phone number placeholder
                  className="px-5 py-3 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider border border-stone-300 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:text-[#d9a05b] hover:border-[#d9a05b]/40 flex items-center gap-2 bg-[#fdfbf7]/50 dark:bg-[#0c0704]/40 transition-all duration-300"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Cafe
                </a>
              </div>
            </div>

            {/* Google Map Iframe Integration */}
            <div className="w-full h-[320px] rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-900 shadow-inner relative">
              <iframe
                title="Tree House Cafe Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.4426574747067!2d77.18579047604323!3d28.646473275658602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0299f0e6988f%3A0x6e98bfaea721c5b8!2sOld%20Rajinder%20Nagar%20Market!5e0!3m2!1sen!2sin!4v1782899000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale dark:invert"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Interactive Sticky Note Wall Mockup */}
          <div className="lg:col-span-6 rounded-3xl bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 p-8 shadow-sm flex flex-col justify-between">
            
            {/* Form & Description Header */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <StickyNote className="w-5 h-5 text-[#d9a05b]" />
                <h3 className="font-sans font-bold text-lg text-[#3d2314] dark:text-[#fdfbf7]">
                  Sticky Note Feedback Wall
                </h3>
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-sans mb-6">
                Leave your thoughts, study tips, exam dates, or cafe reviews! Type a short message, select a color, and post it onto our live interactive grid.
              </p>

              {/* Form trigger */}
              <form onSubmit={handleAddNote} className="space-y-4 mb-8">
                {/* Text input area */}
                <textarea
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value.slice(0, 120))} // Limit to 120 characters for clean grid fitting
                  placeholder="Leave a review, UPSC quote, or note... (Max 120 chars)"
                  className="w-full p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fdfbf7] dark:bg-[#0c0704] text-stone-800 dark:text-stone-200 placeholder-stone-400 dark:placeholder-stone-600 focus:outline-none focus:border-[#d9a05b] focus:ring-1 focus:ring-[#d9a05b]/30 font-sans text-xs h-24 resize-none shadow-sm"
                  required
                />

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                  {/* Name Input */}
                  <input
                    type="text"
                    value={newNoteAuthor}
                    onChange={(e) => setNewNoteAuthor(e.target.value.slice(0, 20))}
                    placeholder="Your Name (e.g. Priyesh K.)"
                    className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-[#fdfbf7] dark:bg-[#0c0704] text-stone-800 dark:text-stone-200 placeholder-stone-400 dark:placeholder-stone-600 focus:outline-none focus:border-[#d9a05b] font-sans text-xs shadow-sm"
                  />

                  {/* Color selector and submit */}
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
                    <div className="flex gap-2">
                      {(['yellow', 'pink', 'green', 'blue'] as const).map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setSelectedColor(color)}
                          className={`w-6 h-6 rounded-full border-2 transition-transform duration-200 ${
                            selectedColor === color ? 'scale-115 border-[#3d2314] dark:border-stone-300' : 'border-transparent'
                          } ${dotColors[color]}`}
                          aria-label={`Select ${color} note`}
                        />
                      ))}
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider bg-[#3d2314] dark:bg-[#d9a05b] text-[#fdfbf7] dark:text-[#0c0704] flex items-center gap-2 shadow-sm hover:opacity-95 transition-all duration-300 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Post Note
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Sticky Notes Grid display with scroll */}
            <div className="h-[240px] overflow-y-auto scrollbar-none border border-dashed border-stone-200 dark:border-stone-800 rounded-2xl p-4 bg-[#fbf9f5]/50 dark:bg-stone-950/20 grid grid-cols-2 gap-4 relative">
              <AnimatePresence initial={false}>
                {notes.map((note) => (
                  <motion.div
                    key={note.id}
                    initial={{ scale: 0.8, opacity: 0, y: 15 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    style={{ transform: `rotate(${note.rotation}deg)` }}
                    className={`p-4 rounded-xl border shadow-sm flex flex-col justify-between ${colorStyles[note.color]} transition-transform duration-300 hover:scale-103 hover:rotate-0 hover:z-30 min-h-[105px]`}
                  >
                    <p className="text-[11px] font-sans font-medium italic leading-relaxed break-words">
                      "{note.text}"
                    </p>
                    <div className="flex justify-between items-center mt-3 pt-2 border-t border-black/5 dark:border-white/5 text-[9px] font-mono font-bold uppercase opacity-85">
                      <span>{note.author}</span>
                      <Star className="w-2.5 h-2.5 fill-current" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default memo(LocationSection);
