'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  FileText,
  Download,
  ExternalLink,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { COURSES_DATA } from '@/data/training';
import { Card } from '@/components/common/Card';
import { MagneticButton } from '@/components/common/MagneticButton';
import { EnrollmentModal } from '@/components/forms/EnrollmentModal';
import { BRAND_ASSETS } from '@/lib/brand';
import { FinalCTA } from '@/components/home/FinalCTA';

interface TrainingDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default function TrainingCourseDetailPage({ params }: TrainingDetailPageProps) {
  const { slug } = use(params);
  const course = COURSES_DATA.find((c) => c.slug === slug);
  const [modalOpen, setModalOpen] = useState(false);

  if (!course) {
    notFound();
  }

  const pdfUrl = `/pdfs/curriculum/${course.slug}.pdf`;

  return (
    <main className="min-h-screen bg-[#F7F7F5] dark:bg-charcoal-950 text-charcoal-900 dark:text-warmWhite transition-colors duration-300">
      {/* Breadcrumb */}
      <div className="pt-16 sm:pt-18 pb-2.5 border-b border-gray-200 dark:border-graphite/40 bg-white dark:bg-charcoal-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-sans text-gray-500 dark:text-slate-muted min-w-0">
            <Link href="/" className="hover:text-black dark:hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <Link href="/training" className="hover:text-black dark:hover:text-white transition-colors">
              Training
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-gray-950 dark:text-white font-bold truncate">{course.title}</span>
          </div>

          <Link
            href="/training"
            className="inline-flex items-center gap-1.5 text-xs font-sans text-gray-500 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors font-semibold shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Courses</span>
          </Link>
        </div>
      </div>

      {/* Clean 2-Column Hero */}
      <section className="py-10 sm:py-12 border-b border-gray-200 dark:border-graphite/40 bg-white dark:bg-charcoal-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-sans bg-gray-100 dark:bg-charcoal-800 text-gray-800 dark:text-slate-300 border border-gray-200 dark:border-graphite/40 font-semibold">
                  {course.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-sans bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold">
                  {course.feePKR}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-sans text-gray-600 dark:text-slate-300 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{course.duration}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-gray-950 dark:text-white mb-3">
                {course.title}
              </h1>

              <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 max-w-2xl mb-6 leading-relaxed">
                {course.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton onClick={() => setModalOpen(true)} size="md" variant="primary">
                  <span>Enroll Now</span>
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </MagneticButton>

                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-gray-100 dark:bg-charcoal-800 text-gray-900 dark:text-white border border-gray-200 dark:border-graphite/60 hover:border-emerald-500 transition-colors"
                >
                  <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>View Curriculum PDF</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>

                <a
                  href={pdfUrl}
                  download={`${course.slug}-curriculum.pdf`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white dark:bg-charcoal-900 text-gray-700 dark:text-slate-200 border border-gray-200 dark:border-graphite/60 hover:border-emerald-500 transition-colors"
                >
                  <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200 dark:border-graphite/50 shadow-xl bg-charcoal-900">
              <Image
                src={course.image || BRAND_ASSETS.generated.trainingHero}
                alt={course.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Concise 4-Week Outline + PDF Action Card */}
      <section className="py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: Scannable 4-Week Modules */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="font-sans text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold block mb-1">
                  SYLLABUS OUTLINE
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-950 dark:text-white">
                  4-Week Structure
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.curriculum.map((module) => (
                  <div
                    key={module.week}
                    className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-gray-200/90 dark:border-graphite/50 shadow-xs"
                  >
                    <span className="font-sans text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1">
                      {module.week}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-gray-950 dark:text-white mb-2.5 leading-snug">
                      {module.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {module.topics.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[11px] font-sans bg-gray-100 dark:bg-charcoal-800 text-gray-700 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Curriculum PDF Card + Cohort Info */}
            <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-24">
              {/* Click-to-Read PDF Card (Not open inline) */}
              <div className="p-6 rounded-3xl bg-charcoal-950 text-white border border-graphite/60 shadow-xl">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                      OFFICIAL SYLLABUS PDF
                    </span>
                    <h3 className="text-lg font-bold text-white leading-snug mt-0.5">
                      Full Course Curriculum
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Clean A4 PDF with weekly topics &amp; outcomes.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Read PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={pdfUrl}
                    download={`${course.slug}-curriculum.pdf`}
                    className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Download</span>
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Compact Cohort Details */}
              <Card>
                <div className="flex flex-col gap-3 text-xs sm:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 dark:text-slate-400">Fee</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{course.feePKR}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 dark:text-slate-400">Duration</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{course.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 dark:text-slate-400">Status</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{course.enrollmentStatus}</span>
                  </div>
                  <div className="pt-3 border-t border-gray-200 dark:border-graphite/30 space-y-2 text-xs text-gray-700 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>Hands-on labs &amp; capstone</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>Verified completion certificate</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-200 dark:border-graphite/40">
                  <MagneticButton onClick={() => setModalOpen(true)} size="sm" variant="primary" className="w-full text-center">
                    <span>Enroll in Cohort</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                  </MagneticButton>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <EnrollmentModal
        course={course}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />

      <FinalCTA />
    </main>
  );
}
