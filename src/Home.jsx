import { Link } from 'react-router-dom'
import { useAuth } from './auth'

function Home() {
  const { user } = useAuth()

  return (
    <div className="home-page">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A little more joy in every find</span>
          <h1>Good things,<br /><span>found here.</span></h1>
          <p>Discover thoughtful finds from independent sellers. Browse a growing collection, or bring your own products to the Marketly community.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/products">Explore the shop <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" to={user?.role === 'seller' ? '/products' : '/register'}>
              {user?.role === 'seller' ? 'Manage your shop' : 'Start selling'} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars" aria-hidden="true"><span>A</span><span>M</span><span>J</span></div>
            <span>Made for people who love finding something special.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Colorful featured product illustration" role="img">
          <div className="art-sun" />
          <div className="art-card art-card-back"><span>DAILY<br />ESSENTIALS</span><i>✳</i></div>
          <div className="art-card art-card-front">
            <div className="art-bag"><span /></div>
            <div className="art-caption"><span>THE EVERYDAY TOTE</span><strong>Carry a little color.</strong></div>
          </div>
          <span className="art-sparkle sparkle-one">✳</span>
          <span className="art-sparkle sparkle-two">✴</span>
          <span className="art-note">GOOD FINDS<br />GOOD FEELING</span>
        </div>
      </section>
      <section className="value-strip">
        <div className="section-wrap value-grid">
          <div><span className="value-number">01</span><strong>Find your next favorite</strong><p>A simple place to explore products from our community.</p></div>
          <div><span className="value-number">02</span><strong>Meet independent sellers</strong><p>Discover items listed by sellers, all in one catalog.</p></div>
          <div><span className="value-number">03</span><strong>Make it yours</strong><p>Join as a buyer or open a seller account in moments.</p></div>
        </div>
      </section>
      <section className="home-cta section-wrap">
        <div>
          <span className="eyebrow">YOUR NEXT GOOD FIND IS CLOSE</span>
          <h2>Curiosity looks good on you.</h2>
        </div>
        <Link className="button button-light" to="/products">Browse products <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  )
}

export default Home