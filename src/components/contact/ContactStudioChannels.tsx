import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/brand';
import {
  GithubIcon,
  LinkedinIcon,
  FacebookIcon,
  InstagramIcon,
} from '@/components/common/SocialIcons';

const STEPS = [
  { title: 'We read your message', desc: 'A founder replies within 24 hours.' },
  { title: 'You get a clear plan', desc: 'What we will build, how long it takes, and what it costs.' },
  { title: 'We start building', desc: 'You see progress every week, and you own all the code.' },
];

const SOCIALS = [
  { label: 'LinkedIn', href: COMPANY_INFO.socials.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', href: COMPANY_INFO.socials.github, Icon: GithubIcon },
  { label: 'Instagram', href: COMPANY_INFO.socials.instagram, Icon: InstagramIcon },
  { label: 'Facebook', href: COMPANY_INFO.socials.facebook, Icon: FacebookIcon },
];

export function ContactStudioChannels() {
  return (
    <aside className="space-y-8">
      <div>
        <h2 className="text-xl font-black text-gray-950 dark:text-white">What happens next</h2>
        <ol className="mt-5">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-4 top-9 bottom-1 w-px bg-gray-300 dark:bg-graphite"
                />
              )}
              <span className="w-8 h-8 rounded-full bg-emerald-700 text-white text-sm font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <div className="pt-1">
                <h3 className="text-sm font-bold text-gray-950 dark:text-white">{step.title}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="pt-6 border-t border-gray-200 dark:border-graphite/60 space-y-3 text-sm text-gray-700 dark:text-slate-300">
        <a
          href={`tel:${COMPANY_INFO.contact.phone}`}
          className="flex items-center gap-3 font-semibold hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
        >
          <Phone className="w-4 h-4 shrink-0 text-gray-500 dark:text-slate-400" aria-hidden />
          {COMPANY_INFO.contact.phoneFormatted}
        </a>
        <p className="flex items-center gap-3">
          <MapPin className="w-4 h-4 shrink-0 text-gray-500 dark:text-slate-400" aria-hidden />
          Peshawar, Pakistan. We work with clients worldwide.
        </p>
        <div className="flex items-center gap-2 pt-2">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-xl flex items-center justify-center bg-white dark:bg-charcoal-850 border border-gray-200 dark:border-graphite/60 text-gray-700 dark:text-slate-300 hover:border-gray-500 dark:hover:border-slate-400 transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
