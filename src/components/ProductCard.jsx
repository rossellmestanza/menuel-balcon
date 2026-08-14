import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!product.available) return
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      extras: [],
      notes: '',
    })
  }

  return (
    <Link
      to={`/producto/${product.id}`}
      className={`product-card ${!product.available ? 'is-unavailable' : ''}`}
    >
      <div className="product-card__media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className={`product-card__status ${product.available ? 'ok' : 'off'}`}>
          {product.available ? 'Disponible' : 'Agotado'}
        </span>
      </div>
      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card__footer">
          <strong>{formatPrice(product.price)}</strong>
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.available}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            +
          </button>
        </div>
      </div>
    </Link>
  )
}
