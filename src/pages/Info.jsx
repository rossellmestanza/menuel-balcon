import { Link } from 'react-router-dom'
import Header from '../components/Header'
import { CONFIG } from '../data/config'
import { formatPhoneDisplay } from '../utils/format'
import './Info.css'

export default function Info() {
  const waUrl = `https://wa.me/${CONFIG.whatsapp}`

  return (
    <div className="page info-page">
      <Header showSearch={false} />

      <section className="section info-hero">
        <img src={CONFIG.logo} alt={CONFIG.businessName} />
        <h1>{CONFIG.businessName}</h1>
        <p>{CONFIG.slogan}</p>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Información del negocio</h2>
        </div>
        <ul className="info-cards">
          <li>
            <span>Tipo</span>
            <strong>{CONFIG.businessType}</strong>
          </li>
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
            <strong>{formatPhoneDisplay(CONFIG.whatsapp)}</strong>
          </li>
          <li>
            <span>País</span>
            <strong>{CONFIG.country}</strong>
          </li>
        </ul>

        <div className="info-actions">
          <a href={waUrl} className="btn btn-whatsapp" target="_blank" rel="noreferrer">
            Escribir por WhatsApp
          </a>
          <Link to="/menu" className="btn btn-primary">
            Ver menú
          </Link>
          <Link to="/admin" className="btn btn-ghost">
            Panel administrativo
          </Link>
        </div>
      </section>
    </div>
  )
}
