import { useEffect, useState } from 'react'
import { adminApi, moviesApi, showsApi, theatersApi } from '../services/api'

const ManageBookings = () => {
  const [bookings, setBookings] = useState([])
  const [users, setUsers] = useState([])
  const [movies, setMovies] = useState([])
  const [theaters, setTheaters] = useState([])
  const [shows, setShows] = useState([])
  const [form, setForm] = useState({
    userId: '',
    movieId: '',
    theaterId: '',
    showId: '',
    seatNumbers: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const loadData = async () => {
    setLoading(true)
    setError('')
    try {
      const [bookingRes, userRes, movieRes, theaterRes, showRes] = await Promise.all([
        adminApi.bookings(),
        adminApi.users(),
        moviesApi.list(),
        theatersApi.list(),
        showsApi.list(),
      ])
      
      setBookings(bookingRes?.data || [])
      setUsers(userRes?.data || [])
      setMovies(movieRes?.data || [])
      setTheaters(theaterRes?.data || [])
      setShows(showRes?.data || [])
    } catch (err) {
      const errorMsg = err?.response?.data?.message || err?.message || 'Failed to load data'
      setError(errorMsg)
      console.error('Load error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const validateForm = () => {
    if (!form.userId) {
      setError('Please select a user')
      return false
    }
    if (!form.movieId) {
      setError('Please select a movie')
      return false
    }
    if (!form.theaterId) {
      setError('Please select a theater')
      return false
    }
    if (!form.showId) {
      setError('Please select a show')
      return false
    }
    if (!form.seatNumbers || form.seatNumbers.trim() === '') {
      setError('Please enter seat numbers (e.g., A1,A2,A3)')
      return false
    }
    
    // Validate seat format
    const seats = form.seatNumbers
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    
    if (seats.length === 0) {
      setError('Please enter valid seat numbers')
      return false
    }
    
    return seats
  }

  const addBooking = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    
    const seatNumbers = validateForm()
    if (!seatNumbers) {
      return
    }
    
    setSubmitting(true)
    try {
      const response = await adminApi.createBooking({
        userId: Number(form.userId),
        booking: {
          movieId: Number(form.movieId),
          theaterId: Number(form.theaterId),
          showId: Number(form.showId),
          seatNumbers: seatNumbers,
        },
      })
      
      setSuccess(response?.data?.message || 'Booking added successfully')
      setForm({ userId: '', movieId: '', theaterId: '', showId: '', seatNumbers: '' })
      
      // Refresh bookings
      await loadData()
    } catch (err) {
      const errorMsg = err?.response?.data?.message || 
                     err?.response?.data?.error || 
                     err?.message || 
                     'Failed to add booking'
      setError(errorMsg)
      console.error('Add booking error:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const deleteBooking = async (id) => {
    if (!window.confirm('Delete this booking?')) return
    setDeletingId(id)
    setError('')
    setSuccess('')
    try {
      const response = await adminApi.deleteBooking(id)
      setSuccess(response?.data?.message || 'Booking deleted')
      await loadData()
    } catch (err) {
      const errorMsg = err?.response?.data?.message || err?.message || 'Failed to delete booking'
      setError(errorMsg)
      console.error('Delete booking error:', err)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="container py-4">
      <h3 className="title-font mb-3">Manage Bookings</h3>
      
      {error && (
        <div className="alert alert-danger py-2 alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError('')}></button>
        </div>
      )}
      
      {success && (
        <div className="alert alert-success py-2 alert-dismissible fade show" role="alert">
          {success}
          <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
        </div>
      )}

      <div className="surface-card p-3 mb-4">
        <h5 className="mb-3">Create New Booking</h5>
        <form onSubmit={addBooking}>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">User</label>
              <select 
                className="form-select" 
                value={form.userId}
                onChange={(e) => setForm({ ...form, userId: e.target.value })}
                disabled={submitting}
              >
                <option value="">Select User</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">Movie</label>
              <select 
                className="form-select" 
                value={form.movieId}
                onChange={(e) => setForm({ ...form, movieId: e.target.value })}
                disabled={submitting}
              >
                <option value="">Select Movie</option>
                {movies.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">Theater</label>
              <select 
                className="form-select" 
                value={form.theaterId}
                onChange={(e) => setForm({ ...form, theaterId: e.target.value })}
                disabled={submitting}
              >
                <option value="">Select Theater</option>
                {theaters.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">Show</label>
              <select 
                className="form-select" 
                value={form.showId}
                onChange={(e) => setForm({ ...form, showId: e.target.value })}
                disabled={submitting}
              >
                <option value="">Select Show</option>
                {shows.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.movieTitle} - {s.theaterName} - {new Date(s.showTime).toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Seats (CSV format: A1,A2,A3)</label>
              <input 
                className="form-control" 
                placeholder="A1,A2,A3"
                value={form.seatNumbers}
                onChange={(e) => setForm({ ...form, seatNumbers: e.target.value })}
                disabled={submitting}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">&nbsp;</label>
              <button 
                type="submit"
                className="btn btn-primary w-100"
                disabled={submitting || loading}
              >
                {submitting ? 'Adding Booking...' : 'Add Booking'}
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="surface-card p-3">
        <h5 className="mb-3">All Bookings</h5>
        <div className="table-responsive">
          <table className="table table-dark table-striped align-middle">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>User</th>
                <th>Movie</th>
                <th>Theater</th>
                <th>Show Time</th>
                <th>Seats</th>
                <th>Total</th>
                <th>Booking Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="text-center text-light-emphasis py-3">
                    Loading bookings...
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center text-light-emphasis py-3">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id}>
                    <td>#{b.id}</td>
                    <td>
                      <div className="fw-semibold">{b.userName || 'N/A'}</div>
                      <div className="text-light-emphasis small">{b.userEmail || ''}</div>
                    </td>
                    <td>{b.movieName || 'N/A'}</td>
                    <td>
                      <div>{b.theaterName || 'N/A'}</div>
                      <div className="text-light-emphasis small">{b.theaterCity || ''}</div>
                    </td>
                    <td>{b.showTime ? new Date(b.showTime).toLocaleString() : 'N/A'}</td>
                    <td>
                      {Array.isArray(b.seats) 
                        ? b.seats.join(', ') 
                        : (b.seats || 'N/A')}
                    </td>
                    <td>INR {b.totalPrice ? Number(b.totalPrice).toFixed(2) : '0.00'}</td>
                    <td>{b.bookingDate ? new Date(b.bookingDate).toLocaleDateString() : 'N/A'}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteBooking(b.id)}
                        disabled={deletingId === b.id}
                      >
                        {deletingId === b.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default ManageBookings
