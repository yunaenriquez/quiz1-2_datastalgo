import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro.js'

const priceFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  maximumFractionDigits: 0,
})

function BagPage({ items, onRemoveFromBag }) {
  const total = items.reduce(
    (amount, item) => amount + item.product.price * item.quantity,
    0,
  )

  return (
    <div className="page-wrap">
      <PageIntro
        description={
          items.length
            ? 'A quick look at the pieces in your bag.'
            : 'Your bag is empty. Find a piece you like in the edit.'
        }
        eyebrow="Your bag"
        title="The pieces you picked."
      />
      <section className="container bag-section" aria-label="Bag items">
        {items.length === 0 ? (
          <div className="bag-empty">
            <p>Your bag is empty for now.</p>
            <Link className="btn btn-dark" to="/shop">
              Explore the edit
            </Link>
          </div>
        ) : (
          <>
            <div className="bag-item-list">
              {items.map(({ product, quantity }) => (
                <article className="bag-item" key={product.id}>
                  <img
                    alt={product.imageAlt}
                    className="bag-item-image"
                    src={product.image}
                  />
                  <div className="bag-item-copy">
                    <h2>{product.name}</h2>
                    <p>{product.color}</p>
                    <p className="bag-item-unit-price">
                      {priceFormatter.format(product.price)} each
                    </p>
                  </div>
                  <div className="bag-item-actions">
                    <p>
                      {quantity} {quantity === 1 ? 'piece' : 'pieces'}
                    </p>
                    <p className="bag-item-total">
                      {priceFormatter.format(product.price * quantity)}
                    </p>
                    <button
                      onClick={() => onRemoveFromBag(product.id)}
                      type="button"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <aside className="bag-summary" aria-label="Bag summary">
              <div className="bag-total-row">
                <span>Subtotal</span>
                <strong>{priceFormatter.format(total)}</strong>
              </div>
              <p className="demo-note">
                Continue to review your order. No payment is collected.
              </p>
              <Link className="btn btn-dark bag-checkout-button" to="/checkout">
                Proceed to checkout
              </Link>
              <Link className="text-link" to="/shop">
                Continue shopping <span aria-hidden="true">↗</span>
              </Link>
            </aside>
          </>
        )}
      </section>
    </div>
  )
}

export default BagPage
