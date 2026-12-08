import { createContext, type ReactNode, useContext, useState } from 'react'

interface PurchaseContextValue {
  purchases: string[]
  purchaseBrochure: (id: string) => void
  isPurchased: (id: string) => boolean
}

const PurchaseContext = createContext<PurchaseContextValue | null>(null)

export function PurchaseProvider({ children }: { children: ReactNode }) {
  const [purchases, setPurchases] = useState<string[]>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('buildcraft_demo_purchases') || '[]') as unknown
      return Array.isArray(stored) ? stored.filter((item): item is string => typeof item === 'string') : []
    } catch {
      return []
    }
  })

  const purchaseBrochure = (id: string) => {
    const next = [...new Set([...purchases, id])]
    setPurchases(next)
    localStorage.setItem('buildcraft_demo_purchases', JSON.stringify(next))
  }
  const isPurchased = (id: string) => purchases.includes(id)

  return <PurchaseContext.Provider value={{ purchases, purchaseBrochure, isPurchased }}>{children}</PurchaseContext.Provider>
}

export const usePurchase = () => {
  const context = useContext(PurchaseContext)
  if (!context) throw new Error('usePurchase must be used within PurchaseProvider')
  return context
}
