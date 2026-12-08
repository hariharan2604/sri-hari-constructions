import { createContext, type ReactNode, useContext, useState } from 'react'
import { purchaseRepository } from '../services'

interface PurchaseContextValue {
  purchases: string[]
  purchaseBrochure: (id: string) => void
  isPurchased: (id: string) => boolean
}

const PurchaseContext = createContext<PurchaseContextValue | null>(null)

export function PurchaseProvider({ children }: { children: ReactNode }) {
  const [purchases, setPurchases] = useState<string[]>(() => {
    return purchaseRepository.getPurchasedIds()
  })

  const purchaseBrochure = (id: string) => {
    setPurchases(purchaseRepository.purchase(id))
  }
  const isPurchased = (id: string) => purchases.includes(id)

  return <PurchaseContext.Provider value={{ purchases, purchaseBrochure, isPurchased }}>{children}</PurchaseContext.Provider>
}

export const usePurchase = () => {
  const context = useContext(PurchaseContext)
  if (!context) throw new Error('usePurchase must be used within PurchaseProvider')
  return context
}
