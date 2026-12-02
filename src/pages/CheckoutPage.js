import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro.js'

const priceFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  maximumFractionDigits: 0,
})

function CheckoutPage({ items, onCompleteOrder }) {
  const [orderComplete, setOrderComplete] = useState(false)
  const total = items.reduce(
    (amount, item) => amount + item.product.price * item.quantity,
    0,
  )

  function handleSubmit(event) {
    event.preventDefault()
    onCompleteOrder()
    setOrderComplete(true)
  }

  return (
    <div className="page-wrap">
      <PageIntro
        description={
          orderComplete
            ? 'Your demo checkout is complete. No order or payment was submitted.'
            : 'Review your items before completing this frontend-only checkout.'
        }
        eyebrow={orderComplete ? 'All done' : 'Checkout'}
        title={orderComplete ? "You're all set." : 'Review your order.'}
      />
      <section className="container checkout-section" aria-label="Checkout">
        {orderComplete ? (
          <div className="checkout-confirmation" role="status">
            <p>Your bag is now empty.</p>
            <Link className="btn btn-dark" to="/shop">
              Back to the edit
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="bag-empty">
            <p>Your bag is empty. Add an item before checking out.</p>
            <Link className="btn btn-dark" to="/shop">
              Explore the edit
            </Link>
          </div>
        ) : (
          <>
            <div className="checkout-items">
              {items.map(({ product, quantity }) => (
                <article className="checkout-item" key={product.id}>
                  <div>
                    <h2>{product.name}</h2>
                    <p>
                      {quantity} {quantity === 1 ? 'piece' : 'pieces'} ·{' '}
                      {priceFormatter.format(product.price)} each
                    </p>
                  </div>
                  <strong>{priceFormatter.format(product.price * quantity)}</strong>
                </article>
              ))}
            </div>
            <div className="checkout-summary">
              <div className="bag-total-row">
                <span>Total</span>
                <strong>{priceFormatter.format(total)}</strong>
              </div>
              <p className="demo-note">
                This frontend checkout does not collect personal or payment
                details and does not submit a real order.
              </p>
              <form onSubmit={handleSubmit}>
                <button className="btn btn-dark" type="submit">
                  Complete demo checkout
                </button>
              </form>
              <Link className="text-link" to="/bag">
                Return to bag
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default CheckoutPage
