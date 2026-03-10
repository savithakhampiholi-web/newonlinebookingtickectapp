import axios from 'axios'
import { getToken, logout } from './auth'

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status
    const url = error?.config?.url || ''
    const isAuthRoute =
      url.includes('/api/users/login') ||
      url.includes('/api/users/register') ||
      url.includes('/api/admin/login') ||
      url.includes('/api/admin/register')

    if ((status === 401 || status === 403) && !isAuthRoute) {
      logout()
      const isAdminPath = window.location.pathname.startsWith('/admin')
      window.location.href = isAdminPath ? '/admin/login' : '/login'
    }

    return Promise.reject(error)
  }
)

export const getApiErrorMessage = (error, fallback) => {
  const data = error?.response?.data

  if (typeof data === 'string' && data.trim()) return data
  if (data?.message) return data.message
  if (data?.error && data?.path) return `${data.error} (${data.path})`
  if (data?.error) return data.error

  return fallback
}

export const authApi = {
  userRegister: (payload) => api.post('/api/users/register', payload),
  userLogin: (payload) => api.post('/api/users/login', payload),
  adminRegister: (payload) => api.post('/api/admin/register', payload),
  adminLogin: (payload) => api.post('/api/admin/login', payload),
}

export const moviesApi = {
  list: (params) => api.get('/api/movies', { params }),
  getById: (id) => api.get(`/api/movies/${id}`),
  create: (payload) => api.post('/api/movies', payload),
  update: (id, payload) => api.put(`/api/movies/${id}`, payload),
  remove: (id) => api.delete(`/api/movies/${id}`),
}

export const theatersApi = {
  list: (params) => api.get('/api/theaters', { params }),
  create: (payload) => api.post('/api/theaters', payload),
}

export const showsApi = {
  list: (params) => api.get('/api/shows', { params }),
  getById: (id) => api.get(`/api/shows/${id}`),
  create: (payload) => api.post('/api/shows', payload),
}

export const bookingsApi = {
  create: (payload) => api.post('/api/bookings', payload),
  byUser: (id) => api.get(`/api/bookings/user/${id}`),
}

export const adminApi = {
  users: () => api.get('/api/admin/users'),
  bookings: () => api.get('/api/admin/bookings'),
  createBooking: (payload) => api.post('/api/admin/bookings', payload),
  deleteBooking: (id) => api.delete(`/api/admin/bookings/${id}`),
  stats: () => api.get('/api/admin/stats'),
}

export default api
