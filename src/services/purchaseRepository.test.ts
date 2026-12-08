import { beforeEach, describe, expect, it } from 'vitest'
import { LocalStoragePurchaseRepository } from './purchaseRepository'

describe('LocalStoragePurchaseRepository', () => {
  beforeEach(() => localStorage.clear())

  it('starts with no demo purchases', () => {
    expect(new LocalStoragePurchaseRepository().getPurchasedIds()).toEqual([])
  })

  it('stores a brochure once and preserves independent purchases', () => {
    const repository = new LocalStoragePurchaseRepository()
    expect(repository.purchase('courtyard-docs')).toEqual(['courtyard-docs'])
    expect(repository.purchase('courtyard-docs')).toEqual(['courtyard-docs'])
    expect(repository.purchase('silva-docs')).toEqual(['courtyard-docs', 'silva-docs'])
  })

  it('ignores invalid stored data', () => {
    localStorage.setItem('buildcraft_demo_purchases', '{invalid')
    expect(new LocalStoragePurchaseRepository().getPurchasedIds()).toEqual([])
  })
})
