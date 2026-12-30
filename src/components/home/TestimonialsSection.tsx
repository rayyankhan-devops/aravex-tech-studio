'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  CheckCircle2,
  MapPin,
  ArrowLeft,
  ArrowRight,
  Quote,
  TrendingUp,
} from 'lucide-react';
import { TESTIMONIALS_DATA } from '@/data/testimonials';

function getInitials(name: string) {
  return name
    .replace(/^Dr\.\s+/i, '')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = TESTIMONIALS_DATA.length;
  const activeTestimonial = TESTIMONIALS_DATA[activeIndex];

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const selectTestimonial = (idx: number) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 24 : -24,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 320, damping: 32 },
        opacity: { duration: 0.22 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -24 : 24,
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 320, damping: 32 },
        opacity: { duration: 0.16 },
      },
    }),
  };

  return (
    <section
      id="testimonials"
      className="relative py-12 sm:py-16 bg-[#F7F7F5] dark:bg-charcoal-950 text-charcoal-900 dark:text-warmWhite overflow-hidden border-b border-gray-200 dark:border-graphite/40 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-sans text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold">
                CLIENT TESTIMONIALS
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-950 dark:text-white uppercase leading-[1.08]">
              Trusted by Builders.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-end">
            <span className="font-mono text-xs font-bold text-gray-500 dark:text-slate-400 mr-1">
              <span className="text-emerald-600 dark:text-emerald-400 font-black">
                0{activeIndex + 1}
              </span>{' '}
              / 0{total}
            </span>

            <button
              type="button"
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/60 text-gray-800 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all shadow-xs flex items-center justify-center cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full bg-charcoal-950 text-white dark:bg-white dark:text-charcoal-950 hover:bg-emerald-600 dark:hover:bg-emerald-400 dark:hover:text-black transition-all shadow-md flex items-center justify-center cursor-pointer active:scale-95"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Unified Editorial Spotlight Card */}
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={activeTestimonial.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="rounded-3xl bg-white dark:bg-charcoal-900 border border-gray-200/90 dark:border-graphite/60 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left 8 Cols: Quote + Client Profile */}
            <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-[11px] font-sans font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{activeTestimonial.clientType}</span>
                </span>
              </div>

              <div className="relative">
                <Quote className="w-7 h-7 text-emerald-500/25 mb-2" />
                <p className="text-base sm:text-xl lg:text-2xl font-semibold text-gray-950 dark:text-white leading-relaxed tracking-tight">
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 border-t border-gray-100 dark:border-graphite/40 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${activeTestimonial.avatarBg} text-white font-black text-sm flex items-center justify-center shadow-md shrink-0`}
                  >
                    {getInitials(activeTestimonial.name)}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-gray-950 dark:text-white">
                      {activeTestimonial.name}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-slate-300">
                      {activeTestimonial.role},{' '}
                      <strong className="text-gray-900 dark:text-white">{activeTestimonial.company}</strong>
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-500 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{activeTestimonial.location}</span>
                </span>
              </div>
            </div>

            {/* Right 4 Cols: Contrasting Outcome Panel */}
            <div className="lg:col-span-4 bg-charcoal-950 text-white p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-graphite/60 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Measured Impact</span>
                </div>
                <p className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {activeTestimonial.highlightMetric}
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                  Delivered Platform
                </span>
                <span className="text-sm font-bold text-emerald-300 block">
                  {activeTestimonial.projectTag}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Interactive Client Switcher Pills */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {TESTIMONIALS_DATA.map((t, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTestimonial(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white dark:bg-charcoal-900 text-gray-600 dark:text-slate-300 border-gray-200 dark:border-graphite/50 hover:border-emerald-500/50'
                }`}
              >
                {t.company}
              </button>
            );
          })}
        </div>

        {/* Sleek Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-7 border-t border-gray-200 dark:border-graphite/50">
          {[
            { value: '4.98 / 5', label: 'Client Rating', accent: 'text-gray-950 dark:text-white' },
            { value: '100%', label: 'On-Time Delivery', accent: 'text-emerald-600 dark:text-emerald-400' },
            { value: '14+', label: 'Live Deployments', accent: 'text-gray-950 dark:text-white' },
            { value: '0s', label: 'Offline Downtime', accent: 'text-teal-600 dark:text-teal-400' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-3.5 rounded-2xl bg-white/80 dark:bg-charcoal-900/60 border border-gray-200/80 dark:border-graphite/40 text-center"
            >
              <span className={`text-xl sm:text-2xl font-black block ${stat.accent}`}>
                {stat.value}
              </span>
              <span className="text-[11px] text-gray-500 dark:text-slate-400 font-sans uppercase tracking-wider font-semibold mt-0.5 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
