import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { moviesApi, showsApi } from '../services/api'
import { getCurrentUser } from '../services/auth'

const MovieDetails = () => {
  const { id } = useParams()
  const user = getCurrentUser()
  const [movie, setMovie] = useState(null)
  const [shows, setShows] = useState([])

  useEffect(() => {
    const load = async () => {
      const [movieRes, showsRes] = await Promise.all([
        moviesApi.getById(id),
        showsApi.list({ movieId: id, city: user?.city || '' }),
      ])
      setMovie(movieRes.data)
      setShows(showsRes.data)
    }
    load()
  }, [id])

  if (!movie) return <div className="container py-4">Loading...</div>

  return (
    <section className="container py-4">
      <div className="row g-4">
        <div className="col-md-4">
          <img src={movie.poster} alt={movie.title} className="img-fluid rounded-4 shadow" />
        </div>
        <div className="col-md-8">
          <div className="surface-card p-4 h-100">
            <h2 className="title-font">{movie.title}</h2>
            <p className="text-light-emphasis">{movie.description}</p>
            <p className="fw-semibold">Price per ticket: INR {movie.price}</p>
            <h5 className="mt-4">Available Shows</h5>
            <div className="d-flex flex-wrap gap-2">
              {shows.length === 0 && <span className="text-light-emphasis">No shows available.</span>}
              {shows.map((show) => (
                <Link className="btn btn-outline-light btn-sm" key={show.id} to={`/booking/${show.id}`}>
                  {show.theaterName} - {new Date(show.showTime).toLocaleString()}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MovieDetails

