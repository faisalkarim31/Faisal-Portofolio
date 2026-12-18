import { ExperienceItem, ProjectItem, SkillItem, SocialLink } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Faisal Karim',
  nickname: 'Faisal',
  role: 'Full Stack & Backend Developer',
  location: 'Surabaya, Indonesia',
  availability: 'Open to Full Stack & Backend Developer Roles & Project Collaborations',
  status: 'Ready to build impactful digital products',
  email: 'karimfaisal3452@gmail.com',
  github: 'https://github.com/karimfaisal',
  linkedin: 'https://linkedin.com/in/karimfaisal',
  avatar: '/media/profile-faisal-karim.jpg',
  tagline: 'Building reliable end-to-end web applications, connecting interactive user interfaces with modern backend and database architectures.',
  bioShort:
    'Software Developer specializing in Golang, Laravel, React.js, and PostgreSQL. Experienced in architecting and delivering scalable, end-to-end web solutions—from database design and server infrastructure to responsive user interfaces.',
  stats: [
    { value: '1-2', label: 'Years of Experience', metric: '1-2 yrs' },
    { value: '15+', label: 'Completed Projects', metric: '15+ live' },
    { value: '100%', label: 'Dedication to Growth', metric: '100%' },
    { value: '<0.8s', label: 'Average Web LCP', metric: '<0.8s LCP' },
  ],
};

export const ABOUT_CONTENT = {
  greeting: "Hello! I'm Faisal Karim",
  narrative1:
    'My journey in software engineering is driven by building reliable, end-to-end digital solutions that solve real-world business problems. As a Software Developer with hands-on experience in backend engineering and full-stack web applications, I focus on transforming complex operational workflows into clean, maintainable systems—from database schema design and RESTful API logic to responsive user interfaces.',
  narrative2:
    'I specialize in developing scalable backends using Golang and Laravel PHP, paired with modern React.js frontends and relational databases like PostgreSQL and MySQL. Whether architecting high-throughput loyalty platforms, role-based school financial systems, or commercial gaming marketplaces, I prioritize clean code, data integrity, and smooth cross-service integration.',
  narrative3:
    'Beyond writing application code, I handle the full delivery lifecycle—implementing Docker containerization, managing VPS deployments, configuring domains and SSL, and maintaining production servers. Adaptable and detail-oriented, I thrive in collaborative, agile team environments and continuously refine my craft to deliver dependable software from concept to production.',
  pillars: [
    {
      title: 'End-to-End Mindset',
      description: 'Understanding seamless integration across user interfaces, RESTful APIs, and database optimization.',
    },
    {
      title: 'Clean & Modular Code',
      description: 'Writing clean, well-structured, type-safe code with TypeScript that is easy for teams to maintain.',
    },
    {
      title: 'Continuous Growth',
      description: 'Quick to adopt new stacks, committed to engineering best practices, and open to constructive feedback.',
    },
  ],
  quickFacts: [
    { label: 'Location', value: 'Surabaya, Indonesia (WIB / UTC+7)' },
    { label: 'Education', value: 'B.Sc. in Information Systems (S.Kom.)' },
    { label: 'Specialization', value: 'Golang, Laravel, React.js, PostgreSQL, Docker' },
    { label: 'Languages', value: 'Indonesian (Native), English (Conversational)' },
  ],
  collaborationReadiness:
    'Open to Full Stack & Backend Developer roles, freelance projects, and technical collaborations. Ready to deliver end-to-end web applications, RESTful APIs, and scalable backend architectures.',
};

export const SKILLS_DATA: SkillItem[] = [
  // 1. Languages (5 items)
  {
    id: 'lang-js',
    name: 'JavaScript',
    category: 'Languages',
    highlight: 'Asynchronous programming, DOM manipulation, modern syntax, and API integration.',
  },
  {
    id: 'lang-html',
    name: 'HTML5',
    category: 'Languages',
    highlight: 'Semantic markup, accessible web structure, and responsive layout foundations.',
  },
  {
    id: 'lang-sql',
    name: 'SQL & PostgreSQL',
    category: 'Languages',
    highlight: 'Relational schema design, complex queries, indexing, and database optimization.',
  },
  {
    id: 'lang-go',
    name: 'Go (Golang)',
    category: 'Languages',
    highlight: 'High-performance backend services, RESTful APIs, concurrency, and clean business logic.',
  },
  {
    id: 'lang-php',
    name: 'PHP',
    category: 'Languages',
    highlight: 'Server-side web development, MVC architecture, and backend application logic.',
  },

  // 2. Frameworks (4 items)
  {
    id: 'fw-react',
    name: 'React.js',
    category: 'Frameworks',
    highlight: 'Component-based UI architecture, state management, hooks, and seamless API integration.',
  },
  {
    id: 'fw-next',
    name: 'Next.js',
    category: 'Frameworks',
    highlight: 'Full-stack React applications, server-side rendering, routing, and modern web interfaces.',
  },
  {
    id: 'fw-tailwind',
    name: 'Tailwind CSS',
    category: 'Frameworks',
    highlight: 'Utility-first styling, responsive design systems, and clean dark/light UI layouts.',
  },
  {
    id: 'fw-laravel',
    name: 'Laravel',
    category: 'Frameworks',
    highlight: 'Full-stack PHP web applications, Eloquent ORM, authentication, RBAC, and REST APIs.',
  },

  // 3. Tools (5 items)
  {
    id: 'tool-git',
    name: 'Git',
    category: 'Tools',
    highlight: 'Version control, branching workflows, collaborative code reviews, and repository management.',
  },
  {
    id: 'tool-docker',
    name: 'Docker',
    category: 'Tools',
    highlight: 'Containerized development and production environments for consistent application deployment.',
  },
  {
    id: 'tool-postman',
    name: 'Postman',
    category: 'Tools',
    highlight: 'RESTful API testing, endpoint debugging, request collections, and response validation.',
  },
  {
    id: 'tool-vercel',
    name: 'Vercel',
    category: 'Tools',
    highlight: 'Frontend and full-stack web deployment, preview environments, and domain configuration.',
  },
  {
    id: 'tool-plane',
    name: 'Plane',
    category: 'Tools',
    highlight: 'Agile project management, sprint planning, issue tracking, and task workflows.',
  },

  // 4. AI Tools (2 items)
  {
    id: 'ai-claude',
    name: 'Claude',
    category: 'AI Tools',
    highlight: 'AI-assisted coding, architectural brainstorming, debugging, and development workflow acceleration.',
  },
  {
    id: 'ai-gemini',
    name: 'Gemini',
    category: 'AI Tools',
    highlight: 'Rapid prototyping, code review assistance, documentation, and problem-solving support.',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-loyalty-plus',
    title: 'Loyalty +',
    description:
      'Engineered high-performance Golang backend services, RESTful APIs, and optimized PostgreSQL schemas alongside React.js interfaces to power real-time customer rewards, point accrual, and promotional campaigns.',
    overviewLead:
      'Built a scalable loyalty and promotions ecosystem engineered for high-throughput point processing, low-latency API responses, and seamless web-to-mobile customer engagement.',
    fullOverview:
      'Contributed across the full Software Development Life Cycle (SDLC) to develop and maintain a loyalty management platform enabling retail and service-based businesses to administer customer rewards, point balances, and targeted promotions. Engineered robust backend services and complex business rules in Golang, designed RESTful API endpoints for reliable communication across web and mobile clients, and optimized PostgreSQL database schemas to ensure fast transaction processing and scalability. On the frontend, built responsive React.js web interfaces and resolved UI/UX bugs for smooth API integration, while upholding code quality through active code reviews.',
    image: '/media/project-loyalty-plus.png',
    category: 'Loyalty System',
    techStack: ['Golang', 'React.js', 'PostgreSQL', 'RESTful APIs'],
    metrics: '',
    featured: true,
    liveUrl: '',
    demoUrl: '',
    demoDisabledReason: 'Demo unavailable (proprietary client system)',
    githubUrl: '',
    clientOrContext: 'Meda Technology (Surabaya)',
    timeline: '6 Months (Nov 2025 – Apr 2026)',
    roleInProject: 'Full Stack Developer',
    problemStatement: '',
    solutionOverview: '',
    architectureHighlights: [],
    engineeringChallenges: [],
    performanceBenchmarks: [],
    keyFeatures: [
      'Scalable Golang backend services and complex loyalty business rules',
      'RESTful API endpoints connecting web and mobile clients',
      'Optimized PostgreSQL schemas for fast point & transaction processing',
      'Responsive React.js interfaces and collaborative code reviews',
    ],
  },
  {
    id: 'proj-game-catalog',
    title: 'Game Catalog',
    description:
      'Developed a full-stack game account catalog platform using Laravel PHP and PostgreSQL, featuring a secure middleman/escrow workflow and containerized Docker environments.',
    overviewLead:
      'End-to-end gaming catalog and marketplace platform engineered with Laravel, PostgreSQL, secure escrow transaction workflows, and containerized production infrastructure.',
    fullOverview:
      'Designed and developed a full-stack game account catalog platform tailored for Microboy (Pro Player PUBG Mobile). Built the PostgreSQL database architecture, backend business logic, and responsive user interface using Laravel PHP to streamline product listings, client inquiries, and a secure middleman/escrow communication workflow. Implemented Docker containerization to ensure consistent environments from development to production release, complete with domain and SSL configuration.',
    image: '/media/project-game-catalog.png',
    category: 'Gaming Marketplace',
    techStack: ['Laravel', 'PHP', 'Docker', 'PostgreSQL'],
    metrics: '',
    featured: true,
    liveUrl: 'https://stockbymicroboy.com/',
    demoUrl: 'https://stockbymicroboy.com/',
    githubUrl: '',
    clientOrContext: 'Microboy (Pro Player PUBG Mobile)',
    timeline: '3 Months (Jul 2026 – Sep 2026)',
    roleInProject: 'Full Stack Developer',
    problemStatement: '',
    solutionOverview: '',
    architectureHighlights: [],
    engineeringChallenges: [],
    performanceBenchmarks: [],
    keyFeatures: [
      'Full-stack game account catalog and marketplace built with Laravel PHP',
      'PostgreSQL database architecture and structured listing workflows',
      'Secure middleman/escrow communication workflow for buyer inquiries',
      'Dockerized deployment with production domain and SSL setup',
    ],
  },
  {
    id: 'proj-school-mini-bank',
    title: 'School Mini Bank System',
    description:
      'Developed a school financial ledger and mini-bank web application using Laravel PHP with dual-role access control (Teacher Admin & Student Teller) to manage account holders, deposits, withdrawals, and transaction logs.',
    overviewLead:
      'A structured school financial record-keeping and mini-bank platform designed to streamline student, teacher, and parent savings operations while serving as a practical banking simulation for students.',
    fullOverview:
      'Designed and developed a web-based mini-bank financial recording application tailored for Giki School (Surabaya). Implemented strict Role-Based Access Control (RBAC) separating supervisory teachers as Admins and rotating student operators as Tellers. Built comprehensive CRUD modules for customer (account holder) management—covering students, teachers, parents, and staff—alongside accurate deposit, withdrawal, and balance-tracking transaction ledgers to ensure transparent, auditable daily financial reporting.',
    image: '/media/project-school-mini-bank.png',
    category: 'Mini Bank',
    techStack: ['Laravel', 'PHP', 'Filament', 'MySQL'],
    metrics: '',
    featured: true,
    liveUrl: '',
    demoUrl: '',
    demoDisabledReason: 'Demo unavailable (local school deployment)',
    githubUrl: 'https://github.com/faisalkarim31/bank-mini',
    clientOrContext: 'Giki School (Surabaya)',
    timeline: '2 Months (Sep 2026 – Oct 2026)',
    roleInProject: 'Full Stack Developer',
    problemStatement: '',
    solutionOverview: '',
    architectureHighlights: [],
    engineeringChallenges: [],
    performanceBenchmarks: [],
    keyFeatures: [
      'Dual-role access control separating Teacher Admins and Student Tellers',
      'Account holder CRUD for students, teachers, parents, and school staff',
      'Deposit, withdrawal, and real-time balance-tracking transaction ledgers',
      'Filament-powered admin panel backed by Laravel PHP and MySQL',
    ],
  },
  {
    id: 'proj-dental-care',
    title: 'Dental Care',
    description:
      'Developed a full-stack electronic medical record system using Laravel PHP and MySQL to digitize patient data management, treatment histories, and clinical workflows.',
    overviewLead:
      'A digitized clinical medical record platform engineered to streamline patient administration, dental treatment tracking, and daily clinic operations.',
    fullOverview:
      'Designed and developed a full-stack electronic medical record system during an onsite university internship to replace manual paper-based patient records at Dental Care drg. Sri Kurniati. Built secure MySQL database integration, strict backend data validation, and a responsive user interface using Laravel PHP so clinical staff and dentists can efficiently record, search, and manage patient histories and treatment logs.',
    image: '/media/project-dental-care.png',
    category: 'Healthcare',
    techStack: ['Laravel', 'PHP', 'MySQL'],
    metrics: '',
    featured: true,
    liveUrl: '',
    demoUrl: '',
    demoDisabledReason: 'Demo unavailable (internal clinic system)',
    githubUrl: 'https://github.com/faisalkarim31/dental-care',
    clientOrContext: 'Dental Care drg. Sri Kurniati (Surabaya)',
    timeline: '3 Months (Mar 2022 – May 2022)',
    roleInProject: 'Full Stack Developer (Web Developer Intern)',
    problemStatement: '',
    solutionOverview: '',
    architectureHighlights: [],
    engineeringChallenges: [],
    performanceBenchmarks: [],
    keyFeatures: [
      'Digitized patient data management replacing manual paper records',
      'Dental treatment history and clinical visit logging',
      'Secure MySQL database integration with strict Laravel backend validation',
      'Responsive clinical interface for fast patient lookup and record updates',
    ],
  },
  {
    id: 'proj-web-toko',
    title: 'Web Toko (E-Commerce Web App)',
    description:
      'Aplikasi web toko berbasis Laravel untuk pengelolaan katalog produk, alur belanja/keranjang, dan manajemen data transaksi.',
    overviewLead:
      'Aplikasi web e-commerce berbasis Laravel PHP dan MySQL yang dirancang untuk mengelola katalog produk, keranjang belanja, hingga pencatatan transaksi secara terstruktur.',
    fullOverview:
      'Web Toko (E-Commerce Web App) merupakan platform toko online full-stack yang dibangun menggunakan Laravel, PHP, dan MySQL. Aplikasi ini mencakup pengelolaan katalog dan kategori produk, alur pemilihan barang ke keranjang belanja (cart), proses checkout, serta manajemen data pesanan dan transaksi secara terpusat.',
    image: '/media/project-web-toko.jpg',
    category: 'E-Commerce',
    techStack: ['Laravel', 'PHP', 'MySQL'],
    metrics: '',
    featured: true,
    liveUrl: '',
    demoUrl: '',
    demoDisabledReason: 'Demo unavailable (source code available on GitHub)',
    githubUrl: 'https://github.com/faisalkarim31/Web-Toko',
    clientOrContext: 'Personal Portfolio Project',
    timeline: 'Full-Stack Web App',
    roleInProject: 'Full Stack Developer',
    problemStatement: '',
    solutionOverview: '',
    architectureHighlights: [],
    engineeringChallenges: [],
    performanceBenchmarks: [],
    keyFeatures: [
      'Pengelolaan katalog dan kategori produk berbasis Laravel PHP',
      'Alur belanja dan manajemen keranjang (cart) interaktif',
      'Manajemen data pesanan serta pencatatan transaksi di MySQL',
      'Source code tersedia secara terbuka di GitHub repository',
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: 'Jul 2026 – Present',
    role: 'Full Stack Developer',
    company: 'Interna Softmedia',
    companyLocation: 'Surabaya, Indonesia',
    workMode: 'Hybrid / Remote',
    summary:
      'Delivering end-to-end web applications, database architectures, and containerized production deployments for commercial clients.',
    achievements: [
      'Developed a full-stack game account catalog and marketplace platform (featuring PUBG Mobile pro player client Microboy) using Laravel, implementing a secure middleman/escrow communication workflow for transactions.',
      'Designed the database architecture, backend logic, and user interface to seamlessly support product listings and client inquiries.',
      'Deployed and managed application environments on VPS, configuring domains, SSL, and server blocks for seamless production release.',
      'Implemented Docker containerization to ensure consistent development and production environments across servers.',
    ],
    technologies: ['Laravel', 'PHP', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'exp-2',
    period: 'Nov 2025 – Apr 2026',
    role: 'Backend Developer Intern',
    company: 'Meda Technology',
    companyLocation: 'Surabaya, Indonesia',
    workMode: 'Onsite',
    summary:
      'Engineered high-performance Golang backend services and contributed to React.js web interfaces for an enterprise loyalty and rewards platform.',
    achievements: [
      'Engineered and maintained robust backend services for web and mobile platforms using Golang, focusing on high-performance data processing and system reliability.',
      'Designed and implemented RESTful API endpoints and complex business logic to facilitate seamless communication between services.',
      'Optimized database schemas and managed data structures to improve overall system response times and scalability.',
      'Contributed to frontend development by building new React.js web pages and resolving UI/UX bugs, ensuring seamless integration with backend APIs.',
      'Collaborated cross-functionally within the full SDLC, from system design to deployment, while maintaining high code quality through active participation in code reviews.',
    ],
    technologies: ['Golang', 'React.js', 'PostgreSQL', 'RESTful APIs'],
  },
  {
    id: 'exp-3',
    period: 'Feb 2022 – Jul 2022',
    role: 'Frontend Developer (Studi Independen - MSIB)',
    company: 'Binar Academy',
    companyLocation: 'Indonesia',
    workMode: 'Remote',
    summary:
      'Completed a government-sponsored intensive frontend engineering program focused on modern React.js web development and agile team delivery.',
    achievements: [
      'Completed an intensive frontend development program focusing on modern web technologies, JavaScript, and React.js.',
      'Developed and delivered a collaborative final project from scratch using Agile Scrum methodology and RESTful API integration.',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML5', 'Tailwind CSS', 'Git'],
  },
  {
    id: 'exp-4',
    period: 'Mar 2022 – May 2022',
    role: 'Web Developer Intern',
    company: 'Dental Care drg. Sri Kurniati',
    companyLocation: 'Surabaya, Indonesia',
    workMode: 'Onsite',
    summary:
      'Built a full-stack electronic medical record system to digitize patient administration and clinical workflows.',
    achievements: [
      'Developed a full-stack Medical Record System using Laravel to digitize and streamline patient data management.',
      'Implemented secure MySQL database integration, backend validation, and responsive UI for clinical staff.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL'],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'soc-github',
    name: 'GitHub',
    url: 'https://github.com/karimfaisal',
    username: '@karimfaisal',
    icon: 'Github',
  },
  {
    id: 'soc-linkedin',
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/karimfaisal',
    username: 'Faisal Karim',
    icon: 'Linkedin',
  },
  {
    id: 'soc-instagram',
    name: 'Instagram',
    url: 'https://instagram.com/karimfaisal',
    username: '@karimfaisal',
    icon: 'Instagram',
  },
  {
    id: 'soc-email',
    name: 'Direct Email',
    url: 'mailto:karimfaisal3452@gmail.com',
    username: 'karimfaisal3452@gmail.com',
    icon: 'Mail',
  },
];
