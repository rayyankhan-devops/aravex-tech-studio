'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  BrainCircuit,
  GraduationCap,
  CheckCircle2,
  Cpu,
  Code2,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';
import { BRAND_ASSETS, COMPANY_INFO } from '@/lib/brand';
import { GithubIcon, LinkedinIcon } from '@/components/common/SocialIcons';

const PILLARS = [
  {
    id: 'systems',
    num: '01',
    title: 'Resilient Systems',
    tag: 'PRODUCTION SOFTWARE',
    icon: ShieldCheck,
    summary: 'Offline-ready POS, multi-branch MIS, and cloud platforms built for 99.98% uptime.',
    highlights: ['Offline-first local sync', '99.98% cloud reliability', '100% code ownership'],
    metricLabel: 'Uptime SLA',
    metricValue: '99.98%',
    href: '/products',
    cta: 'View Products',
  },
  {
    id: 'ai',
    num: '02',
    title: 'AI & Automation',
    tag: 'INTELLIGENT WORKFLOWS',
    icon: BrainCircuit,
    summary: 'Autonomous agents, RAG search, and WhatsApp bots wired into your real data.',
    highlights: ['Validated tool-calling', 'Vector document search', 'Zero manual bottlenecks'],
    metricLabel: 'Query Latency',
    metricValue: '<45ms',
    href: '/services/ai-agents',
    cta: 'Explore AI',
  },
  {
    id: 'education',
    num: '03',
    title: 'Tech Education',
    tag: 'COHORTS & INTERNSHIPS',
    icon: GraduationCap,
    summary: 'Hands-on 1-month courses and 3-month mentored internships on real codebases.',
    highlights: ['9 practical courses', '13 internship tracks', 'Direct mentor reviews'],
    metricLabel: 'Active Tracks',
    metricValue: '22',
    href: '/training',
    cta: 'Browse Courses',
  },
] as const;

const FOUNDER_META: Record<
  string,
  {
    initials: string;
    avatarGradient: string;
    accentBorder: string;
    icon: React.ElementType;
    tagColor: string;
    skills: string[];
    shortBio: string;
    highlights: string[];
  }
> = {
  'Muhammad Rayyan': {
    initials: 'MR',
    avatarGradient: 'from-emerald-500 via-teal-600 to-emerald-800',
    accentBorder: 'border-t-emerald-500',
    icon: Cpu,
    tagColor: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    skills: ['Distributed Systems', 'POS Hardware', 'Cloud & DevSecOps'],
    shortBio: 'Architects offline-first POS engines and multi-region cloud infrastructure.',
    highlights: [
      'Engineered offline POS syncing thousands of daily sales',
      'Leads multi-region cloud & zero-downtime delivery',
    ],
  },
  'Muhammad Uzair': {
    initials: 'MU',
    avatarGradient: 'from-amber-500 via-orange-600 to-amber-700',
    accentBorder: 'border-t-amber-500',
    icon: Code2,
    tagColor: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    skills: ['Full-Stack Next.js', 'Desktop Apps', 'Enterprise MIS'],
    shortBio: 'Ex-Amazon Technical Head directing web, mobile, and desktop product engineering.',
    highlights: [
      'Brings Big Tech engineering rigor to client software',
      'Directs end-to-end product execution across platforms',
    ],
  },
};

export function AboutInteractive() {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [expandedFounder, setExpandedFounder] = useState<string | null>(null);

  const activePillar = PILLARS[activePillarIdx];
  const ActiveIcon = activePillar.icon;

  return (
    <>
      {/* Interactive Mission & Studio Showcase */}
      <section className="py-10 sm:py-14 border-b border-gray-200 dark:border-graphite/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Interactive Pillar Tabs + Concise Details */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div>
                <span className="font-sans text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold block mb-1.5">
                  WHAT WE DO
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-950 dark:text-white leading-tight">
                  Engineered for Real Impact.
                </h2>
                <p className="text-sm text-gray-600 dark:text-slate-300 mt-2">
                  Select a focus area to explore how ARAVEX builds and ships.
                </p>
              </div>

              {/* Interactive Pill Selector */}
              <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/50 shadow-xs">
                {PILLARS.map((pillar, idx) => {
                  const isActive = activePillarIdx === idx;
                  const PIcon = pillar.icon;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillarIdx(idx)}
                      className={`px-1.5 sm:px-3 py-2.5 rounded-xl text-[11px] sm:text-xs leading-tight text-center font-bold transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'text-gray-600 dark:text-slate-300 hover:text-gray-950 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-charcoal-800'
                      }`}
                    >
                      <PIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{pillar.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Active Pillar Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/50 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <ActiveIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold block">
                          {activePillar.num} • {activePillar.tag}
                        </span>
                        <h3 className="text-lg font-bold text-gray-950 dark:text-white">
                          {activePillar.title}
                        </h3>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono uppercase text-gray-400 block">
                        {activePillar.metricLabel}
                      </span>
                      <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 font-mono">
                        {activePillar.metricValue}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                    {activePillar.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {activePillar.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-charcoal-850 text-xs font-medium text-gray-800 dark:text-slate-200 border border-gray-200/80 dark:border-graphite/40"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-gray-100 dark:border-graphite/40 flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-500 dark:text-slate-400">
                      Direct Engineer Access • 100% Client IP
                    </span>
                    <Link
                      href={activePillar.href}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>{activePillar.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: what the company builds, in one picture */}
            <figure className="lg:col-span-6">
              <div className="relative aspect-[3/2] rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-200 dark:border-graphite/50 shadow-2xl bg-charcoal-900">
                <Image
                  src={BRAND_ASSETS.generated.aboutStudio}
                  alt="An ARAVEX TECH STUDIO desk: a sales dashboard, website code on a laptop, a WhatsApp assistant on a phone, and a point-of-sale terminal with a receipt printer"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-gray-600 dark:text-slate-300">
                What we build: websites, business dashboards, WhatsApp assistants and point-of-sale systems.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Studio Founders (Interactive Cards, 2 Founders) */}
      <section className="py-10 sm:py-14 border-b border-gray-200 dark:border-graphite/40 bg-white dark:bg-charcoal-900/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="font-sans text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold block mb-1.5">
              LEADERSHIP
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-950 dark:text-white">
              Meet the Founders
            </h2>
            <p className="text-sm text-gray-600 dark:text-slate-300 mt-2">
              Work directly with the engineers building your software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {COMPANY_INFO.founders.map((founder) => {
              const meta = FOUNDER_META[founder.name];
              if (!meta) return null;
              const FounderIcon = meta.icon;
              const hasFormer = 'formerCompany' in founder && founder.formerCompany;
              const isExpanded = expandedFounder === founder.name;

              return (
                <motion.div
                  key={founder.name}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className={`flex flex-col justify-between rounded-3xl bg-[#FBFBFA] dark:bg-charcoal-900 border border-gray-200/90 dark:border-graphite/50 border-t-4 ${meta.accentBorder} p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="relative">
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${meta.avatarGradient} flex items-center justify-center text-white font-black text-lg shadow-md`}
                        >
                          {meta.initials}
                        </div>
                        <div className="absolute -bottom-1 -right-1 p-1 rounded-lg bg-white dark:bg-charcoal-800 border border-gray-200 dark:border-graphite/60 text-gray-800 dark:text-slate-200 shadow-xs">
                          <FounderIcon className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        {hasFormer && (
                          <span className="font-sans text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 font-bold border border-amber-500/30 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                            <span>Ex-Amazon Technical Head</span>
                          </span>
                        )}
                        <span className="font-sans text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-charcoal-800 text-gray-700 dark:text-slate-300 font-bold border border-gray-200 dark:border-graphite/40">
                          Co-Founder
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-gray-950 dark:text-white mb-0.5">
                      {founder.name}
                    </h3>
                    <span className="text-xs font-sans font-bold text-emerald-600 dark:text-emerald-400 block mb-3 uppercase tracking-wider">
                      {founder.role.replace('Co-Founder & ', '')}
                    </span>

                    <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 leading-relaxed mb-4">
                      {meta.shortBio}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {meta.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`font-sans text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${meta.tagColor}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="p-3 rounded-xl bg-gray-100/80 dark:bg-charcoal-950/70 border border-gray-200/70 dark:border-graphite/30 space-y-2 mb-4 text-xs text-gray-700 dark:text-slate-300">
                            {meta.highlights.map((win, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{win}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-4 border-t border-gray-200/80 dark:border-graphite/40 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setExpandedFounder(isExpanded ? null : founder.name)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isExpanded ? 'Hide Highlights' : 'Key Impact'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={founder.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white dark:bg-charcoal-800 border border-gray-200 dark:border-graphite/40 text-gray-700 dark:text-slate-300 hover:text-black dark:hover:text-white transition-all"
                        aria-label={`${founder.name} GitHub`}
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                      <a
                        href={founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white dark:bg-charcoal-800 border border-gray-200 dark:border-graphite/40 text-gray-700 dark:text-slate-300 hover:text-black dark:hover:text-white transition-all"
                        aria-label={`${founder.name} LinkedIn`}
                      >
                        <LinkedinIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
