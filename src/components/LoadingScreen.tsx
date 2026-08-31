/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const loadingStatuses = [
    'GRINDING ARABICA BEANS...',
    'HEATING COLD SPRING WATER...',
    'TAMPING ESPRESSO PUCK...',
    'EXTRACTING PERFECT CREMA...',
    'VELVETING COCOA & MICROFOAM...',
    'TREE HOUSE CAFE IS READY.',
  ];

  useEffect(() => {
    // Increment loading percentage
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800); // Wait for fade exit
          }, 400);
          return 100;
        }
        // Organic progress curve
        const step = Math.max(1, Math.floor((100 - prev) * 0.15 * Math.random()));
        return Math.min(prev + step, 100);
      });
    }, 85);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    // Rotate status messages based on progress
    if (progress < 20) setStatusIndex(0);
    else if (progress < 40) setStatusIndex(1);
    else if (progress < 60) setStatusIndex(2);
    else if (progress < 80) setStatusIndex(3);
    else if (progress < 95) setStatusIndex(4);
    else setStatusIndex(5);
  }, [progress]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          id="loading-container"
          className="fixed inset-0 bg-[#0d0704] z-[9999] flex flex-col justify-between p-8 md:p-16 select-none"
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%', 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Top Logo / Label */}
          <div className="flex justify-between items-center w-full">
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-8 h-8 rounded-full border border-[#d9a05b]/40 flex items-center justify-center">
                <span className="text-[#d9a05b] font-mono text-[10px] font-bold">TH</span>
              </div>
              <span className="text-stone-300 font-mono tracking-widest text-[11px]">DELHI / INDIA</span>
            </motion.div>
            <motion.div 
              className="text-[#d9a05b] font-mono text-[11px] tracking-widest"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              EST. 2021
            </motion.div>
          </div>

          {/* Center Brand Sequence */}
          <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
            {/* SVG Tree House Logo Drawing */}
            <motion.div
              className="mb-8 w-24 h-24"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#d9a05b]">
                {/* Outlined Tree Ring */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
                {/* Outlined Little House inside Tree */}
                <motion.path
                  d="M38 65 V52 L50 42 L62 52 V65 H38 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.4 }}
                />
                {/* Organic Tree branch lines rising above the house */}
                <motion.path
                  d="M50 42 V26 M50 34 L40 24 M50 30 L60 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.8 }}
                />
              </svg>
            </motion.div>

            {/* Cinematic Big Heading */}
            <h1 className="text-4xl md:text-7xl font-sans font-light tracking-tight text-[#fdfbf7] mb-4">
              Tree House <span className="font-serif italic text-[#d9a05b]">Cafe</span>
            </h1>

            {/* Sub Status */}
            <div className="h-6 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={statusIndex}
                  className="text-[11px] font-mono tracking-[0.25em] text-stone-400"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.25 }}
                >
                  {loadingStatuses[statusIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Progress Counter */}
          <div className="w-full flex flex-col gap-4">
            <div className="flex justify-between items-end">
              <div className="text-[10px] font-mono text-stone-500 tracking-wider">
                COFFEE ROASTERS // PATISSERIE
              </div>
              <div className="text-5xl md:text-8xl font-sans font-extralight text-[#d9a05b] tabular-nums tracking-tighter">
                {progress}%
              </div>
            </div>

            {/* Progress bar line */}
            <div className="w-full h-[1px] bg-stone-800 relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 h-full bg-[#d9a05b]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
