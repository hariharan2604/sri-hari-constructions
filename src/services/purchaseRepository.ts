export interface PurchaseRepository {
  getPurchasedIds(): string[]
  purchase(id: string): string[]
}

export class LocalStoragePurchaseRepository implements PurchaseRepository {
  constructor(private storageKey = 'buildcraft_demo_purchases') {}

  getPurchasedIds() {
    try {
      const stored = JSON.parse(localStorage.getItem(this.storageKey) || '[]') as unknown
      return Array.isArray(stored)
        ? stored.filter((item): item is string => typeof item === 'string')
        : []
    } catch {
      return []
    }
  }

  purchase(id: string) {
    const purchasedIds = [...new Set([...this.getPurchasedIds(), id])]
    localStorage.setItem(this.storageKey, JSON.stringify(purchasedIds))
    return purchasedIds
  }
}
