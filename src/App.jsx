import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import { CartProvider } from './context/CartContext'
import { OrderProvider } from './context/OrderContext'
import { ProductsProvider } from './context/ProductsContext'
import Admin from './pages/Admin'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import Info from './pages/Info'
import Menu from './pages/Menu'
import ProductDetail from './pages/ProductDetail'
import './App.css'

function AppShell() {
  return (
    <div className="app-shell">
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/info" element={<Info />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ProductsProvider>
        <CartProvider>
          <OrderProvider>
            <AppShell />
          </OrderProvider>
        </CartProvider>
      </ProductsProvider>
    </BrowserRouter>
  )
}
