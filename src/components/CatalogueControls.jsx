import { CATEGORIES, PRICE_RANGES, SORT_OPTIONS } from '../data/store.js'
import Icon from './Icon.jsx'

export default function CatalogueControls({ category, filters, onFiltersChange }) {
  // One handler for every field: the input's name picks the property to update.
  function handleChange(event) {
    const { name, type, value, checked } = event.target
    onFiltersChange({ ...filters, [name]: type === 'checkbox' ? checked : value })
  }

  return (
    <div className="controls">
      <nav className="chips" aria-label="Filter by category">
        <a href="#/shop" aria-current={!category ? 'true' : undefined}>
          All
        </a>
        {CATEGORIES.map((item) => (
          <a
            key={item.id}
            href={`#/shop/${item.id}`}
            aria-current={category === item.id ? 'true' : undefined}
          >
            <span className="swatch" style={{ backgroundColor: item.colour }} />
            {item.name}
          </a>
        ))}
      </nav>

      <form className="control-row" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="search-field">
          <Icon name="search" />
          <input
            type="search"
            name="search"
            aria-label="Search products"
            placeholder="Search by name or material"
            value={filters.search}
            onChange={handleChange}
          />
        </div>

        <select name="price" aria-label="Price" value={filters.price} onChange={handleChange}>
          {PRICE_RANGES.map((range) => (
            <option key={range.id} value={range.id}>
              {range.label}
            </option>
          ))}
        </select>

        <select name="sort" aria-label="Sort by" value={filters.sort} onChange={handleChange}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>

        <label className="checkbox">
          <input
            type="checkbox"
            name="inStockOnly"
            checked={filters.inStockOnly}
            onChange={handleChange}
          />
          In stock only
        </label>
      </form>
    </div>
  )
}
