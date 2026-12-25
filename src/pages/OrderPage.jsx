import EmptyState from '../components/EmptyState.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import { formatMoney } from '../utils/format.js'

export default function OrderPage({ order }) {
  if (!order) {
    return (
      <EmptyState
        title="No recent order"
        text="Demo orders are not saved, so they disappear when the page is refreshed."
      >
        <a className="button" href="#/shop">
          Shop all pieces
        </a>
      </EmptyState>
    )
  }

  const [firstName] = order.name.split(' ')

  return (
    <div className="section page">
      <h1>Demo order placed</h1>
      <p className="lead">
        Thanks, {firstName}. Order {order.number} is complete. A real shop would now email{' '}
        {order.email}, but this one sends nothing.
      </p>
      <div className="with-sidebar">
        <ul className="order-lines">
          {order.lines.map(({ product, quantity, lineTotal }) => (
            <li key={product.id}>
              <span>
                {quantity} × {product.name}
              </span>
              <span>{formatMoney(lineTotal)}</span>
            </li>
          ))}
        </ul>
        <OrderSummary totals={order.totals}>
          <a className="button" href="#/shop">
            Keep shopping
          </a>
        </OrderSummary>
      </div>
    </div>
  )
}
