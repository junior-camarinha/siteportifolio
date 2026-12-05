export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'dados' | 'infra';
  icon: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  title: string;
  category: string;
  language: string;
  description: string;
  highlights: string[];
  repoUrl: string;
  liveUrl?: string;
  updatedAt: string;
}

export interface PillarItem {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export const PROFILE = {
  name: 'Junior Camarinha',
  handle: '@junior-camarinha',
  role: 'Desenvolvedor & Analista de Sistemas',
  location: 'São Paulo, Brasil',
  since: '2022',
  avatarUrl: 'https://avatars.githubusercontent.com/u/67797173?v=4',
  githubUrl: 'https://github.com/junior-camarinha',
  whatsappLabel: '(11) 95981-5454',
  whatsappUrl:
    'https://wa.me/5511959815454?text=Ol%C3%A1%20Junior%2C%20vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.',
  publicReposCount: 4,
  followersCount: 4,
  followingCount: 4,
  headline: 'Conectando sistemas, automações e IA com agilidade.',
  shortBio:
    'Analista de Sistemas com foco em integrações de sistemas, automação de processos e APIs, explorando vibecoding para prototipar e construir soluções sob medida.',
  aboutParagraphs: [
    'Programando desde 2022, atuo como Desenvolvedor e Analista de Sistemas conectando plataformas operacionais e de atendimento por meio de APIs REST, webhooks e fluxos automatizados.',
    'Transformo processos manuais em rotinas confiáveis e rastreáveis, utilizando desenvolvimento assistido por IA e vibecoding para validar ideias rápido, acelerar entregas e construir utilitários sob medida.',
    'Atualmente aprofundo meus estudos em integrações com Inteligência Artificial, arquitetura SaaS e modernização contínua de aplicações web e back-end.',
  ],
};

export const PILLARS: PillarItem[] = [
  {
    title: 'Integrações & Automação',
    subtitle: 'APIs REST, Webhooks & Workflows',
    description:
      'Conexão entre sistemas, serviços e dados com rotinas automatizadas, scripts Python de apoio e comunicação confiável entre plataformas.',
    tags: ['APIs REST', 'Webhooks', 'Python', 'Workflows'],
  },
  {
    title: 'Dados & Sistemas',
    subtitle: 'SQL, JSON/XML & Arquitetura',
    description:
      'Modelagem e integração entre bancos relacionais, serviços operacionais e interfaces modernas com foco em rastreabilidade e clareza.',
    tags: ['PostgreSQL', 'SQL', 'JSON / XML', 'Firebase'],
  },
  {
    title: 'IA & Vibecoding',
    subtitle: 'Prototipação Rápida & SaaS',
    description:
      'Desenvolvimento assistido por IA para iterar com velocidade, refatorar com segurança e transformar ideias em produtos web funcionais.',
    tags: ['IA Generativa', 'Vibecoding', 'SaaS', 'Prototipação'],
  },
];

export const TECH_STACK: TechItem[] = [
  {
    name: 'TypeScript',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'JavaScript',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'React',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Next.js',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  },
  {
    name: 'Node.js',
    category: 'backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'NestJS',
    category: 'backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg',
  },
  {
    name: 'Python',
    category: 'backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'FastAPI',
    category: 'backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  },
  {
    name: 'Django',
    category: 'backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
  },
  {
    name: 'PostgreSQL',
    category: 'dados',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'Pandas',
    category: 'dados',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
  },
  {
    name: 'Firebase',
    category: 'infra',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  },
  {
    name: 'Docker',
    category: 'infra',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'podo-pes',
    name: 'podo_pes-react-app',
    title: 'Podo Pés — Aplicação Web React',
    category: 'Aplicação Web',
    language: 'TypeScript',
    description:
      'Aplicação web moderna desenvolvida em React e TypeScript, publicada na Vercel para apresentação de serviços e atendimento digital.',
    highlights: ['React + TypeScript', 'Deploy contínuo na Vercel', 'Interface responsiva'],
    repoUrl: 'https://github.com/junior-camarinha/podo_pes-react-app',
    liveUrl: 'https://podo-pes-react-app.vercel.app',
    updatedAt: '2026',
  },
  {
    id: 'dispara-email',
    name: 'dispara-email-python',
    title: 'Disparador de E-mails Automatizado',
    category: 'Automação',
    language: 'Python',
    description:
      'Script e fluxo de automação para disparo de e-mails em lote, reduzindo tarefas manuais repetitivas com execução padronizada.',
    highlights: ['Automação de rotinas', 'Envio em lote', 'Foco em produtividade'],
    repoUrl: 'https://github.com/junior-camarinha/dispara-email-python',
    updatedAt: '2024',
  },
  {
    id: 'clone-repo',
    name: 'clone-repo-remote',
    title: 'Utilitário Clone Repo Remote',
    category: 'Ferramenta Dev',
    language: 'Git / CLI',
    description:
      'Repositório voltado a agilizar a clonagem e configuração de repositórios remotos em fluxos de trabalho de desenvolvimento.',
    highlights: ['Fluxo Git ágil', 'Automação de setup', 'Produtividade dev'],
    repoUrl: 'https://github.com/junior-camarinha/clone-repo-remote',
    updatedAt: '2026',
  },
  {
    id: 'profile-readme',
    name: 'junior-camarinha',
    title: 'Perfil & Documentação GitHub',
    category: 'Documentação',
    language: 'Markdown',
    description:
      'Apresentação técnica no GitHub reunindo especialidades em integrações, APIs REST, webhooks, IA e stack full stack.',
    highlights: ['Stack completa', 'Visão de sistemas', 'Foco em integrações'],
    repoUrl: 'https://github.com/junior-camarinha/junior-camarinha',
    updatedAt: '2026',
  },
];
