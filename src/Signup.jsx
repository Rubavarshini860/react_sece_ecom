import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest } from './api'

function Signup() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ username: '', email: '', password: '', role: 'buyer' })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    setSubmitting(true)

    try {
      const result = await apiRequest('/api/register', {
        method: 'POST',
        body: JSON.stringify({
          username: values.username.trim(),
          email: values.email.trim(),
          password: values.password,
          role: values.role,
        }),
      })
      setMessage(result.msg || 'Your account is ready. Please log in.')
      window.setTimeout(() => navigate('/login'), 1200)
    } catch (requestError) {
      setError(requestError.message === 'Failed to fetch'
        ? 'The account service is unavailable right now. Please try again in a moment.'
        : requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="account-page section-wrap">
      <div className="account-aside signup-aside">
        <span className="eyebrow">WELCOME TO MARKETLY</span>
        <h1>A good thing<br />starts <span>here.</span></h1>
        <p>Find products you love, or share what you make with a community that cares.</p>
        <div className="account-aside-stamp">BUY A LITTLE.<br />SELL A LITTLE.<br />LOVE IT A LOT.</div>
      </div>
      <div className="account-panel">
        <span className="eyebrow">CREATE YOUR ACCOUNT</span>
        <h2>Join the community</h2>
        <p className="panel-intro">Choose how you’d like to get started. You can always browse as a buyer.</p>
        <form className="account-form" onSubmit={handleSubmit}>
          <label>
            Username
            <input name="username" type="text" autoComplete="username" required minLength={3} maxLength={30} pattern="[A-Za-z0-9_]+" value={values.username} onChange={updateField} placeholder="e.g. sunnydays" />
            <small>3–30 letters, numbers, or underscores.</small>
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required value={values.email} onChange={updateField} placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,72}" value={values.password} onChange={updateField} placeholder="At least 8 characters" />
            <small>Include an uppercase letter, a lowercase letter, and a number.</small>
          </label>
          <label>
            I want to
            <select name="role" value={values.role} onChange={updateField}>
              <option value="buyer">Shop and discover</option>
              <option value="seller">Sell my products</option>
            </select>
          </label>
          {error && <p className="form-message error-message" role="alert">{error}</p>}
          {message && <p className="form-message success-message" role="status">{message}</p>}
          <button className="button button-dark account-submit" type="submit" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Create my account'} <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="account-switch">Already part of the community? <Link to="/login">Log in</Link></p>
      </div>
    </section>
  )
}

export default Signup
