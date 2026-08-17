export const profile = {
  name: 'Kgotatso Abel Mokone',
  role: 'Junior Software Developer',
  tagline: 'Building clean, reliable software — from full-stack web apps to data dashboards.',
  location: 'johannesburg',
  email: 'kgotatsomokone945@gmail.com',
  phone: '064 327 1203',
  phoneHref: 'tel:+27643271203',
  github: 'https://github.com/1293mokone',
  linkedin: 'https://www.linkedin.com/in/kgotatso-mokone',
  cvUrl: '/Kgotatso_Mokone_CV.pdf',
  about: [
    "I'm a recent ICT graduate passionate about turning ideas into working software. During my diploma I built full-stack web applications, data dashboards, and desktop tools — and I enjoy every layer of the stack, from database design to a polished UI.",
    "I care about writing readable code, learning quickly, and shipping things that actually work. I'm currently seeking a software development internship where I can grow under experienced engineers and contribute meaningfully from day one.",
  ],
  highlights: [
    { label: 'Projects shipped', value: '4+' },
    { label: 'Diploma completed', value: '2025' },
    { label: 'Certifications', value: '4' },
    { label: 'Core languages', value: '6' },
  ],
};

export type SkillCategory = { name: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'SQL'],
  },
  {
    name: 'Frontend',
    skills: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'React Router', 'Material UI'],
  },
  {
    name: 'Backend',
    skills: ['Django', 'Node.js', 'Express', 'ASP.NET'],
  },
  {
    name: 'Databases',
    skills: ['MySQL', 'SQL Server', 'MongoDB', 'MongoDB Atlas', 'Firebase', 'NoSQL'],
  },
  {
    name: 'Data & Analytics',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Dash', 'Streamlit', 'Power BI'],
  },
  {
    name: 'Cloud',
    skills: ['AWS', 'Microsoft Azure', 'Oracle Cloud'],
  },
  {
    name: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'NetBeans', 'Android Studio', 'Postman'],
  },
  {
    name: 'Design',
    skills: ['Figma', 'Canva', 'Photoshop'],
  },
  {
    name: 'Networking & IT',
    skills: ['Cisco Packet Tracer', 'VLSM', 'IP Addressing', 'IPv6', 'SSH', 'EtherChannel', 'OS & Server Management'],
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  accent: string;
  icon: string;
  image: string;
  demoUrl: string;
  githubUrl: string;
  highlights: string[];
  screenshots: string[];
};

export const projects: Project[] = [
  {
    title: 'Most Wanted Alert System',
    description:
      'A Django-based community safety platform where users can view wanted individuals, anonymously report sightings or crimes, and receive safety alerts. Police administrators can manage wanted-person records, update case statuses, and monitor reported crime activity and hotspots.',
    tech: ['Python', 'Django'],
    accent: 'from-accent-500 to-cyan-500',
    icon: 'ShieldAlert',
    image: '/images/Mostwanted.jpg',
    demoUrl: '',
    githubUrl: 'https://github.com/1293mokone/TrackTheWanted',
    highlights: ['Anonymous crime reporting', 'Wanted-person record management', 'Safety alerts & crime hotspots'],
    screenshots: ['/images/Mostwanted.jpg','/images/mostwanted2.jpg','/images/mostwanted3.jpg','/images/mostwanted4.jpg'],
  },
  {
    title: 'Job Application Tracker',

  description:
    'A responsive job search management application for tracking job applications, interviews, saved opportunities, follow-ups, and application progress from a centralized dashboard.',

  tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],

  accent: 'from-blue-500 to-purple-500',

  icon: 'Briefcase',

  image: '/images/Application-tracker.png',

  demoUrl: 'https://job-application-tracker-ten-rho.vercel.app/',

  githubUrl: 'https://github.com/1293mokone/job-application-tracker',

  screenshots: ['/images/Application-tracker.png'],

  highlights: [
    'Application and interview tracking',
    'Search, filtering, and status management',
    'Dashboard analytics and application statistics',
    'Local data persistence and JSON export/import',
  ],
  },
  {
    title: 'REST API Developer Dashboard',

description:
  'A developer-focused API testing and monitoring tool for sending REST requests, inspecting responses, managing API collections, tracking request history, and analyzing API activity.',

tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'REST API'],

accent: 'from-accent-600 to-accent-400',

icon: 'Code2',

image: '/images/API_system.png',
    
demoUrl: 'https://api-explorer-inky.vercel.app/',

githubUrl: 'https://github.com/1293mokone/api-explorer',

screenshots: ['/images/API_system.png'],

highlights: [
  'REST API request builder',
  'Response inspection and HTTP status tracking',
  'Request history and API collections',
  'API analytics dashboard',
],
  },
  {
    title: 'POS React App',
    description:
      'A point-of-sale web app for small retailers. Supports product catalog management, cart handling, checkout, and a sales summary screen — built as a responsive single-page React application.',
    tech: ['React', 'JavaScript'],
    accent: 'from-cyan-400 to-accent-500',
    icon: 'ShoppingCart',
    image: '/images/CoffeShop.png',
    demoUrl: '',
    githubUrl: 'https://github.com/1293mokone/pos-react-app',
    highlights: ['Cart & checkout flow', 'Product catalog', 'Sales summary'],
    screenshots: ['/images/CoffeShop.png'],
  },
];

export type Education = {
  qualification: string;
  institution: string;
  period: string;
  detail: string;
};

export const education: Education[] = [
  {
    qualification: 'Diploma in ICT (Application Development)',
    institution: 'Sol Plaatje University',
    period: 'Completed 2025',
    detail:
      'A three-year diploma focused on software development, covering programming (Java, JavaScript), web development, database systems, and software engineering practice. Included a capstone project building a full-stack campus safety platform.',
  },
];

export type Certification = {
  name: string;
  issuer: string;
  detail: string;
  icon: string;
};

export const certifications: Certification[] = [
  {
    name: 'FNB App Academy',
    issuer: 'First National Bank',
    detail: 'An intensive software development programme focused on building production-ready applications and industry engineering practices.',
    icon: 'Code2',
  },
  {
    name: 'AWS Cloud Bootcamp',
    issuer: 'Amazon Web Services',
    detail: 'Hands-on training in cloud fundamentals, core AWS services, deployment, and operating applications in the cloud.',
    icon: 'Cloud',
  },
 
  {
    name: 'Microsoft Azure Data Fundamentals (DP-900)',
    issuer: 'Microsoft',
    detail: 'Foundational knowledge of relational and non-relational data concepts, analytics workloads, and Microsoft Azure data services.',
    icon: 'Cloud',
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];
