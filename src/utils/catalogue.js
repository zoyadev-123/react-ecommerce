import { PRICE_RANGES } from '../data/store.js'

export const DEFAULT_FILTERS = {
  search: '',
  price: 'any',
  inStockOnly: false,
  sort: 'featured',
}

// A pure function: same inputs, same output, and it never changes the original array.
export function getVisibleProducts(products, category, filters) {
  const words = filters.search.toLowerCase().split(/\s+/).filter(Boolean)
  const range = PRICE_RANGES.find((option) => option.id === filters.price)

  const matches = products.filter((product) => {
    const text = [product.name, product.category, product.material, product.summary]
      .join(' ')
      .toLowerCase()

    return (
      (!category || product.category === category) &&
      words.every((word) => text.includes(word)) &&
      product.price >= range.min &&
      product.price <= range.max &&
      (!filters.inStockOnly || product.stock > 0)
    )
  })

  // filter() already made a new array, so sorting it cannot disturb the catalogue.
  switch (filters.sort) {
    case 'price-low':
      return matches.sort((a, b) => a.price - b.price)
    case 'price-high':
      return matches.sort((a, b) => b.price - a.price)
    case 'name':
      return matches.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return matches.sort((a, b) => Number(b.featured) - Number(a.featured))
  }
}
