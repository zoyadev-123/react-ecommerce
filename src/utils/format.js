import { STORE } from '../data/store.js'

const moneyFormatter = new Intl.NumberFormat(STORE.locale, {
  style: 'currency',
  currency: STORE.currency,
})

export function formatMoney(amount) {
  return moneyFormatter.format(amount)
}

// Files in the public folder are addressed from the site root.
// BASE_URL is the `base` value from vite.config.js.
export function assetUrl(path) {
  return import.meta.env.BASE_URL + path
}
