// Shop-wide settings live in one place, so changing the currency
// or the delivery prices never means hunting through components.

export const STORE = {
  name: 'Turnwell',
  currency: 'USD',
  locale: 'en-US',
  freeDeliveryFrom: 150,
}

export const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard', time: '3 to 5 working days', price: 8 },
  { id: 'express', label: 'Express', time: '1 to 2 working days', price: 18 },
]

export const PAYMENT_OPTIONS = [
  { id: 'cod', label: 'Cash on delivery', note: 'Pay when the order arrives.' },
  { id: 'invoice', label: 'Pay by invoice', note: 'A real shop would email you an invoice.' },
]

// Each category owns a colour. The product photos use the same backdrops.
export const CATEGORIES = [
  { id: 'tableware', name: 'Tableware', colour: '#f3b6c4', image: 'products/group-table.webp' },
  { id: 'lighting', name: 'Lighting', colour: '#17443b', image: 'products/group-light.webp' },
  { id: 'vases', name: 'Vases and pots', colour: '#a9cbe8', image: 'products/group-vase.webp' },
  { id: 'living', name: 'Living', colour: '#f0b429', image: 'products/group-living.webp' },
]

export const PRICE_RANGES = [
  { id: 'any', label: 'Any price', min: 0, max: Infinity },
  { id: 'under-50', label: 'Under $50', min: 0, max: 49.99 },
  { id: '50-100', label: '$50 to $100', min: 50, max: 100 },
  { id: 'over-100', label: 'Over $100', min: 100.01, max: Infinity },
]

export const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-low', label: 'Price, low to high' },
  { id: 'price-high', label: 'Price, high to low' },
  { id: 'name', label: 'Name, A to Z' },
]
