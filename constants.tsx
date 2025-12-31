
import React from 'react';
import { NavItem, Service, Project } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Master Content Map for SEO Architecture
export const MASTER_CONTENT: Record<string, any> = {
  // PRODUCTS CLUSTER
  'business-websites': {
    title: "Business Website Development",
    subtitle: "Enterprise Digital Headquarters",
    desc: "We engineer high-performance corporate portals designed for sub-second loading and maximum conversion. Based in Tirupur, we help global firms establish an authoritative digital presence.",
    features: [
      { title: "Technical SEO Foundation", desc: "Clean schema, semantic HTML5, and automated sitemap generation." },
      { title: "Sub-Second Load Times", desc: "Optimized asset delivery pipelines and Edge caching strategies." },
      { title: "Corporate Governance", desc: "Enterprise-grade security with WAF and encrypted data layers." }
    ],
    tech: ["Next.js", "React", "TypeScript", "Vercel Edge"],
    useCases: ["Corporate Identity", "Lead Generation Portals", "Resource Centers"],
    challenges: ["Poor search visibility", "Slow performance on mobile", "Insecure legacy architectures"]
  },
  'saas-platforms': {
    title: "SaaS Platform Engineering",
    subtitle: "Cloud-Native Product Development",
    desc: "Architecting multi-tenant SaaS solutions with complex logic, subscription management, and massive scalability requirements.",
    features: [
      { title: "Multi-Tenant Logic", desc: "Secure data isolation layers with shared infrastructure efficiency." },
      { title: "Subscription Engines", desc: "Robust billing integrations with Stripe and complex plan logic." },
      { title: "Live Telemetry", desc: "Real-time user behavior tracking and platform health monitoring." }
    ],
    tech: ["Node.js", "PostgreSQL", "AWS Lambda", "Kubernetes"],
    useCases: ["B2B Software", "FinTech Apps", "Marketing Automation"],
    challenges: ["High infrastructure costs", "Scaling bottlenecks", "Complex user permissions"]
  },
  'mobile-applications': {
    title: "Mobile App Development",
    subtitle: "iOS & Android Enterprise Mobility",
    desc: "Delivering native-performance mobile experiences with deep API integration and high security.",
    features: [
      { title: "Native Experience", desc: "Smooth 60fps animations and native hardware access (Biometrics/GPS)." },
      { title: "Offline Architecture", desc: "Robust local sync with SQLite and background data workers." },
      { title: "Secure Handshake", desc: "Encrypted API communication with JWT and OAuth2 standards." }
    ],
    tech: ["Flutter", "React Native", "Firebase", "SQLite"],
    useCases: ["Customer Engagement", "Field Force Ops", "Internal Management"],
    challenges: ["Fragmented user experience", "Slow app performance", "Insecure local storage"]
  },
  'internal-dashboards': {
    title: "Internal Tools & Dashboards",
    subtitle: "Business Intelligence Command Centers",
    desc: "Consolidate your business data into actionable, high-performance internal management panels.",
    features: [
      { title: "Real-Time Visualization", desc: "Interactive D3.js and Chart.js integration for live data." },
      { title: "Role-Based Logic", desc: "Granular access controls for sensitive organizational data." },
      { title: "Workflow Orchestration", desc: "Digitalize manual spreadsheet tasks into structured code." }
    ],
    tech: ["React Query", "D3.js", "Python", "GraphQL"],
    useCases: ["Inventory Management", "Sales Tracking", "HR Operations"],
    challenges: ["Data silos", "Manual reporting errors", "Insecure shared spreadsheets"]
  },

  // CAPABILITIES CLUSTER
  'admin-panels': {
    title: "Custom Admin Panels",
    subtitle: "Full System Governance",
    desc: "Sophisticated backend management systems designed for operational clarity and high-volume data handling.",
    features: [
      { title: "Bulk Management", desc: "Process thousands of records with optimized batch processing." },
      { title: "Audit Trail", desc: "Detailed logging of every user action for compliance and security." },
      { title: "Custom UI Modules", desc: "Tailored components for your specific business logic." }
    ],
    tech: ["Tailwind UI", "React Hook Form", "Spring Boot"],
    useCases: ["Content Moderation", "User Administration", "Configuration Management"]
  },
  'analytics-reports': {
    title: "Analytics & Reporting Systems",
    subtitle: "Data-Driven Decision Support",
    desc: "Transforming raw raw data into professional, automated reports and executive dashboards.",
    features: [
      { title: "KPI Orchestration", desc: "Automated tracking of business-critical performance metrics." },
      { title: "Automated Export", desc: "Scheduled PDF and CSV reporting for stakeholders." },
      { title: "Trend Intelligence", desc: "Historical data analysis for predictive business modeling." }
    ],
    tech: ["ClickHouse", "Tableau", "PowerBI API"],
    useCases: ["Board Reporting", "Operational Audits", "Marketing Attribution"]
  },

  // SOLUTIONS CLUSTER
  'digital-transformation': {
    title: "Digital Transformation",
    subtitle: "Strategic Enterprise Evolution",
    desc: "Re-engineering legacy business processes into digital-first, agile operational frameworks.",
    features: [
      { title: "Process Audit", desc: "Deep analysis of existing manual workflows for digitalization." },
      { title: "Legacy Migration", desc: "Safe transition from outdated systems to modern cloud stacks." },
      { title: "Scalable Blueprints", desc: "Long-term technical roadmaps for organizational growth." }
    ],
    tech: ["Cloud Native", "Microservices", "API-First Architecture"],
    useCases: ["Corporate Overhauls", "Legacy Modernization", "New Market Entry"]
  },
  'business-automation': {
    title: "Business Automation",
    subtitle: "Efficiency Through Engineering",
    desc: "Eliminate repetitive tasks and human error through intelligent software automation scripts and tools.",
    features: [
      { title: "Workflow Automation", desc: "Connecting disparate tools into a single automated stream." },
      { title: "Task Robotics", desc: "Automating data entry, validation, and notification processes." },
      { title: "Performance Tuning", desc: "Optimizing existing software for faster throughput." }
    ],
    tech: ["Python", "Zapier Enterprise", "Node.js Workers"],
    useCases: ["Lead Processing", "Financial Reconciliation", "Support Ticketing"]
  },

  // INDUSTRIES CLUSTER
  'startups': {
    title: "Solutions for Startups",
    subtitle: "Rapid MVP & Scale Engineering",
    desc: "We help venture-backed and bootstrapped startups build reliable, scalable MVPs in record time.",
    features: [
      { title: "Rapid MVP Launch", desc: "Focus on core features to test market hypothesis quickly." },
      { title: "Scalable Architecture", desc: "Code that grows from 100 to 1,000,000 users seamlessly." },
      { title: "Investor-Ready Tech", desc: "Clean documentation and architecture that passes due diligence." }
    ],
    tech: ["Next.js", "Vercel", "Firebase", "Supabase"],
    useCases: ["Early Stage Launch", "Series A Scaling", "Technical Pivot"]
  },
  'manufacturing': {
    title: "Manufacturing Solutions",
    subtitle: "Industrial Process Digitalization",
    desc: "Custom software to monitor, manage, and optimize manufacturing floors and supply chains.",
    features: [
      { title: "Inventory Tracking", desc: "Real-time stock level monitoring with predictive alerts." },
      { title: "OEE Monitoring", desc: "Tracking overall equipment effectiveness via digital dashboards." },
      { title: "Supply Chain Vis", desc: "End-to-end visibility of raw materials and logistics." }
    ],
    tech: ["IoT Connectors", "Real-time Dashboards", "Cloud ERP"],
    useCases: ["Factory Automation", "Quality Control", "Logistics Tracking"]
  },

  // RESOURCES CLUSTER
  'technology-stack': {
    title: "Our Technology Stack",
    subtitle: "Engineering Excellence Standard",
    desc: "We only use the most reliable, modern, and performant technologies to ensure project success.",
    features: [
      { title: "Frontend Mastery", desc: "React, Next.js, and Tailwind for fluid, fast interfaces." },
      { title: "Backend Integrity", desc: "Node.js, Go, and Python for secure, scalable logic." },
      { title: "Cloud Dominance", desc: "AWS, Azure, and Google Cloud for global availability." }
    ],
    tech: ["React", "Go", "AWS", "Docker"],
    useCases: ["Tech Selection", "Architecture Audits", "Security Standards"]
  }
};

export const ENTERPRISE_CAPABILITIES = [
  { title: "Scalable Web & App Architecture", icon: "🏗️" },
  { title: "Clean, Maintainable Codebase", icon: "💎" },
  { title: "SEO & Performance-First Development", icon: "🚀" },
  { title: "Secure Backend & API Systems", icon: "🛡️" },
  { title: "Cloud-Ready Deployment", icon: "☁️" },
  { title: "Long-Term Support & Optimization", icon: "📈" }
];

export const SOLUTION_PILLARS = [
  {
    title: "Business Transformation",
    desc: "Re-engineering how businesses operate through digital strategy, legacy transformation, and end-to-end workflow digitization.",
    value: "Operational efficiency & faster decision-making",
    icon: "🔄"
  },
  {
    title: "Product Engineering",
    desc: "From discovery to full-scale SaaS platform engineering using modular microservice architecture and continuous optimization.",
    value: "Faster time-to-market & future-proof products",
    icon: "🛠️"
  },
  {
    title: "Customer Experience (CX)",
    desc: "Designing trusted digital journeys with UX research, conversion-driven interfaces, and accessibility optimization.",
    value: "Higher engagement, retention, and conversion",
    icon: "✨"
  },
  {
    title: "Intelligent Automation",
    desc: "Smarter operations via AI-assisted workflows, smart dashboards, and automated process systems to reduce manual workload.",
    value: "Lower costs & improved accuracy",
    icon: "🤖"
  },
  {
    title: "Platform & System",
    desc: "Reliable foundations including custom enterprise platforms, API-first architecture, and secure role-based access systems.",
    value: "Stability & high-availability at scale",
    icon: "🌐"
  },
  {
    title: "Cloud & Performance",
    desc: "Infrastructure built for resilience with cost optimization, security-first architecture, and backup/recovery systems.",
    value: "Speed, uptime, and operational reliability",
    icon: "☁️"
  }
];

export const USE_CASES = [
  "Manual and inefficient workflows",
  "Disconnected systems and tools",
  "Poor digital customer experience",
  "Scaling limitations in existing software",
  "Performance and security issues"
];

export const INDUSTRIES = [
  { name: "Technology & SaaS", icon: "💻" },
  { name: "Manufacturing & Operations", icon: "🏭" },
  { name: "Retail & E-commerce", icon: "🛒" },
  { name: "Professional Services", icon: "💼" },
  { name: "Growing Enterprises", icon: "🚀" }
];

export const DELIVERY_STEPS = [
  { step: '01', title: 'Discovery & Alignment', desc: 'Business analysis and technical requirement mapping.' },
  { step: '02', title: 'Architecture & Planning', desc: 'Detailed solution blueprints and technology selection.' },
  { step: '03', title: 'Design & Engineering', desc: 'Agile execution with continuous quality validation.' },
  { step: '04', title: 'Deployment & Support', desc: 'Production release with long-term monitoring and scaling.' },
];

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Enterprise Web Development',
    description: 'Specializing in technical SEO, core web vitals, and high-performance React architectures for corporate growth.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'Building secure, API-driven mobile applications using Flutter and Native technologies for iOS and Android.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'seo-perf',
    title: 'SEO & Performance Engineering',
    description: 'Advanced technical SEO, page speed optimization, and performance tuning to ensure top Google ranking.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    id: 'custom-sw',
    title: 'Custom Software Development',
    description: 'Developing tailored business logic systems, CRM platforms, and complex admin dashboards.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'regispark',
    title: 'RegiSpark Automation',
    type: 'Business System',
    category: 'Enterprise',
    tags: ['Next.js', 'Workflow', 'B2B'],
    description: 'Enterprise workflow engine streamlining business registrations with intelligent validation.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    url: 'https://dexaz-regi-spark.vercel.app/',
  },
  {
    id: 'finmate',
    title: 'FinMate AI Recovery',
    type: 'FinTech Solution',
    category: 'Web',
    tags: ['AI', 'Security', 'Finance'],
    description: 'AI-driven asset identification platform with high-security financial data processing.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
    url: 'https://aifind-my-money.vercel.app/',
  },
  {
    id: 'neobank-app',
    title: 'NeoBank Mobile',
    type: 'Mobile App',
    category: 'Mobile',
    tags: ['Flutter', 'iOS', 'Android'],
    description: 'Cross-platform mobile banking interface with biometric authentication.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800',
    url: '#',
  },
  {
    id: 'prop-vision',
    title: 'PropVision Dash',
    type: 'Dashboard',
    category: 'Design',
    tags: ['UI/UX', 'Figma', 'System'],
    description: 'Real-estate analytics dashboard design system with dark mode capability.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    url: '#',
  },
  {
    id: 'supply-chain',
    title: 'Global Logistics',
    type: 'Enterprise Platform',
    category: 'Enterprise',
    tags: ['Cloud', 'Tracking', 'IoT'],
    description: 'End-to-end supply chain visibility portal for manufacturing giants.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
    url: '#',
  },
  {
    id: 'fashion-store',
    title: 'Luxe E-Commerce',
    type: 'Web Application',
    category: 'Web',
    tags: ['Shopify', 'React', 'Animation'],
    description: 'High-conversion fashion marketplace with immersive 3D product scaling.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    url: '#',
  }
];
