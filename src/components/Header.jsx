import { Link, useNavigate } from 'react-router-dom'
import { CONFIG } from '../data/config'
import { useCart } from '../context/CartContext'
import './Header.css'

export default function Header({ search, onSearch, showSearch = true }) {
  const { itemCount } = useCart()
  const navigate = useNavigate()

  return (
    <header className="app-header">
      <div className="app-header__top">
        <Link to="/" className="app-header__brand">
          <img src={CONFIG.logo} alt={CONFIG.businessName} className="app-header__logo" />
          <div>
            <strong>{CONFIG.businessName}</strong>
            <span>{CONFIG.slogan}</span>
          </div>
        </Link>
        <button
          type="button"
          className="app-header__cart"
          onClick={() => navigate('/carrito')}
          aria-label="Ver carrito"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6h15l-1.5 9h-12z" />
            <circle cx="9" cy="20" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="17" cy="20" r="1.5" fill="currentColor" stroke="none" />
            <path d="M6 6L5 3H2" />
          </svg>
          {itemCount > 0 && <em>{itemCount}</em>}
        </button>
      </div>
      {showSearch && (
        <div className="app-header__search">
          <input
            type="search"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => onSearch?.(e.target.value)}
            aria-label="Buscar productos"
          />
        </div>
      )}
    </header>
  )
}
