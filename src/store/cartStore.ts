import { create } from 'zustand'
import { CartItem, Product } from '../types/product'

interface CartState {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (id: number) => void
  totalCount: number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  totalCount: 0,
  addItem: product => {
    const items = get().items
    const index = items.findIndex(i => i.id === product.id)

    let updatedItems = [...items]

    if (index >= 0) {
      updatedItems[index].quantity += 1
    } else {
      updatedItems.push({ ...product, quantity: 1 })
    }

    set({
      items: updatedItems,
      totalCount: updatedItems.reduce((s, i) => s + i.quantity, 0),
    })
  },
  removeItem: id => {
    const updatedItems = get().items.filter(i => i.id !== id)
    set({
      items: updatedItems,
      totalCount: updatedItems.reduce((s, i) => s + i.quantity, 0),
    })
  },
}))
