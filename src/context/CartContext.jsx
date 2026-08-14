import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { CONFIG } from '../data/config'

const CartContext = createContext(null)

function loadCart() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKeys.cart)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    /* ignore */
  }
  return []
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    localStorage.setItem(CONFIG.storageKeys.cart, JSON.stringify(items))
  }, [items])

  const addItem = (payload) => {
    const {
      productId,
      name,
      price,
      image,
      quantity = 1,
      extras = [],
      notes = '',
    } = payload

    const extrasKey = extras
      .map((e) => e.id)
      .sort()
      .join('|')
    const notesKey = notes.trim().toLowerCase()

    setItems((prev) => {
      const idx = prev.findIndex(
        (it) =>
          it.productId === productId &&
          it.extras
            .map((e) => e.id)
            .sort()
            .join('|') === extrasKey &&
          it.notes.trim().toLowerCase() === notesKey
      )

      if (idx >= 0) {
        const next = [...prev]
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + quantity,
        }
        return next
      }

      return [
        ...prev,
        {
          id: `${productId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          productId,
          name,
          price,
          image,
          quantity,
          extras,
          notes: notes.trim(),
        },
      ]
    })
  }

  const updateQuantity = (id, quantity) => {
    setItems((prev) =>
      prev
        .map((it) =>
          it.id === id ? { ...it, quantity: Math.max(0, quantity) } : it
        )
        .filter((it) => it.quantity > 0)
    )
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }

  const clearCart = () => setItems([])

  const itemCount = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items]
  )

  const subtotal = useMemo(
    () =>
      items.reduce((sum, it) => {
        const extras = (it.extras || []).reduce((s, e) => s + e.price, 0)
        return sum + (it.price + extras) * it.quantity
      }, 0),
    [items]
  )

  const value = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    itemCount,
    subtotal,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}
