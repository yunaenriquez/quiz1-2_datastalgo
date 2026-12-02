import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.js'
import { products } from '../data/storeData.js'

function HomePage({ onAddToBag }) {
  return (
    <>
      <section className="container hero-section">
        <div className="hero-copy">
          <p className="eyebrow">The Richboyz point of view</p>
          <h1>Have the life you want.</h1>
          <p className="hero-description">
            Everyday clothing for the moments that move you toward it. Feel at
            ease, make it your own, and go at your pace.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-dark btn-lg" to="/shop">
              Discover the edit <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" to="/about">
              Get to know us
            </Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-mark" aria-hidden="true">R.</span>
            <span>Comfort in your own rhythm.</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            alt="Richboyz campaign portrait in relaxed everyday clothing"
            className="hero-image"
            fetchPriority="high"
            src="https://richboyz.com/cdn/shop/files/20261016_RB_BFS336271.webp?v=1792571198&width=1400"
          />
          <span className="hero-image-caption">Your life. Your pace. Your style.</span>
          <span className="hero-stamp" aria-hidden="true">R<br />B</span>
        </div>
      </section>

      <section className="values-strip" aria-label="Richboyz values">
        <div className="container values-grid">
          <p><span>01</span> Everyday ease</p>
          <p><span>02</span> Details with purpose</p>
          <p><span>03</span> Style on your terms</p>
        </div>
      </section>

      <section className="container content-section featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A few good things</p>
            <h2>The everyday edit</h2>
          </div>
          <Link className="text-link" to="/shop">
            See the full edit <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <p className="demo-note">
          A class-project collection. Product details and prices are illustrative.
        </p>
        <div className="row g-4 product-grid">
          {products.slice(0, 4).map((product) => (
            <div className="col-6 col-lg-3" key={product.id}>
              <ProductCard product={product} onAddToBag={onAddToBag} />
            </div>
          ))}
        </div>
      </section>

      <section className="container story-panel">
        <div className="story-panel-image">
          <img
            alt="Richboyz collection styled for relaxed everyday wear"
            loading="lazy"
            src="https://richboyz.com/cdn/shop/files/hero-banner-denim-mobile-1_18a006f9-a0d8-4b65-9014-40108e4ec8d8.webp?v=1790324531&width=1100"
          />
        </div>
        <div className="story-panel-copy">
          <p className="eyebrow">A different idea of rich</p>
          <h2>Move through life without forcing it.</h2>
          <p>
            Feeling comfortable in what you wear. Confident in your choices.
            Free to make room for what matters.
          </p>
          <Link className="btn btn-outline-dark" to="/about">
            Read our point of view
          </Link>
        </div>
      </section>
    </>
  )
}

export default HomePage
