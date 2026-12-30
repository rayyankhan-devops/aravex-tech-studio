'use client';

import React from 'react';
import {
  CheckCircle2,
  ArrowUpRight,
  Clock,
  Info,
} from 'lucide-react';
import { InternshipTrack, InternshipType } from '@/data/internships';

interface InternshipCardProps {
  track: InternshipTrack;
  internshipType: InternshipType;
  onApply: (track: InternshipTrack, type: InternshipType) => void;
  onViewDetails: (track: InternshipTrack) => void;
}

export function InternshipCard({
  track,
  internshipType,
  onApply,
  onViewDetails,
}: InternshipCardProps) {
  const isPaid = internshipType === 'paid';

  return (
    <div className="h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-charcoal-900 border border-gray-200/90 dark:border-graphite/50 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-[0_8px_30px_-10px_rgba(16,185,129,0.12)] hover:border-emerald-500/50 dark:hover:border-emerald-500/40 transition-all duration-300 group">
      <div>
        {/* Category & Fee Pill */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-sans text-[11px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-md bg-gray-100 dark:bg-charcoal-800 text-gray-700 dark:text-slate-300 border border-gray-200/80 dark:border-graphite/40">
            {track.category}
          </span>
          <span
            className={`font-sans text-xs font-bold px-2.5 py-0.5 rounded-full border ${
              isPaid
                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                : 'bg-gray-100 dark:bg-charcoal-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-graphite/40'
            }`}
          >
            {isPaid ? 'Rs. 5,000 / mo' : 'Free • Merit'}
          </span>
        </div>

        {/* Track Title */}
        <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-2 leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {track.title}
        </h3>

        {/* Concise 2-Line Brief */}
        <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-4 font-normal">
          {track.tagline}
        </p>

        {/* Compact Highlights */}
        <div className="p-3 rounded-xl bg-gray-50/80 dark:bg-charcoal-950/70 border border-gray-200/70 dark:border-graphite/30 space-y-1.5 mb-4 text-xs text-gray-700 dark:text-slate-300">
          {isPaid ? (
            <>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Courses + 1-on-1 weekly mentorship</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Verified 3-month certificate</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Real PRs on live production repos</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Founder referral for top performers</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Card Action Row */}
      <div className="pt-3 border-t border-gray-100 dark:border-graphite/40 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-sans text-gray-500 dark:text-slate-400 font-semibold">
            <Clock className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>3 Mos</span>
          </span>
          <span className="text-gray-300 dark:text-graphite">&bull;</span>
          <button
            type="button"
            onClick={() => onViewDetails(track)}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onApply(track, internshipType)}
          className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all hover:scale-[1.02] shadow-sm cursor-pointer whitespace-nowrap ${
            isPaid
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
              : 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 hover:bg-black dark:hover:bg-warmWhite'
          }`}
        >
          <span>Apply</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
