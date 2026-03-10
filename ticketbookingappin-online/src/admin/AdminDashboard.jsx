import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { logout } from '../services/auth'
import { adminApi, getApiErrorMessage } from '../services/api'

const cards = [
  {
    title: 'Manage Movies',
    description: 'Add, edit, delete, and manage movies.',
    to: '/admin/movies',
    icon: (
      <svg viewBox="0 0 16 16" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M0 1a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zM4 2H2v2h2zm0 3H2v2h2zm0 3H2v2h2zm0 3H2v2h2zm10-9H5v2h9zm0 3H5v2h9zm0 3H5v2h9zm0 3H5v2h9z" />
      </svg>
    ),
  },
  {
    title: 'Manage Theaters & Shows',
    description: 'Add theaters and manage movie show timings.',
    to: '/admin/theaters',
    icon: (
      <svg viewBox="0 0 16 16" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M6.5 15V1h3v14h3V7h2v8h1v1H.5v-1zM2 14h3V7H2zM1 6h5V2H1zm9 0h5V2h-5z" />
      </svg>
    ),
  },
  {
    title: 'View Bookings',
    description: 'View all movie ticket bookings made by users.',
    to: '/admin/bookings',
    icon: (
      <svg viewBox="0 0 16 16" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2h-1a2 2 0 0 0 0 4h1v2a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2h1a2 2 0 1 0 0-4H0zm5 1.5a.5.5 0 0 1 1 0v1a.5.5 0 0 1-1 0zm0 3a.5.5 0 0 1 1 0v1a.5.5 0 0 1-1 0zm0 3a.5.5 0 0 1 1 0v1a.5.5 0 0 1-1 0z" />
      </svg>
    ),
  },
  {
    title: 'View Users',
    description: 'View all registered users in the system.',
    to: '/admin/users',
    icon: (
      <svg viewBox="0 0 16 16" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M8 9a3 3 0 1 0-3-3 3 3 0 0 0 3 3m-5 6s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm9.5-9a2.5 2.5 0 1 0-2.45 3h.01A2.5 2.5 0 0 0 12.5 6M11 10.255a6.7 6.7 0 0 1 2.5.755C14.74 11.664 15 12.36 15 13c0 1-1 1-1 1h-2.08c.048-.234.08-.485.08-.755A4.8 4.8 0 0 0 11 10.255" />
      </svg>
    ),
  },
]

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalMovies: 0,
    totalTheaters: 0,
    totalRevenue: 0,
  })
  const [loadingStats, setLoadingStats] = useState(false)
  const [statsError, setStatsError] = useState('')

  useEffect(() => {
    const loadStats = async () => {
      setLoadingStats(true)
      setStatsError('')
      try {
        const { data } = await adminApi.stats()
        setStats({
          totalUsers: data?.totalUsers ?? 0,
          totalBookings: data?.totalBookings ?? 0,
          totalMovies: data?.totalMovies ?? 0,
          totalTheaters: data?.totalTheaters ?? 0,
          totalRevenue: data?.totalRevenue ?? 0,
        })
      } catch (error) {
        setStatsError(getApiErrorMessage(error, 'Failed to load admin stats'))
      } finally {
        setLoadingStats(false)
      }
    }

    loadStats()
  }, [])

  const formattedRevenue = useMemo(() => {
    const value = Number(stats.totalRevenue || 0)
    return Number.isFinite(value) ? value.toLocaleString('en-IN') : '0'
  }, [stats.totalRevenue])

  return (
    <section className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="title-font mb-0">Admin Dashboard</h2>
        <button
          type="button"
          className="btn btn-outline-warning"
          onClick={() => {
            logout()
            navigate('/admin/login', { replace: true })
          }}
        >
          Logout
        </button>
      </div>
      {statsError && <div className="alert alert-danger py-2">{statsError}</div>}
      <div className="stats-grid mb-4">
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">Total Users</p>
          <h4 className="mb-0">{loadingStats ? '...' : stats.totalUsers}</h4>
        </div>
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">Total Bookings</p>
          <h4 className="mb-0">{loadingStats ? '...' : stats.totalBookings}</h4>
        </div>
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">Total Movies</p>
          <h4 className="mb-0">{loadingStats ? '...' : stats.totalMovies}</h4>
        </div>
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">Total Theaters</p>
          <h4 className="mb-0">{loadingStats ? '...' : stats.totalTheaters}</h4>
        </div>
        <div className="surface-card p-3 stats-wide">
          <p className="text-light-emphasis mb-1">Total Revenue</p>
          <h4 className="mb-0">INR {loadingStats ? '...' : formattedRevenue}</h4>
        </div>
      </div>
      <div className="dashboard-grid">
        {cards.map((card) => (
          <div key={card.to} className="dashboard-card bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-lg hover:scale-105 transition duration-300">
            <div className="icon-wrap">{card.icon}</div>
            <h5 className="mb-2">{card.title}</h5>
            <p className="text-light-emphasis mb-4">{card.description}</p>
            <button
              type="button"
              className="open-btn bg-yellow-400 text-black font-semibold px-4 py-2 rounded-lg hover:bg-yellow-500"
              onClick={() => navigate(card.to)}
            >
              Open
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AdminDashboard
