import { services } from '../data/services'
import type { Service } from '../types/models'

export interface ServiceRepository {
  list(): Promise<Service[]>
}

export const staticServiceRepository: ServiceRepository = {
  async list() { return services },
}
