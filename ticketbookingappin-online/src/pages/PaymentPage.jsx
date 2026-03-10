import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { bookingsApi } from '../services/api'

const PaymentPage = () => {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!state) navigate('/dashboard')
  }, [state, navigate])

  if (!state) return null

  const createBooking = async () => {
    try {
      const payload = {
        showId: state.show.id,
        movieId: state.movieId,
        theaterId: state.theaterId,
        seatNumbers: state.seatNumbers,
      }
      const { data } = await bookingsApi.create(payload)
      navigate('/booking-success', { state: data })
    } catch (err) {
      const errorMsg = err?.response?.data?.message || err?.message || 'Booking failed'
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const simulatePayment = async () => {
    setLoading(true)
    setError('')
    // No real payment; just wait briefly and create the booking.
    setTimeout(async () => {
      await createBooking()
    }, 400)
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">
          <div className="surface-card p-4">
            <h3 className="title-font mb-3">Payment</h3>
            <p className="mb-1"><strong>Movie:</strong> {state.show.movieTitle}</p>
            <p className="mb-1"><strong>Theater:</strong> {state.show.theaterName}</p>
            <p className="mb-1"><strong>Seats:</strong> {state.seatNumbers.join(', ')}</p>
            <p className="mb-3"><strong>Total:</strong> INR {state.totalPrice}</p>
            {error && <div className="alert alert-danger py-2">{error}</div>}
            <div className="alert alert-warning py-2 mb-3">This is a dummy payment. No money will be charged.</div>
            <button className="btn btn-warning w-100" onClick={simulatePayment} disabled={loading}>
              {loading ? 'Processing...' : 'Confirm Dummy Payment'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PaymentPage
