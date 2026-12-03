import type { Profile } from '@/types/content';

export const profile: Profile = {
  name: 'Cynthia Martínez García',
  role: 'Desarrolladora Frontend e IoT',
  headline:
    'Hago interfaces web que controlan cosas reales: 3D, realidad virtual, voz y gestos conectados a sistemas en la nube.',
  summary:
    'Estudio Ingeniería en Sistemas Computacionales en el Tecnológico Nacional de México, campus Pachuca. Me enfoco en desarrollo web frontend, diseño de interfaces UI/UX e integración de servicios mediante APIs REST y WebSockets, y publico en Vercel, GitHub Pages y AWS. Me interesa aplicar la IA generativa, los agentes inteligentes y la automatización para crear soluciones digitales. Aquí está la evidencia de mis proyectos más completos: qué problema resolvían, qué decidí y qué resultó.',
  location: 'Pachuca, Hidalgo, México',
  email: 'cm2323263@gmail.com',
  phone: '+52 771 343 8834',
  availability: 'Disponible para prácticas profesionales y proyectos de frontend',
  // Archivo en public/cv.pdf. Reemplázalo cuando actualices tu CV.
  cvUrl: `${import.meta.env.BASE_URL}cv.pdf`,
  photo: 'foto.webp',
  links: [
    { label: 'GitHub', href: 'https://github.com/Cynthia026' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/cynthia-mart%C3%ADnez-garc%C3%ADa-gm26141',
      display: 'in/cynthia-martínez-garcía',
    },
  ],
};
