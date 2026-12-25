import { findProduct } from '../data/products.js'
import { DELIVERY_OPTIONS, STORE } from '../data/store.js'

// The cart stores only { id, quantity }. Names, prices and totals are worked out
// from the catalogue when needed, so they can never go out of date.

export function addToCart(cart, product, quantity) {
  const existing = cart.find((item) => item.id === product.id)

  if (!existing) {
    return [...cart, { id: product.id, quantity: Math.min(quantity, product.stock) }]
  }
  return setQuantity(cart, product, existing.quantity + quantity)
}

export function setQuantity(cart, product, quantity) {
  const allowed = Math.max(1, Math.min(quantity, product.stock))

  return cart.map((item) =>
    item.id === product.id ? { ...item, quantity: allowed } : item,
  )
}

export function removeFromCart(cart, productId) {
  return cart.filter((item) => item.id !== productId)
}

export function countItems(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0)
}

// Joins each cart item to its product: { product, quantity, lineTotal }.
export function getCartLines(cart) {
  return cart.map((item) => {
    const product = findProduct(item.id)
    return { product, quantity: item.quantity, lineTotal: product.price * item.quantity }
  })
}

export function getTotals(lines, deliveryId = 'standard', promoCode = '') {
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)
  const option = DELIVERY_OPTIONS.find((item) => item.id === deliveryId)
  const isFree = deliveryId === 'standard' && subtotal >= STORE.freeDeliveryFrom
  const delivery = lines.length === 0 || isFree ? 0 : option.price

  const discount = promoCode.trim().toUpperCase() === 'WELCOME10'
    ? Number((subtotal * 0.10).toFixed(2))
    : 0

  return {
    subtotal,
    delivery,
    discount,
    total: Number((subtotal - discount + delivery).toFixed(2))
  }
}

// Saved data can be old or edited by hand, so check it before trusting it.
export function cleanCart(saved) {
  if (!Array.isArray(saved)) return []

  return saved
    .filter((item) => findProduct(item?.id)?.stock > 0 && Number.isInteger(item.quantity))
    .map((item) => ({
      id: item.id,
      quantity: Math.max(1, Math.min(item.quantity, findProduct(item.id).stock)),
    }))
}

export function cleanWishlist(saved) {
  if (!Array.isArray(saved)) return []
  return saved.filter((id) => findProduct(id))
}
