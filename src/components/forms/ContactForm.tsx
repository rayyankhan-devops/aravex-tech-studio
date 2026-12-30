'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Globe,
  BrainCircuit,
  Cloud,
  Smartphone,
  Monitor,
  Workflow,
  HelpCircle,
} from 'lucide-react';
import { COMPANY_INFO } from '@/lib/brand';

const NOT_SURE = 'Not sure yet';

// `label` is what gets saved with the enquiry; `hint` explains it in plain words.
const SERVICES = [
  { label: 'Web & SaaS', hint: 'Websites and web apps', icon: Globe },
  { label: 'Mobile Apps', hint: 'iPhone and Android', icon: Smartphone },
  { label: 'AI & Agents', hint: 'Chatbots and AI tools', icon: BrainCircuit },
  { label: 'POS & Desktop', hint: 'Shop and office software', icon: Monitor },
  { label: 'Automation', hint: 'Save manual work', icon: Workflow },
  { label: 'Cloud & DevOps', hint: 'Hosting and servers', icon: Cloud },
];

const TIMELINES = ['ASAP', '2–4 Weeks', 'Flexible'] as const;
const REPLY_METHODS = ['Email', 'WhatsApp'] as const;

const SLUG_TO_SERVICE: Record<string, string> = {
  'web-development': 'Web & SaaS',
  'mobile-app-development': 'Mobile Apps',
  'custom-desktop-software': 'POS & Desktop',
  'ai-agents': 'AI & Agents',
  'ai-chatbots': 'AI & Agents',
  'whatsapp-automation': 'Automation',
  'cloud-engineering': 'Cloud & DevOps',
  'devops-devsecops': 'Cloud & DevOps',
  'ui-ux-design': 'Web & SaaS',
  'social-media-management': 'Automation',
  'seo-geo': 'Web & SaaS',
  'business-process-automation': 'Automation',
};

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: NOT_SURE,
  timeline: 'Flexible' as string,
  preferredContact: 'Email' as string,
  description: '',
};

type FormData = typeof EMPTY_FORM;
type FieldErrors = Partial<Record<'name' | 'email' | 'phone' | 'description', string>>;

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.description.trim()) errors.description = 'Tell us a little about what you need.';
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!form.email.trim()) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Check your email address. It should look like name@example.com.';
  if (form.preferredContact === 'WhatsApp' && !form.phone.trim())
    errors.phone = 'Add your WhatsApp number so we can reply there.';
  return errors;
}

const LABEL = 'block text-sm font-semibold text-gray-900 dark:text-slate-100';
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-charcoal-900';

function inputClass(hasError: boolean) {
  return `mt-2 w-full px-4 py-3 rounded-xl bg-white dark:bg-charcoal-850 border text-base text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
    hasError
      ? 'border-rose-600 dark:border-rose-400 focus:ring-rose-500/30'
      : 'border-gray-300 dark:border-graphite focus:ring-emerald-500/30 focus:border-emerald-600'
  }`;
}

function optionClass(selected: boolean) {
  return `border transition-colors cursor-pointer has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-emerald-500 has-[:focus-visible]:ring-offset-2 dark:has-[:focus-visible]:ring-offset-charcoal-900 ${
    selected
      ? 'border-emerald-700 dark:border-emerald-400 ring-1 ring-emerald-700 dark:ring-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 text-gray-950 dark:text-white'
      : 'border-gray-300 dark:border-graphite bg-white dark:bg-charcoal-850 text-gray-800 dark:text-slate-200 hover:border-gray-500 dark:hover:border-slate-400'
  }`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-rose-700 dark:text-rose-300">
      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

function PillGroup({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className={LABEL}>{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className={`relative inline-flex items-center min-h-[44px] px-4 rounded-xl text-sm font-semibold ${optionClass(value === option)}`}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const svc = searchParams.get('service');
    if (svc && SLUG_TO_SERVICE[svc]) {
      setFormData((prev) => ({ ...prev, service: SLUG_TO_SERVICE[svc] }));
    }
  }, [searchParams]);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const update = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear a field's error as soon as the person edits it
    const errorKey = field === 'preferredContact' ? 'phone' : field;
    setErrors((prev) => ({ ...prev, [errorKey]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const found = validate(formData);
    setErrors(found);
    const firstInvalid = (['description', 'name', 'email', 'phone'] as const).find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          company: formData.company.trim(),
          service: formData.service,
          budget: formData.timeline, // the enquiry sheet stores the timeline in this column
          description: formData.description.trim(),
          preferredContact: formData.preferredContact,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Your message was not sent.');

      setStatus('success');
      setFormData(EMPTY_FORM);
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Your message was not sent.');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-3xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/60 p-8 sm:p-12">
        <CheckCircle2 className="w-10 h-10 text-emerald-700 dark:text-emerald-400" aria-hidden />
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-4 text-2xl sm:text-3xl font-black text-gray-950 dark:text-white focus:outline-none"
        >
          Thanks, we&apos;ve got your message.
        </h2>
        <p className="mt-3 max-w-md text-base text-gray-600 dark:text-slate-300 leading-relaxed">
          One of our founders will reply within 24 hours. If you&apos;d rather talk now, book a free
          call.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={COMPANY_INFO.contact.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center min-h-[44px] px-5 rounded-xl text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors ${FOCUS}`}
          >
            Book a free call
          </a>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className={`inline-flex items-center min-h-[44px] px-5 rounded-xl text-sm font-bold border border-gray-300 dark:border-graphite text-gray-900 dark:text-white hover:border-gray-500 dark:hover:border-slate-400 transition-colors cursor-pointer ${FOCUS}`}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white dark:bg-charcoal-900 border border-gray-200 dark:border-graphite/60 shadow-sm p-5 sm:p-8 lg:p-10 space-y-8"
    >
      <div>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
          Tell us what you need
        </h2>
        <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-slate-300">
          It takes about two minutes. Fields are required unless marked optional.
        </p>
      </div>

      {/* The project */}
      <fieldset>
        <legend className={LABEL}>What do you want to build?</legend>
        <div className="mt-2 grid grid-cols-1 min-[420px]:grid-cols-2 xl:grid-cols-3 gap-2.5">
          {SERVICES.map(({ label, hint, icon: Icon }) => {
            const selected = formData.service === label;
            return (
              <label
                key={label}
                className={`relative flex items-start gap-3 p-3.5 rounded-xl ${optionClass(selected)}`}
              >
                <input
                  type="radio"
                  name="service"
                  value={label}
                  checked={selected}
                  onChange={() => update('service', label)}
                  className="sr-only"
                />
                <Icon
                  aria-hidden
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    selected ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-500 dark:text-slate-400'
                  }`}
                />
                <span>
                  <span className="block text-sm font-bold">{label}</span>
                  <span className="block mt-0.5 text-xs text-gray-600 dark:text-slate-300">{hint}</span>
                </span>
              </label>
            );
          })}
          <label
            className={`relative col-span-full flex items-center gap-3 px-3.5 min-h-[44px] rounded-xl text-sm font-semibold ${optionClass(formData.service === NOT_SURE)}`}
          >
            <input
              type="radio"
              name="service"
              value={NOT_SURE}
              checked={formData.service === NOT_SURE}
              onChange={() => update('service', NOT_SURE)}
              className="sr-only"
            />
            <HelpCircle
              aria-hidden
              className={`w-5 h-5 shrink-0 ${
                formData.service === NOT_SURE
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-gray-500 dark:text-slate-400'
              }`}
            />
            I&apos;m not sure yet, help me decide
          </label>
        </div>
      </fieldset>

      <div>
        <label htmlFor="contact-description" className={LABEL}>
          Describe your project
        </label>
        <textarea
          id="contact-description"
          rows={5}
          value={formData.description}
          onChange={(e) => update('description', e.target.value)}
          placeholder="For example: I run a grocery shop and need a billing system that works without internet."
          aria-required="true"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'contact-description-error' : undefined}
          className={`${inputClass(Boolean(errors.description))} resize-y leading-relaxed`}
        />
        <FieldError id="contact-description-error" message={errors.description} />
      </div>

      <PillGroup
        legend="When do you need it?"
        name="timeline"
        options={TIMELINES}
        value={formData.timeline}
        onChange={(v) => update('timeline', v)}
      />

      {/* The person */}
      <div className="pt-8 border-t border-gray-200 dark:border-graphite/60 space-y-6">
        <h3 className="text-lg font-black text-gray-950 dark:text-white">Your details</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
          <div>
            <label htmlFor="contact-name" className={LABEL}>
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={(e) => update('name', e.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={inputClass(Boolean(errors.name))}
            />
            <FieldError id="contact-name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="contact-email" className={LABEL}>
              Email address
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={(e) => update('email', e.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={inputClass(Boolean(errors.email))}
            />
            <FieldError id="contact-email-error" message={errors.email} />
          </div>

          <div className="sm:col-span-2">
            <PillGroup
              legend="How should we reply?"
              name="preferredContact"
              options={REPLY_METHODS}
              value={formData.preferredContact}
              onChange={(v) => update('preferredContact', v)}
            />
          </div>

          <div>
            <label htmlFor="contact-phone" className={LABEL}>
              WhatsApp number{' '}
              {formData.preferredContact !== 'WhatsApp' && (
                <span className="font-normal text-gray-600 dark:text-slate-400">(optional)</span>
              )}
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+92 300 1234567"
              value={formData.phone}
              onChange={(e) => update('phone', e.target.value)}
              aria-required={formData.preferredContact === 'WhatsApp'}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              className={inputClass(Boolean(errors.phone))}
            />
            <FieldError id="contact-phone-error" message={errors.phone} />
          </div>

          <div>
            <label htmlFor="contact-company" className={LABEL}>
              Company{' '}
              <span className="font-normal text-gray-600 dark:text-slate-400">(optional)</span>
            </label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              value={formData.company}
              onChange={(e) => update('company', e.target.value)}
              className={inputClass(false)}
            />
          </div>
        </div>
      </div>

      <div>
        {status === 'error' && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-300 dark:border-rose-500/40 text-sm text-rose-800 dark:text-rose-200"
          >
            <AlertCircle className="w-5 h-5 shrink-0" aria-hidden />
            <p>
              {errorMessage} Try again, or{' '}
              <a
                href={COMPANY_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2"
              >
                message us on WhatsApp
              </a>
              .
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`w-full sm:w-auto min-h-[52px] px-8 rounded-xl text-base font-bold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${FOCUS}`}
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send className="w-4 h-4" aria-hidden />
            </>
          )}
        </button>
        <p className="mt-3 text-sm text-gray-600 dark:text-slate-400">
          We reply within 24 hours.
        </p>
      </div>
    </form>
  );
}
