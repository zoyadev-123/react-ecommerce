import EmptyState from '../components/EmptyState.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import { findProduct } from '../data/products.js'

export default function WishlistPage({ cardProps }) {
  const products = cardProps.wishlist.map(findProduct)

  if (products.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        text="Tap the heart on any product to save it for later."
      >
        <a className="button" href="#/shop">
          Shop all pieces
        </a>
      </EmptyState>
    )
  }

  return (
    <div className="section page">
      <h1>Wishlist</h1>
      <ProductGrid products={products} {...cardProps} />
    </div>
  )
}
