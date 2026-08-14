import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { useCart } from '../context/CartContext'
import { CONFIG } from '../data/config'
import { formatPrice } from '../utils/format'
import './Cart.css'

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, itemCount } = useCart()
  const navigate = useNavigate()

  const deliveryPreview = CONFIG.deliveryFee

  return (
    <div className="page cart-page">
      <Header showSearch={false} />

      <section className="section">
        <div className="section__head">
          <h2>Tu carrito</h2>
          <span className="count-pill">{itemCount}</span>
        </div>

        {!items.length && (
          <div className="empty-cart">
            <p>Tu carrito está vacío.</p>
            <Link to="/menu" className="btn btn-primary">
              Explorar menú
            </Link>
          </div>
        )}

        <ul className="cart-list">
          {items.map((item) => {
            const extrasSum = (item.extras || []).reduce((s, e) => s + e.price, 0)
            const line = (item.price + extrasSum) * item.quantity
            return (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item__info">
                  <h3>{item.name}</h3>
                  <p className="cart-item__unit">{formatPrice(item.price)}</p>
                  {item.extras?.length > 0 && (
                    <p className="cart-item__extras">
                      {item.extras
                        .map((e) =>
                          e.price > 0
                            ? `${e.name} (+${formatPrice(e.price)})`
                            : e.name
                        )
                        .join(' · ')}
                    </p>
                  )}
                  {item.notes && (
                    <p className="cart-item__notes">Nota: {item.notes}</p>
                  )}
                  <div className="cart-item__actions">
                    <div className="qty-control">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Disminuir"
                      >
                        −
                      </button>
                      <em>{item.quantity}</em>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Aumentar"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="link-danger"
                      onClick={() => removeItem(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
                <strong className="cart-item__line">{formatPrice(line)}</strong>
              </li>
            )
          })}
        </ul>
      </section>

      {items.length > 0 && (
        <section className="section cart-totals">
          <div className="totals-row">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <div className="totals-row muted">
            <span>Delivery (si aplica)</span>
            <strong>{formatPrice(deliveryPreview)}</strong>
          </div>
          <p className="totals-note">
            El costo de entrega se confirma según la modalidad del pedido.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => navigate('/checkout')}
          >
            Continuar pedido
          </button>
        </section>
      )}
    </div>
  )
}
