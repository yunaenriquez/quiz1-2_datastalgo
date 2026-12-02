import { useState } from 'react'

const priceFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  maximumFractionDigits: 0,
})

function ProductCard({
  product,
  onAddToBag,
  showBestSeller = false,
  showColorOptions = false,
}) {
  const [selectedColor, setSelectedColor] = useState(product.color)

  function addSelectedColorToBag() {
    if (!showColorOptions || !product.colorOptions) {
      onAddToBag(product)
      return
    }

    onAddToBag({
      ...product,
      id: `${product.id}-${selectedColor.toLowerCase().replace(/\s+/g, '-')}`,
      color: selectedColor,
    })
  }

  return (
    <article className="card product-card h-100">
      <div className="product-image-wrap">
        <img
          alt={product.imageAlt}
          className="product-image"
          loading="lazy"
          src={product.image}
        />
        <span className="product-label">{product.label}</span>
        {showBestSeller && product.isBestSeller && (
          <span className="product-bestseller-badge">Best seller</span>
        )}
      </div>
      <div className="card-body product-card-body">
        <div className="product-copy">
          <h2 className="product-name">{product.name}</h2>
          <p className="product-color">{selectedColor}</p>
          {showColorOptions && product.colorOptions && (
            <div className="product-color-options" role="group" aria-label={`${product.name} colors`}>
              {product.colorOptions.map((option) => (
                <button
                  aria-label={`Choose ${option.name}`}
                  aria-pressed={selectedColor === option.name}
                  className={`color-swatch${selectedColor === option.name ? ' is-selected' : ''}`}
                  key={option.name}
                  onClick={() => setSelectedColor(option.name)}
                  style={{ '--swatch-color': option.swatch }}
                  title={option.name}
                  type="button"
                />
              ))}
            </div>
          )}
        </div>
        <p className="product-price">{priceFormatter.format(product.price)}</p>
        <button
          className="btn btn-outline-dark product-add-button"
          onClick={addSelectedColorToBag}
          type="button"
        >
          Add to bag
        </button>
      </div>
    </article>
  )
}

export default ProductCard
