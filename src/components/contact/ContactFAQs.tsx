'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/brand';

interface FAQItem {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

const FAQS: FAQItem[] = [
  {
    q: 'How quickly can our project start?',
    a: 'We reply to your message within 24 hours. Once you approve the plan, work usually starts within 5–7 business days.',
  },
  {
    q: 'Who will I work with?',
    a: 'You work directly with our founders, Muhammad Rayyan and Muhammad Uzair. There is no middleman.',
  },
  {
    q: 'How do payments work?',
    a: 'We agree the scope first, then split the cost into three payments: when you approve the plan, when you see the preview, and when we launch.',
  },
  {
    q: 'Who owns the source code?',
    a: 'You do. All the code, databases, and cloud accounts are yours from day one.',
  },
  {
    q: 'Will you keep my idea private?',
    a: 'Yes. We can sign a mutual NDA before you share any details.',
  },
  {
    q: 'Can we have a call first?',
    a: 'Yes. Book a free 30-minute Google Meet call with our engineers.',
    link: { href: COMPANY_INFO.contact.calendly, label: 'Pick a time' },
  },
];

export function ContactFAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-y border-gray-200 dark:border-graphite/60 divide-y divide-gray-200 dark:divide-graphite/60">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div key={faq.q}>
            <h3>
              <button
                type="button"
                id={`faq-q-${idx}`}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${idx}`}
                className="w-full py-5 flex items-center justify-between gap-4 text-left text-base font-bold text-gray-950 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
              >
                {faq.q}
                <ChevronDown
                  aria-hidden
                  className={`w-5 h-5 shrink-0 text-gray-500 dark:text-slate-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-a-${idx}`}
                  role="region"
                  aria-labelledby={`faq-q-${idx}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 pr-9 text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                    <p>{faq.a}</p>
                    {faq.link && (
                      <a
                        href={faq.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        {faq.link.label}
                        <ArrowUpRight className="w-4 h-4" aria-hidden />
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
