import Icon from './Icon.jsx'

export default function WishlistButton({ product, isSaved, onToggle }) {
  return (
    <button
      type="button"
      className={isSaved ? 'wishlist-button is-saved' : 'wishlist-button'}
      aria-pressed={isSaved}
      aria-label={`Save ${product.name} to wishlist`}
      onClick={() => onToggle(product)}
    >
      <Icon name="heart" filled={isSaved} />
    </button>
  )
}
