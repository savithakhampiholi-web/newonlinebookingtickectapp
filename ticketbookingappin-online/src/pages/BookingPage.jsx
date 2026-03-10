import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { showsApi } from '../services/api'

const BookingPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [show, setShow] = useState(null)
  const [selected, setSelected] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        setError('')
        const { data } = await showsApi.getById(id)
        setShow(data)
      } catch (err) {
        const errorMsg = err?.response?.data?.message || 'Failed to load show details'
        setError(errorMsg)
        setShow(null)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const seatPrice = 200
  const total = useMemo(() => selected.length * seatPrice, [selected.length])

  if (loading) return <div className="container py-4">Loading show details...</div>
  if (error) {
    return (
      <section className="container py-4">
        <div className="alert alert-danger">{error}</div>
      </section>
    )
  }
  if (!show) {
    return (
      <section className="container py-4">
        <div className="alert alert-danger">Show not found</div>
      </section>
    )
  }

  const rows = ['A', 'B', 'C', 'D', 'E', 'F']
  const allSeats = rows.flatMap((r) => Array.from({ length: 10 }, (_, i) => `${r}${i + 1}`))
  const bookedSeats = new Set(show.bookedSeats || [])

  const toggleSeat = (seat) => {
    if (bookedSeats.has(seat)) return
    setSelected((prev) => (prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]))
  }

  const proceed = () => {
    if (selected.length === 0) return
    navigate('/payment', {
      state: {
        show,
        seatNumbers: selected,
        totalPrice: total,
        movieId: show.movieId,
        theaterId: show.theaterId,
      },
    })
  }

  return (
    <section className="container py-4">
      <div className="surface-card p-4">
        <h3 className="title-font">Book Seats - {show.movieTitle}</h3>
        <p className="text-light-emphasis mb-1">{show.theaterName} | {new Date(show.showTime).toLocaleString()}</p>
        <p className="mb-4">Ticket Price: INR {seatPrice}</p>

        <div className="seat-grid">
          {allSeats.map((seat) => {
            const isBooked = bookedSeats.has(seat)
            const isSelected = selected.includes(seat)
            return (
              <button
                key={seat}
                className={`seat-btn ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
                onClick={() => toggleSeat(seat)}
                disabled={isBooked}
                type="button"
              >
                {seat}
              </button>
            )
          })}
        </div>

        <div className="mt-4 p-3 border rounded">
          <p className="mb-1">Seats Selected: {selected.length} {selected.length > 0 ? `(${selected.join(', ')})` : ''}</p>
          <p className="mb-3">Total = {selected.length} x {seatPrice} = INR {total}</p>
          <button className="btn btn-warning" onClick={proceed} disabled={selected.length === 0}>Proceed to Payment</button>
        </div>
      </div>
    </section>
  )
}

export default BookingPage

