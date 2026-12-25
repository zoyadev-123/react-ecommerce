import { useState } from 'react'
import ProductGrid from '../components/ProductGrid.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import WishlistButton from '../components/WishlistButton.jsx'
import { PRODUCTS } from '../data/products.js'
import { CATEGORIES } from '../data/store.js'
import { assetUrl, formatMoney } from '../utils/format.js'

export default function ProductPage({ product, cardProps }) {
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const { wishlist, onAddToCart, onToggleWishlist } = cardProps
  const soldOut = product.stock === 0
  const category = CATEGORIES.find((item) => item.id === product.category)
  const related = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id,
  )

  let stockText = 'In stock'
  if (soldOut) stockText = 'Sold out for now'
  else if (product.stock <= 5) stockText = `Only ${product.stock} left`

  return (
    <div className="section page">
      <a className="back-link" href={`#/shop/${category.id}`}>
        Back to {category.name.toLowerCase()}
      </a>

      <div className="product">
        <div className="gallery">
          <img
            className="gallery-main"
            src={assetUrl(product.images[activeImage])}
            alt={activeImage === 0 ? product.name : `${product.name}, close up`}
            width="720"
            height="900"
          />
          <div className="gallery-thumbs">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={index === 0 ? 'Show the full photo' : 'Show the close-up'}
                aria-pressed={index === activeImage}
                onClick={() => setActiveImage(index)}
              >
                <img src={assetUrl(image)} alt="" width="720" height="900" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-price">{formatMoney(product.price)}</p>
          <p className="lead">{product.summary}</p>
          <p>{product.description}</p>

          <p className={soldOut ? 'stock-note is-out' : 'stock-note'}>{stockText}</p>

          <div className="buy-row">
            {!soldOut && (
              <QuantityStepper
                label={product.name}
                quantity={quantity}
                max={product.stock}
                onChange={setQuantity}
              />
            )}
            <button
              type="button"
              className="button"
              disabled={soldOut}
              onClick={() => onAddToCart(product, quantity)}
            >
              {soldOut ? 'Sold out' : 'Add to cart'}
            </button>
            <WishlistButton
              product={product}
              isSaved={wishlist.includes(product.id)}
              onToggle={onToggleWishlist}
            />
          </div>

          <dl className="specs">
            <div>
              <dt>Material</dt>
              <dd>{product.material}</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>{product.size}</dd>
            </div>
            <div>
              <dt>Good to know</dt>
              <dd>{product.care}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="related">
        <h2>More in {category.name.toLowerCase()}</h2>
        <ProductGrid products={related} {...cardProps} />
      </section>
    </div>
  )
}
