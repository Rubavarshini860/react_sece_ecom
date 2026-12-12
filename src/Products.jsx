import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from './api'
import { useAuth } from './auth'

const emptyForm = { title: '', price: '', image: '' }

function ProductImage({ src, title }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`product-image${failed ? ' product-image-failed' : ''}`}>
      {failed ? (
        <span aria-label={`${title} image unavailable`}>✳</span>
      ) : (
        <img src={src} alt={title} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  )
}

function Products() {
  const { token, user, signOut } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingProduct, setEditingProduct] = useState(null)
  const [saving, setSaving] = useState(false)
  const canSell = user?.role === 'seller' || user?.role === 'admin'

  useEffect(() => {
    let active = true

    async function loadProducts() {
      if (!token) {
        setLoading(false)
        return
      }

      setLoading(true)
      setError('')
      try {
        const result = await apiRequest('/products?maxlimit=100', { token })
        if (active) setProducts(result)
      } catch (requestError) {
        if (active) {
          setError(requestError.status === 401
            ? 'Your session has expired. Please log in again.'
            : requestError.message === 'Failed to fetch'
              ? 'The product service is unavailable right now. Please try again in a moment.'
              : requestError.message)
          if (requestError.status === 401) signOut()
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProducts()
    return () => { active = false }
  }, [token, signOut])

  function startEditing(product) {
    setEditingProduct(product)
    setForm({ title: product.title, price: String(product.price), image: product.image })
    setFormError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEditing() {
    setEditingProduct(null)
    setForm(emptyForm)
    setFormError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setFormError('')

    const productDetails = {
      title: form.title.trim(),
      price: Number(form.price),
      image: form.image.trim(),
    }

    try {
      const result = editingProduct
        ? await apiRequest(`/product/${editingProduct._id}`, {
            method: 'PATCH',
            token,
            body: JSON.stringify(productDetails),
          })
        : await apiRequest('/products', {
            method: 'POST',
            token,
            body: JSON.stringify(productDetails),
          })

      setProducts((current) => editingProduct
        ? current.map((product) => product._id === editingProduct._id ? result.product : product)
        : [result.product, ...current])
      cancelEditing()
    } catch (requestError) {
      setFormError(requestError.message === 'Failed to fetch'
        ? 'The product service is unavailable right now. Please try again.'
        : requestError.message)
      if (requestError.status === 401) signOut()
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.title}"? This cannot be undone.`)) return

    setError('')
    try {
      await apiRequest(`/product/${product._id}`, { method: 'DELETE', token })
      setProducts((current) => current.filter((item) => item._id !== product._id))
    } catch (requestError) {
      setError(requestError.status === 404
        ? 'This product could not be found or you do not own it.'
        : requestError.message)
      if (requestError.status === 401) signOut()
    }
  }

  if (!token) {
    return (
      <section className="auth-required section-wrap">
        <div className="auth-required-icon">✳</div>
        <span className="eyebrow">THE MARKETPLACE</span>
        <h1>Come on in.</h1>
        <p>Log in to browse the catalog. It only takes a moment to find something good.</p>
        <div className="hero-actions">
          <Link className="button button-dark" to="/login">Log in</Link>
          <Link className="text-link" to="/register">Create an account <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    )
  }

  return (
    <section className="catalog-page section-wrap">
      <div className="catalog-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" /> THE MARKETPLACE</span>
          <h1>Good finds, <span>for you.</span></h1>
          <p>Explore the latest products from the Marketly community.</p>
        </div>
        <span className="catalog-count">{products.length} {products.length === 1 ? 'find' : 'finds'}</span>
      </div>

      {canSell && (
        <form className="product-form" onSubmit={handleSubmit}>
          <div className="product-form-heading">
            <div>
              <span className="eyebrow">{editingProduct ? 'UPDATE YOUR LISTING' : 'SELL ON MARKETLY'}</span>
              <h2>{editingProduct ? 'Edit product' : 'Add a product'}</h2>
            </div>
            {editingProduct && <button className="text-link" type="button" onClick={cancelEditing}>Cancel</button>}
          </div>
          <div className="product-form-fields">
            <label>
              Product name
              <input required maxLength={200} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Handmade ceramic mug" />
            </label>
            <label>
              Price
              <input required type="number" min="0" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} placeholder="0.00" />
            </label>
            <label className="image-field">
              Image URL
              <input required type="url" maxLength={2048} value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="https://example.com/product.jpg" />
            </label>
            <button className="button button-dark submit-product" type="submit" disabled={saving}>
              {saving ? 'Saving…' : editingProduct ? 'Save changes' : 'Add listing'}
            </button>
          </div>
          {formError && <p className="form-message error-message" role="alert">{formError}</p>}
        </form>
      )}

      {error && <div className="notice error-message" role="alert">{error}</div>}
      {loading ? (
        <div className="product-grid" aria-label="Loading products">
          {Array.from({ length: 6 }, (_, index) => <div className="product-skeleton" key={index}><div /><span /><span /></div>)}
        </div>
      ) : products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => {
            const sellerId = typeof product.sellerId === 'string' ? product.sellerId : product.sellerId?._id
            const canManage = user?.role === 'admin' || (user?.role === 'seller' && sellerId === user.sub)

            return (
              <article className="product-card" key={product._id}>
                <ProductImage src={product.image} title={product.title} />
                <div className="product-details">
                  <div className="product-title-row"><h2>{product.title}</h2><span className="product-price">{Number(product.price).toFixed(2)}</span></div>
                  <p>Thoughtfully listed by a Marketly seller</p>
                  {canManage && (
                    <div className="product-actions">
                      <button className="text-link" onClick={() => startEditing(product)}>Edit listing</button>
                      <button className="text-link delete-link" onClick={() => handleDelete(product)}>Delete</button>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      ) : !error ? (
        <div className="empty-catalog">
          <span>✳</span>
          <h2>It’s a little quiet in here.</h2>
          <p>There are no products listed just yet. Check back soon for new finds.</p>
        </div>
      ) : null}
    </section>
  )
}

export default Products
