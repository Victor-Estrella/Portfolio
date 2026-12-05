import enova from '@/assets/enova.webp'
import porto from '@/assets/porto.webp'
import enovaV2 from '@/assets/enova-v2.webp'
import portoV2 from '@/assets/porto-v2.webp'
import smartmottu from '@/assets/smartmottu.webp'
import safehub from '@/assets/safehub.webp'
import soulbalance from '@/assets/soulbalance.webp'
import gemini from '@/assets/gemini.webp'
import desenrola from '@/assets/desenrola.webp'
import bitsbyte from '@/assets/bitsbyte.webp'
import type { TechIconName } from '@/components/TechIcon'

export type StackItem = {
  name: string
  icon?: TechIconName
  /** imagem usada quando não existe ícone no devicon */
  image?: string
}

/**
 * `own`       → projeto próprio
 * `collab`    → colaboração
 * `academic`  → projeto acadêmico / challenge
 */
export type ProjectKind = 'own' | 'collab' | 'academic'

export type Project = {
  slug: string
  name: string
  kind: ProjectKind
  /** rótulo exibido no card (ex.: "Projeto acadêmico · FIAP") */
  category: string
  tagline: string
  description: string
  year?: string
  platform: 'web' | 'mobile'
  /** prévia do projeto; sem ela o card mostra uma capa com monograma */
  image?: string
  /** define o enquadramento da imagem no card/modal */
  shot?: 'desktop' | 'mobile'
  monogram?: string
  /** escopo do trabalho realizado (usado quando não há stack confirmada) */
  scope?: string[]
  /** só tecnologias efetivamente usadas por mim no projeto */
  stacks?: StackItem[]
  /** entregas — quando presentes, habilitam o "estudo de caso" */
  highlights?: string[]
  links: {
    github?: string
    site?: string
  }
  /** versão refeita depois; o card ganha abas "Versão 2 | Original" */
  v2?: ProjectVersion
}

/** Campos que mudam na versão 2; os prints ficam em `src/assets/projects/<slug>-v2/`. */
export type ProjectVersion = Pick<Project, 'tagline' | 'description' | 'image' | 'stacks' | 'highlights' | 'links'> &
  Partial<Pick<Project, 'name' | 'category' | 'year'>>

/** O projeto como aparece na versão escolhida. */
export function projectVersion(project: Project, version: 'v2' | 'original'): Project {
  if (version === 'original' || !project.v2) return project
  return { ...project, ...project.v2, slug: `${project.slug}-v2`, v2: undefined }
}

export const projects: Project[] = [
  /* ---------------- Projetos próprios e colaborações ---------------- */
  {
    slug: 'desenrola',
    name: 'Desenrola',
    kind: 'own',
    category: 'Projeto próprio · Software house',
    tagline: 'Software house própria — site institucional e presença digital',
    description:
      'Projeto próprio de software house. Desenvolvi o site institucional, a identidade digital e a experiência de navegação da marca.',
    platform: 'web',
    shot: 'desktop',
    image: desenrola,
    monogram: 'D',
    scope: ['Site institucional', 'Identidade digital', 'Experiência de navegação'],
    links: {
      site: 'https://desenrola.sh',
    },
  },
  {
    slug: 'bitsbyte',
    name: 'BitsByte',
    kind: 'collab',
    category: 'Colaboração · Web',
    tagline: 'Desenvolvimento web e presença digital',
    description:
      'Projeto de desenvolvimento web e presença digital, no qual trabalhei no site institucional.',
    platform: 'web',
    shot: 'desktop',
    image: bitsbyte,
    monogram: 'B',
    scope: ['Site institucional', 'Presença digital'],
    links: {
      site: 'https://bitsbyte.com.br',
    },
  },

  /* ---------------- Projetos acadêmicos e pessoais ---------------- */
  {
    slug: 'enova',
    name: 'Enova',
    kind: 'academic',
    category: 'Projeto acadêmico · FIAP',
    tagline: 'Plataforma web para monitoramento de energia renovável',
    description:
      'Plataforma para monitoramento e gestão de sistemas de energia renovável, desenvolvida para a Global Solution da FIAP. Atuei como Desenvolvedor Front-End refatorando a SPA para SSR com Next.js, o que aumentou desempenho e SEO, além de construir a interface responsiva e integrar as APIs de análise de dados energéticos.',
    year: 'Dez/2024',
    platform: 'web',
    shot: 'desktop',
    image: enova,
    stacks: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Java', icon: 'java' },
      { name: 'Python', icon: 'python' },
    ],
    highlights: [
      'Refatoração de SPA para SSR (Next.js), melhorando desempenho e SEO',
      'Interface responsiva com Next.js e Tailwind CSS',
      'Cálculos de eficiência energética com Python e Java + dashboard de métricas',
    ],
    links: {
      github: 'https://github.com/Victor-Estrella/Enova',
      site: 'https://enova-omega.vercel.app',
    },
    v2: {
      category: 'Versão 2 · Projeto pessoal',
      year: 'Dez/2026',
      tagline: 'A Enova refeita do zero, com cena 3D e API própria',
      description:
        'Refiz a Enova por conta própria depois da faculdade: front em React + Vite e API em Laravel com SQLite no lugar do Java. A página inicial ganhou uma cena 3D em que o sol cruza o céu conforme a rolagem, com turbinas e painéis modelados no Blender, e a área logada mostra produção, consumo, eficiência e alertas de manutenção.',
      image: enovaV2,
      stacks: [
        { name: 'React', icon: 'react' },
        { name: 'Vite', icon: 'vite' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'Tailwind CSS', icon: 'tailwind' },
        { name: 'Three.js', icon: 'threejs' },
        { name: 'Laravel', icon: 'laravel' },
        { name: 'SQLite', icon: 'sqlite' },
        { name: 'Blender', icon: 'blender' },
      ],
      highlights: [
        'Cena 3D com Three.js guiada pela rolagem, com modelos gerados no Blender por script',
        'API em Laravel + SQLite com login por token e testes automatizados',
        'Painel com eficiência, gráfico mensal e alertas de manutenção atrasada',
        'Componentes próprios de select, calendário e confirmação',
      ],
      links: {
        github: 'https://github.com/Victor-Estrella/Enova-V2',
        site: 'https://enova-v2.vercel.app',
      },
    },
  },
  {
    slug: 'porto-seguro',
    name: 'Porto Seguro',
    kind: 'academic',
    category: 'Challenge · Porto Seguro',
    tagline: 'Proposta de inovação com dados em tempo real',
    description:
      'Desenvolvido como proposta de inovação para a Porto Seguro, esse projeto envolveu a construção de uma aplicação front-end com React e TypeScript, depois refatorada para Next.js. A solução consumia uma API Java e apresentava dados em tempo real, com foco em segurança e experiência do usuário.',
    year: '2024',
    platform: 'web',
    shot: 'desktop',
    image: porto,
    stacks: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Java', icon: 'java' },
    ],
    highlights: [
      'Migração de React + TypeScript para Next.js',
      'Consumo de API Java com dados em tempo real',
      'Foco em segurança e experiência do usuário',
    ],
    links: {
      github: 'https://github.com/Victor-Estrella/Porto-Seguro-Challenge',
      site: 'https://challengeporto.vercel.app',
    },
    v2: {
      name: 'Descomplica Auto',
      category: 'Versão 2 · Projeto pessoal',
      year: 'Dez/2026',
      tagline: 'Diagnóstico preliminar do carro, com um modelo 3D clicável',
      description:
        'Nova versão do projeto feito para o Challenge da Porto Seguro. O motorista clica na parte do carro em um modelo 3D, descreve o sintoma e recebe causas prováveis, urgência e uma faixa de preço. O diagnóstico por regras roda numa API Laravel própria, no lugar do chatbot externo da primeira versão, e a conta guarda o histórico de cada carro e o preço médio de peças.',
      image: portoV2,
      stacks: [
        { name: 'React', icon: 'react' },
        { name: 'Vite', icon: 'vite' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'Tailwind CSS', icon: 'tailwind' },
        { name: 'Three.js', icon: 'threejs' },
        { name: 'Laravel', icon: 'laravel' },
        { name: 'SQLite', icon: 'sqlite' },
        { name: 'Blender', icon: 'blender' },
      ],
      highlights: [
        'Carro 3D modelado no Blender, com cada peça clicável ligada a uma parte do diagnóstico',
        'Diagnóstico por regras na API Laravel, testado e sem depender de serviço externo',
        'Histórico por carro, preço médio de peças e oficinas por especialidade',
        'Login por token: cada pessoa só acessa os próprios carros',
      ],
      links: {
        github: 'https://github.com/Victor-Estrella/Porto_Seguro-V2',
        site: 'https://descomplica-v2.vercel.app',
      },
    },
  },
  {
    slug: 'soulbalance',
    name: 'SoulBalance',
    kind: 'academic',
    category: 'App mobile · IA generativa',
    tagline: 'Mentora digital com IA Generativa para bem-estar',
    description:
      'Aplicativo mobile que utiliza IA Generativa para promover autoconsciência, equilíbrio entre performance e bem-estar, e desenvolvimento humano personalizado. A plataforma atua como uma mentora digital, interpretando dados diários do usuário e gerando recomendações, análises e experiências de autocuidado.',
    year: '2026',
    platform: 'mobile',
    shot: 'mobile',
    image: soulbalance,
    stacks: [
      { name: 'React Native (Expo)', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Java (Spring Boot)', icon: 'java' },
      { name: 'CSS-in-JS', icon: 'css' },
      { name: 'Gemini 2.5 Flash', image: gemini },
    ],
    highlights: [
      'Recomendações personalizadas geradas pelo Gemini 2.5 Flash',
      'Leitura de dados diários do usuário para análises de bem-estar',
      'API própria em Spring Boot com persistência de histórico',
    ],
    links: {
      github: 'https://github.com/Victor-Estrella/SoulBalance-Mobile',
    },
  },
  {
    slug: 'smartmottu',
    name: 'SmartMottu',
    kind: 'academic',
    category: 'Projeto acadêmico · FIAP',
    tagline: 'Mapeamento inteligente de pátio com QR Code e visão computacional',
    description:
      'Aplicativo para mapeamento inteligente de pátio e gestão de motos, criado para resolver a dificuldade de localizar veículos sem placa ou com GPS inativo. Combina leitura de QR Code, visão computacional e mapa interativo, com backend próprio em Java Spring Boot e banco Oracle SQL.',
    year: 'Mai/2025',
    platform: 'mobile',
    shot: 'mobile',
    image: smartmottu,
    stacks: [
      { name: 'React Native (Expo)', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Java (Spring Boot)', icon: 'java' },
      { name: 'CSS-in-JS', icon: 'css' },
    ],
    highlights: [
      'Gestão de motos com QR Code, visão computacional e mapa interativo',
      'Formulários com estado e armazenamento local via AsyncStorage',
      'Integração com backend Java Spring Boot e banco Oracle SQL',
    ],
    links: {
      github: 'https://github.com/Victor-Estrella/SmartMottu-Mobile',
    },
  },
  {
    slug: 'safehub',
    name: 'SafeHub',
    kind: 'academic',
    category: 'Projeto acadêmico · FIAP',
    tagline: 'Cadastro e mapeamento de abrigos com geolocalização',
    description:
      'Aplicativo para cadastro e mapeamento de abrigos emergenciais em desastres naturais, com status de ocupação e controle de estoque. Inclui geocodificação de endereços em coordenadas, cálculo de rotas e alertas por cor de pino conforme a lotação de cada abrigo.',
    year: 'Jun/2025',
    platform: 'mobile',
    shot: 'mobile',
    image: safehub,
    stacks: [
      { name: 'React Native (Expo)', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Java (Spring Boot)', icon: 'java' },
      { name: 'CSS-in-JS', icon: 'css' },
    ],
    highlights: [
      'Geocodificação de endereços em coordenadas para o mapa',
      'Integração com OpenStreetMap, Nominatim e OpenRouteService para rotas',
      'Controle de estoque e status de ocupação com alertas por cor de pino',
    ],
    links: {
      github: 'https://github.com/Victor-Estrella/SafeHub-Mobile',
    },
  },
]

export const ownProjects = projects.filter((p) => p.kind !== 'academic')
export const studyProjects = projects.filter((p) => p.kind === 'academic')

/**
 * Prints extras: basta soltar arquivos em `src/assets/projects/<slug>/`.
 * O nome vira a legenda ("02-meus-carros.webp" → "Meus carros") e o número define a ordem.
 */
const shotFiles = import.meta.glob<string>('../assets/projects/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

export type Shot = { src: string; caption: string }

export function projectShots(project: Project): Shot[] {
  const extras = Object.entries(shotFiles)
    .filter(([path]) => path.split('/').at(-2) === project.slug)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src]) => {
      const name = path
        .split('/')
        .at(-1)!
        .replace(/\.\w+$/, '')
        .replace(/^\d+[-_ ]*/, '')
        .replace(/[-_]+/g, ' ')
      return { src, caption: name.charAt(0).toUpperCase() + name.slice(1) }
    })

  return project.image ? [{ src: project.image, caption: 'Capa' }, ...extras] : extras
}

export const hasCaseStudy = (project: Project) => (project.highlights?.length ?? 0) > 0
