import { staticProjectRepository } from './projectRepository'
import { staticBrochureRepository } from './brochureRepository'
import { staticServiceRepository } from './serviceRepository'
import { LocalStoragePurchaseRepository } from './purchaseRepository'

export const projectRepository = staticProjectRepository
export const brochureRepository = staticBrochureRepository
export const serviceRepository = staticServiceRepository
export const purchaseRepository = new LocalStoragePurchaseRepository()
