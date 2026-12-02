import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import BrandFooter from './components/BrandFooter.js'
import BrandHeader from './components/BrandHeader.js'
import AboutPage from './pages/AboutPage.js'
import BagPage from './pages/BagPage.js'
import CheckoutPage from './pages/CheckoutPage.js'
import ContactPage from './pages/ContactPage.js'
import HomePage from './pages/HomePage.js'
import ShopPage from './pages/ShopPage.js'

const routeTitles = {
  '/': 'Richboyz — Everyday, Your Way',
  '/shop': 'Shop the Edit — Richboyz',
  '/bag': 'Your Bag — Richboyz',
  '/checkout': 'Checkout — Richboyz',
  '/about': 'Our Point of View — Richboyz',
  '/contact': 'Get in Touch — Richboyz',
}

function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = routeTitles[pathname] || routeTitles['/']
  }, [pathname])

  return null
}

function AppContent() {
  const [bagItems, setBagItems] = useState([])
  const [notice, setNotice] = useState('')
  const bagCount = bagItems.reduce((count, item) => count + item.quantity, 0)

  function addToBag(product) {
    setBagItems((items) => {
      const existingItem = items.find((item) => item.product.id === product.id)

      if (!existingItem) {
        return [...items, { product, quantity: 1 }]
      }

      return items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    })
    setNotice(`${product.name} added to your bag.`)
  }

  function removeFromBag(productId) {
    setBagItems((items) => items.filter((item) => item.product.id !== productId))
  }

  function completeCheckout() {
    setBagItems([])
    setNotice('')
  }

  return (
    <>
      <PageTitle />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <BrandHeader bagCount={bagCount} />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage onAddToBag={addToBag} />} />
          <Route path="/shop" element={<ShopPage onAddToBag={addToBag} />} />
          <Route
            path="/bag"
            element={<BagPage items={bagItems} onRemoveFromBag={removeFromBag} />}
          />
          <Route
            path="/checkout"
            element={<CheckoutPage items={bagItems} onCompleteOrder={completeCheckout} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BrandFooter />
      <div className={`site-notice${notice ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {notice}
      </div>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
