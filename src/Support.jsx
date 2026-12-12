import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest } from './api'
import { useAuth } from './auth'

function Support() {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const result = await apiRequest('/api/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      })
      if (!result.token) throw new Error('The server did not return a login token. Please try again.')
      signIn(result.token)
      navigate('/products')
    } catch (requestError) {
      setError(requestError.message === 'Failed to fetch'
        ? 'The account service is unavailable right now. Please try again in a moment.'
        : requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="account-page section-wrap login-page">
      <div className="account-aside login-aside">
        <span className="eyebrow">YOUR MARKETPLACE, YOUR WAY</span>
        <h1>Welcome<br /><span>back.</span></h1>
        <p>Sign in to find your next favorite thing, or manage the products in your shop.</p>
        <div className="account-aside-stamp">GOOD FINDS<br />GOOD PEOPLE<br />GOOD DAYS</div>
      </div>
      <div className="account-panel">
        <span className="eyebrow">LOG IN</span>
        <h2>Let’s pick up where you left off.</h2>
        <p className="panel-intro">Use the email and password associated with your Marketly account.</p>
        <form className="account-form" onSubmit={handleSubmit}>
          <label>
            Email address
            <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input type="password" autoComplete="current-password" required maxLength={72} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Your password" />
          </label>
          {error && <p className="form-message error-message" role="alert">{error}</p>}
          <button className="button button-dark account-submit" type="submit" disabled={submitting}>
            {submitting ? 'Logging in…' : 'Log in to Marketly'} <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="account-switch">New around here? <Link to="/register">Create an account</Link></p>
      </div>
    </section>
  )
}

export default Support
