import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './auth'

function readClaims(token) {
  if (!token) return null

  try {
    const encodedPayload = token.split('.')[1]
    const base64 = encodedPayload.replace(/-/g, '+').replace(/_/g, '/')
    const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
    return JSON.parse(atob(paddedBase64))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const user = useMemo(() => readClaims(token), [token])

  const signIn = useCallback((nextToken) => {
    localStorage.setItem('token', nextToken)
    setToken(nextToken)
  }, [])

  const signOut = useCallback(() => {
    localStorage.removeItem('token')
    setToken('')
  }, [])

  const value = useMemo(() => ({ token, user, signIn, signOut }), [token, user, signIn, signOut])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
