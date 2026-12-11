export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  technologies: string[];
  description: string[];
  image: string;
  imageAlt: string;
  /**
   * Editable URL placeholders: replace empty strings with your actual
   * GitHub repository URL and deployed live demo URL when available.
   */
  githubUrl: string;
  liveUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  branch: string;
  institution: string;
  expectedGraduation: string;
  cgpa: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
}

export const PERSONAL_INFO = {
  name: 'Aishwarya Shankar Mali',
  shortName: 'Aishwarya Mali',
  initials: 'AM',
  role: 'B.Tech Student | Computer Science & Engineering (AI & ML)',
  university: 'REVA University',
  location: 'Bengaluru, Karnataka, India',
  email: 'aishwaryamali3900@gmail.com',
  phone: '+91 7337743900',
  phoneHref: 'tel:+917337743900',
  github: 'https://github.com/aishwaryamali3900-hub',
  linkedin: 'https://www.linkedin.com/in/aishwarya-mali-4a2654400',
  profileArtwork: '/src/assets/images/hero_profile_artwork_1796294051932.jpg',
  customProfilePath: '/profile.jpg',
  resumePdfPath: '/resume.pdf',
  /**
   * Optional Formspree or backend endpoint URL (e.g., "https://formspree.io/f/your-id").
   * Leave empty until connected to a live email service.
   */
  contactFormEndpoint: '',
};

export const HERO_INTRODUCTION: string[] = [
  "Hello! I'm Aishwarya Shankar Mali, a motivated Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University.",
  'I have a strong interest in programming, web development, databases and artificial intelligence. I enjoy building practical projects, exploring new technologies and developing innovative software solutions to solve real-world problems.',
  'I am continuously improving my technical knowledge and problem-solving skills.',
];

export const ABOUT_DETAILS = {
  summary:
    'I am a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru, currently maintaining a 9.0 CGPA.',
  narrative:
    'Driven by curiosity in programming and software development, I focus on strengthening my foundations across data structures, object-oriented design, modern web interfaces, and relational databases while exploring how AI and machine learning can solve practical real-world challenges.',
  highlights: [
    {
      label: 'Academic Standing',
      value: 'B.Tech CSE (AI & ML) · REVA University',
    },
    {
      label: 'Cumulative GPA',
      value: '9.0 CGPA',
    },
    {
      label: 'Core Focus',
      value: 'Programming & Software Development',
    },
    {
      label: 'Engineering Mindset',
      value: 'AI/ML & Real-World Applications',
    },
  ],
};

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'btech-reva',
    degree: 'Bachelor of Technology (B.Tech)',
    branch:
      'Computer Science and Engineering – Artificial Intelligence & Machine Learning',
    institution: 'REVA University, Bengaluru',
    expectedGraduation: '2029',
    cgpa: '9.0',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming Languages',
    items: ['C', 'Python', 'SQL'],
  },
  {
    id: 'web',
    category: 'Web Technologies',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'database',
    category: 'Database',
    items: ['MySQL', 'Supabase'],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'Visual Studio Code'],
  },
  {
    id: 'concepts',
    category: 'Core Concepts',
    items: [
      'Data Structures',
      'Object-Oriented Programming',
      'CRUD Operations',
      'AI/ML Fundamentals',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'travelmate',
    title: 'TravelMate',
    subtitle: 'Travel Planning Web Application',
    category: 'Web Application',
    technologies: ['React', 'Supabase'],
    description: [
      'Developed a travel planning application using React and Supabase.',
      'Implemented destination selection and trip management features.',
      'Integrated a database to store and manage trip details.',
    ],
    image: '/src/assets/images/project_travelmate_1796294052488.jpg',
    imageAlt:
      'TravelMate web application interface visualization showing topographic map routes and itinerary cards',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'library-hub',
    title: 'Library Hub',
    subtitle: 'BOOKVERSE – Smart Campus Library Platform',
    category: 'Web Application',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    description: [
      'Built a responsive campus library platform for discovering books and browsing subjects.',
      'Provides personalized recommendations, reading progress tracking, and reading challenges.',
      'Includes personal reading shelves, community features, and a library catalog admin dashboard.',
    ],
    image: '/src/assets/images/project_hackathon_1796294054069.jpg',
    imageAlt:
      'Abstract interconnected modules representing the Library Hub digital platform',
    githubUrl: 'https://github.com/aishwaryamali3900-hub/lib_hub',
    liveUrl: 'https://libraryhub-six-beta.vercel.app/',
  },
  {
    id: 'toll-gate',
    title: 'Automation Toll Gate System',
    category: 'Academic Project',
    technologies: [],
    description: [
      'Worked on an academic project focused on automating toll-gate operations.',
      'Explored technology-based solutions to improve toll collection processes.',
    ],
    image: '/src/assets/images/project_tollgate_1796294051998.jpg',
    imageAlt:
      'Automated toll gate barrier system isometric rendering with optical sensor module',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'smart-india-hackathon',
    title: 'Smart India Hackathon Project',
    category: 'Hackathon Project',
    technologies: [],
    description: [
      'Participated in collaborative problem-solving and project development.',
      'Explored innovative technology solutions for real-world problems.',
    ],
    image: '/src/assets/images/project_hackathon_1796294054069.jpg',
    imageAlt:
      'Interconnected translucent glass and slate architectural modules representing hackathon collaboration',
    githubUrl: '',
    liveUrl: '',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-python',
    issuer: 'IBM',
    title: 'Data Analysis with Python',
  },
  {
    id: 'wadhwani',
    issuer: 'Wadhwani Foundation',
    title: 'Certification',
  },
  {
    id: 'udemy',
    issuer: 'Udemy',
    title: 'Certification',
  },
];

export const ACHIEVEMENTS: string[] = [
  'Maintained a CGPA of 9.0 in B.Tech.',
  'Participated in hackathon-based project development.',
  'Developed practical experience through academic and personal projects.',
  'Practicing programming and problem-solving through coding platforms.',
];

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Education', href: '#education'},
  {label: 'Skills', href: '#skills'},
  {label: 'Projects', href: '#projects'},
  {label: 'Certifications', href: '#certifications'},
  {label: 'Resume', href: '#resume'},
  {label: 'Contact', href: '#contact'},
];
