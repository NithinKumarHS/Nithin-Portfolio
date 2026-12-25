export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'leetcode' | 'email' | 'phone';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyShort: string;
  location: string;
  period: string;
  duration: string;
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack / Backend' | 'AI & Security' | 'Desktop / Archive';
  date: string;
  featured: boolean;
  resumeFeatured: boolean;
  summary: string;
  description: string;
  architecture: string;
  challenges: string[];
  outcomes: string[];
  technologies: string[];
  image?: string;
  githubUrl: string;
  liveUrl?: string;
  accent: 'sky' | 'indigo' | 'emerald' | 'amber';
}

export interface SkillGroup {
  id: string;
  domain: string;
  description: string;
  skills: string[];
  accent: 'sky' | 'indigo' | 'emerald' | 'amber';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
  tag: string;
  isNew?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  icon: 'trophy' | 'users' | 'sparkles';
}

export const PROFILE = {
  name: 'Nithin Kumar S',
  displayName: 'NITHINKUMAR S',
  initials: 'NK',
  role: 'Backend-Focused Software Developer',
  headlineRoles: [
    'Backend Software Engineer',
    'C# & .NET 8 Developer',
    'FastAPI & Gen AI Builder',
    'Full-Stack Developer',
  ],
  location: 'Bengaluru, Karnataka, India',
  email: 'nithinkumarhs88@gmail.com',
  phone: '+91 9108177355',
  phoneFormatted: '+91 91081 77355',
  resumeUrl: './NithinKumar_S_Resume.pdf',
  profileImage: './myphoto.jpg',
  aboutImage: './about image.jpeg',
  availability: 'Open to Backend & Software Engineer Roles',
  summary:
    'Backend-focused software developer (B.E. Computer Science, June 2026, CGPA 8.76/10) with three internships across C#/.NET, Python/FastAPI and full-stack web development. Built a 20+ endpoint REST API on SQL Server, containerised services with Docker, and implemented a security analyser covering 8+ languages. Seeking a Backend or Software Engineer role.',
  aboutParagraphs: [
    'I build reliable backend systems, clean REST APIs, and security-conscious web applications. Across three engineering internships — at AdBox Software (DeltaX), Rooman Technologies, and Varcons Technologies — I have owned production-style APIs end to end in C#/.NET and SQL Server, shipped async Python/FastAPI workflows with Generative AI, and containerised multi-service stacks with Docker.',
    'My academic journey at S J B Institute of Technology (B.E. Computer Science, 2022–2026, CGPA 8.76/10) pairs strong CS fundamentals with practical problem-solving. From designing layered Controller–Service–Repository architectures to building a hybrid static code security analyser covering 8+ languages, I care deeply about maintainability, query performance, and shipping working software.',
  ],
  stats: [
    { value: '8.76', label: 'CGPA / 10', detail: 'B.E. Computer Science' },
    { value: '3', label: 'Internships', detail: 'DeltaX · Rooman · Varcons' },
    { value: '20+', label: 'REST Endpoints', detail: 'Owned end to end in C# & SQL' },
    { value: '8+', label: 'Languages Analysed', detail: 'Hybrid CVE static analyser' },
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/NithinKumarHS',
      handle: '@NithinKumarHS',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nithinkumarhs',
      handle: 'in/nithinkumarhs',
      icon: 'linkedin',
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/NithinKumarHS/',
      handle: 'u/NithinKumarHS',
      icon: 'leetcode',
    },
    {
      label: 'Email',
      href: 'mailto:nithinkumarhs88@gmail.com',
      handle: 'nithinkumarhs88@gmail.com',
      icon: 'email',
    },
    {
      label: 'Phone',
      href: 'tel:+919108177355',
      handle: '+91 91081 77355',
      icon: 'phone',
    },
  ] as SocialLink[],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'deltax',
    role: 'Web Development Intern',
    company: 'AdBox Software Pvt. Ltd. (DeltaX)',
    companyShort: 'DeltaX',
    location: 'Bengaluru',
    period: 'Jun 2026 – Oct 2026',
    duration: '5 mos',
    summary:
      'Owned a REST API backend end to end in C# and SQL Server under the mentorship of a Senior Product Engineer.',
    metrics: [
      { label: 'Endpoints Delivered', value: '20+' },
      { label: 'Stack', value: 'C# · .NET · SQL Server' },
    ],
    highlights: [
      'Owned a REST API backend end to end in C# and SQL Server, delivering 20+ endpoints under the guidance of a Senior Product Engineer.',
      'Trained in C#, ASP.NET and SQL Server; wrote stored procedures and SQL scripts, resolved defects in API and database code, and verified every endpoint with Swagger and Postman.',
    ],
    technologies: [
      'C#',
      'ASP.NET Core Web API',
      'SQL Server',
      'T-SQL',
      'REST APIs',
      'Swagger/OpenAPI',
      'Postman',
    ],
  },
  {
    id: 'rooman',
    role: 'SDE Intern, Web Development & Gen AI',
    company: 'Rooman Technologies Pvt. Ltd.',
    companyShort: 'Rooman',
    location: 'Bengaluru',
    period: 'Feb 2026 – May 2026',
    duration: '4 mos',
    summary:
      'Built full-stack web apps powered by Generative AI, async FastAPI pipelines, and multi-service Docker deployments.',
    metrics: [
      { label: 'Focus', value: 'Gen AI & Async APIs' },
      { label: 'Deployment', value: 'Docker Multi-Service' },
    ],
    highlights: [
      'Developed full-stack web apps with Generative AI features using Python, FastAPI, React and JavaScript.',
      'Wrote REST APIs and async workflows for real-time data handling and background task processing.',
      'Containerised components with Docker, handling image builds and multi-service deployments; participated in code reviews and Git workflows.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React.js',
      'REST APIs',
      'Docker',
      'Git/GitHub',
      'LLM',
    ],
  },
  {
    id: 'varcons',
    role: 'Full Stack Web Development Intern',
    company: 'Varcons Technologies Pvt. Ltd.',
    companyShort: 'Varcons',
    location: 'Bengaluru',
    period: 'Oct 2024 – Dec 2024',
    duration: '3 mos',
    summary:
      'Shipped 3 responsive web applications under tight timelines with tuned MySQL schemas and full-stack debugging.',
    metrics: [
      { label: 'Web Apps Shipped', value: '3' },
      { label: 'Database', value: 'MySQL' },
    ],
    highlights: [
      'Built responsive UIs in HTML, CSS and JavaScript for 3 web apps within tight deadlines.',
      'Created MySQL schemas, tuned queries for performance, and debugged issues across frontend, backend and database layers.',
    ],
    technologies: ['HTML/CSS', 'MySQL', 'SQL', 'Git/GitHub', 'VS Code'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'movie-api',
    title: 'Movie Management REST API',
    subtitle: 'Layered .NET 8 backend with JWT auth, Dapper & SQL Server',
    category: 'Full-Stack / Backend',
    date: 'Aug 2026',
    featured: true,
    resumeFeatured: true,
    summary:
      'Production-structured C# / ASP.NET Core Web API managing 5 core media resources with JWT auth, centralised exception handling, and Supabase poster storage.',
    description:
      'Built CRUD endpoints for 5 resources (movies, actors, producers, genres, reviews) using a clean layered Controller–Service–Repository architecture on .NET 8 and SQL Server with Dapper.',
    architecture:
      'Controller → Service → Repository layered architecture with DTO validation, centralised exception middleware, JWT Bearer authentication, Dapper micro-ORM against SQL Server, and Supabase Storage for media assets.',
    challenges: [
      'Modelling relational entities cleanly across movies, actors, producers, genres, and reviews with efficient Dapper queries.',
      'Centralising validation and exception handling so API consumers receive consistent, predictable error contracts.',
      'Integrating external Supabase Storage securely for movie poster uploads without bloating the SQL database.',
    ],
    outcomes: [
      'Delivered complete CRUD coverage across 5 interconnected domain resources.',
      'Implemented JWT-based registration and login flows verified thoroughly via Swagger/OpenAPI and Postman.',
    ],
    technologies: [
      'C#',
      '.NET 8',
      'ASP.NET Core Web API',
      'SQL Server',
      'Dapper',
      'JWT',
      'REST APIs',
      'Swagger/OpenAPI',
      'Postman',
    ],
    githubUrl: 'https://github.com/NithinKumarHS/MovieAPI',
    accent: 'sky',
  },
  {
    id: 'security-analyser',
    title: 'AI-Powered Code Security & Dependency Risk Analyser',
    subtitle: 'Hybrid static analyser detecting CVEs across 8+ languages',
    category: 'AI & Security',
    date: 'Aug – Dec 2025',
    featured: true,
    resumeFeatured: true,
    summary:
      'Hybrid static analysis engine combining regex, AST parsing, and taint tracking with NVD dependency scanning and LLM-generated remediation in a real-time React dashboard.',
    description:
      'Built a hybrid static analyser (regex, AST, taint tracking) that detects CVEs in 8+ languages with fewer false positives. Paired with NVD-backed dependency scanning, LLM-generated fixes, and a real-time React dashboard; demoed to faculty and approved.',
    architecture:
      'FastAPI backend orchestrates a 3-stage hybrid pipeline (regex scanning → AST parsing → taint tracking), enriches package findings against the NVD API, requests contextual fixes from an LLM, and streams structured risk scores to a React.js dashboard.',
    challenges: [
      'Reducing false positives inherent in regex-only scanners by combining AST context with taint tracking across 8+ programming languages.',
      'Mapping real-world dependency manifests to live NVD vulnerability records and presenting actionable remediation steps.',
      'Keeping the React findings dashboard responsive in real time while backend scans and LLM fixes execute.',
    ],
    outcomes: [
      'Covered 8+ languages with noticeably fewer false positives than naive pattern matching.',
      'Successfully demoed to university faculty and approved as a major engineering project.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React.js',
      'HTML/CSS',
      'NVD API',
      'LLM',
      'REST APIs',
      'Git/GitHub',
    ],
    image: './AIPCSDRA.png',
    githubUrl:
      'https://github.com/NithinKumarHS/AI-Powered-Code-Security-Dependency-Risk-Analyzer',
    accent: 'indigo',
  },
  {
    id: 'gotogether',
    title: 'GoTogether: Real-Time Ride Pooling Platform',
    subtitle: 'Role-based React, Node.js & MongoDB ridesharing prototype',
    category: 'Full-Stack / Backend',
    date: 'Mar 2025',
    featured: true,
    resumeFeatured: true,
    summary:
      'Full-stack ride-pooling web app with dedicated Passenger and Driver dashboards, ride search, posting, rewards, payments, and user profiles.',
    description:
      'Created a React-based ride-pooling prototype with Passenger and Driver dashboards, ride search, and ride-posting features. Integrated role-based navigation and interactive screens for ride management, rewards, payments, and user profiles.',
    architecture:
      'React.js frontend with role-scoped routing (Passenger / Driver) backed by Node.js REST endpoints and MongoDB collections for rides, user profiles, and rewards.',
    challenges: [
      'Designing distinct, intuitive navigation flows for both Passengers and Drivers inside one cohesive interface.',
      'Managing ride search, posting, rewards, and payment screens smoothly with consistent state across views.',
    ],
    outcomes: [
      'Deployed a live interactive preview hosted on Render for end-to-end walkthroughs.',
      'Delivered role-based dashboards covering ride coordination, rewards, payments, and profiles.',
    ],
    technologies: ['React.js', 'HTML/CSS', 'Node.js', 'MongoDB', 'Render', 'REST APIs'],
    image: './GoTogether.jpg',
    githubUrl: 'https://github.com/NithinKumarHS/GoTogether',
    liveUrl: 'https://frontend-gotogether.onrender.com/',
    accent: 'emerald',
  },
  {
    id: 'inventory',
    title: 'Inventory Management System',
    subtitle: 'Java Swing desktop app with MySQL/JDBC & MVC architecture',
    category: 'Full-Stack / Backend',
    date: 'Feb – May 2025',
    featured: true,
    resumeFeatured: true,
    summary:
      'Role-based inventory system supporting 4 CRUD operations, real-time search, MySQL/JDBC persistence, and separate Admin and Staff dashboards.',
    description:
      'Implemented a Java Swing inventory system with 4 CRUD operations, real-time search, MySQL/JDBC, and 2 role-based dashboards (Admin and Staff) using Java OOP and MVC.',
    architecture:
      'Desktop MVC architecture written in Java OOP with Swing views, controller-driven event handling, and a JDBC persistence layer communicating directly with MySQL.',
    challenges: [
      'Separating UI presentation cleanly from database queries using strict MVC layering in Swing.',
      'Supporting instant search and accurate state refreshes across both Admin and Staff role views.',
    ],
    outcomes: [
      'Implemented all 4 CRUD operations with real-time search and reliable MySQL/JDBC persistence.',
      'Delivered 2 role-based dashboards tailored to Admin and Staff workflows.',
    ],
    technologies: ['Java', 'OOP', 'MySQL', 'SQL', 'JDBC', 'MVC'],
    image: './inventory.jpg',
    githubUrl: 'https://github.com/NithinKumarHS/InventoryManagementSystem',
    accent: 'amber',
  },
  {
    id: 'skin-tone-ml',
    title: 'Skin Tone Detection for Enhanced ML',
    subtitle: 'Desktop computer vision app using OpenCV & pre-trained ML',
    category: 'AI & Security',
    date: '2024',
    featured: false,
    resumeFeatured: false,
    summary:
      'Earlier academic project exploring inclusive AI-driven diagnostics with OpenCV, PIL, Tkinter, and a pre-trained skin tone classification model.',
    description:
      'Developed a desktop application for skin tone detection using a pre-trained model with Tkinter for an interactive GUI, utilizing OpenCV and PIL for image processing and display.',
    architecture:
      'Python desktop GUI (Tkinter) wrapping an OpenCV and PIL preprocessing pipeline connected to a pre-trained classification model.',
    challenges: [
      'Normalizing lighting and image formats cleanly before passing inputs to the pre-trained model.',
    ],
    outcomes: [
      'Delivered an interactive desktop utility demonstrating inclusive skin tone classification.',
    ],
    technologies: ['Python', 'OpenCV', 'ML'],
    image: './skin.jpg',
    githubUrl: 'https://github.com/NithinKumarHS/Skin-Tone-Detection',
    accent: 'indigo',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    domain: 'Languages',
    description: 'Core programming & querying languages used daily.',
    skills: ['C#', 'SQL', 'Java', 'Python', 'C', 'HTML/CSS'],
    accent: 'sky',
  },
  {
    id: 'backend',
    domain: 'Backend Engineering',
    description: 'APIs, architecture patterns, auth, and async services.',
    skills: [
      'ASP.NET Core Web API',
      '.NET 8',
      'OOP',
      'REST APIs',
      'JWT',
      'Dapper',
      'FastAPI',
      'Node.js',
    ],
    accent: 'indigo',
  },
  {
    id: 'frontend-db',
    domain: 'Frontend & Databases',
    description: 'Interactive interfaces and relational / document stores.',
    skills: ['React.js', 'SQL Server', 'T-SQL', 'MySQL', 'MongoDB'],
    accent: 'emerald',
  },
  {
    id: 'tools-deploy',
    domain: 'Tools & Deployment',
    description: 'Containers, API verification, cloud hosts, and editors.',
    skills: [
      'Docker',
      'Git/GitHub',
      'Postman',
      'Swagger/OpenAPI',
      'Render',
      'Vercel',
      'Visual Studio',
      'VS Code',
    ],
    accent: 'amber',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-cs',
    degree: 'B.E. in Computer Science',
    institution: 'S J B Institute of Technology',
    location: 'Bengaluru',
    period: '2022 – Jun 2026',
    score: 'CGPA 8.76 / 10',
    details:
      'Focused on software engineering, backend systems, databases, OOP, and applied security analysis. Completed 3 industry internships alongside academic coursework.',
  },
  {
    id: 'puc',
    degree: 'Pre-University Education',
    institution: 'Mahila Samaja PU College',
    location: 'Karnataka',
    period: '2022',
    score: '93.6%',
    details: 'Science and mathematics foundation.',
  },
  {
    id: 'sslc',
    degree: 'Secondary Education',
    institution: 'Navachethana English Medium High School',
    location: 'Karnataka',
    period: '2020',
    score: '92%',
    details: 'Strong academic foundation across science, mathematics, and computing.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'deltax-spa',
    title: 'Building Web Apps using SPAs and Web APIs',
    issuer: 'DeltaX',
    description:
      'Hands-on training covering Single Page Applications, RESTful Web API design, C#, ASP.NET, and SQL Server integration.',
    tag: 'Backend & SPA',
    isNew: true,
  },
  {
    id: 'ethnotech-java',
    title: 'Advanced Java',
    issuer: 'Ethnotech',
    description:
      'Practical experience in core and advanced Java including JDBC and Swing, applied to build a functional desktop inventory application.',
    tag: 'Java & JDBC',
  },
  {
    id: 'varcons-fswd',
    title: 'Full Stack Web Development',
    issuer: 'Varcons Technologies Pvt. Ltd.',
    description:
      'Foundational and applied full-stack development across frontend interfaces, backend logic, and MySQL database engineering.',
    tag: 'Full-Stack',
  },
];

export const projectMatchesSkill = (project: ProjectItem, skill: string): boolean => {
  const target = skill.trim().toLowerCase();
  return project.technologies.some((tech) => tech.trim().toLowerCase() === target);
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hackathons',
    title: 'Multiple Hackathon Finalist',
    description:
      'Reached the final round in multiple hackathons by shipping working prototypes under tight time constraints.',
    icon: 'trophy',
  },
  {
    id: 'ieee',
    title: 'IEEE Student Club Member',
    description:
      'Active member of the IEEE Student Club, collaborating with peers on technical initiatives and workshops.',
    icon: 'users',
  },
  {
    id: 'ms-ai-chai',
    title: 'Microsoft AI & Chai Meetup',
    description:
      'Attended the Microsoft AI & Chai meetup in Bengaluru to stay current with applied AI and developer tooling.',
    icon: 'sparkles',
  },
];
