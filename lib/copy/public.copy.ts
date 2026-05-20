// lib/copy/public.copy.ts

export const PUBLIC_COPY = {
  HERO: {
    SEC_BADGE: 'PIONEERING THE NEXT ERA OF SYSTEMS ARCHITECTURE',
    TITLE_WHITE: 'Elite Engineering for',
    TITLE_CYAN: 'Ambitious Enterprises',
    DESC: 'Risalah TechLabs constructs bespoke Web Applications, High-load APIs, Mobile Ecosystems, and Custom Intelligence Integration models engineered with rigorous safety, beauty, and speed.',
    CTA_PORTAL: 'Access Client Portal',
    CTA_SPEAK: 'Consult an Architect',
  },
  SERVICES: {
    TITLE: 'Core Capabilities',
    SUBTITLE: 'We engineer secure, high-volume digital solutions with elite execution.',
    ITEMS: [
      {
        title: 'Full-Stack Web Architectures',
        desc: 'Advanced reactive web apps built using Next.js, React, Node.js, and high-performance relational databases.',
        icon: 'Globe',
      },
      {
        title: 'Enterprise Mobile Ecosystems',
        desc: 'Elegant, high-performance native iOS and Android apps crafted using Swift, Kotlin, React Native, or Flutter.',
        icon: 'Smartphone',
      },
      {
        title: 'Generative Intelligence & AI',
        desc: 'Integration of LLMs, proprietary model optimization, classification pipelines, and cognitive agent behaviors.',
        icon: 'Cpu',
      },
      {
        title: 'Cloud Infrastructure & High Availability',
        desc: 'Highly resilient Terraform-managed architectures on AWS, GCP, Cloud SQL, and ultra-secure VPS solutions.',
        icon: 'Cloud',
      },
    ],
  },
  STATS: {
    ITEMS: [
      { value: '99.9%', label: 'Infrastructure Uptime' },
      { value: '45+', label: 'Elite Solutions Delivered' },
      { value: '10M+', label: 'API Queries Processed Daily' },
      { value: '15+', label: 'Specialist Engineers & Partners' },
    ],
  },
  PORTFOLIO: {
    TITLE: 'Selected Architecture Deployments',
    SUBTITLE: 'An exploration of engineered platforms launched for global and regional sponsors.',
    ITEMS: [
      {
        title: 'Real-Time Logistics Mesh (RTLM)',
        desc: 'High-volume cargo router serving commercial supply loops across Saudi Arabia and the GCC.',
        tech: ['Next.js', 'Go', 'Redis', 'PostgreSQL'],
        category: 'E-commerce & Logistics',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'BaqalaPay FinTech Portal',
        desc: 'Point-of-sale micro-ledger serving over 15,000 neighborhood merchants throughout the Middle East.',
        tech: ['Flutter', 'Node.js', 'Firebase Auth', 'Firestore'],
        category: 'Finance & Systems',
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'EHR Healthcare Orchestrator',
        desc: 'Intelligent hospital record router with absolute compliance protocols and fast record search speeds.',
        tech: ['React', 'Python', 'FastAPI', 'Docker'],
        category: 'Healthcare Infrastructure',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  TEAM: {
    TITLE: 'The Leadership & Architecture Board',
    SUBTITLE: 'Accomplished developers, designers, and project managers delivering perfection.',
    BIO_SEC: 'A collective of industry experts with backgrounds from Vercel, Google Cloud, and major regional agencies.',
  },
  CONTACT: {
    TITLE: 'Architect Your Solution',
    SUBTITLE: 'Reach out to our principal engineers within 12 hours for a project specification draft.',
    FORM: {
      NAME: 'Your Name',
      EMAIL: 'Workspace Email',
      COMPANY: 'Company / Organization',
      EST_BUDGET: 'Target Budget Allocation (USD)',
      DESC: 'Project Objectives & Systems Specifications',
      SUBMIT: 'Initiate Systems Consultation',
      SUCCESS: 'Architectural dispatch transmitted successfully. Check inbox for workspace details!',
    },
    INFO: {
      HEADQUARTERS: 'Risalah TechLabs Headquarters',
      ADDRESS: 'Floor 14, Al-Faisaliyah Tower, King Fahd Rd, Riyadh, Saudi Arabia',
      DUBAI: 'Suite 203, Jumeirah Lakes Towers, Dubai, UAE',
      EMAIL: 'contact@risalahtech.com',
    },
  },
} as const;
