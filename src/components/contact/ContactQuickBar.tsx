'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Video } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/brand';
import { WhatsAppIcon } from '@/components/common/SocialIcons';

const CARD =
  'flex flex-col gap-4 p-5 sm:p-6 rounded-2xl bg-[#F7F7F5] dark:bg-charcoal-850 border border-gray-200 dark:border-graphite/60';
const ICON =
  'w-10 h-10 rounded-xl bg-white dark:bg-charcoal-800 border border-gray-200 dark:border-graphite/60 flex items-center justify-center shrink-0';
const ACTION =
  'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-sm font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-charcoal-900';
const PRIMARY = 'bg-emerald-700 hover:bg-emerald-800 text-white';
const SECONDARY =
  'bg-white dark:bg-charcoal-800 border border-gray-300 dark:border-graphite text-gray-900 dark:text-white hover:border-gray-500 dark:hover:border-slate-400';

export function ContactQuickBar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: open the mail app instead
      window.location.href = `mailto:${COMPANY_INFO.contact.email}`;
    }
  };

  return (
    <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className={CARD}>
        <div className="flex items-center gap-3">
          <span className={ICON}>
            <WhatsAppIcon className="w-5 h-5 text-[#1DA851]" />
          </span>
          <h2 className="text-base font-bold text-gray-950 dark:text-white">WhatsApp</h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed flex-1">
          Best for quick questions. We usually reply within 30 minutes.
        </p>
        <a
          href={COMPANY_INFO.socials.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`${ACTION} ${PRIMARY}`}
        >
          Chat on WhatsApp
          <ArrowUpRight className="w-4 h-4" aria-hidden />
        </a>
      </div>

      <div className={CARD}>
        <div className="flex items-center gap-3">
          <span className={ICON}>
            <Video className="w-5 h-5 text-gray-800 dark:text-slate-200" />
          </span>
          <h2 className="text-base font-bold text-gray-950 dark:text-white">Video call</h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed flex-1">
          Best for talking an idea through. Free, 30 minutes, on Google Meet.
        </p>
        <a
          href={COMPANY_INFO.contact.calendly}
          target="_blank"
          rel="noopener noreferrer"
          className={`${ACTION} ${SECONDARY}`}
        >
          Pick a time
          <ArrowUpRight className="w-4 h-4" aria-hidden />
        </a>
      </div>

      <div className={CARD}>
        <div className="flex items-center gap-3">
          <span className={ICON}>
            <Mail className="w-5 h-5 text-gray-800 dark:text-slate-200" />
          </span>
          <h2 className="text-base font-bold text-gray-950 dark:text-white">Email</h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed flex-1">
          Best for sending files.
          <a
            href={`mailto:${COMPANY_INFO.contact.email}`}
            className="block w-fit font-semibold text-gray-900 dark:text-white underline underline-offset-2 break-all"
          >
            {COMPANY_INFO.contact.email}
          </a>
        </p>
        <button type="button" onClick={handleCopy} className={`${ACTION} ${SECONDARY}`}>
          {copied ? <Check className="w-4 h-4" aria-hidden /> : <Copy className="w-4 h-4" aria-hidden />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy email address'}</span>
        </button>
      </div>
    </div>
  );
}
