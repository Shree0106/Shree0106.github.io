export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export type ProjectVisualType = 'nexops' | 'youtubeiq' | 'crm' | 'defi';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  visualType: ProjectVisualType;
  statusNote?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  status: string;
  period?: string;
  summary: string;
  focusAreas: string[];
  editableNote?: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Shrinivas Pampatwar',
  initials: 'SP',
  role: 'AI Engineer | Full-Stack Developer',
  positioning: 'AI Engineer | Full-Stack Developer | Generative AI Enthusiast',
  headline: 'Building Intelligent Systems. Creating Real-World Impact.',
  intro:
    "I'm a Computer Science and Engineering student specializing in Artificial Intelligence. I build AI-powered applications, intelligent automation systems, RAG-based solutions, and scalable full-stack products.",
  university: 'Parul University, Gujarat, India',
  degree: 'Final-Year B.Tech in Computer Science & Engineering (Artificial Intelligence)',
  email: 'shrinivaspampatwar05@gmail.com',
  emailIsPlaceholder: false,
  resumeFilename: 'Shrinivas_Pampatwar_Resume.pdf',
  resumeIsPlaceholder: false,
  githubUrl: 'https://github.com/Shree0106',
  linkedinUrl: 'https://www.linkedin.com/in/shrinivas-pampatwar-297489284',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a final-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence at Parul University, Gujarat, India. My engineering focus sits at the intersection of applied AI systems and full-stack software architecture.',
    'I specialize in working with Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), AI agents, and resilient backend APIs. Rather than treating AI as an isolated experiment, I design end-to-end products where intelligent workflows integrate cleanly into intuitive web interfaces and reliable data layers.',
    'From building transcript-grounded RAG assistants and business operations workspaces to automating CRM pipelines and exploring intelligent decentralized routing, I enjoy turning complex engineering challenges into practical applications that solve real-world problems.',
  ],
  pillars: [
    {
      title: 'Generative AI & RAG',
      description:
        'Architecting context-aware LLM applications using LangChain, Google Gemini, embeddings, and FAISS vector search.',
    },
    {
      title: 'Agentic Automation',
      description:
        'Designing AI-assisted workflows with structured intent analysis, retry mechanisms, and dependable API integrations.',
    },
    {
      title: 'Full-Stack Delivery',
      description:
        'Shipping responsive React interfaces backed by FastAPI, Flask, Node.js, and relational or vector-ready storage.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for AI systems and web engineering',
    skills: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'ai-genai',
    title: 'AI & Generative AI',
    subtitle: 'LLM orchestration, retrieval pipelines, and agents',
    skills: [
      'LLMs',
      'RAG',
      'LangChain',
      'Google Gemini',
      'Embeddings',
      'FAISS',
      'AI Agents',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, services, and application logic',
    skills: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive interfaces and component systems',
    skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured persistence and cloud backends',
    skills: ['MongoDB', 'MySQL', 'SQLite', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, containers, and workflow environment',
    skills: ['Git', 'GitHub', 'Docker', 'VS Code'],
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'nexops-ai',
    title: 'NexOps AI',
    category: 'AI Business Workspace',
    description:
      'An AI-powered business workspace focused on business operations, prediction and inventory optimization.',
    technologies: ['React', 'Supabase', 'AI Integrations'],
    githubUrl: 'https://github.com/Shree0106/nexops-ai.git',
    demoUrl: null,
    visualType: 'nexops',
  },
  {
    id: 'youtube-iq',
    title: 'YouTubeIQ',
    category: 'RAG Knowledge Assistant',
    description:
      'A Retrieval-Augmented Generation (RAG) chatbot that allows users to ask questions about YouTube videos and receive context-aware answers using transcript retrieval.',
    technologies: [
      'Python',
      'FastAPI',
      'LangChain',
      'FAISS',
      'SQLite',
      'React',
      'Google Gemini',
    ],
    githubUrl: 'https://github.com/Shree0106/YouTubeIQ',
    demoUrl: null,
    visualType: 'youtubeiq',
  },
  {
    id: 'crm-workflow-assistant',
    title: 'AI-Powered CRM Workflow Assistant',
    category: 'Intelligent Sales Automation',
    description:
      'An AI-powered CRM assistant that helps manage leads and automate sales workflows with reliable API orchestration.',
    highlights: [
      'Lead Priority Scoring (High, Medium, Low)',
      'AI-based Buying Intent Analysis',
      'Duplicate Lead Detection',
      'Follow-up Reminders',
      'AI-assisted workflow automation',
      'Error handling, retry mechanisms and API reliability',
    ],
    technologies: [
      'Python',
      'Google Gemini',
      'APIs',
      'AI Integration',
      'Workflow Automation',
    ],
    githubUrl: null,
    demoUrl: null,
    visualType: 'crm',
  },
  {
    id: 'smart-defi-router',
    title: 'Smart DeFi Router',
    category: 'Web3 & AI Engineering',
    description:
      'A blockchain-focused project exploring intelligent routing for decentralized finance transactions on Arc blockchain.',
    technologies: ['Arc Blockchain', 'DeFi Routing', 'Intelligent Systems', 'Web3'],
    githubUrl: 'https://github.com/Shree0106/Smart-DeFi-Router-Agents',
    demoUrl: null,
    visualType: 'defi',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'yanisa-gtm-ai',
    role: 'GTM AI Engineer Intern',
    company: 'Yanisa',
    status: 'Selected',
    summary:
      'Selected as a GTM AI Engineer Intern at Yanisa, focusing on applying Generative AI, LLMs, and intelligent automation to real-world go-to-market and business operations workflows.',
    focusAreas: [
      'Artificial Intelligence',
      'Business Operations',
      'Automation',
      'APIs & Integrations',
      'LLMs & AI Agents',
    ],
  },
];
