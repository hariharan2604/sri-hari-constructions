import { projects } from '../data/projects'
import { categories } from '../data/categories'
import { testimonials } from '../data/testimonials'
import type { Category, Project, Testimonial } from '../types/models'

export interface ProjectRepository {
  list(): Promise<Project[]>
  getBySlug(slug: string): Promise<Project | undefined>
  getFeatured(): Promise<Project[]>
  getOngoing(): Promise<Project[]>
  getCategories(): Promise<Category[]>
  getTestimonials(): Promise<Testimonial[]>
}

export const staticProjectRepository: ProjectRepository = {
  async list() { return projects },
  async getBySlug(slug) { return projects.find((project) => project.slug === slug) },
  async getFeatured() { return projects.filter((project) => project.featured) },
  async getOngoing() { return projects.filter((project) => project.status === 'Under Construction') },
  async getCategories() { return categories },
  async getTestimonials() { return testimonials },
}
