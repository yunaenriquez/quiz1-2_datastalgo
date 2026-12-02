import { useState } from 'react'
import PageIntro from '../components/PageIntro.js'
import ProductCard from '../components/ProductCard.js'
import { products } from '../data/storeData.js'

const categories = ['All', 'Tops', 'Layers', 'Bottoms']

function ShopPage({ onAddToBag }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const visibleProducts =
    activeCategory === 'All'
      ? products
      : products.filter((product) => product.category === activeCategory)

  return (
    <div className="page-wrap">
      <PageIntro
        description="Comfortable shapes and thoughtful details, collected for whatever the day brings."
        eyebrow="A class-project collection"
        title="The everyday edit."
      />
      <section className="container catalog-section" aria-label="Collection products">
        <div className="catalog-toolbar">
          <div className="category-filters" aria-label="Filter products by category">
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category}
                className={`btn btn-sm category-filter${activeCategory === category ? ' is-active' : ''}`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
          <p className="catalog-count">{visibleProducts.length} pieces</p>
        </div>
        <div className="row g-4 product-grid">
          {visibleProducts.map((product) => (
            <div className="col-6 col-lg-3" key={product.id}>
              <ProductCard
                product={product}
                onAddToBag={onAddToBag}
                showBestSeller
                showColorOptions
              />
            </div>
          ))}
        </div>
        <p className="demo-note catalog-disclaimer">
          Product details, color choices, and popularity labels are illustrative. Product photos show the featured color. This concept does not process orders.
        </p>
      </section>
    </div>
  )
}

export default ShopPage
