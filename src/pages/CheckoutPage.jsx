import { useState } from 'react'
import EmptyState from '../components/EmptyState.jsx'
import FormField from '../components/FormField.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import { DELIVERY_OPTIONS, PAYMENT_OPTIONS } from '../data/store.js'
import { getTotals } from '../utils/cart.js'
import { formatMoney } from '../utils/format.js'
import { validateCheckout } from '../utils/validateCheckout.js'

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postcode: '',
  delivery: 'standard',
  payment: 'cod',
  agree: false,
}

const TEXT_FIELDS = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { name: 'address', label: 'Street address', autoComplete: 'street-address' },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'postcode', label: 'Postcode', autoComplete: 'postal-code' },
]

export default function CheckoutPage({ lines, onPlaceOrder, promoCode }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  if (lines.length === 0) {
    return (
      <EmptyState title="Nothing to check out" text="Your cart is empty, so add a product first.">
        <a className="button" href="#/shop">
          Shop all pieces
        </a>
      </EmptyState>
    )
  }

  // Errors are derived from the form, so they never need their own useState.
  const errors = validateCheckout(form)

  // Only show an error once the customer has left the field or tried to submit.
  function visibleError(name) {
    return submitted || touched[name] ? errors[name] : undefined
  }

  // Controlled inputs: React state holds the value, and typing updates the state.
  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  function handleBlur(event) {
    setTouched({ ...touched, [event.target.name]: true })
  }

  function handleSubmit(event) {
    event.preventDefault() // Stop the browser from reloading the page.
    setSubmitted(true)

    const [firstInvalid] = Object.keys(errors)
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus()
      return
    }
    onPlaceOrder(form, form.delivery)
  }

  return (
    <div className="section page">
      <h1>Checkout</h1>
      <p className="demo-note">
        This is a demo. No payment is taken, and your details are not sent or saved anywhere.
      </p>

      {/* noValidate turns off the browser's own pop-ups so ours are shown instead. */}
      <form className="with-sidebar" onSubmit={handleSubmit} noValidate>
        <div className="checkout-fields">
          <fieldset>
            <legend>Your details</legend>
            <div className="field-grid">
              {TEXT_FIELDS.map((field) => (
                <FormField
                  key={field.name}
                  {...field}
                  value={form[field.name]}
                  error={visibleError(field.name)}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Delivery</legend>
            {DELIVERY_OPTIONS.map((option) => (
              <label className="option" key={option.id}>
                <input
                  type="radio"
                  name="delivery"
                  value={option.id}
                  checked={form.delivery === option.id}
                  onChange={handleChange}
                />
                <span>
                  <strong>{option.label}</strong> {option.time}
                </span>
                <span>
                  {getTotals(lines, option.id).delivery === 0
                    ? 'Free'
                    : formatMoney(option.price)}
                </span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Payment</legend>
            {PAYMENT_OPTIONS.map((option) => (
              <label className="option" key={option.id}>
                <input
                  type="radio"
                  name="payment"
                  value={option.id}
                  checked={form.payment === option.id}
                  onChange={handleChange}
                />
                <span>
                  <strong>{option.label}</strong> {option.note}
                </span>
              </label>
            ))}
          </fieldset>

          <div>
            <label className="checkbox">
              <input
                type="checkbox"
                name="agree"
                checked={form.agree}
                aria-invalid={Boolean(visibleError('agree'))}
                aria-describedby={visibleError('agree') ? 'agree-error' : undefined}
                onChange={handleChange}
              />
              I understand this is a demo and nothing will be delivered
            </label>
            {visibleError('agree') && (
              <p className="field-error" id="agree-error">
                {errors.agree}
              </p>
            )}
          </div>
        </div>

<OrderSummary totals={getTotals(lines, form.delivery, promoCode)}>
          <ul className="summary-lines">
            {lines.map(({ product, quantity, lineTotal }) => (
              <li key={product.id}>
                <span>
                  {quantity} × {product.name}
                </span>
                <span>{formatMoney(lineTotal)}</span>
              </li>
            ))}
          </ul>
          <button type="submit" className="button">
            Place demo order
          </button>
        </OrderSummary>
      </form>
    </div>
  )
}
