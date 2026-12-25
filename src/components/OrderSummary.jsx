import { STORE } from '../data/store.js'
import { formatMoney } from '../utils/format.js'

// `children` is whatever the parent places between the tags,
// such as the checkout button on the cart page.
export default function OrderSummary({ totals, showFreeDeliveryHint = false, children }) {
 const { subtotal, delivery, discount = 0, total } = totals
  const untilFree = STORE.freeDeliveryFrom - subtotal

  return (
    <section className="summary" aria-label="Order summary">
      <h2>Summary</h2>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>{formatMoney(subtotal)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{delivery === 0 ? 'Free' : formatMoney(delivery)}</dd>
        </div>
        {discount > 0 && (
  <div>
    <dt>Discount (10%)</dt>
    <dd>-{formatMoney(discount)}</dd>
  </div>
)}
        <div className="summary-total">
          <dt>Total</dt>
          <dd>{formatMoney(total)}</dd>
        </div>
      </dl>
      {showFreeDeliveryHint && untilFree > 0 && (
        <p className="summary-hint">
          Add {formatMoney(untilFree)} more for free standard delivery.
        </p>
      )}
      {children}
    </section>
  )
}
