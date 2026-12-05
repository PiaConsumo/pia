export type SkillDomainId =
  | 'languages'
  | 'web'
  | 'mobile'
  | 'database'
  | 'iot';

export interface SkillGroup {
  id: SkillDomainId;
  title: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export type ProjectCategory = 'Web Development' | 'Mobile App' | 'IoT & Hardware';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  demoUrl: string;
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  period: string;
  location: string;
  status: string;
  achievements: string[];
  coursework: string[];
}

export type CertificateCategory =
  | 'Certification'
  | 'Training & Seminar'
  | 'Award';

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  description: string;
  image?: string;
  imageAlt?: string;
  credentialRef: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export const PORTFOLIO_PROFILE = {
  brandMark: 'Pia',
  fullName: 'Pia A. Consumo',
  headlineRole: 'Information Technology Student & Aspiring Software Developer',
  heroSummary:
    "I'm an IT student focused on building practical web applications and working with databases as I grow into a software developer.",
  location: '[City, Country]',
  availability: 'Open to Internships & Junior Roles',
  degreeShort: 'B.S. Information Technology',
  focusSummary: 'Full-Stack Web · Mobile · IoT',
  profileImage: '/assets/aistudio/image_eb399929.png',
  profileImageAlt: 'Portrait of Pia A. Consumo',
  email: 'consumopia277@gmail.com',
  githubHandle: 'https://github.com/PiaConsumo',
  githubUrl: 'https://github.com/PiaConsumo',
  about: {
    introduction:
      'I am an Information Technology student passionate about writing maintainable software and bridging clean user interfaces with dependable backend and hardware systems. Use this section to summarize your personal journey, technical curiosity, and hands-on engineering habits.',
    educationOverview:
      'Currently pursuing a Bachelor of Science in Information Technology, majoring in Software Technology, at West Visayas State University - Lambunao Campus, focusing on software engineering, relational database design, web application development, and practical system architecture.',
    careerGoals:
      'My goal is to join an engineering team where I can contribute to production web and mobile software, deepen my understanding of distributed systems and cloud infrastructure, and build practical tools that solve real everyday problems.',
    interests: [
      'Full-Stack TypeScript & Clean API Design',
      'Cross-Platform Mobile Interfaces',
      'Database Query Optimization & Data Modeling',
      'Microcontrollers, Sensors & Edge Telemetry',
    ],
  },
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'https://github.com/PiaConsumo',
      url: 'https://github.com/PiaConsumo',
    },
  ] as SocialLink[],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'web',
    title: 'Web Development',
    summary:
      'Building clean webpage layouts, navigation bars, forms, and responsive styling.',
    items: [
      {name: 'HTML5 and CSS', context: 'Semantic structure & responsive page styling'},
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    summary:
      'Organizing structured tables, relationships, and basic relational queries.',
    items: [
      {name: 'MySQL', context: 'Tables, constraints & relational queries'},
      {name: 'ERD & Normalization', context: 'Entity modeling & table structure'},
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-web-workspace',
    title: 'Consumo Website',
    category: 'Web Development',
    year: '2024',
    shortDescription:
      'A gadget storefront webpage featuring a top navigation bar, order buttons, and a three-column product showcase for tablets, smartphones, and laptops.',
    fullDescription:
      'Built using HTML5 and CSS, Consumo Website presents an electronics storefront layout with a dark navigation header, clear call-to-action buttons, and a clean three-card product grid.',
    technologies: ['HTML5 and CSS'],
    image: '/assets/aistudio/image_4d911273.png',
    imageAlt: 'Consumo Website e-commerce storefront screenshot',
    githubUrl: 'https://github.com/PiaConsumo/CONSUMOPIA_WEBSITE',
    demoUrl: 'https://example.com/demo-web-portal',
    highlights: [
      'Navigation bar with Home, About us, Contact us, Place order, and Add to cart buttons',
      'Three-column product card layout displaying tablets, smartphones, and laptops',
      'Clean card shadows, spacing, and legible typography across sections',
    ],
  },
  {
    id: 'project-mobile-companion',
    title: 'Login - Signup',
    category: 'Web Development',
    year: '2024',
    shortDescription:
      'A dark-themed authentication interface with Log In and Sign Up views, credential input fields, and clean form styling.',
    fullDescription:
      'Designed and styled with HTML5 and CSS, this project focuses on user authentication screens featuring structured email and password inputs, remember-me options, and centered dark card layout.',
    technologies: ['HTML5 and CSS'],
    image: '/src/assets/images/project_login_signup_1795620847214.jpg',
    imageAlt: 'Dark-mode Login and Sign Up authentication interface',
    githubUrl: 'https://github.com/PiaConsumo',
    demoUrl: 'https://example.com/demo-mobile-app',
    highlights: [
      'Tab-style layout switching between Log In and Sign Up views',
      'Styled email and password form fields with clear labels and focus states',
      'Centered dark card composition with balanced spacing and readable controls',
    ],
  },
  {
    id: 'project-iot-telemetry',
    title: 'Calculator',
    category: 'Web Development',
    year: '2024',
    shortDescription:
      'A dark-mode standard calculator interface built with an organized keypad grid, expression display, and highlighted equals button.',
    fullDescription:
      'Created as a practical UI and layout project, this calculator features a top expression readout, a structured four-column numeric and operator keypad, and a distinct primary equals button.',
    technologies: ['HTML5 and CSS'],
    image: '/assets/aistudio/image_ee19fc84.png',
    imageAlt: 'Dark-mode Calculator application interface',
    githubUrl: 'https://github.com/PiaConsumo/PIA-FUNCTIONAL-CALCULATOR-',
    demoUrl: 'https://example.com/demo-iot-telemetry',
    highlights: [
      'Four-column button grid for digits, clear, backspace, and arithmetic operators',
      'Dedicated display area showing the current expression and result',
      'Dark surface palette with clear button contrast and spacing',
    ],
  },
  {
    id: 'project-database-records',
    title: 'Midterm Project',
    category: 'Web Development',
    year: '2024',
    shortDescription:
      'A midterm web project showcasing structured page sections, storefront visuals, and custom styling built with HTML5 and CSS.',
    fullDescription:
      'Developed as a midterm coursework project using HTML5 and CSS, focusing on organizing storefront visuals, clean page structure, and consistent layout styling across sections.',
    technologies: ['HTML5 and CSS'],
    image: '/assets/aistudio/image_41b0f333.png',
    imageAlt: 'Retail gadget store interior showcase for midterm web project',
    githubUrl: 'https://github.com/PiaConsumo/PIA-2-IOS-MIDTERM-PROJECT-',
    demoUrl: 'https://example.com/demo-record-system',
    highlights: [
      'Organized storefront presentation built with semantic HTML5 sections',
      'Custom CSS styling for layout alignment, typography, and visual framing',
      'Submitted coursework repository demonstrating foundational web layout skills',
    ],
  },
];

export const EDUCATION_LIST: EducationEntry[] = [
  {
    id: 'edu-university',
    school: 'West Visayas State University - Lambunao Campus',
    degree: 'Bachelor of Science in Information Technology',
    period: '2023 - Present',
    location: '',
    status: 'Undergraduate Program',
    achievements: [],
    coursework: [],
  },
  {
    id: 'edu-secondary',
    school: 'Information and Communications Technology',
    degree: 'Badiangan National High School - SHS',
    period: '2021 - 2023',
    location: '',
    status: 'Completed',
    achievements: [],
    coursework: [],
  },
  {
    id: 'edu-junior-high',
    school: '',
    degree: 'Badiangan National High School - JHS',
    period: '2017 - 2023',
    location: '',
    status: 'Completed',
    achievements: [],
    coursework: [],
  },
  {
    id: 'edu-elementary',
    school: '',
    degree: 'Janiuay Pilot Elementary School',
    period: '2011 - 2017',
    location: '',
    status: 'Completed',
    achievements: [],
    coursework: [],
  },
];

export const CERTIFICATES_LIST: CertificateEntry[] = [
  {
    id: 'cert-systems-training',
    title: '[Certificate Title 01 — Systems & Data Architecture Training]',
    issuer: '[Issuing Organization / Platform]',
    date: '[Month Year]',
    category: 'Certification',
    description:
      'Replace with your earned technical certification details, covering topics completed, hands-on lab assessments, and credential ID.',
    image: '/src/assets/images/certificate_training_1795584258575.jpg',
    imageAlt: 'Technical completion certificate preview on dark slate background',
    credentialRef: '[Credential ID Placeholder]',
  },
  {
    id: 'cert-hackathon-award',
    title: '[Achievement Title 02 — Software Development Competition / Award]',
    issuer: '[University / Event Organizer]',
    date: '[Month Year]',
    category: 'Award',
    description:
      'Replace with your hackathon placement, coding competition recognition, or academic excellence award summary.',
    image: '/src/assets/images/certificate_hackathon_1795584258679.jpg',
    imageAlt: 'Software development excellence award certificate preview',
    credentialRef: '[Award Reference Placeholder]',
  },
  {
    id: 'cert-seminar-iot',
    title: '[Seminar Title 03 — Modern Web, Cloud & IoT Workshop]',
    issuer: '[Department / Tech Community]',
    date: '[Month Year]',
    category: 'Training & Seminar',
    description:
      'Replace with workshops, bootcamps, or technical seminars attended covering software engineering practices, cloud fundamentals, or embedded systems.',
    credentialRef: '[Seminar Attendance Record]',
  },
  {
    id: 'cert-database-workshop',
    title: '[Training Title 04 — Relational Database & SQL Fundamentals]',
    issuer: '[Training Provider / Academy]',
    date: '[Month Year]',
    category: 'Training & Seminar',
    description:
      'Replace with details of database design training, hands-on SQL workshops, or security awareness seminars completed.',
    credentialRef: '[Completion ID Placeholder]',
  },
];
