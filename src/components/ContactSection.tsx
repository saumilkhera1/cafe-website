/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MessageSquare, Check, Sparkles, Send, HelpCircle, Users } from 'lucide-react';

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    purpose: 'Study Desk Reservation',
    guests: '1 Person',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock elegant dispatch sequence
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setFormData({
          name: '',
          email: '',
          purpose: 'Study Desk Reservation',
          guests: '1 Person',
          message: '',
        });
      }, 5000);
    }, 1500);
  };

  const purposes = [
    'Study Desk Reservation',
    'Creative Workspace Booking',
    'Catering or Party Inquiry',
    'General Feedback',
    'Other Inquiry',
  ];

  const guests = ['1 Person', '2 People', '3-4 People', '5+ Group Cabin'];

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-[#f5f1e9] dark:bg-[#0e0704] overflow-hidden"
    >
      {/* Backlight elements */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#d9a05b]/10 dark:bg-[#d9a05b]/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-20 select-none">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#d9a05b]/25 bg-[#d9a05b]/5 text-[#d9a05b] mb-4 shadow-sm"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Mail className="w-3.5 h-3.5" />
            <span className="font-mono text-[10px] tracking-widest uppercase font-bold">
              GET IN TOUCH
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-[#3d2314] dark:text-[#fdfbf7] mb-4">
            Reserve a <span className="font-serif italic text-[#d9a05b]">Study Corner</span>
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-sans text-sm md:text-base max-w-lg">
            Plan your next study marathon, group assignment, or catch-up by locking in your table or sending us a message.
          </p>
        </div>

        {/* Contact Form card */}
        <motion.div
          className="rounded-3xl bg-[#fdfbf7] dark:bg-[#120a06] border border-stone-200/50 dark:border-stone-900/50 p-8 md:p-12 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Subtle brand ribbon */}
          <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#3d2314] via-[#d9a05b] to-[#3d2314]" />

          <AnimatePresence mode="wait">
            {!submitSuccess ? (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Line 1: Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-stone-500 dark:text-stone-400">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priyesh Kumar"
                      className="w-full px-5 py-3.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fdfbf7] dark:bg-[#0c0704] text-stone-800 dark:text-stone-200 placeholder-stone-400 focus:outline-none focus:border-[#d9a05b] font-sans text-xs shadow-sm transition-all duration-300"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-stone-500 dark:text-stone-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. priyesh@gmail.com"
                      className="w-full px-5 py-3.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fdfbf7] dark:bg-[#0c0704] text-stone-800 dark:text-stone-200 placeholder-stone-400 focus:outline-none focus:border-[#d9a05b] font-sans text-xs shadow-sm transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Line 2: Purpose and Guests count */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-stone-500 dark:text-stone-400">
                      Purpose of Enquiry
                    </label>
                    <select
                      value={formData.purpose}
                      onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fdfbf7] dark:bg-[#0c0704] text-stone-800 dark:text-stone-200 focus:outline-none focus:border-[#d9a05b] font-sans text-xs shadow-sm transition-all duration-300"
                    >
                      {purposes.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-stone-500 dark:text-stone-400">
                      Party Size / Cabins
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fdfbf7] dark:bg-[#0c0704] text-stone-800 dark:text-stone-200 focus:outline-none focus:border-[#d9a05b] font-sans text-xs shadow-sm transition-all duration-300"
                    >
                      {guests.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Line 3: Custom Message */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-stone-500 dark:text-stone-400">
                    Additional details / Requests
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what time you want to arrive, any specific food/drink pre-orders, or any questions..."
                    className="w-full p-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fdfbf7] dark:bg-[#0c0704] text-stone-800 dark:text-stone-200 placeholder-stone-400 focus:outline-none focus:border-[#d9a05b] font-sans text-xs h-32 resize-none shadow-sm transition-all duration-300"
                  />
                </div>

                {/* Submit button trigger */}
                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-10 py-4 rounded-full font-sans font-bold text-xs uppercase tracking-wider bg-[#3d2314] hover:bg-[#d9a05b] text-[#fdfbf7] hover:text-[#0c0704] flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-[#fdfbf7] border-t-transparent rounded-full"
                        />
                        Dispatching Request...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Booking Request
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="contact-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 flex flex-col items-center justify-center text-center"
              >
                <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-6 animate-bounce">
                  <Check className="w-10 h-10 stroke-[2.5]" />
                </div>
                
                <h3 className="text-2xl font-sans font-bold text-[#3d2314] dark:text-[#fdfbf7] mb-2">
                  Booking Request Received!
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm leading-relaxed mb-6">
                  Awesome, <strong className="text-stone-800 dark:text-stone-200">{formData.name}</strong>! Your {formData.purpose} request for <strong className="text-stone-800 dark:text-stone-200">{formData.guests}</strong> has been logged. Our host will email you shortly at <strong className="text-[#d9a05b]">{formData.email}</strong> to confirm.
                </p>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 dark:bg-stone-950 text-stone-500 text-[10px] font-mono uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#d9a05b]" />
                  See you at the Tree House!
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

export default memo(ContactSection);
