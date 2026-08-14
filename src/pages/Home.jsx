import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import { CONFIG } from '../data/config'
import { CATEGORIES } from '../data/products'
import { useProducts } from '../context/ProductsContext'
import './Home.css'

export default function Home() {
  const { products } = useProducts()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [products, search, activeCategory])

  const grouped = useMemo(() => {
    if (activeCategory !== 'all') {
      const category = CATEGORIES.find((cat) => cat.id === activeCategory)
      return [{ ...category, items: filtered.filter((p) => p.available) }]
    }

    return CATEGORIES.map((category) => ({
      ...category,
      items: filtered.filter(
        (product) => product.category === category.id && product.available
      ),
    })).filter((group) => group.items.length)
  }, [filtered, activeCategory])

  return (
    <div className="page home-page">
      <Header search={search} onSearch={setSearch} />

      <section className="hero" aria-label="Banner principal">
        <div className="hero__media">
          <img
            src="/images/products/pollo-brasa.jpg"
            alt="Pollo a la brasa con papas y ensalada"
          />
          <div className="hero__shade" />
        </div>
        <div className="hero__content">
          <img src={CONFIG.logo} alt={CONFIG.businessName} className="hero__logo" />
          <h1>{CONFIG.businessName}</h1>
          <p className="hero__slogan">{CONFIG.slogan}</p>
          <p className="hero__welcome">{CONFIG.welcomeMessage}</p>
          <div className="hero__cta">
            <Link to="/menu" className="btn btn-primary">
              Ver menú
            </Link>
            <Link to="/carrito" className="btn btn-ghost">
              Mi pedido
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Categorías</h2>
        </div>
        <div className="categories-scroll" role="tablist" aria-label="Categorías">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={activeCategory === 'all' ? 'active' : ''}
            onClick={() => setActiveCategory('all')}
          >
            Todas
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={activeCategory === category.id ? 'active' : ''}
              onClick={() => setActiveCategory(category.id)}
            >
              <span aria-hidden>{category.icon}</span> {category.name}
            </button>
          ))}
        </div>
      </section>

      {grouped.map((group) => (
        <section key={group.id} className="section">
          <div className="section__head">
            <h2>
              <span aria-hidden>{group.icon}</span> {group.name}
            </h2>
            <span className="count-pill">{group.items.length}</span>
          </div>
          <div
            className="home-product-carousel"
            aria-label={`Platos de ${group.name}`}
          >
            {group.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}

      {!grouped.length && (
        <p className="empty-hint section">
          No hay productos que coincidan con tu búsqueda.
        </p>
      )}

      <section className="section info-teaser">
        <div className="section__head">
          <h2>Información del negocio</h2>
        </div>
        <ul className="info-list">
          <li>
            <span>Dirección</span>
            <strong>{CONFIG.address}</strong>
          </li>
          <li>
            <span>Horario</span>
            <strong>{CONFIG.schedule}</strong>
          </li>
          <li>
            <span>WhatsApp</span>
            <strong>+{CONFIG.whatsapp}</strong>
          </li>
        </ul>
        <Link to="/info" className="btn btn-ghost btn-block">
          Más información
        </Link>
      </section>
    </div>
  )
}
