'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Globe,
  BrainCircuit,
  Cloud,
  Smartphone,
  Monitor,
  Workflow,
  Plus,
  Minus,
  CheckCircle2,
} from 'lucide-react';

interface CoreCapability {
  id: string;
  num: string;
  title: string;
  category: string;
  icon: React.ElementType;
  iconGradient: string;
  categoryColor: string;
  shortDesc: string;
  fullDesc: string;
  technologies: string[];
  deliverables: string[];
  slug: string;
}

const CORE_CAPABILITIES: CoreCapability[] = [
  {
    id: 'web-dev',
    num: '01',
    title: 'Web Systems & Distributed SaaS',
    category: 'ENGINEERING',
    icon: Globe,
    iconGradient: 'from-sky-500 to-blue-600 shadow-blue-500/25',
    categoryColor: 'text-sky-600 dark:text-sky-400',
    shortDesc: 'Fast web apps, portals, and scalable SaaS.',
    fullDesc: 'High-speed Next.js web apps and multi-tenant SaaS built for scale.',
    technologies: ['Next.js 15', 'React 19', 'TypeScript'],
    deliverables: ['App Router architecture', 'Zero-downtime CI/CD', '95+ Lighthouse speed'],
    slug: 'web-development',
  },
  {
    id: 'ai-agents',
    num: '02',
    title: 'Autonomous AI Agents & RAG',
    category: 'ARTIFICIAL INTELLIGENCE',
    icon: BrainCircuit,
    iconGradient: 'from-violet-500 to-fuchsia-600 shadow-violet-500/25',
    categoryColor: 'text-violet-600 dark:text-violet-400',
    shortDesc: 'Multi-agent workflows and smart RAG search.',
    fullDesc: 'Reliable AI agents integrated with your data, APIs, and strict guardrails.',
    technologies: ['LangChain', 'FastAPI', 'VectorDB'],
    deliverables: ['Autonomous agent flows', 'Enterprise RAG search', 'Validated tool calls'],
    slug: 'ai-agents',
  },
  {
    id: 'cloud-devops',
    num: '03',
    title: 'Cloud Infrastructure & DevSecOps',
    category: 'INFRASTRUCTURE',
    icon: Cloud,
    iconGradient: 'from-cyan-500 to-teal-600 shadow-cyan-500/25',
    categoryColor: 'text-cyan-600 dark:text-cyan-400',
    shortDesc: 'Zero-downtime AWS cloud and security.',
    fullDesc: 'Scalable AWS/GCP infrastructure with automated security and Terraform IaC.',
    technologies: ['AWS', 'Terraform', 'Docker'],
    deliverables: ['Terraform cloud setup', 'Automated CVE scans', 'Multi-AZ auto-scaling'],
    slug: 'cloud-engineering',
  },
  {
    id: 'mobile-app',
    num: '04',
    title: 'Cross-Platform Mobile Engineering',
    category: 'MOBILE',
    icon: Smartphone,
    iconGradient: 'from-amber-500 to-orange-600 shadow-amber-500/25',
    categoryColor: 'text-amber-600 dark:text-amber-400',
    shortDesc: 'Smooth iOS & Android apps in Flutter.',
    fullDesc: '60fps iOS and Android apps with offline sync and App Store deployment.',
    technologies: ['Flutter', 'React Native', 'SQLite'],
    deliverables: ['iOS & Android builds', 'Offline data sync', 'Push notifications'],
    slug: 'mobile-app-development',
  },
  {
    id: 'desktop-pos',
    num: '05',
    title: 'Custom Desktop & POS Hardware Sync',
    category: 'HARDWARE & SYSTEMS',
    icon: Monitor,
    iconGradient: 'from-emerald-500 to-green-600 shadow-emerald-500/25',
    categoryColor: 'text-emerald-600 dark:text-emerald-400',
    shortDesc: 'Offline desktop software and POS hardware.',
    fullDesc: 'Offline-first desktop POS connected to thermal printers and scanners.',
    technologies: ['Electron', 'SQLite', 'ESC/POS'],
    deliverables: ['Offline counter runtime', 'Thermal & barcode sync', 'Multi-branch ledger'],
    slug: 'custom-desktop-software',
  },
  {
    id: 'automation',
    num: '06',
    title: 'Business Process & Workflow Automation',
    category: 'AUTOMATION',
    icon: Workflow,
    iconGradient: 'from-rose-500 to-pink-600 shadow-rose-500/25',
    categoryColor: 'text-rose-600 dark:text-rose-400',
    shortDesc: 'Automated ERP, WhatsApp, and billing sync.',
    fullDesc: 'Event-driven pipelines connecting WhatsApp, ERP, and payment systems.',
    technologies: ['Python', 'WhatsApp API', 'Webhooks'],
    deliverables: ['Webhook automation', 'Auto-invoicing bots', 'Real-time alerts'],
    slug: 'business-process-automation',
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const handlePointerEnter = (idx: number, e: React.PointerEvent) => {
    // Only expand on hover if pointer is a physical desktop mouse
    if (e.pointerType === 'mouse') {
      setActiveIndex(idx);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    // Only collapse on pointer leave if pointer is a physical desktop mouse
    if (e.pointerType === 'mouse') {
      setActiveIndex(-1);
    }
  };

  const handleToggle = (idx: number, e: React.MouseEvent) => {
    // Hovering already opened it, so a mouse click must not close it again
    if ((e.nativeEvent as PointerEvent).pointerType === 'mouse') {
      setActiveIndex(idx);
      return;
    }
    setActiveIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="services"
      className="relative py-10 sm:py-14 bg-[#F7F7F5] dark:bg-charcoal-950 text-charcoal-900 dark:text-warmWhite overflow-hidden border-b border-gray-200 dark:border-graphite/40 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Theodore-Inspired Minimalist Eyebrow with Multi-Color Bar Glyphs */}
        <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
          <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
            <span className="w-1.5 h-3.5 rounded-[2px] bg-[#D45361]" />
            <span className="w-1 h-3.5 rounded-[2px] bg-[#EA7047]" />
            <span className="w-1 h-3.5 rounded-[2px] bg-[#ECEB54]" />
            <span className="w-1 h-3.5 rounded-[2px] bg-[#5CB554]" />
            <span className="w-1 h-3.5 rounded-[2px] bg-[#4D66EC]" />
          </div>
          <span className="font-sans text-xs uppercase tracking-wider text-slate-800 dark:text-slate-200 font-bold">
            CORE CAPABILITIES
          </span>
        </div>

        {/* Theodore 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Fixed / Sticky Editorial Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col justify-between gap-5 sm:gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black tracking-tight text-gray-950 dark:text-white uppercase leading-[1.08] mb-3 sm:mb-4">
                Software Engineering &amp; AI Practice.
              </h2>
              <p className="text-sm sm:text-base text-gray-700 dark:text-slate-300 leading-relaxed font-normal mb-4 sm:mb-6">
                We engineer custom software, autonomous AI systems, and cloud architecture built to perform under real-world load.
              </p>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-graphite/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-charcoal-950 text-white dark:bg-white dark:text-charcoal-950 font-sans text-xs uppercase tracking-wider font-bold hover:bg-emerald-600 dark:hover:bg-emerald-400 dark:hover:text-black transition-all shadow-md hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore All 12 Capabilities</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <span className="font-sans text-xs font-semibold text-gray-500 dark:text-slate-400">
                06 Core Disciplines
              </span>
            </div>
          </div>

          {/* Right Column: Theodore-Style Clean Interactive Stacked Panels */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-gray-200 dark:divide-graphite/60 border-t border-b border-gray-200 dark:border-graphite/60">
            {CORE_CAPABILITIES.map((cap, idx) => {
              const isActive = activeIndex === idx;
              const IconComponent = cap.icon;

              return (
                <div
                  key={cap.id}
                  onPointerEnter={(e) => handlePointerEnter(idx, e)}
                  onPointerLeave={handlePointerLeave}
                  className={`group transition-all duration-300 ${
                    isActive
                      ? 'bg-white/95 dark:bg-charcoal-900 shadow-md ring-1 ring-emerald-500/20'
                      : 'hover:bg-white/40 dark:hover:bg-charcoal-900/30'
                  }`}
                >
                  {/* Header Row: Number + Icon + Title + Toggle Button */}
                  <button
                    type="button"
                    onClick={(e) => handleToggle(idx, e)}
                    className="w-full text-left py-4 sm:py-5 px-4 sm:px-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none touch-manipulation select-none"
                    aria-expanded={isActive}
                  >
                    <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`font-mono text-xs sm:text-sm font-bold transition-colors shrink-0 ${
                          isActive
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-gray-400 dark:text-slate-500 group-hover:text-emerald-500'
                        }`}
                      >
                        {cap.num}
                      </span>
                      <div className="min-w-0">
                        <span className={`block font-sans text-[11px] uppercase tracking-wider font-bold mb-1 ${cap.categoryColor}`}>
                          {cap.category}
                        </span>
                        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
                          <div
                            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br ${cap.iconGradient} text-white flex items-center justify-center shrink-0 shadow-md transition-transform duration-300 group-hover:scale-110`}
                          >
                            <IconComponent className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                          </div>
                          <h3
                            className={`text-lg sm:text-2xl font-bold transition-colors leading-tight ${
                              isActive
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-gray-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                            }`}
                          >
                            {cap.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                          isActive
                            ? 'border-emerald-500 bg-emerald-500 text-white shadow-xs'
                            : 'border-gray-300 dark:border-graphite text-gray-600 dark:text-slate-300 group-hover:border-emerald-500 group-hover:text-emerald-500'
                        }`}
                      >
                        {isActive ? (
                          <Minus className="w-4 h-4 text-white" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Smooth Animated Accordion Panel */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-5 pt-3 flex flex-col gap-3.5 border-t border-gray-100 dark:border-graphite/30">
                          <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed font-normal">
                            {cap.fullDesc}
                          </p>

                          <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                            {cap.deliverables.map((del) => (
                              <div
                                key={del}
                                className="flex items-center gap-1.5 text-xs text-gray-800 dark:text-slate-200"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                <span>{del}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
