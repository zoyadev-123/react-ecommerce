import { assetUrl, formatMoney } from '../utils/format.js'
import WishlistButton from './WishlistButton.jsx'

export default function ProductCard({ product, isSaved, onAddToCart, onToggleWishlist }) {
  const soldOut = product.stock === 0

  return (
    <article className="card">
      <a className="card-link" href={`#/product/${product.id}`}>
        <img
          src={assetUrl(product.images[0])}
          alt=""
          width="720"
          height="900"
          loading="lazy"
        />
        <h3>{product.name}</h3>
      </a>
      <WishlistButton product={product} isSaved={isSaved} onToggle={onToggleWishlist} />
      <p className="card-price">{formatMoney(product.price)}</p>
      <button
        type="button"
        className="button button-quiet"
        disabled={soldOut}
        aria-label={soldOut ? `${product.name}, sold out` : `Add to cart, ${product.name}`}
        onClick={() => onAddToCart(product)}
      >
        {soldOut ? 'Sold out' : 'Add to cart'}
      </button>
    </article>
  )
}
