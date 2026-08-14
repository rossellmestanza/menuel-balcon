import { useEffect, useState } from 'react'
import Header from '../components/Header'
import { CONFIG } from '../data/config'
import { CATEGORIES, DEFAULT_PRODUCTS } from '../data/products'
import { useProducts } from '../context/ProductsContext'
import { formatPrice } from '../utils/format'
import './Admin.css'

export default function Admin() {
  const { products, updateProduct, updateProducts } = useProducts()
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState(null)
  const [savedMsg, setSavedMsg] = useState('')

  useEffect(() => {
    const session = sessionStorage.getItem(CONFIG.storageKeys.adminSession)
    if (session === '1') setAuthed(true)
  }, [])

  const login = (e) => {
    e.preventDefault()
    if (password === CONFIG.adminPassword) {
      sessionStorage.setItem(CONFIG.storageKeys.adminSession, '1')
      setAuthed(true)
      setError('')
      setPassword('')
    } else {
      setError('Contraseña incorrecta')
    }
  }

  const logout = () => {
    sessionStorage.removeItem(CONFIG.storageKeys.adminSession)
    setAuthed(false)
  }

  const startEdit = (product) => {
    setEditingId(product.id)
    setDraft({ ...product })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setDraft(null)
  }

  const saveEdit = () => {
    if (!draft) return
    const price = Number(draft.price)
    if (!draft.name.trim()) {
      setError('El nombre es obligatorio')
      return
    }
    if (Number.isNaN(price) || price < 0) {
      setError('Precio inválido')
      return
    }
    updateProduct(draft.id, {
      name: draft.name.trim(),
      description: draft.description.trim(),
      price,
      available: Boolean(draft.available),
      featured: Boolean(draft.featured),
      category: draft.category,
    })
    setSavedMsg('Producto actualizado')
    setTimeout(() => setSavedMsg(''), 2000)
    setError('')
    cancelEdit()
  }

  const resetCatalog = () => {
    if (
      window.confirm(
        '¿Restablecer el catálogo a los valores originales? Se perderán cambios locales.'
      )
    ) {
      updateProducts(DEFAULT_PRODUCTS)
      setSavedMsg('Catálogo restablecido')
      setTimeout(() => setSavedMsg(''), 2000)
    }
  }

  if (!authed) {
    return (
      <div className="page admin-page">
        <Header showSearch={false} />
        <section className="section admin-login">
          <h2>Panel administrativo</h2>
          <p>Acceso restringido. Ingresa la contraseña para continuar.</p>
          <form onSubmit={login}>
            <label>
              <span>Contraseña</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </label>
            {error && <p className="field-error">{error}</p>}
            <button type="submit" className="btn btn-primary btn-block">
              Entrar
            </button>
          </form>
        </section>
      </div>
    )
  }

  return (
    <div className="page admin-page">
      <Header showSearch={false} />
      <section className="section">
        <div className="section__head">
          <h2>Administrar productos</h2>
          <button type="button" className="btn-text" onClick={logout}>
            Salir
          </button>
        </div>
        <p className="admin-hint">
          Edita nombre, precio, disponibilidad y categoría. Los cambios se
          guardan en este dispositivo.
        </p>
        {savedMsg && <p className="admin-saved">{savedMsg}</p>}
        {error && <p className="field-error">{error}</p>}

        <ul className="admin-list">
          {products.map((product) => {
            const isEditing = editingId === product.id
            return (
              <li key={product.id} className="admin-item">
                <img src={product.image} alt="" />
                {!isEditing ? (
                  <div className="admin-item__body">
                    <div className="admin-item__top">
                      <h3>{product.name}</h3>
                      <strong>{formatPrice(product.price)}</strong>
                    </div>
                    <p>{product.description}</p>
                    <div className="admin-item__meta">
                      <span>{product.category}</span>
                      <span className={product.available ? 'ok' : 'off'}>
                        {product.available ? 'Disponible' : 'Agotado'}
                      </span>
                      {product.featured && <span className="feat">Destacado</span>}
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => startEdit(product)}
                    >
                      Editar
                    </button>
                  </div>
                ) : (
                  <div className="admin-item__body admin-edit">
                    <label>
                      <span>Nombre</span>
                      <input
                        value={draft.name}
                        onChange={(e) =>
                          setDraft({ ...draft, name: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      <span>Descripción</span>
                      <textarea
                        rows={2}
                        value={draft.description}
                        onChange={(e) =>
                          setDraft({ ...draft, description: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      <span>Precio (S/)</span>
                      <input
                        type="number"
                        step="0.10"
                        min="0"
                        value={draft.price}
                        onChange={(e) =>
                          setDraft({ ...draft, price: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      <span>Categoría</span>
                      <select
                        value={draft.category}
                        onChange={(e) =>
                          setDraft({ ...draft, category: e.target.value })
                        }
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={draft.available}
                        onChange={(e) =>
                          setDraft({ ...draft, available: e.target.checked })
                        }
                      />
                      Disponible
                    </label>
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={draft.featured}
                        onChange={(e) =>
                          setDraft({ ...draft, featured: e.target.checked })
                        }
                      />
                      Destacado
                    </label>
                    <div className="admin-edit__actions">
                      <button type="button" className="btn btn-ghost" onClick={cancelEdit}>
                        Cancelar
                      </button>
                      <button type="button" className="btn btn-primary" onClick={saveEdit}>
                        Guardar
                      </button>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        <button type="button" className="btn btn-ghost btn-block" onClick={resetCatalog}>
          Restablecer catálogo original
        </button>
      </section>
    </div>
  )
}
