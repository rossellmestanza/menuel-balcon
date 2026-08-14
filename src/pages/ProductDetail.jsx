import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductsContext'
import { formatPrice } from '../utils/format'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getById } = useProducts()
  const { addItem } = useCart()
  const product = getById(id)

  const [quantity, setQuantity] = useState(1)
  const [selectedExtras, setSelectedExtras] = useState([])
  const [notes, setNotes] = useState('')
  const [added, setAdded] = useState(false)

  const extrasTotal = useMemo(
    () => selectedExtras.reduce((s, e) => s + e.price, 0),
    [selectedExtras]
  )

  const unitTotal = product ? product.price + extrasTotal : 0
  const lineTotal = unitTotal * quantity

  if (!product) {
    return (
      <div className="page">
        <Header showSearch={false} />
        <p className="empty-hint section">Producto no encontrado.</p>
        <Link to="/menu" className="btn btn-primary section">
          Volver al menú
        </Link>
      </div>
    )
  }

  const toggleExtra = (extra) => {
    setSelectedExtras((prev) => {
      const exists = prev.some((e) => e.id === extra.id)
      if (exists) return prev.filter((e) => e.id !== extra.id)
      return [...prev, extra]
    })
  }

  const handleAdd = () => {
    if (!product.available) return
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      extras: selectedExtras,
      notes,
    })
    setAdded(true)
    setTimeout(() => navigate('/carrito'), 650)
  }

  return (
    <div className="page product-detail">
      <Header showSearch={false} />

      <div className="product-detail__media">
        <img src={product.image} alt={product.name} />
        <button type="button" className="back-chip" onClick={() => navigate(-1)}>
          ← Volver
        </button>
      </div>

      <section className="product-detail__body section">
        <div className="product-detail__title">
          <h1>{product.name}</h1>
          <span className={product.available ? 'ok' : 'off'}>
            {product.available ? 'Disponible' : 'Agotado'}
          </span>
        </div>
        <p className="product-detail__desc">{product.description}</p>
        <strong className="product-detail__price">{formatPrice(product.price)}</strong>

        <div className="qty-row">
          <span>Cantidad</span>
          <div className="qty-control">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Disminuir cantidad"
            >
              −
            </button>
            <em>{quantity}</em>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar cantidad"
            >
              +
            </button>
          </div>
        </div>

        {product.extras?.length > 0 && (
          <fieldset className="extras">
            <legend>Opciones adicionales</legend>
            {product.extras.map((extra) => {
              const checked = selectedExtras.some((e) => e.id === extra.id)
              return (
                <label key={extra.id} className={checked ? 'checked' : ''}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleExtra(extra)}
                  />
                  <span>{extra.name}</span>
                  <strong>
                    {extra.price > 0 ? `+ ${formatPrice(extra.price)}` : 'Gratis'}
                  </strong>
                </label>
              )
            })}
          </fieldset>
        )}

        <label className="notes-field">
          <span>Indicaciones</span>
          <textarea
            rows={3}
            placeholder="Ej: sin cebolla, poco aderezo..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>

        <div className="product-detail__summary">
          <span>Total línea</span>
          <strong>{formatPrice(lineTotal)}</strong>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={!product.available}
          onClick={handleAdd}
        >
          {added ? '¡Agregado!' : 'Agregar al carrito'}
        </button>
      </section>
    </div>
  )
}
