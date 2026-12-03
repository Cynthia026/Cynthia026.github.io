import type { SiteContent } from '@/types/content';
import { profile as esProfile } from '../es/profile';
import { coreStack as esStack } from '../es/about';
import { experience as esExperience } from '../es/experience';
import { lab as esLab } from '../es/lab';
import { certifications as esCertifications } from '../es/certifications';
import { projects } from './projects';

const profile: SiteContent['profile'] = {
  ...esProfile,
  role: 'Frontend and IoT Developer',
  headline:
    'I build web interfaces that control real things: 3D, virtual reality, voice, and gestures connected to cloud systems.',
  summary:
    'I study Computer Systems Engineering at the Tecnológico Nacional de México, Pachuca campus. I focus on frontend web development, UI/UX interface design, and service integration through REST APIs and WebSockets, and I deploy to Vercel, GitHub Pages, and AWS. I am interested in applying generative AI, intelligent agents, and automation to build digital solutions. Here is the evidence from my most complete projects: what problem they solved, what I decided, and what came out of it.',
  location: 'Pachuca, Hidalgo, Mexico',
  availability: 'Available for internships and frontend projects',
};

const stackKinds: Record<string, string> = {
  Lenguaje: 'Language',
  Interfaz: 'Interface',
  Gráficos: 'Graphics',
  Backend: 'Backend',
  Datos: 'Data',
  Nube: 'Cloud',
};

const stackNames: Record<string, string> = {
  'HTML y CSS': 'HTML and CSS',
  'Three.js y WebXR': 'Three.js and WebXR',
  'Canvas y SVG': 'Canvas and SVG',
  'AWS y Vercel': 'AWS and Vercel',
};

const labText: Record<string, { title: string; description: string }> = {
  'graf-threejs-3d-scenario': {
    title: '3D scene',
    description: '3D scene in Three.js with imported models.',
  },
  'threejs-3d-model-personalized': {
    title: 'Custom 3D model',
    description: 'Loading and customizing a 3D model in the browser.',
  },
  'graf-canvas-collision': {
    title: 'Canvas collisions',
    description: 'Simulation of moving objects that detect and react to collisions.',
  },
  'APIs-NASA-Angular': {
    title: 'API integration with Angular',
    description: 'Angular 21 interfaces that query public APIs and perform CRUD operations.',
  },
  ECOLIDERES: {
    title: 'Ecolíderes',
    description: 'Website for the Eco Líderes project, which I entered in InnovaTecNM 2025.',
  },
};

const experienceText = [
  {
    period: 'Aug 2022 — 2026',
    title: 'B.S. in Computer Systems Engineering',
    place: 'Tecnológico Nacional de México, Pachuca campus',
    description:
      'In progress. Focus areas: web development, programmable systems, computer networks, computer graphics, and IoT.',
  },
  {
    period: 'Oct — Nov 2026',
    title: 'IoT, 3D, and virtual reality systems',
    place: 'Capstone project',
    description:
      'Complete platform for an IoT vehicle: 3D and VR interface, voice and gesture control, FastAPI backend, and a database on AWS.',
  },
  {
    period: 'Feb — May 2026',
    title: 'Full-stack web development',
    place: 'Academic projects',
    description:
      'Multi-role applications connected to my own Spring Boot and Node.js APIs, plus Angular 21 exercises.',
  },
  {
    period: 'May 2025',
    title: 'InnovaTecNM 2025, local stage',
    place: 'Instituto Tecnológico de Pachuca',
    description:
      'Competed with the Eco Líderes project in the “Sustainability and Climate Change” category of the National Summit for Technology Development, Entrepreneurship, and Innovation.',
  },
  {
    period: 'Feb — May 2025',
    title: 'Computer graphics and logic programming',
    place: 'Academic projects',
    description:
      '2D graphics with Canvas, 3D scenes with Three.js, and a video game, plus exercises in Prolog, Python, and Haskell.',
  },
];

const certificationNames: Record<string, { name: string; issuer: string }> = {
  'Junior Cybersecurity Analyst Career Path': {
    name: 'Junior Cybersecurity Analyst Career Path',
    issuer:
      'Cisco Networking Academy. Includes the Cybersecurity Fundamentals course, taught by Instituto Tecnológico de Pachuca',
  },
  'Introducción a Cisco Packet Tracer': {
    name: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
  },
  'Con Educación Financiera: Construye tu Futuro Financiero (MOOC)': {
    name: 'Financial Education: Build Your Financial Future (MOOC, in Spanish)',
    issuer: 'TecNM and CONDUSEF',
  },
  'Python Essentials 1': {
    name: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy and OpenEDG Python Institute',
  },
  'AWS Academy Graduate: Cloud Foundations (insignia)': {
    name: 'AWS Academy Graduate: Cloud Foundations (badge)',
    issuer: 'Amazon Web Services Training and Certification',
  },
};

function lookup<T>(table: Record<string, T>, key: string, what: string): T {
  const value = table[key];
  if (value === undefined) throw new Error(`Falta la traducción de ${what} «${key}»`);
  return value;
}

export const en: SiteContent = {
  profile,
  titleBlock: [
    { icon: 'user', label: 'Author', value: profile.name },
    { icon: 'cpu', label: 'Specialty', value: 'Frontend and IoT' },
    {
      icon: 'graduation',
      label: 'Education',
      value: 'B.S. Computer Systems Engineering, TecNM Pachuca',
    },
    { icon: 'mapPin', label: 'Location', value: 'Pachuca, Hidalgo' },
    { icon: 'circleCheck', label: 'Status', value: 'Open to internships' },
  ],
  aboutFacts: [
    {
      icon: 'graduation',
      label: 'Education',
      value: 'B.S. in Computer Systems Engineering',
      detail: 'Tecnológico Nacional de México, Pachuca campus, 2022 to 2026 (in progress)',
    },
    {
      icon: 'target',
      label: 'Focus',
      value: 'Frontend, 3D interfaces, and IoT',
      detail: 'With my own backend when a project needs one',
    },
    { icon: 'mapPin', label: 'Location', value: 'Pachuca, Hidalgo, Mexico' },
    {
      icon: 'languages',
      label: 'Languages',
      value: 'Spanish (native)',
      detail: 'English intermediate (B1), technical reading and writing',
    },
    {
      icon: 'badge',
      label: 'Certifications',
      value: 'Cisco Networking Academy, AWS Academy, and TecNM',
      detail: 'Cybersecurity, network defense, IoT, Packet Tracer, Python, and cloud',
    },
  ],
  coreStack: esStack.map((item) => ({
    ...item,
    name: stackNames[item.name] ?? item.name,
    kind: lookup(stackKinds, item.kind, 'tipo de componente'),
  })),
  projects,
  lab: esLab.map((item) => {
    const repo = item.repoUrl.split('/').pop() ?? '';
    return { ...item, ...lookup(labText, repo, 'la práctica') };
  }),
  experience: esExperience.map((item, i) => {
    const t = experienceText[i];
    if (!t) throw new Error(`Falta la traducción de la etapa ${i + 1} de la trayectoria`);
    return { ...item, ...t };
  }),
  skills: [
    {
      icon: 'layout',
      name: 'Web and frontend development',
      items: [
        'HTML5, CSS3, and JavaScript (ES6+)',
        'React',
        'Tailwind CSS and Bootstrap 5',
        'Responsive web design',
        'API consumption (Fetch and REST)',
      ],
    },
    {
      icon: 'layers',
      name: 'Interface design (UI/UX)',
      items: [
        'Figma',
        'Interactive prototyping',
        'Wireframes',
        'Information architecture',
        'Adaptive design',
      ],
    },
    {
      icon: 'globe',
      name: 'Browser APIs',
      items: [
        'Three.js and WebXR',
        'Canvas 2D and SVG',
        'Web Speech and Web Audio',
        'Camera and gyroscope',
        'Service workers (PWA)',
      ],
    },
    {
      icon: 'server',
      name: 'Services and backend',
      items: [
        'RESTful APIs, HTTP/HTTPS, and JSON',
        'WebSockets',
        'FastAPI and Spring Boot',
        'Node.js with Express',
        'MySQL',
      ],
    },
    {
      icon: 'network',
      name: 'Cloud, networks, and IoT',
      items: [
        'AWS (EC2 and RDS)',
        'IPv4, IPv6, and VLSM',
        'Cisco Packet Tracer',
        'Cybersecurity and network defense fundamentals',
        'Sensors, microcontrollers, and real-time telemetry',
      ],
    },
    {
      icon: 'sparkles',
      name: 'Artificial intelligence',
      items: [
        'Generative AI fundamentals',
        'Prompt engineering',
        'AI API integration',
        'Process automation',
      ],
    },
    {
      icon: 'wrench',
      name: 'Tools and deployment',
      items: [
        'Git and GitHub',
        'npm',
        'VS Code',
        'Vercel and GitHub Pages',
        'Continuous deployment (CI/CD)',
      ],
    },
    {
      icon: 'users',
      name: 'Soft skills',
      items: [
        'Teamwork',
        'Effective communication',
        'Problem solving',
        'Analytical thinking',
        'Continuous learning',
      ],
    },
    {
      icon: 'languages',
      name: 'Languages',
      items: ['Spanish: native', 'English: intermediate (B1), technical reading and writing'],
    },
  ],
  certifications: esCertifications.map((cert) => ({
    ...cert,
    ...(certificationNames[cert.name] ?? {}),
  })),
};
