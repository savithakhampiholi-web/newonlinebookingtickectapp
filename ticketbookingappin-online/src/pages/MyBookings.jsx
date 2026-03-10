import { useEffect, useState } from 'react'
import { bookingsApi } from '../services/api'
import { getCurrentUser } from '../services/auth'

const MyBookings = () => {
  const user = getCurrentUser()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        setError('')
        const { data } = await bookingsApi.byUser(user.id)
        setBookings(Array.isArray(data) ? data : [])
      } catch (err) {
        const errorMsg = err?.response?.data?.message || 'Failed to load bookings'
        setError(errorMsg)
        setBookings([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <section className="container py-4">
        <div className="text-center">
          <p>Loading bookings...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="container py-4">
      <h3 className="title-font mb-3">My Bookings</h3>
      <div className="surface-card p-3 p-md-4">
        {error && <div className="alert alert-danger mb-3">{error}</div>}
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle">
            <thead>
              <tr>
                <th>Movie Name</th>
                <th>Theater Name</th>
                <th>Show Time</th>
                <th>Seats</th>
                <th>Total Price</th>
                <th>Booking Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.movieName}</td>
                  <td>{b.theaterName}</td>
                  <td>{new Date(b.showTime).toLocaleString()}</td>
                  <td>{b.seats && b.seats.join(', ')}</td>
                  <td>INR {parseFloat(b.totalPrice).toFixed(2)}</td>
                  <td>{new Date(b.bookingDate).toLocaleString()}</td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-light-emphasis">No bookings yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default MyBookings

