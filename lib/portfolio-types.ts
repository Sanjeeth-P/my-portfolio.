export type PortfolioProject = {
  id: number
  order: number
  title: string
  role: string
  category: string
  badge?: string
  shortDescription: string
  tools: string[]
  description: string
  challenges: string[]
  impact: string[]
  image?: string
  additionalImages: string[]
  imageLabels: string[]
  note?: string
  linkedInUrl?: string
}
