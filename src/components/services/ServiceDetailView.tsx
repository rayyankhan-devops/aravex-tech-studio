'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Smartphone,
  Monitor,
  BrainCircuit,
  MessageSquareCode,
  PhoneCall,
  Cloud,
  ShieldCheck,
  Palette,
  Share2,
  Search,
  Workflow,
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Lock,
  Sparkles,
  ChevronDown,
  Layers,
} from 'lucide-react';
import { ServiceItem } from '@/types';
import { BRAND_ASSETS, COMPANY_INFO } from '@/lib/brand';
import { WhatsAppIcon } from '@/components/common/SocialIcons';
import { FinalCTA } from '@/components/home/FinalCTA';

interface ServiceDetailViewProps {
  service: ServiceItem;
  relatedServices: ServiceItem[];
}

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Monitor,
  BrainCircuit,
  MessageSquareCode,
  PhoneCall,
  Cloud,
  ShieldCheck,
  Palette,
  Share2,
  Search,
  Workflow,
};

export function ServiceDetailView({ service, relatedServices }: ServiceDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'deliverables' | 'approach'>('deliverables');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const ServiceIcon = ICON_MAP[service.iconName] || Globe;

  const getServiceBanner = (slug: string) => {
    switch (slug) {
      case 'web-development':
        return BRAND_ASSETS.generated.serviceWebDev;
      case 'mobile-app-development':
        return BRAND_ASSETS.generated.serviceMobileApp;
      case 'custom-desktop-software':
        return BRAND_ASSETS.generated.serviceDesktop;
      case 'ai-agents':
        return BRAND_ASSETS.generated.serviceAiAgents;
      case 'ai-chatbots':
        return BRAND_ASSETS.generated.serviceAiChatbots;
      case 'whatsapp-automation':
        return BRAND_ASSETS.generated.serviceWhatsapp;
      case 'cloud-engineering':
        return BRAND_ASSETS.generated.serviceCloudAws;
      case 'devops-devsecops':
        return BRAND_ASSETS.generated.cicdPipeline;
      case 'ui-ux-design':
        return BRAND_ASSETS.generated.serviceUiux;
      case 'social-media-management':
        return BRAND_ASSETS.generated.serviceSocial;
      case 'seo-geo':
        return BRAND_ASSETS.generated.serviceSeoGeo;
      case 'business-process-automation':
        return BRAND_ASSETS.generated.serviceAutomation;
      default:
        return BRAND_ASSETS.generated.serviceSoftware;
    }
  };

  const whatsappInquiryUrl = `${COMPANY_INFO.socials.whatsapp.split('?')[0]}?text=${encodeURIComponent(
    `Hello Aravex Tech Studio, I'd like to discuss ${service.title}.`
  )}`;

  return (
    <div className="w-full">
      {/* Top Breadcrumb */}
      <div className="pt-16 sm:pt-18 pb-3 border-b border-gray-200 dark:border-graphite/40 bg-white/85 dark:bg-charcoal-900/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-400 font-sans">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Services</span>
            </Link>
            <span className="text-gray-300 dark:text-graphite">/</span>
            <span className="text-gray-950 dark:text-white font-bold truncate">{service.title}</span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-sans font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Available for Projects</span>
          </span>
        </div>
      </div>

      {/* Clean 2-Column Hero */}
      <section className="py-10 sm:py-14 border-b border-gray-200 dark:border-graphite/40 bg-white dark:bg-charcoal-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Concise Headline, Highlights & CTAs */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25">
                <ServiceIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[11px] font-sans uppercase tracking-wider text-emerald-700 dark:text-emerald-300 font-bold">
                  {service.category}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 dark:text-white tracking-tight leading-[1.08]">
                {service.title}
              </h1>

              <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {service.tagline}
              </p>

              {/* 3 Clean Key Highlights */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-gray-700 dark:text-slate-200">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-charcoal-800 border border-gray-200 dark:border-graphite/50">
                  <Clock className="w-3.5 h-3.5 text-emerald-500" />
                  <span>1–2 Wk Sprints</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-charcoal-800 border border-gray-200 dark:border-graphite/50">
                  <Lock className="w-3.5 h-3.5 text-blue-500" />
                  <span>100% Ownership</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-charcoal-800 border border-gray-200 dark:border-graphite/50">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Direct Engineers</span>
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.slug)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal-950 text-white dark:bg-white dark:text-charcoal-950 hover:bg-emerald-600 dark:hover:bg-emerald-400 dark:hover:text-black font-sans text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:scale-[1.02]"
                >
                  <span>Start Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:scale-[1.02]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right: Colorful Showcase Visual */}
            <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-[360px] rounded-3xl overflow-hidden border border-gray-200 dark:border-graphite/60 shadow-2xl bg-charcoal-950 group">
              <Image
                src={service.image || getServiceBanner(service.slug)}
                alt={service.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-sans">
                <span className="px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white font-semibold">
                  {service.title}
                </span>
                <span className="px-3 py-1.5 rounded-full bg-emerald-600/90 backdrop-blur-md text-white font-bold">
                  Production Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Scope Overview: Deliverables vs Problem/Solution */}
      <section className="py-10 sm:py-14 border-b border-gray-200 dark:border-graphite/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-sans text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold block mb-1">
                SERVICE SCOPE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white tracking-tight">
                What&apos;s Included
              </h2>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="inline-flex p-1 rounded-xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/60 shadow-xs self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab('deliverables')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'deliverables'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
              >
                Deliverables &amp; Stack
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('approach')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'approach'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
              >
                Problem &amp; Solution
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'deliverables' ? (
              <motion.div
                key="deliverables"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Deliverables Grid */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.deliverables.map((item, idx) => (
                    <div
                      key={item}
                      className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/50 flex items-start gap-3 shadow-xs hover:border-emerald-500/40 transition-colors"
                    >
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-slate-500 uppercase block mb-0.5">
                          0{idx + 1}
                        </span>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white leading-snug">
                          {item}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Card */}
                <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/50 shadow-xs flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Layers className="w-4 h-4 text-emerald-500" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                        Tech Stack
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-[#F7F7F5] dark:bg-charcoal-950 text-gray-800 dark:text-slate-200 border border-gray-200 dark:border-graphite/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-graphite/40 flex items-center justify-between text-xs text-gray-500 dark:text-slate-400">
                    <span>Full source code &amp; docs</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">100% Client IP</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="approach"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="p-6 rounded-2xl bg-rose-500/[0.04] dark:bg-rose-950/15 border border-rose-500/20 dark:border-rose-900/40">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-wider mb-3">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Common Bottleneck</span>
                  </div>
                  <p className="text-base font-bold text-gray-950 dark:text-white leading-relaxed">
                    {service.problem}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-emerald-500/[0.06] dark:bg-emerald-950/20 border border-emerald-500/30">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>How ARAVEX Solves It</span>
                  </div>
                  <p className="text-base font-bold text-gray-950 dark:text-white leading-relaxed">
                    {service.solution}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Compact FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-10 sm:py-12 border-b border-gray-200 dark:border-graphite/40 bg-white dark:bg-charcoal-900/40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-black text-gray-950 dark:text-white tracking-tight mb-5 text-center">
              Quick Questions
            </h2>

            <div className="flex flex-col gap-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? 'bg-[#F7F7F5] dark:bg-charcoal-950 border-emerald-500/40'
                        : 'bg-white dark:bg-charcoal-900/60 border-gray-200 dark:border-graphite/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-bold text-sm sm:text-base text-gray-950 dark:text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-gray-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-emerald-500' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-gray-600 dark:text-slate-300 leading-relaxed border-t border-gray-200/60 dark:border-graphite/30 pt-3"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-10 sm:py-12 border-b border-gray-200 dark:border-graphite/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-gray-950 dark:text-white tracking-tight">
                Related Services
              </h2>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <span>All Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.slice(0, 3).map((rel) => {
                const RelIcon = ICON_MAP[rel.iconName] || Globe;
                return (
                  <Link
                    key={rel.id}
                    href={`/services/${rel.slug}`}
                    className="p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/50 hover:border-emerald-500/50 shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                          <RelIcon className="w-4 h-4" />
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                      </div>
                      <h3 className="font-bold text-base text-gray-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-1.5">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                        {rel.shortDescription}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <FinalCTA />
    </div>
  );
}
