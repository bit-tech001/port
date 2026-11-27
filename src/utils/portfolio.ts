export type ProjectCategory = 'All' | 'AI & SaaS' | 'Full-Stack' | 'Client Work';

export type CardThemeId = 'studio-cream' | 'obsidian-noir' | 'apricot-warm' | 'slate-mono';

export interface CardThemeConfig {
  id: CardThemeId;
  label: string;
  description: string;
  swatchCanvas: string;
  swatchCard: string;
  swatchAccent: string;
  isDark: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  location: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  architecture: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  accentBg: string;
  accentInk: string;
  darkAccentBg: string;
  darkAccentInk: string;
}

export interface SkillGroup {
  index: string;
  category: string;
  technologies: string[];
  note: string;
}

export interface ExperienceItem {
  id: string;
  badge: string;
  role: string;
  company: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface AchievementLogo {
  src: string;
  alt: string;
  variant: 'light' | 'dark' | 'circle-dark';
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  logos?: AchievementLogo[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  scope: Exclude<ProjectCategory, 'All'> | 'Backend & APIs';
  engagement: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormState, string>>;
}

export const PROFILE = {
  name: 'Bitu Pathakk',
  displayNameUpper: 'BITU PATHAKK',
  brandHandle: 'bitu.',
  brandSuffix: 'dev',
  email: 'bp2817433@gmail.com',
  location: 'Assam, India',
  headline:
    'Building scalable web applications, AI-powered platforms, SaaS products, and custom software solutions.',
  university: 'The Assam Kaziranga University',
  degree: 'B.Tech in Computer Science & Engineering',
  gradYear: '2027',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'devnexa-ai',
    title: 'Devnexa — AI Software Engineering Platform',
    client: 'Featured Software Project',
    location: 'AI & SaaS Architecture',
    year: '2026',
    category: 'AI & SaaS',
    summary:
      'An AI-focused software engineering platform designed to streamline and support end-to-end software development workflows.',
    architecture:
      'Combines a responsive React/Next.js workspace with Retrieval-Augmented Generation (RAG) pipelines, LangChain orchestration, and RESTful backend services.',
    metrics: [
      { label: 'Focus', value: 'AI DevOps' },
      { label: 'Engine', value: 'RAG + LLM' },
      { label: 'Architecture', value: 'Full-Stack' },
    ],
    stack: ['React.js', 'Next.js', 'Node.js', 'RAG', 'LangChain'],
    accentBg: '#F4EAE0',
    accentInk: '#C44700',
    darkAccentBg: '#271E17',
    darkAccentInk: '#FF853D',
  },
  {
    id: 'supportiq-ai',
    title: 'SupportIQ — AI Customer Support Platform',
    client: 'Featured Software Project',
    location: 'AI Automation Concept',
    year: '2026',
    category: 'AI & SaaS',
    summary:
      'An AI-powered customer support platform focused on automating ticket triage, knowledge retrieval, and faster resolution workflows.',
    architecture:
      'Built around context-aware prompt engineering, vector knowledge retrieval, and modular full-stack API handlers for automated customer responses.',
    metrics: [
      { label: 'Domain', value: 'Support AI' },
      { label: 'Pipeline', value: 'LangChain' },
      { label: 'Stack', value: 'Full-Stack' },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'AI & RAG', 'PostgreSQL'],
    accentBg: '#EAECEF',
    accentInk: '#1D4ED8',
    darkAccentBg: '#19202B',
    darkAccentInk: '#60A5FA',
  },
  {
    id: 'miniledger-fullstack',
    title: 'MiniLedger — Personal Lending Management',
    client: 'Featured Software Project',
    location: 'Full-Stack Web Application',
    year: '2025',
    category: 'Full-Stack',
    summary:
      'A full-stack application for tracking money lent to friends, managing repayment histories, and keeping clear balance records.',
    architecture:
      'Powered by Node.js and Express.js REST APIs backed by PostgreSQL relational schemas, secure user authentication, and real-time balance ledger calculations.',
    metrics: [
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'API Layer', value: 'REST + Auth' },
      { label: 'Backend', value: 'Node / Express' },
    ],
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'REST APIs', 'Authentication'],
    accentBg: '#E7EFEA',
    accentInk: '#166534',
    darkAccentBg: '#16241C',
    darkAccentInk: '#4ADE80',
  },
  {
    id: 'smartmed-health',
    title: 'SmartMED — Healthcare Management Platform',
    client: 'Featured Software Project',
    location: 'Healthcare Workflow System',
    year: '2025',
    category: 'Full-Stack',
    summary:
      'A healthcare management platform focused on organizing patient workflows, clinical scheduling, and structured medical records.',
    architecture:
      'Structured relational database design paired with clean frontend views for organizing appointments, records, and administrative workflows.',
    metrics: [
      { label: 'Sector', value: 'HealthTech' },
      { label: 'Data Layer', value: 'Relational SQL' },
      { label: 'Interface', value: 'Responsive UI' },
    ],
    stack: ['React.js', 'Tailwind CSS', 'REST APIs', 'SQL Database'],
    accentBg: '#EFEAE4',
    accentInk: '#FF5500',
    darkAccentBg: '#251E19',
    darkAccentInk: '#FF7A2F',
  },
  {
    id: 'clothing-ecommerce-client',
    title: 'Clothing E-Commerce & Inventory System',
    client: 'Freelance Client Project',
    location: 'Commercial Retail Solution',
    year: '2025',
    category: 'Client Work',
    summary:
      'End-to-end clothing e-commerce storefront paired with a dedicated admin dashboard, SKU inventory management, and business operations tools.',
    architecture:
      'Custom full-stack commerce application featuring role-protected admin controls, stock tracking, order management, and responsive catalog browsing.',
    metrics: [
      { label: 'Scope', value: 'End-to-End' },
      { label: 'Deliverable', value: 'Store + Admin' },
      { label: 'Module', value: 'Inventory' },
    ],
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Database', 'Admin Panel'],
    accentBg: '#F4EAE0',
    accentInk: '#C44700',
    darkAccentBg: '#271E17',
    darkAccentInk: '#FF853D',
  },
  {
    id: 'car-rental-client',
    title: 'Car Rental Business Website',
    client: 'Freelance Client Project',
    location: 'Client Booking Platform',
    year: '2025',
    category: 'Client Work',
    summary:
      'Custom car rental website featuring structured vehicle presentation, responsive fleet filtering, and a booking-oriented customer interface.',
    architecture:
      'Tailored client-specific frontend and booking workflow designed for mobile-first speed, clear vehicle display, and direct inquiry capture.',
    metrics: [
      { label: 'Scope', value: 'Custom Web' },
      { label: 'Focus', value: 'Fleet Booking' },
      { label: 'Interface', value: 'Responsive UI' },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive UI'],
    accentBg: '#EAECEF',
    accentInk: '#1D4ED8',
    darkAccentBg: '#19202B',
    darkAccentInk: '#60A5FA',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01.',
    category: 'Programming Languages',
    technologies: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
    note: 'Core algorithmic problem solving, OOP, and backend/frontend engineering.',
  },
  {
    index: '02.',
    category: 'Frontend & UI Architecture',
    technologies: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    note: 'Responsive user interfaces, component systems, and clean design execution.',
  },
  {
    index: '03.',
    category: 'Backend & API Engineering',
    technologies: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs'],
    note: 'Authentication, authorization, API integration, and scalable server logic.',
  },
  {
    index: '04.',
    category: 'Databases & Persistence',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL'],
    note: 'Relational schema design, query optimization, and full-stack data modeling.',
  },
  {
    index: '05.',
    category: 'AI & LLM Engineering',
    technologies: ['RAG', 'LangChain', 'LangChain4j', 'Spring AI', 'Prompt Engineering'],
    note: 'Retrieval-augmented workflows and intelligent SaaS platform integrations.',
  },
  {
    index: '06.',
    category: 'Tools, DevOps & CS Core',
    technologies: ['Docker', 'Git & GitHub', 'Postman', 'VS Code', 'IntelliJ IDEA', 'DSA & OOP'],
    note: 'Containerized workflows, debugging, version control, and data structures.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'xopuntech',
    badge: 'Software Engineering',
    role: 'Software Development Engineer',
    company: 'XopunTech Pvt. Ltd.',
    location: 'Industry Experience',
    description:
      'Worked in software development, building and contributing to production software solutions across collaborative engineering workflows.',
    highlights: [
      'Contributed to full-stack feature delivery, code reviews, and structured problem solving.',
      'Collaborated across engineering workflows to ship maintainable application modules.',
    ],
  },
  {
    id: 'bluestock',
    badge: 'Fintech Internship',
    role: 'Software Development Engineer Intern',
    company: 'Bluestock Fintech',
    location: 'Internship',
    description:
      'Gained practical software engineering experience in a fintech product environment.',
    highlights: [
      'Built and tested software components aligned with fintech engineering practices.',
      'Applied debugging, API integration, and structured backend/frontend patterns.',
    ],
  },
  {
    id: 'oasis-infobyte',
    badge: 'Full-Stack Internship',
    role: 'Full Stack Developer Intern',
    company: 'Oasis Infobyte',
    location: 'Internship',
    description:
      'Hands-on full-stack web development across frontend interfaces, backend logic, and database connectivity.',
    highlights: [
      'Developed end-to-end web modules connecting responsive UIs with server endpoints.',
    ],
  },
  {
    id: 'suvidha-foundation',
    badge: 'Web Internship',
    role: 'Web Development Intern',
    company: 'Suvidha Foundation',
    location: 'Internship',
    description:
      'Focused on web development and frontend implementation for real-world organizational initiatives.',
    highlights: [
      'Implemented clean, accessible responsive web pages and interactive UI components.',
    ],
  },
  {
    id: 'advert-marketing',
    badge: 'Web Internship',
    role: 'Web Developer Intern',
    company: 'Advert Marketing',
    location: 'Internship',
    description:
      'Delivered responsive websites and client-facing web interfaces in an agency setting.',
    highlights: [
      'Built mobile-friendly layouts optimized for clarity and cross-device responsiveness.',
    ],
  },
  {
    id: 'freelance-independent',
    badge: '5–10+ Client Projects Delivered',
    role: 'Freelance Full-Stack Developer',
    company: 'Independent Client Practice',
    location: 'India & Remote Clients',
    description:
      'Delivered 5–10+ custom client projects ranging from business websites to full-featured e-commerce platforms and inventory management systems.',
    highlights: [
      'Built a Clothing E-Commerce & Inventory Management system with a dedicated admin dashboard.',
      'Delivered a Car Rental Website with structured vehicle presentation and booking-oriented UI.',
      'Owned requirements gathering, architecture, implementation, and client communication.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'bajaj-hackathon',
    title: 'Bajaj Hackathon Winner',
    subtitle: 'Competitive Engineering',
    detail: 'Won the Bajaj Hackathon by designing and shipping a working software solution under tight time constraints.',
    logos: [
      {
        src: '/assets/aistudio/ce1cb7c0f3a0ac1276a0ea28d700cc68_1de6706e.jpg',
        alt: 'Bajaj logo',
        variant: 'light',
      },
    ],
  },
  {
    id: 'pwc-launchpad',
    title: 'PwC Launchpad',
    subtitle: 'Selected Participant',
    detail: 'Selected to participate in the PwC Launchpad program recognizing strong technical and analytical fundamentals.',
    logos: [
      {
        src: '/assets/aistudio/0184430e4b2d460e470b2f04533566ae_d2891c36.jpg',
        alt: 'PwC logo',
        variant: 'light',
      },
    ],
  },
  {
    id: 'coding-challenges',
    title: '100+ Coding Challenges Solved',
    subtitle: 'LeetCode & GeeksforGeeks',
    detail: 'Solved 100+ data structures and algorithms problems across C++, Java, and Python.',
    logos: [
      {
        src: '/assets/aistudio/266450cdf4cff9bd4bc7bcfd7349fa3b_80482bf5.jpg',
        alt: 'LeetCode logo',
        variant: 'dark',
      },
      {
        src: '/assets/aistudio/images_aba2d51b.jpg',
        alt: 'GeeksforGeeks logo',
        variant: 'circle-dark',
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'kaziranga-btech',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'The Assam Kaziranga University',
    period: 'Expected Graduation: 2027',
    focus: 'Full-Stack Engineering, DSA & AI Systems',
  },
  {
    id: 'royal-academy',
    degree: 'Higher Secondary Education',
    institution: 'Royal Academy Junior College',
    period: '2020 — 2022',
    focus: 'Science Stream',
  },
];

export const CORE_STRENGTHS = [
  'Full-Stack Web Development',
  'Software Engineering',
  'SaaS Product Development',
  'AI-Powered Applications',
  'REST API Development',
  'Database Architecture',
  'E-commerce & Admin Systems',
  'Independent Project Ownership',
];

export const CARD_THEMES: CardThemeConfig[] = [
  {
    id: 'studio-cream',
    label: 'Studio Cream',
    description: 'Warm stone canvas with crisp white cards',
    swatchCanvas: '#F6F4EF',
    swatchCard: '#FFFFFF',
    swatchAccent: '#FF5500',
    isDark: false,
  },
  {
    id: 'obsidian-noir',
    label: 'Obsidian Noir',
    description: 'Matte charcoal cards on deep dark ink',
    swatchCanvas: '#111110',
    swatchCard: '#1B1A18',
    swatchAccent: '#FF6A1A',
    isDark: true,
  },
  {
    id: 'apricot-warm',
    label: 'Apricot Editorial',
    description: 'Warm peach-tinted editorial surfaces',
    swatchCanvas: '#FBF3EA',
    swatchCard: '#FFF9F3',
    swatchAccent: '#E04D00',
    isDark: false,
  },
  {
    id: 'slate-mono',
    label: 'Slate Mono',
    description: 'Cool architectural paper with cobalt focus',
    swatchCanvas: '#F2F4F7',
    swatchCard: '#FFFFFF',
    swatchAccent: '#2563EB',
    isDark: false,
  },
];

export function getCardThemeById(id: string | null | undefined): CardThemeConfig {
  return CARD_THEMES.find((theme) => theme.id === id) ?? CARD_THEMES[0];
}

/**
 * Formats a Date in Asia/Kolkata timezone (IST GMT+5:30) as 24-hour "HH:MM".
 */
export function formatIstTime(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const hour = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  return `${hour}:${minute}`;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(
  data: ContactFormState
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormState, string>> = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!data.engagement.trim()) {
    errors.engagement = 'Please select an engagement type.';
  }

  if (!data.message.trim() || data.message.trim().length < 15) {
    errors.message = 'Please share a brief summary (at least 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
