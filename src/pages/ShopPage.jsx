import CatalogueControls from '../components/CatalogueControls.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import { PRODUCTS } from '../data/products.js'
import { CATEGORIES } from '../data/store.js'
import { DEFAULT_FILTERS, getVisibleProducts } from '../utils/catalogue.js'

export default function ShopPage({ category, filters, onFiltersChange, cardProps }) {
  // Derived state again: the visible list comes from the filters on every render.
  const visibleProducts = getVisibleProducts(PRODUCTS, category, filters)
  const currentCategory = CATEGORIES.find((item) => item.id === category)

  return (
    <div className="section page">
      <h1>{currentCategory ? currentCategory.name : 'Shop all'}</h1>
      <CatalogueControls
        category={category}
        filters={filters}
        onFiltersChange={onFiltersChange}
      />

      <p className="result-count" role="status">
        {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
      </p>

      {visibleProducts.length > 0 ? (
        <ProductGrid products={visibleProducts} {...cardProps} />
      ) : (
        <div className="empty-state">
          <h2>No products match</h2>
          <p>Try a shorter search, another price range or a different category.</p>
          <button
            type="button"
            className="button"
            onClick={() => onFiltersChange(DEFAULT_FILTERS)}
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  )
}
