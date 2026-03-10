import { Link, useLocation } from 'react-router-dom'

const BookingSuccess = () => {
  const { state } = useLocation()

  if (!state) {
    return (
      <div className="container py-5">
        <div className="alert alert-info">No booking information found.</div>
      </div>
    )
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="surface-card p-4 text-center">
            <h2 className="title-font text-warning">Booking Confirmed</h2>
            <p className="text-light-emphasis">{state.message}</p>
            <hr />
            <p className="mb-1"><strong>Movie:</strong> {state.movieName}</p>
            <p className="mb-1"><strong>Theater:</strong> {state.theaterName}</p>
            <p className="mb-1"><strong>Show:</strong> {new Date(state.showTime).toLocaleString()}</p>
            <p className="mb-1"><strong>Seats:</strong> {state.seats?.join(', ')}</p>
            <p className="mb-3"><strong>Total Price:</strong> INR {parseFloat(state.totalPrice).toFixed(2)}</p>
            <Link to="/my-bookings" className="btn btn-warning">Go to My Bookings</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookingSuccess

