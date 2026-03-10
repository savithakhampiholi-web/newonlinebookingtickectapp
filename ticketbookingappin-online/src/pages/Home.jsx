import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { bookingsApi, moviesApi, showsApi, theatersApi } from '../services/api'
import { getCurrentUser, logout } from '../services/auth'

const Home = () => {
  const user = getCurrentUser()
  const [city, setCity] = useState(user?.city || 'Bengaluru')
  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState([])
  const [shows, setShows] = useState([])
  const [theaters, setTheaters] = useState([])
  const [bookings, setBookings] = useState([])
  const [location, setLocation] = useState({ lat: 12.9716, lng: 77.5946 })

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => {}
    )
  }, [])

  const loadData = async () => {
    const [movieRes, showRes, theaterRes, bookingRes] = await Promise.all([
      moviesApi.list({ search }),
      showsApi.list({ city }),
      theatersApi.list({ city }),
      user?.id ? bookingsApi.byUser(user.id) : Promise.resolve({ data: [] }),
    ])
    setMovies(movieRes.data)
    setShows(showRes.data)
    setTheaters(theaterRes.data)
    setBookings(bookingRes.data)
  }

  useEffect(() => {
    loadData()
  }, [city, search])

  const groupedShows = useMemo(() => {
    const map = {}
    for (const show of shows) {
      map[show.movieId] ||= {}
      map[show.movieId][show.theaterId] ||= { theaterName: show.theaterName, timings: [] }
      map[show.movieId][show.theaterId].timings.push(show)
    }
    return map
  }, [shows])

  const embedSrc = `https://www.google.com/maps/embed/v1/view?key=${import.meta.env.VITE_GOOGLE_MAPS_KEY || ''}&center=${location.lat},${location.lng}&zoom=12`

  return (
    <section className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h2 className="title-font mb-0">User Dashboard</h2>
        <button type="button" className="btn btn-outline-warning" onClick={() => {
          logout()
          window.location.href = '/login'
        }}>
          Logout
        </button>
      </div>
      <div className="surface-card p-3 p-md-4 mb-4">
        <div className="row align-items-end g-3">
          <div className="col-md-4">
            <label className="form-label">Filter by City</label>
            <input className="form-control" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Search Movies</label>
            <input className="form-control" placeholder="Search by title..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="user-services-grid mb-4">
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">Movies</p>
          <h5 className="mb-2">{movies.length}</h5>
          <small className="text-light-emphasis">Browse and pick a movie</small>
        </div>
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">Theaters</p>
          <h5 className="mb-2">{theaters.length}</h5>
          <small className="text-light-emphasis">Nearby theaters in {city}</small>
        </div>
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">Shows</p>
          <h5 className="mb-2">{shows.length}</h5>
          <small className="text-light-emphasis">Available show timings</small>
        </div>
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">My Bookings</p>
          <h5 className="mb-2">{bookings.length}</h5>
          <Link className="btn btn-sm btn-outline-warning" to="/my-bookings">View Bookings</Link>
        </div>
        <div className="surface-card p-3">
          <p className="text-light-emphasis mb-1">Payment</p>
          <h5 className="mb-2">Dummy Razorpay</h5>
          <small className="text-light-emphasis d-block mb-2">Choose seats, then pay to confirm booking.</small>
          <a className="btn btn-sm btn-warning" href="#show-timings">Book & Pay</a>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <h3 className="title-font mb-3">Available Movies</h3>
          <div className="row g-4">
            {movies.map((movie) => (
              <div className="col-md-6" key={movie.id}>
                <div className="surface-card movie-card h-100 overflow-hidden">
                  <img src={movie.poster} alt={movie.title} className="w-100" style={{ height: 280, objectFit: 'cover' }} />
                  <div className="p-3">
                    <h5 className="mb-1">{movie.title}</h5>
                    <p className="text-light-emphasis small">{movie.description}</p>
                    <p className="mb-2 fw-semibold">Ticket Price: INR {movie.price}</p>
                    <Link className="btn btn-warning btn-sm" to={`/movie/${movie.id}`}>View Shows</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="surface-card p-3 mb-4">
            <h5 className="title-font">Current Location</h5>
            <div className="ratio ratio-4x3 rounded overflow-hidden mt-2">
              <iframe title="map" src={embedSrc} loading="lazy" />
            </div>
          </div>
          <div className="surface-card p-3">
            <h5 className="title-font">Nearby Theaters ({city})</h5>
            {theaters.map((theater) => (
              <div className="border rounded p-2 mb-2" key={theater.id}>
                <div className="fw-semibold">{theater.name}</div>
                <small className="text-light-emphasis">{theater.location}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="show-timings" className="surface-card p-4 mt-4">
        <h4 className="title-font mb-3">Show Timings</h4>
        {movies.map((movie) => (
          <div key={movie.id} className="mb-4">
            <h6 className="text-warning">{movie.title}</h6>
            {Object.values(groupedShows[movie.id] || {}).map((t) => (
              <div key={t.theaterName} className="mb-2">
                <span className="fw-semibold">{t.theaterName}:</span>{' '}
                {t.timings.map((show) => (
                  <Link key={show.id} to={`/booking/${show.id}`} className="badge bg-secondary me-2">
                    {new Date(show.showTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Home
