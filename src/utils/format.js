import { CONFIG } from '../data/config'

export function formatPrice(amount) {
  const value = Number(amount) || 0
  return `${CONFIG.currency.symbol} ${value.toFixed(2)}`
}

export function formatPhoneDisplay(phone) {
  const digits = String(phone).replace(/\D/g, '')
  if (digits.startsWith('51') && digits.length >= 11) {
    return `+${digits.slice(0, 2)} ${digits.slice(2)}`
  }
  return `+${digits}`
}
