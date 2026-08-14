import { createContext, useContext, useMemo, useState } from 'react'
import { loadProducts, saveProducts } from '../data/products'

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(() => loadProducts())

  const updateProducts = (next) => {
    setProducts(next)
    saveProducts(next)
  }

  const updateProduct = (id, patch) => {
    setProducts((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
      saveProducts(next)
      return next
    })
  }

  const getById = (id) => products.find((p) => p.id === id)

  const value = useMemo(
    () => ({ products, updateProducts, updateProduct, getById }),
    [products]
  )

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductsContext)
  if (!ctx) throw new Error('useProducts debe usarse dentro de ProductsProvider')
  return ctx
}
