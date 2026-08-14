import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './BottomNav.css'

export default function BottomNav() {
  const { itemCount } = useCart()

  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
        <span aria-hidden>⌂</span>
        Inicio
      </NavLink>
      <NavLink to="/menu" className={({ isActive }) => (isActive ? 'active' : undefined)}>
        <span aria-hidden>☰</span>
        Menú
      </NavLink>
      <NavLink to="/carrito" className={({ isActive }) => (isActive ? 'active' : undefined)}>
        <span aria-hidden>🛒</span>
        Carrito
        {itemCount > 0 && <i>{itemCount}</i>}
      </NavLink>
      <NavLink to="/info" className={({ isActive }) => (isActive ? 'active' : undefined)}>
        <span aria-hidden>ℹ</span>
        Info
      </NavLink>
    </nav>
  )
}
