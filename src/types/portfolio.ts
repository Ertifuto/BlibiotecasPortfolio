export type CubeFaceId =
  | 'portfolio'
  | 'biblioteca'
  | 'projetos'
  | 'experimentos'
  | 'sobre'
  | 'contato'

export interface CubeFace {
  id: CubeFaceId
  eyebrow: string
  label: string
  description: string
}

export interface PortfolioObject {
  id: string
  mark: string
  title: string
  category: string
  status: string
}