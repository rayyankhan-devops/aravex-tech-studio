export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  countryCode: string;
  projectTag: string;
  quote: string;
  rating: number;
  highlightMetric: string;
  avatarBg: string;
  clientType: 'Enterprise' | 'Retail Group' | 'Healthcare' | 'SaaS Startup' | 'Logistics';
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Tariq Al-Mansoor',
    role: 'Director of Retail Operations',
    company: 'Al-Noor Hypermarket Group',
    location: 'Lahore, Pakistan',
    countryCode: 'PK',
    projectTag: 'Aravex POS & Distributed Sync',
    clientType: 'Retail Group',
    quote:
      'We rolled out Aravex POS across 14 branches. Offline mode keeps every counter fast even when the internet drops.',
    rating: 5,
    highlightMetric: '14 Stores • 0s Offline Downtime',
    avatarBg: 'from-emerald-600 to-teal-800',
  },
  {
    id: 'test-2',
    name: 'Julian Henderson',
    role: 'VP of Infrastructure & Security',
    company: 'CloudScale Logistics UK',
    location: 'London, United Kingdom',
    countryCode: 'UK',
    projectTag: 'AWS DevSecOps & Terraform IaC',
    clientType: 'Logistics',
    quote:
      'Aravex cut our AWS deployment time from 45 minutes to 3 minutes with zero downtime and automated security checks.',
    rating: 5,
    highlightMetric: '93% Faster CI/CD • 0 CVEs',
    avatarBg: 'from-slate-700 to-charcoal-900',
  },
  {
    id: 'test-3',
    name: 'Dr. Fatima Zahra',
    role: 'Managing Director',
    company: 'MediFlow Specialty Clinics',
    location: 'Islamabad, Pakistan',
    countryCode: 'PK',
    projectTag: 'Aravex MediFlow EMR & Scheduling',
    clientType: 'Healthcare',
    quote:
      'Their appointment and EMR system removed our waiting-room delays with automated WhatsApp reminders and instant records.',
    rating: 5,
    highlightMetric: '70% Reduced Patient Wait Times',
    avatarBg: 'from-teal-700 to-cyan-900',
  },
  {
    id: 'test-4',
    name: 'Daniel Wong',
    role: 'Head of Digital Products',
    company: 'OmniVentures Global',
    location: 'Singapore',
    countryCode: 'SG',
    projectTag: 'Autonomous AI Agents & RAG',
    clientType: 'Enterprise',
    quote:
      'The AI agent workflow resolves 65% of support tickets automatically with accurate, schema-verified answers.',
    rating: 5,
    highlightMetric: '65% Automated Ticket Resolution',
    avatarBg: 'from-blue-700 to-indigo-900',
  },
  {
    id: 'test-5',
    name: 'Asad Rehman',
    role: 'Group Operations Controller',
    company: 'Vendus Distribution Network',
    location: 'Karachi, Pakistan',
    countryCode: 'PK',
    projectTag: 'Inventory & MIS Suite',
    clientType: 'Enterprise',
    quote:
      'Aravex MIS unified stock, purchase orders, and ledgers across all 5 warehouses into one real-time screen.',
    rating: 5,
    highlightMetric: '5 Warehouses • 100% Audit Accuracy',
    avatarBg: 'from-cyan-700 to-teal-900',
  },
  {
    id: 'test-6',
    name: 'Sophie Arnault',
    role: 'Chief Technology Officer',
    company: 'GoCart Commerce',
    location: 'Dubai, UAE',
    countryCode: 'AE',
    projectTag: 'Resilient Next.js Architecture',
    clientType: 'SaaS Startup',
    quote:
      'During 40,000 concurrent Black Friday shoppers, their Next.js and Redis architecture stayed fast without a single drop.',
    rating: 5,
    highlightMetric: '40k Concurrent Users • <50ms TTFB',
    avatarBg: 'from-emerald-700 to-slate-900',
  },
];
