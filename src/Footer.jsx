
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="brand" to="/"><span className="brand-mark">m</span><span>marketly<span className="brand-period">.</span></span></Link>
          <p>Good things, found here.</p>
        </div>
        <div className="footer-links">
          <Link to="/products">Shop</Link>
          <Link to="/about">About Marketly</Link>
          <Link to="/pricing">How it works</Link>
          <Link to="/support">Support</Link>
        </div>
        <span className="footer-note">Made for good finds <span aria-hidden="true">✳</span></span>
      </div>
    </footer>
  )
}

export default Footer