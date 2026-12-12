import { Link } from 'react-router-dom'

function Pricing() {
  return (
    <section className="how-page section-wrap">
      <span className="eyebrow">A SIMPLE WAY TO GET STARTED</span>
      <h1>It’s easy from<br /><span>the first click.</span></h1>
      <p className="how-intro">Marketly brings a shared product catalog and seller listings together in a few clear steps.</p>
      <div className="steps-grid">
        <article><span>01</span><h2>Create your account</h2><p>Join as a buyer to browse or as a seller to add and manage your own products.</p></article>
        <article><span>02</span><h2>Explore the catalog</h2><p>Log in to see the products shared by sellers across the marketplace.</p></article>
        <article><span>03</span><h2>Share your finds</h2><p>Sellers can create, edit, and remove their listings whenever they need.</p></article>
      </div>
      <Link className="button button-dark" to="/register">Get started <span aria-hidden="true">↗</span></Link>
      <p className="how-note">Marketly does not process orders or payments at this time.</p>
    </section>
  )
}

export default Pricing
