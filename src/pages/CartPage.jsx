import { useState } from 'react'
import CartItem from '../components/CartItem.jsx'
import EmptyState from '../components/EmptyState.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import { getTotals } from '../utils/cart.js'
export default function CartPage({ lines, onQuantityChange, onRemove, promoCode, onPromoCodeChange }) {
  const [promoInput, setPromoInput] = useState(promoCode)
  const [promoMessage, setPromoMessage] = useState('')

  function handleApplyPromo(event) {
    event.preventDefault()

    if (promoInput.trim().toUpperCase() === 'WELCOME10') {
      onPromoCodeChange('WELCOME10')
      setPromoMessage('10% discount applied!')
    } else {
      onPromoCodeChange('')
      setPromoMessage('Invalid promo code.')
    }
  }
  if (lines.length === 0) {
    return (
      <EmptyState title="Your cart is empty" text="Add something you like and it will wait here.">
        <a className="button" href="#/shop">
          Shop all pieces
        </a>
      </EmptyState>
    )
  }

  return (
    <div className="section page">
      <h1>Cart</h1>
      <div className="with-sidebar">
        <ul className="cart-list">
          {lines.map((line) => (
            <CartItem
              key={line.product.id}
              line={line}
              onQuantityChange={onQuantityChange}
              onRemove={onRemove}
            />
          ))}
        </ul>
        <OrderSummary totals={getTotals(lines, 'standard', promoCode)} showFreeDeliveryHint>
          <form className="promo-form" onSubmit={handleApplyPromo}>
  <label htmlFor="promo-code">Promo code</label>

  <input
    id="promo-code"
    type="text"
    placeholder="Enter promo code"
    value={promoInput}
    onChange={(event) => setPromoInput(event.target.value)}
  />

  <button className="button" type="submit">
    Apply
  </button>

  <p role="status">{promoMessage}</p>
</form>
          <a className="button" href="#/checkout">
            Go to checkout
          </a>
        </OrderSummary>
      </div>
    </div>
  )
}
