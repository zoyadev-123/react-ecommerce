import { assetUrl, formatMoney } from '../utils/format.js'
import QuantityStepper from './QuantityStepper.jsx'

export default function CartItem({ line, onQuantityChange, onRemove }) {
  const { product, quantity, lineTotal } = line

  return (
    <li className="cart-item">
      <img src={assetUrl(product.images[0])} alt="" width="720" height="900" />
      <div className="cart-item-info">
        <h2>
          <a href={`#/product/${product.id}`}>{product.name}</a>
        </h2>
        <p>{formatMoney(product.price)} each</p>
        {quantity === product.stock && <p className="stock-note">That is all we have in stock</p>}
      </div>
      <p className="cart-item-total">{formatMoney(lineTotal)}</p>
      <div className="cart-item-actions">
        <QuantityStepper
          label={product.name}
          quantity={quantity}
          max={product.stock}
          onChange={(next) => onQuantityChange(product, next)}
        />
        <button
          type="button"
          className="text-button"
          aria-label={`Remove ${product.name}`}
          onClick={() => onRemove(product, quantity)}
        >
          Remove
        </button>
      </div>
    </li>
  )
}
