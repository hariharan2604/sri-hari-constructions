import { describe, expect, it } from 'vitest'
import { staticProjectRepository } from './projectRepository'
import { staticBrochureRepository } from './brochureRepository'

describe('static repositories', () => {
  it('returns a project by slug', async () => {
    const project = await staticProjectRepository.getBySlug('the-courtyard-residence')
    expect(project?.title).toBe('The Courtyard Residence')
  })

  it('keeps brochure association independent', async () => {
    const brochure = await staticBrochureRepository.getByProjectId(1)
    expect(brochure?.id).toBe('courtyard-docs')
  })

  it('returns only ongoing projects for the progress section', async () => {
    const ongoing = await staticProjectRepository.getOngoing()
    expect(ongoing.length).toBeGreaterThan(0)
    expect(ongoing.every((project) => project.status === 'Under Construction')).toBe(true)
  })
})
