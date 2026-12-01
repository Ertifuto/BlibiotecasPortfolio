import type { CubeFace, PortfolioObject } from '../types/portfolio'

export const cubeFaces: CubeFace[] = [
  {
    id: 'portfolio',
    eyebrow: 'visão geral',
    label: 'Portfólio',
    description: 'Um espaço para reunir ideias, referências e trabalhos em andamento.',
  },
  {
    id: 'biblioteca',
    eyebrow: 'coleção',
    label: 'Biblioteca',
    description: 'Objetos e referências organizados para consulta e experimentação.',
  },
  {
    id: 'projetos',
    eyebrow: 'seleção',
    label: 'Projetos',
    description: 'Investigações visuais transformadas em experiências digitais.',
  },
  {
    id: 'experimentos',
    eyebrow: 'processo',
    label: 'Experimentos',
    description: 'Estudos de forma, movimento e interação em estado de descoberta.',
  },
  {
    id: 'sobre',
    eyebrow: 'contexto',
    label: 'Sobre',
    description: 'Um laboratório dedicado a bibliotecas, sistemas e cultura visual.',
  },
  {
    id: 'contato',
    eyebrow: 'conversa',
    label: 'Contato',
    description: 'Um convite para trocar ideias e imaginar novas possibilidades.',
  },
]

export const portfolioObjects: PortfolioObject[] = [
  {
    id: 'rubiks-cube',
    mark: '◇',
    title: 'Cubo de Rubik',
    category: 'objeto 3D · estudo',
    status: 'em desenvolvimento',
  },
  {
    id: 'visual-archive',
    mark: '▦',
    title: 'Arquivo visual',
    category: 'biblioteca · referências',
    status: 'coleção aberta',
  },
  {
    id: 'digital-forms',
    mark: '↗',
    title: 'Formas digitais',
    category: 'experimento · interação',
    status: 'em exploração',
  },
]