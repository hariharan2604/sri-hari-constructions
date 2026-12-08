export type ProjectStatus = 'Completed' | 'Under Construction'

export interface Project {
  id: number
  slug: string
  title: string
  location: string
  city: string
  state: string
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Institutional' | 'Renovation' | 'Interior & Turnkey'
  propertyType: string
  constructionType: string
  year: number
  area: string
  status: ProjectStatus
  progress: number
  description: string
  coverImage: string
  publicGallery: string[]
  publicFields: Record<string, string>
  premiumContent: string[]
  featured: boolean
  popularity: number
  brochureId: string
}

export interface Brochure {
  id: string
  projectId: number
  title: string
  price: number
  pages: number
  format: 'PDF'
  description: string
  included: string[]
}

export interface Category {
  name: string
  count: number
  image: string
}

export interface Service {
  title: string
  description: string
  capabilities: string[]
}

export interface Testimonial {
  name: string
  project: string
  review: string
}
