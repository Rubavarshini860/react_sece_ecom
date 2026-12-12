const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://backend-sece-ecom1.onrender.com'
).replace(/\/+$/, '')

export async function apiRequest(path, { token, ...options } = {}) {
  const headers = new Headers(options.headers)
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers })
  const contentType = response.headers.get('content-type') || ''
  const result = contentType.includes('application/json')
    ? await response.json()
    : null

  if (!response.ok) {
    const error = new Error(result?.msg || `Request failed (${response.status})`)
    error.status = response.status
    throw error
  }

  return result
}
