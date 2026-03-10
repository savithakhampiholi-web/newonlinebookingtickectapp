import { useEffect, useState } from 'react'
import { moviesApi, showsApi, theatersApi } from '../services/api'

const ManageTheaters = () => {
  const [theaters, setTheaters] = useState([])
  const [movies, setMovies] = useState([])
  const [shows, setShows] = useState([])
  const [theaterForm, setTheaterForm] = useState({ name: '', location: '', city: 'Bengaluru' })
  const [showForm, setShowForm] = useState({ movieId: '', theaterId: '', showTime: '', totalSeats: 60 })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [theaterRes, movieRes, showsRes] = await Promise.all([theatersApi.list(), moviesApi.list(), showsApi.list()])
      setTheaters(theaterRes.data)
      setMovies(movieRes.data)
      setShows(showsRes.data)
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load theaters/movies')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const addTheater = async (e) => {
    if (e?.preventDefault) e.preventDefault()
    setError('')
    setSuccess('')
    try {
      await theatersApi.create(theaterForm)
      setTheaterForm({ name: '', location: '', city: 'Bengaluru' })
      await load()
      setSuccess('Theater added successfully')
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to add theater')
    }
  }

  const addShow = async (e) => {
    if (e?.preventDefault) e.preventDefault()
    setError('')
    setSuccess('')
    const showTime = showForm.showTime?.length === 16 ? `${showForm.showTime}:00` : showForm.showTime
    try {
      await showsApi.create({
        ...showForm,
        movieId: Number(showForm.movieId),
        theaterId: Number(showForm.theaterId),
        totalSeats: Number(showForm.totalSeats),
        showTime,
      })
      setShowForm({ movieId: '', theaterId: '', showTime: '', totalSeats: 60 })
      await load()
      setSuccess('Show timing added successfully')
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to add show timing')
    }
  }

  return (
    <section className="container py-4">
      <h3 className="title-font mb-3">Manage Theaters & Show Timings</h3>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      {success && <div className="alert alert-success py-2">{success}</div>}
      <div className="surface-card p-3 mb-4">
        <h5 className="mb-3">Add Theater (Table Entry)</h5>
        <div className="table-responsive">
          <table className="table table-dark table-striped align-middle">
            <thead>
              <tr><th>Name</th><th>Location</th><th>City</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><input className="form-control form-control-sm" placeholder="Name" value={theaterForm.name} onChange={(e) => setTheaterForm({ ...theaterForm, name: e.target.value })} /></td>
                <td><input className="form-control form-control-sm" placeholder="Location" value={theaterForm.location} onChange={(e) => setTheaterForm({ ...theaterForm, location: e.target.value })} /></td>
                <td><input className="form-control form-control-sm" placeholder="City" value={theaterForm.city} onChange={(e) => setTheaterForm({ ...theaterForm, city: e.target.value })} /></td>
                <td><button type="button" className="btn btn-sm btn-warning" onClick={addTheater}>Add Theater</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="surface-card p-3 mb-4">
        <h5 className="mb-3">Add Show Timing (Table Entry)</h5>
        <div className="table-responsive">
          <table className="table table-dark table-striped align-middle">
            <thead>
              <tr><th>Movie</th><th>Theater</th><th>Show Time</th><th>Total Seats</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <select className="form-select form-select-sm" value={showForm.movieId} onChange={(e) => setShowForm({ ...showForm, movieId: e.target.value })}>
                    <option value="">Select Movie</option>
                    {movies.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}
                  </select>
                </td>
                <td>
                  <select className="form-select form-select-sm" value={showForm.theaterId} onChange={(e) => setShowForm({ ...showForm, theaterId: e.target.value })}>
                    <option value="">Select Theater</option>
                    {theaters.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.city})</option>)}
                  </select>
                </td>
                <td><input className="form-control form-control-sm" type="datetime-local" value={showForm.showTime} onChange={(e) => setShowForm({ ...showForm, showTime: e.target.value })} /></td>
                <td><input className="form-control form-control-sm" type="number" min="1" value={showForm.totalSeats} onChange={(e) => setShowForm({ ...showForm, totalSeats: e.target.value })} /></td>
                <td><button type="button" className="btn btn-sm btn-info" onClick={addShow}>Add Show</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="surface-card p-3 mt-4">
        <h5>Current Theaters</h5>
        <div className="table-responsive mb-3">
          <table className="table table-dark table-striped">
            <thead><tr><th>Name</th><th>Location</th><th>City</th></tr></thead>
            <tbody>
              {theaters.map((t) => (
                <tr key={t.id}>
                  <td>{t.name}</td>
                  <td>{t.location}</td>
                  <td>{t.city}</td>
                </tr>
              ))}
              {!loading && theaters.length === 0 && <tr><td colSpan="3" className="text-center text-light-emphasis">No theaters found.</td></tr>}
              {loading && <tr><td colSpan="3" className="text-center text-light-emphasis">Loading...</td></tr>}
            </tbody>
          </table>
        </div>
        <h5>Current Show Timings</h5>
        <div className="table-responsive">
          <table className="table table-dark table-striped">
            <thead><tr><th>Movie</th><th>Theater</th><th>Show Time</th><th>Total Seats</th><th>Booked Seats</th></tr></thead>
            <tbody>
              {shows.map((s) => (
                <tr key={s.id}>
                  <td>{s.movieTitle}</td>
                  <td>{s.theaterName}</td>
                  <td>{new Date(s.showTime).toLocaleString()}</td>
                  <td>{s.totalSeats}</td>
                  <td>{(s.bookedSeats || []).length}</td>
                </tr>
              ))}
              {!loading && shows.length === 0 && <tr><td colSpan="5" className="text-center text-light-emphasis">No shows found.</td></tr>}
              {loading && <tr><td colSpan="5" className="text-center text-light-emphasis">Loading...</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default ManageTheaters
