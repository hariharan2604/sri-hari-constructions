import { brochures } from '../data/brochures'
import type { Brochure } from '../types/models'

export interface BrochureRepository {
  list(): Promise<Brochure[]>
  getById(id: string): Promise<Brochure | undefined>
  getByProjectId(projectId: number): Promise<Brochure | undefined>
}

export const staticBrochureRepository: BrochureRepository = {
  async list() { return brochures },
  async getById(id) { return brochures.find((brochure) => brochure.id === id) },
  async getByProjectId(projectId) { return brochures.find((brochure) => brochure.projectId === projectId) },
}
