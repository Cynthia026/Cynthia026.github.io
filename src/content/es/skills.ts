import type { SkillGroup } from '@/types/content';

export const skills: SkillGroup[] = [
  {
    icon: 'layout',
    name: 'Desarrollo web y frontend',
    items: [
      'HTML5, CSS3 y JavaScript (ES6+)',
      'React',
      'Tailwind CSS y Bootstrap 5',
      'Diseño web responsivo',
      'Consumo de APIs (Fetch y REST)',
    ],
  },
  {
    icon: 'layers',
    name: 'Diseño de interfaces (UI/UX)',
    items: [
      'Figma',
      'Prototipado interactivo',
      'Wireframes',
      'Arquitectura de información',
      'Diseño adaptable',
    ],
  },
  {
    icon: 'globe',
    name: 'APIs del navegador',
    items: [
      'Three.js y WebXR',
      'Canvas 2D y SVG',
      'Web Speech y Web Audio',
      'Cámara y giroscopio',
      'Service workers (PWA)',
    ],
  },
  {
    icon: 'server',
    name: 'Servicios y backend',
    items: [
      'APIs RESTful, HTTP/HTTPS y JSON',
      'WebSockets',
      'FastAPI y Spring Boot',
      'Node.js con Express',
      'MySQL',
    ],
  },
  {
    icon: 'network',
    name: 'Nube, redes e IoT',
    items: [
      'AWS (EC2 y RDS)',
      'IPv4, IPv6 y VLSM',
      'Cisco Packet Tracer',
      'Fundamentos de ciberseguridad y defensa de redes',
      'Sensores, microcontroladores y telemetría en tiempo real',
    ],
  },
  {
    icon: 'sparkles',
    name: 'Inteligencia artificial',
    items: [
      'Fundamentos de IA generativa',
      'Ingeniería de prompts',
      'Integración de APIs de IA',
      'Automatización de procesos',
    ],
  },
  {
    icon: 'wrench',
    name: 'Herramientas y despliegue',
    items: [
      'Git y GitHub',
      'npm',
      'VS Code',
      'Vercel y GitHub Pages',
      'Despliegue continuo (CI/CD)',
    ],
  },
  {
    icon: 'users',
    name: 'Habilidades interpersonales',
    items: [
      'Trabajo en equipo',
      'Comunicación efectiva',
      'Resolución de problemas',
      'Pensamiento analítico',
      'Aprendizaje continuo',
    ],
  },
  {
    icon: 'languages',
    name: 'Idiomas',
    items: ['Español: nativo', 'Inglés: intermedio (B1), lectura técnica y redacción'],
  },
];
