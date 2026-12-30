/**
 * ARAVEX TECH STUDIO — Official Brand Registry & Palette
 * 
 * Strict Brand Guidelines:
 * Never regenerate, recolor, redraw, distort or replace the original logo or monogram.
 * Use the appropriate variant automatically based on theme and viewport context.
 */

export const BRAND_COLORS = {
  charcoal: '#0F1114',
  deepGraphite: '#2A2F36',
  mutedSlateBlue: '#64768B',
  warmWhite: '#F7F7F5',
  surfaceDark: '#14171C',
  borderDark: '#232830',
  borderLight: '#E5E7EB',
  surfaceLight: '#FFFFFF',
} as const;

export const BRAND_ASSETS = {
  // Official Logos - configured for optimal contrast across themes
  horizontal: {
    // For Dark Theme (dark background): Use official transparent logo
    forDarkTheme: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_Transparent.png',
    // For Light Theme (light background): Use charcoal transparent logo
    forLightTheme: '/assets/branding/ARAVEX_Full_Logo_Light_Mode_Transparent.png',
    withBgDark: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_With_Background.png',
    withBgLight: '/assets/branding/ARAVEX_Full_Logo_Light_Mode_With_Background.png',
    
    // Backwards-compatible aliases
    dark: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_Transparent.png',
    light: '/assets/branding/ARAVEX_Full_Logo_Light_Mode_Transparent.png',
    transparentDark: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_Transparent.png',
    transparentLight: '/assets/branding/ARAVEX_Full_Logo_Light_Mode_Transparent.png',
    officialUpload: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_With_Background.png',
  },
  vertical: {
    dark: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_With_Background.png',
    light: '/assets/branding/ARAVEX_Full_Logo_Light_Mode_With_Background.png',
    transparent: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_Transparent.png',
  },
  monogram: {
    // For Dark Theme: Use off-white monogram
    forDarkTheme: '/assets/branding/ARAVEX_Monogram_Dark_Mode_Transparent.png',
    // For Light Theme: Use charcoal monogram
    forLightTheme: '/assets/branding/ARAVEX_Monogram_Light_Mode_Transparent.png',
    withBgDark: '/assets/branding/ARAVEX_Monogram_Dark_Mode_With_Background.png',
    withBgLight: '/assets/branding/ARAVEX_Monogram_Light_Mode_With_Background.png',

    // Backwards-compatible aliases
    dark: '/assets/branding/ARAVEX_Monogram_Dark_Mode_Transparent.png',
    light: '/assets/branding/ARAVEX_Monogram_Light_Mode_Transparent.png',
    transparent: '/assets/branding/ARAVEX_Monogram_Dark_Mode_Transparent.png',
  },
  mark: {
    darkBg: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_With_Background.png',
    lightBg: '/assets/branding/ARAVEX_Full_Logo_Light_Mode_With_Background.png',
    transparentForDark: '/assets/branding/ARAVEX_Full_Logo_Dark_Mode_Transparent.png',
    transparentForLight: '/assets/branding/ARAVEX_Full_Logo_Light_Mode_Transparent.png',
  },
  // Generated artwork paths
  generated: {
    heroCinema: '/images/home/hero-backdrop.png',
    concurrencySystems: '/assets/generated/concurrency-systems.jpg',
    categoryIcons: {
      softwareEng: '/images/training/web-dev.jpg',
      aiIntelligence: '/images/training/ai.jpg',
      cloudInfra: '/images/training/cloud.jpg',
      commercialProducts: '/images/services/products-pos.jpg',
      practicalEdu: '/images/training/devops.jpg',
    },
    serviceAi: '/images/training/ai.jpg',
    serviceCloud: '/images/training/cloud.jpg',
    serviceSoftware: '/images/training/web-dev.jpg',
    productsBusiness: '/images/services/products-pos.jpg',
    productsMobile: '/images/training/mobile.jpg',
    trainingHero: '/images/training/web-dev.jpg',
    academyHero: '/images/training/web-dev.jpg',
    aboutStudio: '/images/about/aravex-studio-desk.jpg',
    ogBanner: '/assets/generated/og-banner.png',
    posTerminal: '/images/products/point-of-sale.jpg',
    cicdPipeline: '/images/training/devops.jpg',
    inventoryWarehouse: '/images/products/inventory-mis.jpg',
    clinicEmr: '/images/products/clinic-management.jpg',
    internshipStudio: '/images/internships/internship-hero.jpg',
    projectGoCart: '/assets/generated/project-gocart.png',

    // Commercial Products
    productSchool: '/images/products/school-management.jpg',
    productLms: '/images/products/learning-management.jpg',
    productAttendance: '/images/products/attendance-management.jpg',
    productRestaurant: '/images/products/restaurant-management.jpg',
    productLibrary: '/images/products/library-management.jpg',
    productOffice: '/images/products/office-management.jpg',
    productBilling: '/images/products/billing-invoicing.jpg',

    // Studio Services & Capabilities
    serviceWhatsapp: '/images/services/whatsapp.jpg',
    serviceWebDev: '/images/training/web-dev.jpg',
    serviceMobileApp: '/images/training/mobile.jpg',
    serviceDesktop: '/images/services/desktop-alt.jpg',
    serviceAiAgents: '/images/training/ai.jpg',
    serviceAiChatbots: '/images/services/chatbot-ai2.jpg',
    serviceCloudAws: '/images/training/cloud.jpg',
    serviceUiux: '/images/services/uiux-alt.jpg',
    serviceSocial: '/images/services/social.jpg',
    serviceSeoGeo: '/images/services/seo.jpg',
    serviceAutomation: '/images/services/automation-alt.jpg',

    // Technology Training Courses
    courseAi: '/images/training/ai.jpg',
    courseWeb: '/images/training/web-dev.jpg',
    courseMobile: '/images/training/mobile.jpg',
    courseDevops: '/images/training/devops.jpg',
    courseCloud: '/images/training/cloud.jpg',
    courseLinux: '/images/training/linux.jpg',
    courseNetworking: '/images/training/networking.jpg',
    courseGit: '/images/training/github.png',
    courseManagement: '/images/training/project-management.jpg',
  },
} as const;

export const COMPANY_INFO = {
  name: 'ARAVEX TECH STUDIO',
  shortName: 'ARAVEX',
  tagline: "We Build What's Next.",
  subheadline:
    'Intelligent software, meaningful digital experiences, and reliable cloud infrastructure — designed, engineered and delivered by Aravex Tech Studio.',
  introStatement: 'Technology built around real possibilities.',
  founders: [
    {
      name: 'Muhammad Rayyan',
      role: 'Co-Founder & Principal Systems Architect',
      focus: 'Distributed Systems, POS Hardware & Cloud Architecture',
      bio: 'Directs studio systems architecture, low-level POS hardware sync, and resilient multi-region cloud backends.',
      github: 'https://github.com/Aravex-Tech-Studio',
      linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
    },
    {
      name: 'Muhammad Uzair',
      role: 'Co-Founder & Head of Product Engineering',
      formerCompany: 'Ex-Amazon Technical Head',
      focus: 'Full-Stack Next.js, Desktop Apps & Enterprise MIS',
      bio: 'Directs full-stack product lifecycles across web and desktop. Ex-Amazon Technical Head bringing high-scale systems rigor to ARAVEX client codebases.',
      github: 'https://github.com/Aravex-Tech-Studio',
      linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
    },
  ],
  locations: {
    primary: 'Peshawar City, Khyber Pakhtunkhwa, Pakistan',
    officeAddress: {
      tehsil: 'Peshawar City',
      city: 'Peshawar',
      district: 'Peshawar',
      state: 'Khyber Pakhtunkhwa',
      country: 'Pakistan',
      postalCode: '25210',
      formatted: 'Peshawar City, District Peshawar, Khyber Pakhtunkhwa 25210, Pakistan',
    },
    serviceReach: 'International Clients & Regional Enterprises',
  },
  contact: {
    email: 'info@aravextechstudio.com',
    supportEmail: 'info@aravextechstudio.com',
    phone: '+923249906944',
    phoneFormatted: '+92 324 9906944',
    rawPhone: '03249906944',
    calendly: 'https://calendly.com/aravextechstudio/30min',
  },
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61596224602120',
    instagram: 'https://www.instagram.com/aravextechstudio',
    github: 'https://github.com/Aravex-Tech-Studio',
    linkedin: 'https://www.linkedin.com/company/aravex-tech-studio/',
    whatsapp: 'https://wa.me/923249906944?text=Hey%20Aravex%20Team!%20%F0%9F%91%8B%20I%20came%20across%20your%20page%20and%20wanted%20to%20get%20more%20details%20about...',
    calendly: 'https://calendly.com/aravextechstudio/30min',
  },
  metrics: [
    { label: 'System Uptime Guarantee', value: '99.98%' },
    { label: 'Edge Query Latency', value: '<45ms' },
    { label: 'Active Commercial Products', value: '10+' },
    { label: 'Core Technical Capabilities', value: '12' },
    { label: 'Training Cohorts', value: '9' },
    { label: 'Zero-Downtime Deployments', value: '100%' },
  ],
  workingPractices: [
    {
      title: 'Practical Engineering',
      desc: 'Battle-tested, maintainable systems focused on business impact, speed, and durability.',
    },
    {
      title: 'Design-Minded Execution',
      desc: 'Architectural precision meets refined interaction. Every layout and transition is crafted with intent.',
    },
    {
      title: 'Product-Focused Thinking',
      desc: 'We engineer living commercial products with responsive states and operational resilience.',
    },
    {
      title: 'Security by Default',
      desc: 'DevSecOps standards, automated vulnerability scans, and isolated credential management.',
    },
    {
      title: 'Direct Communication',
      desc: 'Honest, developer-to-developer collaboration without agency jargon or inflated timelines.',
    },
    {
      title: 'Long-Term Maintainability',
      desc: 'Clean codebases, complete documentation, and reproducible deployments your team can easily run.',
    },
  ],
  developmentPhilosophy: [
    {
      step: '01',
      title: 'Discover',
      description: 'Technical analysis of system constraints, user workflows, and business goals.',
    },
    {
      step: '02',
      title: 'Design',
      description: 'Database schema design, system architecture, and high-fidelity interactive UI models.',
    },
    {
      step: '03',
      title: 'Engineer',
      description: 'Type-safe production code, modular services, and automated CI/CD deployment pipelines.',
    },
    {
      step: '04',
      title: 'Validate',
      description: 'Integration stress testing, offline failovers, and multi-device cross-browser validation.',
    },
    {
      step: '05',
      title: 'Launch',
      description: 'Zero-downtime release, automated DNS, cloud provisioning, and telemetry monitoring.',
    },
    {
      step: '06',
      title: 'Improve',
      description: 'Continuous benchmarking, performance optimization, and roadmap enhancements.',
    },
  ],
} as const;
