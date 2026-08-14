import { createContext, useContext, useMemo, useState } from 'react'

const OrderContext = createContext(null)

const INITIAL = {
  modality: null, // 'delivery' | 'pickup'
  customer: { name: '', phone: '', address: '' },
  payment: { method: null, cashAmount: '', change: 0 },
}

export function OrderProvider({ children }) {
  const [order, setOrder] = useState(INITIAL)

  const setModality = (modality) =>
    setOrder((o) => ({ ...o, modality }))

  const setCustomer = (customer) =>
    setOrder((o) => ({ ...o, customer: { ...o.customer, ...customer } }))

  const setPayment = (payment) =>
    setOrder((o) => ({ ...o, payment: { ...o.payment, ...payment } }))

  const resetOrder = () => setOrder(INITIAL)

  const value = useMemo(
    () => ({ order, setModality, setCustomer, setPayment, resetOrder }),
    [order]
  )

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  )
}

export function useOrder() {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrder debe usarse dentro de OrderProvider')
  return ctx
}
