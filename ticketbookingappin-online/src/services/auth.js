export const TOKEN_KEY = 'token'
export const ROLE_KEY = 'role'
export const USER_KEY = 'user'

const normalizeRole = (role) => {
  if (!role) return ''
  const upper = String(role).toUpperCase()
  if (upper === 'ROLE_ADMIN' || upper === 'ADMIN') return 'ADMIN'
  return 'USER'
}

const decodeJwtPayload = (token) => {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => `%${(`00${c.charCodeAt(0).toString(16)}`).slice(-2)}`)
        .join('')
    )
    return JSON.parse(jsonPayload)
  } catch {
    return null
  }
}

export const saveUser = (authResponse) => {
  const token = authResponse?.token || ''
  const role = normalizeRole(authResponse?.role)
  const claims = decodeJwtPayload(token)

  const user = {
    id: authResponse?.id || claims?.userId || claims?.adminId || null,
    name: authResponse?.name || '',
    email: authResponse?.email || '',
    phone: authResponse?.phone || '',
    city: authResponse?.city || '',
    role,
  }

  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(ROLE_KEY, role)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const getToken = () => localStorage.getItem(TOKEN_KEY)

export const getCurrentUser = () => {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export const getRole = () => localStorage.getItem(ROLE_KEY)
export const getNormalizedRole = () => normalizeRole(localStorage.getItem(ROLE_KEY))

export const isAuthenticated = () => Boolean(getToken())

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(ROLE_KEY)
  localStorage.removeItem(USER_KEY)
}
