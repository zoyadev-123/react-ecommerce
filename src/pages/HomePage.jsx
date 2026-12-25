import CategoryPanels from '../components/CategoryPanels.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import { findProduct, PRODUCTS } from '../data/products.js'
import { STORE } from '../data/store.js'
import { assetUrl, formatMoney } from '../utils/format.js'

const featured = PRODUCTS.filter((product) => product.featured)
const spotlight = findProduct('full-moon-lamp')

export default function HomePage({ cardProps }) {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Everyday objects, nicely rounded</h1>
          <div>
            <p>
              Mugs, lamps, vases and small furniture, turned and thrown into shapes you will
              enjoy picking up.
            </p>
            <a className="button" href="#/shop">
              Shop all {PRODUCTS.length} pieces
            </a>
          </div>
        </div>
        <CategoryPanels />
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Good places to start</h2>
          <a href="#/shop">See everything</a>
        </div>
        <ProductGrid products={featured} {...cardProps} />
      </section>

      <section className="spotlight">
        <img
          src={assetUrl(spotlight.images[1])}
          alt="Brass base of the Full Moon lamp with the globe lit"
          width="720"
          height="900"
          loading="lazy"
        />
        <div className="spotlight-text">
          <h2>The {spotlight.name}</h2>
          <p>{spotlight.summary}</p>
          <p>{spotlight.description}</p>
          <a className="button button-light" href={`#/product/${spotlight.id}`}>
            See the lamp, {formatMoney(spotlight.price)}
          </a>
        </div>
      </section>

      <section className="section promises">
        <div>
          <h2>Free delivery from {formatMoney(STORE.freeDeliveryFrom)}</h2>
          <p>Smaller orders ship at a flat rate, shown in your cart before you check out.</p>
        </div>
        <div>
          <h2>Your cart waits for you</h2>
          <p>Close the tab and come back later. Your cart and wishlist stay in this browser.</p>
        </div>
      </section>
    </>
  )
}
