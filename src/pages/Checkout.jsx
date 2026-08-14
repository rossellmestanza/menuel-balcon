import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { useCart } from '../context/CartContext'
import { useOrder } from '../context/OrderContext'
import { CONFIG } from '../data/config'
import { formatPrice } from '../utils/format'
import { openWhatsAppOrder } from '../utils/whatsapp'
import './Checkout.css'

const STEPS = ['modality', 'customer', 'payment', 'summary']

export default function Checkout() {
  const navigate = useNavigate()
  const { items, subtotal, clearCart, itemCount } = useCart()
  const { order, setModality, setCustomer, setPayment, resetOrder } = useOrder()
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const deliveryFee =
    order.modality === 'delivery' ? CONFIG.deliveryFee : 0
  const total = subtotal + deliveryFee

  const cashAmount = Number(order.payment.cashAmount) || 0
  const change = Math.max(0, cashAmount - total)

  const current = STEPS[step]

  const validateCustomer = () => {
    const next = {}
    if (!order.customer.name.trim()) next.name = 'Ingresa tu nombre completo'
    if (order.modality === 'delivery') {
      if (!order.customer.phone.trim()) next.phone = 'Ingresa tu celular'
      else if (!/^\+?\d{9,15}$/.test(order.customer.phone.replace(/\s/g, ''))) {
        next.phone = 'Celular inválido'
      }
      if (!order.customer.address.trim()) next.address = 'Ingresa tu dirección'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const validatePayment = () => {
    const next = {}
    if (!order.payment.method) next.method = 'Selecciona una forma de pago'
    if (order.payment.method === 'efectivo') {
      if (!order.payment.cashAmount || cashAmount <= 0) {
        next.cashAmount = 'Indica con cuánto pagarás'
      } else if (cashAmount < total) {
        next.cashAmount = `El monto debe ser al menos ${formatPrice(total)}`
      }
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const goNext = () => {
    if (current === 'modality') {
      if (!order.modality) {
        setErrors({ modality: 'Elige cómo recibir tu pedido' })
        return
      }
      setErrors({})
      setStep(1)
      return
    }
    if (current === 'customer') {
      if (!validateCustomer()) return
      setStep(2)
      return
    }
    if (current === 'payment') {
      if (!validatePayment()) return
      setPayment({
        change: order.payment.method === 'efectivo' ? change : 0,
      })
      setStep(3)
    }
  }

  const goBack = () => {
    setErrors({})
    if (step === 0) navigate('/carrito')
    else setStep((s) => s - 1)
  }

  const handleSend = () => {
    const payload = {
      modality: order.modality,
      customer: order.customer,
      items,
      payment: {
        ...order.payment,
        change: order.payment.method === 'efectivo' ? change : 0,
      },
      subtotal,
      deliveryFee,
      total,
    }
    openWhatsAppOrder(payload)
    setSent(true)
    clearCart()
    resetOrder()
  }

  const stepLabel = useMemo(() => {
    const labels = {
      modality: 'Modalidad',
      customer: 'Datos',
      payment: 'Pago',
      summary: 'Resumen',
    }
    return labels[current]
  }, [current])

  if (!itemCount && !sent) {
    return (
      <div className="page">
        <Header showSearch={false} />
        <div className="section empty-cart">
          <p>No hay productos en el carrito.</p>
          <Link to="/menu" className="btn btn-primary">
            Ir al menú
          </Link>
        </div>
      </div>
    )
  }

  if (sent) {
    return (
      <div className="page checkout-page">
        <Header showSearch={false} />
        <section className="section sent-box">
          <h2>¡Pedido listo para enviar!</h2>
          <p>
            Se abrió WhatsApp con tu pedido. Si no se abrió, vuelve a intentarlo
            desde el menú.
          </p>
          <Link to="/" className="btn btn-primary">
            Volver al inicio
          </Link>
        </section>
      </div>
    )
  }

  return (
    <div className="page checkout-page">
      <Header showSearch={false} />

      <section className="section">
        <div className="checkout-progress">
          {STEPS.map((s, i) => (
            <span key={s} className={i <= step ? 'on' : ''}>
              {i + 1}
            </span>
          ))}
        </div>
        <div className="section__head">
          <h2>{stepLabel}</h2>
        </div>

        {current === 'modality' && (
          <div className="choice-grid">
            <p className="lead">¿Cómo deseas recibir tu pedido?</p>
            <button
              type="button"
              className={`choice-card ${order.modality === 'delivery' ? 'active' : ''}`}
              onClick={() => {
                setModality('delivery')
                setErrors({})
              }}
            >
              <strong>Delivery</strong>
              <span>
                Te lo llevamos a domicilio · {formatPrice(CONFIG.deliveryFee)}
              </span>
            </button>
            <button
              type="button"
              className={`choice-card ${order.modality === 'pickup' ? 'active' : ''}`}
              onClick={() => {
                setModality('pickup')
                setErrors({})
              }}
            >
              <strong>Para llevar / Recoger</strong>
              <span>Recoge en {CONFIG.address}</span>
            </button>
            {errors.modality && <p className="field-error">{errors.modality}</p>}
          </div>
        )}

        {current === 'customer' && (
          <form
            className="form-grid"
            onSubmit={(e) => {
              e.preventDefault()
              goNext()
            }}
          >
            <label>
              <span>
                {order.modality === 'delivery'
                  ? 'Nombre completo *'
                  : 'Nombre del cliente *'}
              </span>
              <input
                type="text"
                value={order.customer.name}
                onChange={(e) => setCustomer({ name: e.target.value })}
                placeholder="Tu nombre"
                autoComplete="name"
              />
              {errors.name && <em className="field-error">{errors.name}</em>}
            </label>

            {order.modality === 'delivery' && (
              <>
                <label>
                  <span>Número de celular *</span>
                  <input
                    type="tel"
                    value={order.customer.phone}
                    onChange={(e) => setCustomer({ phone: e.target.value })}
                    placeholder="987654321"
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <em className="field-error">{errors.phone}</em>
                  )}
                </label>
                <label>
                  <span>Dirección *</span>
                  <textarea
                    rows={3}
                    value={order.customer.address}
                    onChange={(e) => setCustomer({ address: e.target.value })}
                    placeholder="Calle, número, referencia..."
                  />
                  {errors.address && (
                    <em className="field-error">{errors.address}</em>
                  )}
                </label>
              </>
            )}
          </form>
        )}

        {current === 'payment' && (
          <div className="choice-grid">
            <p className="lead">Forma de pago</p>
            <button
              type="button"
              className={`choice-card ${order.payment.method === 'yape' ? 'active' : ''}`}
              onClick={() => {
                setPayment({ method: 'yape', cashAmount: '' })
                setErrors({})
              }}
            >
              <strong>Yape</strong>
              <span>Paga con Yape al confirmar el pedido</span>
            </button>
            <button
              type="button"
              className={`choice-card ${order.payment.method === 'efectivo' ? 'active' : ''}`}
              onClick={() => {
                setPayment({ method: 'efectivo' })
                setErrors({})
              }}
            >
              <strong>Efectivo</strong>
              <span>Indica con cuánto pagarás para calcular el vuelto</span>
            </button>
            {errors.method && <p className="field-error">{errors.method}</p>}

            {order.payment.method === 'efectivo' && (
              <label className="cash-field">
                <span>¿Con cuánto pagarás?</span>
                <input
                  type="number"
                  min={total}
                  step="0.10"
                  value={order.payment.cashAmount}
                  onChange={(e) => setPayment({ cashAmount: e.target.value })}
                  placeholder={total.toFixed(2)}
                />
                {errors.cashAmount && (
                  <em className="field-error">{errors.cashAmount}</em>
                )}
                {cashAmount >= total && (
                  <p className="change-hint">
                    Vuelto: <strong>{formatPrice(change)}</strong>
                  </p>
                )}
              </label>
            )}

            <div className="mini-totals">
              <div>
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              {order.modality === 'delivery' && (
                <div>
                  <span>Delivery</span>
                  <strong>{formatPrice(deliveryFee)}</strong>
                </div>
              )}
              <div className="total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </div>
          </div>
        )}

        {current === 'summary' && (
          <div className="summary-box">
            <div className="summary-block">
              <h3>Modalidad</h3>
              <p>
                {order.modality === 'delivery'
                  ? 'Delivery'
                  : 'Para llevar / Recoger'}
              </p>
            </div>
            <div className="summary-block">
              <h3>Cliente</h3>
              <p>{order.customer.name}</p>
              {order.modality === 'delivery' && (
                <>
                  <p>{order.customer.phone}</p>
                  <p>{order.customer.address}</p>
                </>
              )}
            </div>
            <div className="summary-block">
              <h3>Productos</h3>
              <ul>
                {items.map((item) => {
                  const extrasSum = (item.extras || []).reduce(
                    (s, e) => s + e.price,
                    0
                  )
                  return (
                    <li key={item.id}>
                      <div>
                        <strong>
                          {item.name} × {item.quantity}
                        </strong>
                        {item.extras?.length > 0 && (
                          <span>
                            Adicionales:{' '}
                            {item.extras
                              .map((e) =>
                                e.price > 0
                                  ? `${e.name} (+${formatPrice(e.price)})`
                                  : e.name
                              )
                              .join(', ')}
                          </span>
                        )}
                        {item.notes && <span>Indicaciones: {item.notes}</span>}
                      </div>
                      <em>
                        {formatPrice((item.price + extrasSum) * item.quantity)}
                      </em>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="summary-block">
              <h3>Pago</h3>
              <p>
                {order.payment.method === 'yape' ? 'Yape' : 'Efectivo'}
                {order.payment.method === 'efectivo' && (
                  <>
                    {' '}
                    · Paga con {formatPrice(cashAmount)} · Vuelto{' '}
                    {formatPrice(change)}
                  </>
                )}
              </p>
            </div>
            <div className="mini-totals">
              <div>
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              {order.modality === 'delivery' && (
                <div>
                  <span>Delivery</span>
                  <strong>{formatPrice(deliveryFee)}</strong>
                </div>
              )}
              <div className="total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </div>
          </div>
        )}

        <div className="checkout-actions">
          <button type="button" className="btn btn-ghost" onClick={goBack}>
            Atrás
          </button>
          {current !== 'summary' ? (
            <button type="button" className="btn btn-primary" onClick={goNext}>
              Continuar
            </button>
          ) : (
            <button type="button" className="btn btn-whatsapp" onClick={handleSend}>
              Enviar pedido por WhatsApp
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
