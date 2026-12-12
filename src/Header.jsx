import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from './auth'

function Header() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  function handleSignOut() {
    signOut()
    navigate('/')
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Marketly home">
          <span className="brand-mark">m</span>
          <span>marketly<span className="brand-period">.</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/pricing">How it works</NavLink>
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              <span className="user-chip">{user.useremail}</span>
              <button className="button button-outline button-small" onClick={handleSignOut}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link className="login-link" to="/login">Log in</Link>
              <Link className="button button-dark button-small" to="/register">Create account</Link>
            </>
          )}
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <NavLink to="/products">Shop</NavLink>
          {user ? (
            <button onClick={handleSignOut}>Sign out</button>
          ) : (
            <Link to="/login">Log in</Link>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header