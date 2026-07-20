import { Code2, Server, Database, Cpu, Rocket, Users } from 'lucide-react'

// ---------------------------------------------------------------------------
// EDIT THIS FILE to make the portfolio your own.
// Everything the UI renders comes from here — no need to touch components.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Nabiha Saleem',
  role: 'Full Stack Web Developer',
  email: 'nabihasaleemofficial@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nabihasaleemofficial',
  github: 'https://github.com/nabihasaleem627',
  location: 'Faisalabad, Punjab, Pakistan',
  summary:
    'Full Stack Web Developer focused on the MERN stack (React, Node.js, Express, MongoDB) and responsive design. I build REST APIs, write clean reusable code, and follow Git/GitHub workflows in Agile teams — with growing experience integrating AI-powered features via Generative AI APIs and LLMs.',
  // Drop your resume PDF into /public and update this path.
  resumeUrl: 'Nabiha-Saleem-Resume.pdf',
}

export const socials = {
  // TODO: replace with your real handles/URLs
  github: 'https://github.com/nabihasaleem627',
  linkedin: 'https://linkedin.com/in/nabihasaleemofficial',
}

export const stats = [
  { value: 'MERN', label: 'Core stack', icon: Code2 },
  { value: '3+', label: 'Internships', icon: Users },
  { value: '10+', label: 'Projects built', icon: Rocket },
  { value: 'AI', label: 'GenAI integration', icon: Cpu },
]

export const skills = [
  {
    category: 'Frontend',
    icon: Code2,
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Next.js', 'Bootstrap', 'Responsive Design', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    icon: Server,
    items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication (JWT)'],
  },
  {
    category: 'Databases',
    icon: Database,
    items: ['MongoDB', 'MySQL'],
  },
  {
    category: 'AI & Tools',
    icon: Cpu,
    items: ['Generative AI APIs', 'LLM Integration', 'Git & GitHub', 'Agile', 'Postman', 'VS Code'],
  },
]

// TODO: replace with your real projects and live/code links.
export const projects = [
  {
    title: 'AI Resume Analyzer',
    tag: 'AI',
    description:
      'Upload a resume and get instant, actionable feedback and skill-gap analysis powered by a Generative AI API.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI API'],
    live: '#',
    code: '#',
  },
  {
    title: 'TaskFlow',
    tag: 'Full Stack',
    description:
      'A collaborative to-do app with real-time updates, workspaces and JWT-authenticated accounts.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: '#',
    code: '#',
  },
  {
    title: 'ShopEase',
    tag: 'MERN',
    description:
      'A responsive e-commerce storefront with product listings, cart and a test-mode checkout flow.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe (test)'],
    live: '#',
    code: '#',
  },
  {
    title: 'DevWeather',
    tag: 'Frontend',
    description:
      'A clean weather dashboard that consumes a public REST API and stays responsive on every screen.',
    tech: ['React', 'OpenWeather API', 'Tailwind CSS'],
    live: '#',
    code: '#',
  },
]

export const experience = [
  {
    company: 'CodeAlpha',
    role: 'Full Stack Web Development Intern',
    period: 'Jul 2026 — Present',
    points: [
      'Build responsive, interactive UIs with HTML5, CSS3, JavaScript, Bootstrap, React.js and Next.js.',
      'Design and implement RESTful services with Node.js/Express and MongoDB (CRUD + auth).',
      'Collaborate via Git/GitHub in Agile sprints, including code reviews.',
    ],
  },
  {
    company: 'NayaQadam',
    role: 'Full Stack Web Development Intern',
    period: 'Jul 2026 — Present',
    points: [
      'Develop reusable, accessible UI components with modern frameworks.',
      'Build and consume REST APIs; model data with MongoDB and MySQL.',
      'Debug and optimize applications for performance and maintainability.',
    ],
  },
  {
    company: 'Neurofive Solutions',
    role: 'Web Development Intern',
    period: 'Jul 2026 — Present',
    points: [
      'Develop responsive, user-friendly interfaces with HTML, CSS, JavaScript and React.js.',
      'Focus on scalable, secure and performant frontend code.',
      'Translate requirements into shipped, production-ready features.',
    ],
  },
]
