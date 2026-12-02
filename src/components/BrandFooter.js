import { Link } from 'react-router-dom'

function BrandFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand-wordmark footer-wordmark" to="/">
            richboyz<span className="brand-period">.</span>
          </Link>
          <p>Everyday clothing for the life you want to live.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">Explore</span>
          <Link to="/shop">The Edit</Link>
          <Link to="/about">Our Point of View</Link>
          <Link to="/contact">Say Hello</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">The original</span>
          <a href="https://richboyz.com/" target="_blank" rel="noreferrer">
            Visit Richboyz.com <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>Frontend concept · Illustrative information only</span>
        <span>Made for everyday, your way.</span>
      </div>
    </footer>
  )
}

export default BrandFooter
