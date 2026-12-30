'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  GraduationCap,
  ArrowUpRight,
  Briefcase,
  Terminal,
  ShieldCheck,
  Award,
  BookOpen,
  Users2,
  X,
  CheckCircle2,
} from 'lucide-react';
import { INTERNSHIP_TRACKS, InternshipTrack, InternshipType } from '@/data/internships';
import { InternshipCard } from '@/components/internships/InternshipCard';
import { PaidInternshipModal } from '@/components/forms/PaidInternshipModal';
import { UnpaidInternshipModal } from '@/components/forms/UnpaidInternshipModal';
import { COMPANY_INFO } from '@/lib/brand';
import { WhatsAppIcon } from '@/components/common/SocialIcons';

type CategoryFilter = 'All' | 'Tech' | 'Design' | 'Marketing' | 'Ops';

export default function InternshipsPage() {
  const [activeType, setActiveType] = useState<InternshipType>('paid');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const [paidModalTrack, setPaidModalTrack] = useState<InternshipTrack | null>(null);
  const [unpaidModalTrack, setUnpaidModalTrack] = useState<InternshipTrack | null>(null);
  const [detailsTrack, setDetailsTrack] = useState<InternshipTrack | null>(null);

  const categories: CategoryFilter[] = [
    'All',
    'Tech',
    'Design',
    'Marketing',
    'Ops',
  ];

  const filteredTracks =
    selectedCategory === 'All'
      ? INTERNSHIP_TRACKS
      : INTERNSHIP_TRACKS.filter((t) => t.category === selectedCategory);

  const handleApply = (track: InternshipTrack, type: InternshipType) => {
    if (type === 'paid') {
      setPaidModalTrack(track);
    } else {
      setUnpaidModalTrack(track);
    }
  };

  const pathwayHighlights =
    activeType === 'paid'
      ? [
          { icon: GraduationCap, color: 'text-emerald-500', title: 'Real Projects', desc: 'Build production apps with guidance' },
          { icon: BookOpen, color: 'text-blue-500', title: 'Full Courses', desc: 'Access all Aravex training tracks' },
          { icon: Users2, color: 'text-purple-500', title: '1-on-1 Mentorship', desc: 'Weekly code reviews & feedback' },
          { icon: Award, color: 'text-amber-500', title: 'Verified Certificate', desc: 'Official 3-month credential' },
        ]
      : [
          { icon: Terminal, color: 'text-emerald-500', title: 'Live Codebases', desc: 'Ship PRs on active studio repos' },
          { icon: Layers, color: 'text-blue-500', title: 'Git & CI/CD', desc: 'Real team branching & reviews' },
          { icon: Award, color: 'text-amber-500', title: 'Founder Referral', desc: 'Recommendation for top interns' },
          { icon: ShieldCheck, color: 'text-purple-500', title: '100% Free', desc: 'Merit-based portfolio admission' },
        ];

  return (
    <main className="min-h-screen bg-[#F7F7F5] dark:bg-charcoal-950 text-charcoal-900 dark:text-warmWhite transition-colors duration-300">
      {/* Unified Clean Hero with Single Attractive Image */}
      <section className="pt-16 sm:pt-20 pb-8 sm:pb-12 border-b border-gray-200 dark:border-graphite/40 bg-white dark:bg-charcoal-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Concise Heading & Key Stats */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-sans text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>COHORT 2026 OPEN</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 dark:text-white tracking-tight leading-[1.08]">
                Hands-On Tech{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400">
                  Internships.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Choose our mentored <strong>Paid Track</strong> or free <strong>Merit Track</strong>—100% remote, 3 months.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-gray-200/80 dark:border-graphite/40 text-xs sm:text-sm font-semibold text-gray-700 dark:text-slate-200">
                <span><strong className="text-emerald-600 dark:text-emerald-400">13</strong> Tracks</span>
                <span className="text-gray-300 dark:text-graphite">&bull;</span>
                <span><strong className="text-gray-950 dark:text-white">3 Months</strong> Duration</span>
                <span className="text-gray-300 dark:text-graphite">&bull;</span>
                <span><strong className="text-gray-950 dark:text-white">100%</strong> Remote</span>
              </div>
            </div>

            {/* Right: Single Attractive Colorful Image */}
            <div className="lg:col-span-6 relative h-60 sm:h-72 lg:h-80 rounded-3xl overflow-hidden border border-gray-200 dark:border-graphite/60 shadow-xl bg-charcoal-900">
              <Image
                src="/images/internships/internship-hero.jpg"
                alt="Developers and designers collaborating during an internship sprint"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs font-sans">
                <span className="px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white font-semibold">
                  ARAVEX Talent Accelerator
                </span>
                <span className="px-3 py-1.5 rounded-full bg-emerald-600/90 backdrop-blur-md text-white font-bold">
                  Paid &amp; Merit Tracks
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pathway Selector & Track Directory */}
      <section className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Segmented Pathway Toggle */}
          <div className="mb-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white mb-4">
              Select Your Pathway
            </h2>

            <div className="inline-flex flex-row flex-nowrap items-center p-1 sm:p-1.5 rounded-2xl bg-gray-200/80 dark:bg-charcoal-900 border border-gray-300/80 dark:border-graphite/50 max-w-xl w-full shadow-inner">
              <button
                type="button"
                onClick={() => setActiveType('paid')}
                className={`flex-1 py-2.5 sm:py-3 px-2 sm:px-5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap ${
                  activeType === 'paid'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                    : 'text-gray-700 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Paid Internship</span>
                <span
                  className={`text-[10px] sm:text-[11px] font-sans px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${
                    activeType === 'paid'
                      ? 'bg-black/25 text-white'
                      : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  Rs. 5,000/mo
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveType('unpaid')}
                className={`flex-1 py-2.5 sm:py-3 px-2 sm:px-5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap ${
                  activeType === 'unpaid'
                    ? 'bg-charcoal-950 text-white dark:bg-white dark:text-charcoal-950 shadow-lg'
                    : 'text-gray-700 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
              >
                <Briefcase className="w-4 h-4 shrink-0" />
                <span>Unpaid Internship</span>
                <span className="text-[10px] sm:text-[11px] font-sans px-2 py-0.5 rounded-full font-bold bg-gray-200 dark:bg-charcoal-800 text-gray-900 dark:text-white whitespace-nowrap">
                  Free
                </span>
              </button>
            </div>
          </div>

          {/* Clean 4-Card Pathway Highlights */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeType}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10"
            >
              {pathwayHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/50 shadow-xs flex items-start gap-3"
                  >
                    <div className="p-2 rounded-xl bg-gray-50 dark:bg-charcoal-850 border border-gray-200/80 dark:border-graphite/40 shrink-0">
                      <Icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-gray-950 dark:text-white leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-gray-600 dark:text-slate-300 mt-0.5 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Category Filter Pills */}
          <div className="mb-8">
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1 scroll-smooth">
              {categories.map((cat) => {
                const count =
                  cat === 'All'
                    ? INTERNSHIP_TRACKS.length
                    : INTERNSHIP_TRACKS.filter((t) => t.category === cat).length;
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shadow-xs ${
                      isActive
                        ? 'bg-charcoal-950 text-white dark:bg-white dark:text-charcoal-950 font-bold shadow-md'
                        : 'bg-white dark:bg-charcoal-900 text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-graphite/60 hover:border-gray-400 dark:hover:border-slate-400'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-sans font-bold ${
                        isActive
                          ? 'bg-white/20 text-white dark:bg-black/15 dark:text-black'
                          : 'bg-gray-100 dark:bg-charcoal-800 text-gray-600 dark:text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tracks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {filteredTracks.map((track, idx) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.04, duration: 0.25 }}
                className="h-full flex flex-col"
              >
                <InternshipCard
                  track={track}
                  internshipType={activeType}
                  onApply={handleApply}
                  onViewDetails={setDetailsTrack}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions Desk CTA */}
      <section className="py-8 sm:py-12 border-t border-gray-200 dark:border-graphite/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 rounded-3xl bg-charcoal-900 text-white border border-graphite/50 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="max-w-xl">
              <span className="font-sans text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 mb-3 inline-block">
                NEED GUIDANCE?
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Questions about Paid or Merit tracks?
              </h2>
              <p className="text-slate-300 text-sm mt-2">
                Message our admissions team directly on WhatsApp for quick help.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
              <a
                href={COMPANY_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm shadow-lg transition-all whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>WhatsApp Desk</span>
              </a>

              <Link
                href="/training"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-charcoal-950 hover:bg-warmWhite font-semibold text-sm shadow-lg transition-all whitespace-nowrap"
              >
                <span>View Courses</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PaidInternshipModal
        isOpen={Boolean(paidModalTrack)}
        onClose={() => setPaidModalTrack(null)}
        track={paidModalTrack}
      />

      <UnpaidInternshipModal
        isOpen={Boolean(unpaidModalTrack)}
        onClose={() => setUnpaidModalTrack(null)}
        track={unpaidModalTrack}
      />

      {/* Non-Disruptive Track Details Modal */}
      <AnimatePresence>
        {detailsTrack && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/60 p-6 sm:p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-graphite/40">
                <div>
                  <span className="text-[11px] font-sans uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400">
                    {detailsTrack.category} &bull; 3 Months &bull; Remote
                  </span>
                  <h3 className="text-xl font-black text-gray-950 dark:text-white mt-1">
                    {detailsTrack.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailsTrack(null)}
                  aria-label="Close track details"
                  className="p-2 rounded-full bg-gray-100 dark:bg-charcoal-800 text-gray-600 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-5 space-y-4">
                <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                  {detailsTrack.tagline}
                </p>

                <div>
                  <span className="text-xs font-sans font-bold uppercase tracking-wider text-gray-900 dark:text-white block mb-2">
                    Key Responsibilities
                  </span>
                  <ul className="space-y-2">
                    {detailsTrack.responsibilities.slice(0, 3).map((resp, i) => (
                      <li key={i} className="text-xs sm:text-sm text-gray-700 dark:text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-xs font-sans font-bold uppercase tracking-wider text-gray-900 dark:text-white block mb-2">
                    Tools &amp; Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {detailsTrack.toolsAndStack.slice(0, 5).map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-100 dark:bg-charcoal-800 text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-graphite/40"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-graphite/40 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-gray-500 dark:text-slate-400">
                  {activeType === 'paid' ? 'Rs. 5,000 / mo (Paid Track)' : 'Free (Merit Track)'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const selected = detailsTrack;
                    setDetailsTrack(null);
                    handleApply(selected, activeType);
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white inline-flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
