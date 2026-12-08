import type { Service } from '../types/models'

export const services: Service[] = [
  { title: 'Residential Construction', description: 'Thoughtfully planned homes built around the rhythms of family life, local climate and lasting material quality.', capabilities: ['Custom homes','Apartments','Luxury villas','Site planning'] },
  { title: 'Commercial Construction', description: 'Efficient, adaptable workplaces and commercial environments delivered with disciplined project control.', capabilities: ['Offices','Retail','Hospitality','Mixed-use'] },
  { title: 'Design & Build', description: 'A unified design and delivery process that turns one clear brief into a coordinated built reality.', capabilities: ['Concept coordination','Technical design','Cost control','Execution'] },
  { title: 'Interior Execution', description: 'Detailed interiors that connect architecture, material, craft and everyday use.', capabilities: ['Interior fit-out','Joinery','Stonework','Finishes'] },
  { title: 'Renovation', description: 'Sensitive transformations that extend the value and life of existing structures.', capabilities: ['Adaptive reuse','Retrofit','Restoration','Redevelopment'] },
  { title: 'Turnkey Solutions', description: 'Complete project delivery from early coordination through handover and close-out.', capabilities: ['Procurement','Vendor coordination','Quality control','Handover'] }
]
