export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'Leadership' | 'Cloud & DevOps' | 'AI & Automation' | 'Software Engineering' | 'Mobile & Design';
  location: string;
  country: string;
  flag: string;
  avatarBg: string;
  formerCompany?: string;
  specialization: string;
  bio: string;
  isFounder?: boolean;
  github: string;
  linkedin: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  // --- LEADERSHIP & FOUNDERS ---
  {
    id: 'team-rayyan',
    name: 'Muhammad Rayyan',
    role: 'Co-Founder & Principal Systems Architect',
    department: 'Leadership',
    location: '100% Remote, Global',
    country: 'Global Remote',
    flag: '🌐',
    avatarBg: 'from-blue-600 to-indigo-800',
    specialization: 'Distributed Systems, POS Hardware & Cloud Architecture',
    bio: 'Directs systems architecture, low-level POS hardware sync, and resilient multi-region cloud backends.',
    isFounder: true,
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },
  {
    id: 'team-uzair',
    name: 'Muhammad Uzair',
    role: 'Co-Founder & Head of Product Engineering',
    department: 'Leadership',
    location: '100% Remote, Global',
    country: 'Global Remote',
    flag: '🌐',
    avatarBg: 'from-amber-600 to-orange-700',
    formerCompany: 'Ex-Amazon Technical Head',
    specialization: 'Full-Stack Next.js, Desktop Apps & Enterprise MIS',
    bio: 'Directs full-stack product lifecycles across web and desktop. Ex-Amazon Technical Head bringing high-scale systems rigor to ARAVEX.',
    isFounder: true,
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },

  // --- CLOUD, DEVOPS & INFRASTRUCTURE ---
  {
    id: 'team-tariq',
    name: 'Tariq Mansoor',
    role: 'Staff DevSecOps & Cloud Lead',
    department: 'Cloud & DevOps',
    location: 'Dubai, UAE',
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    avatarBg: 'from-emerald-600 to-teal-800',
    formerCompany: 'Careem / Uber',
    specialization: 'Terraform IaC, Kubernetes EKS & Zero-Downtime Deployments',
    bio: 'Architects high-concurrency cloud container clusters and automated security pipelines with zero vulnerabilities.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },
  {
    id: 'team-julian',
    name: 'Julian Vance',
    role: 'VP of International Solutions',
    department: 'Cloud & DevOps',
    location: 'London, United Kingdom',
    country: 'United Kingdom',
    flag: '🇬🇧',
    avatarBg: 'from-blue-700 to-slate-800',
    formerCompany: 'CloudScale UK',
    specialization: 'Enterprise Cloud Migrations & SOC2 Compliance',
    bio: 'Leads enterprise accounts and cloud migrations for UK and North American clients.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },

  // --- AI RESEARCH & AUTOMATION ---
  {
    id: 'team-amina',
    name: 'Dr. Amina El-Sayed',
    role: 'Senior AI Engineer',
    department: 'AI & Automation',
    location: 'Cairo, Egypt',
    country: 'Egypt',
    flag: '🇪🇬',
    avatarBg: 'from-cyan-600 to-blue-800',
    specialization: 'Vector Embeddings, LangGraph & Support Graphs',
    bio: 'Builds custom RAG search pipelines and multi-agent customer support workflows.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },
  {
    id: 'team-hamza',
    name: 'Hamza Farooq',
    role: 'Lead Business Automation Engineer',
    department: 'AI & Automation',
    location: 'Karachi, Pakistan',
    country: 'Pakistan',
    flag: '🇵🇰',
    avatarBg: 'from-teal-600 to-emerald-800',
    specialization: 'WhatsApp Cloud API & Distributed Webhooks',
    bio: 'Integrates enterprise databases with real-time WhatsApp bots and automated notification pipelines.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },

  // --- SOFTWARE ENGINEERING & RETAIL HARDWARE ---
  {
    id: 'team-bilal',
    name: 'Bilal Siddiqui',
    role: 'Principal POS Systems Engineer',
    department: 'Software Engineering',
    location: 'Lahore, Pakistan',
    country: 'Pakistan',
    flag: '🇵🇰',
    avatarBg: 'from-slate-700 to-zinc-900',
    specialization: 'Offline-First SQLite, ESC/POS & Barcode Hardware',
    bio: 'Engineered the zero-latency offline cache enabling supermarket registers to operate without internet.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },
  {
    id: 'team-elena',
    name: 'Elena Rostova',
    role: 'Staff Frontend Architect',
    department: 'Software Engineering',
    location: 'Berlin, Germany',
    country: 'Germany',
    flag: '🇩🇪',
    avatarBg: 'from-fuchsia-600 to-pink-800',
    formerCompany: 'Zalando',
    specialization: 'Next.js 15 App Router & 60fps Micro-Interactions',
    bio: 'Bridges high-performance frontend state machines with fluid, responsive user interfaces.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },
  {
    id: 'team-farhan',
    name: 'Farhan Qureshi',
    role: 'Principal Backend Architect',
    department: 'Software Engineering',
    location: 'Islamabad, Pakistan',
    country: 'Pakistan',
    flag: '🇵🇰',
    avatarBg: 'from-indigo-600 to-blue-900',
    specialization: 'PostgreSQL Partitioning, Redis Clustering & gRPC',
    bio: 'Optimizes high-throughput transaction backends with sub-50ms query latency under heavy peak loads.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },
  {
    id: 'team-kenji',
    name: 'Kenji Takahashi',
    role: 'Staff Distributed Systems Engineer',
    department: 'Software Engineering',
    location: 'Tokyo, Japan',
    country: 'Japan',
    flag: '🇯🇵',
    avatarBg: 'from-red-600 to-rose-800',
    formerCompany: 'Rakuten',
    specialization: 'Event-Driven Architectures & Apache Kafka',
    bio: 'Builds real-time telemetry queues connecting multi-warehouse inventory systems to central ledgers.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },

  // --- MOBILE & DESIGN SYSTEMS ---
  {
    id: 'team-zainab',
    name: 'Zainab Al-Husseini',
    role: 'Lead UI/UX & Design Architect',
    department: 'Mobile & Design',
    location: 'Karachi, Pakistan',
    country: 'Pakistan',
    flag: '🇵🇰',
    avatarBg: 'from-rose-600 to-pink-700',
    specialization: 'Design Tokens, WCAG AAA Accessibility & Dark UI',
    bio: 'Creates scalable design systems, token architectures, and high-conversion product interfaces.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },
  {
    id: 'team-mateo',
    name: 'Mateo Alvarez',
    role: 'Senior Mobile Engineer',
    department: 'Mobile & Design',
    location: 'Barcelona, Spain',
    country: 'Spain',
    flag: '🇪🇸',
    avatarBg: 'from-amber-600 to-red-700',
    specialization: 'React Native, Flutter & Hardware Bridges',
    bio: 'Builds cross-platform mobile apps with native device bridges and offline-first data sync.',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
  },
];
