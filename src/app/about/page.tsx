import React from 'react';
import type { Metadata } from 'next';
import { SectionHeading } from '@/components/common/SectionHeading';
import { AboutInteractive } from '@/components/about/AboutInteractive';
import { FinalCTA } from '@/components/home/FinalCTA';

export const metadata: Metadata = {
  title: 'About ARAVEX TECH STUDIO — Identity & Leadership',
  description:
    'ARAVEX TECH STUDIO is a technology studio led by Muhammad Rayyan and Muhammad Uzair, delivering software engineering, AI automation, and practical education.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F5] dark:bg-charcoal-950 text-charcoal-900 dark:text-warmWhite transition-colors duration-300">
      {/* Header */}
      <section className="pt-16 sm:pt-20 pb-8 border-b border-gray-200 dark:border-graphite/40 bg-white dark:bg-charcoal-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="ABOUT ARAVEX"
            title="We Build What's Next."
            description="Custom software, AI automation, and hands-on tech education."
          />
        </div>
      </section>

      {/* Interactive Pillars & Leadership */}
      <AboutInteractive />

      <FinalCTA />
    </main>
  );
}
