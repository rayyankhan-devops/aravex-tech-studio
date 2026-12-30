import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/forms/ContactForm';
import { ContactStudioChannels } from '@/components/contact/ContactStudioChannels';
import { ContactQuickBar } from '@/components/contact/ContactQuickBar';
import { ContactFAQs } from '@/components/contact/ContactFAQs';

export const metadata: Metadata = {
  title: 'Contact ARAVEX TECH STUDIO — Start a Project',
  description:
    'Connect directly with Aravex Tech Studio engineers for custom software, POS systems, AI agents, and cloud engineering.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F5] dark:bg-charcoal-950 text-charcoal-900 dark:text-warmWhite transition-colors duration-300">
      {/* Header + quick ways to reach us */}
      <section className="pt-16 sm:pt-20 pb-10 sm:pb-12 bg-white dark:bg-charcoal-900/60 border-b border-gray-200 dark:border-graphite/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-950 dark:text-white leading-[1.08]">
            Let&apos;s talk about your project.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-gray-600 dark:text-slate-300 leading-relaxed">
            Message us directly, book a call, or fill in the short form below. You&apos;ll hear back
            from one of our founders, not a sales team.
          </p>

          <ContactQuickBar />
        </div>
      </section>

      {/* Form first, then what happens next */}
      <section id="project-form" className="py-12 sm:py-16 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="h-[720px] rounded-3xl bg-white dark:bg-charcoal-900 animate-pulse" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <ContactStudioChannels />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 sm:py-16 border-t border-gray-200 dark:border-graphite/40 bg-white dark:bg-charcoal-900/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white tracking-tight">
              Common questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
              Can&apos;t find your answer? Ask us on WhatsApp.
            </p>
          </div>
          <div className="lg:col-span-8">
            <ContactFAQs />
          </div>
        </div>
      </section>
    </main>
  );
}
