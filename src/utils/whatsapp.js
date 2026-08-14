import { CONFIG } from '../data/config'
import { formatPrice } from './format'

function line(text = '') {
  return `${text}\n`
}

export function buildWhatsAppMessage(order) {
  const { modality, customer, items, payment, subtotal, deliveryFee, total } =
    order

  let msg = ''
  msg += line('🛒 *NUEVO PEDIDO - LA BRUGUER*')
  msg += line('─────────────────')
  msg += line(
    `📦 *Modalidad:* ${
      modality === 'delivery' ? 'Delivery' : 'Para llevar / Recoger'
    }`
  )
  msg += line()
  msg += line('👤 *Cliente*')
  msg += line(`• Nombre: ${customer.name}`)
  if (modality === 'delivery') {
    msg += line(`• Celular: ${customer.phone}`)
    msg += line(`• Dirección: ${customer.address}`)
  }
  msg += line()
  msg += line('🍔 *Productos*')

  items.forEach((item, i) => {
    const extrasTotal = (item.extras || []).reduce((s, e) => s + e.price, 0)
    const unit = item.price + extrasTotal
    msg += line(
      `${i + 1}. ${item.name} x${item.quantity} — ${formatPrice(unit * item.quantity)}`
    )
    if (item.extras?.length) {
      msg += line(
        `   Adicionales: ${item.extras.map((e) => (e.price > 0 ? `${e.name} (+${formatPrice(e.price)})` : e.name)).join(', ')}`
      )
    }
    if (item.notes?.trim()) {
      msg += line(`   Indicaciones: ${item.notes.trim()}`)
    }
  })

  msg += line()
  msg += line('💳 *Pago*')
  if (payment.method === 'yape') {
    msg += line('• Forma: Yape')
  } else {
    msg += line('• Forma: Efectivo')
    msg += line(`• Paga con: ${formatPrice(payment.cashAmount)}`)
    msg += line(`• Vuelto: ${formatPrice(payment.change)}`)
  }
  msg += line()
  msg += line('💰 *Totales*')
  msg += line(`• Subtotal: ${formatPrice(subtotal)}`)
  if (modality === 'delivery') {
    msg += line(`• Delivery: ${formatPrice(deliveryFee)}`)
  }
  msg += line(`• *TOTAL: ${formatPrice(total)}*`)
  msg += line('─────────────────')
  msg += line(`📍 ${CONFIG.address}`)
  msg += line(`🕐 ${CONFIG.schedule}`)

  return msg.trim()
}

export function openWhatsAppOrder(order) {
  const text = buildWhatsAppMessage(order)
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`
  window.open(url, '_blank', 'noopener,noreferrer')
  return url
}
