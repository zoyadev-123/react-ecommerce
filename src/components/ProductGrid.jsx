import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ products, wishlist, onAddToCart, onToggleWishlist }) {
  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            isSaved={wishlist.includes(product.id)}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
          />
        </li>
      ))}
    </ul>
  )
}
