import { useMemo, useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import { CATEGORIES } from '../data/products'
import { useProducts } from '../context/ProductsContext'
import './Menu.css'

export default function Menu() {
  const { products } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      const matchCat = category === 'all' || p.category === category
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [products, search, category])

  const grouped = useMemo(() => {
    if (category !== 'all') {
      const cat = CATEGORIES.find((c) => c.id === category)
      return [{ ...cat, items: filtered }]
    }
    return CATEGORIES.map((cat) => ({
      ...cat,
      items: filtered.filter((p) => p.category === cat.id),
    })).filter((g) => g.items.length)
  }, [filtered, category])

  return (
    <div className="page menu-page">
      <Header search={search} onSearch={setSearch} />

      <section className="section">
        <div className="section__head">
          <h2>Catálogo</h2>
        </div>
        <div className="categories-scroll" role="tablist">
          <button
            type="button"
            className={category === 'all' ? 'active' : ''}
            onClick={() => setCategory('all')}
          >
            Todas
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={category === cat.id ? 'active' : ''}
              onClick={() => setCategory(cat.id)}
            >
              <span aria-hidden>{cat.icon}</span> {cat.name}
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
          <div className="product-grid">
            {group.items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}

      {!grouped.length && (
        <p className="empty-hint section">No se encontraron productos.</p>
      )}
    </div>
  )
}
