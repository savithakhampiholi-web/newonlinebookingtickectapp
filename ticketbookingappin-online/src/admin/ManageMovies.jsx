import { useEffect, useState } from 'react'
import { moviesApi } from '../services/api'

const emptyForm = { title: '', description: '', poster: '', price: '' }

const ManageMovies = () => {
  const [movies, setMovies] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const loadMovies = async () => {
    setLoading(true)
    setError('')
    try {
      const { data } = await moviesApi.list()
      setMovies(data)
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load movies')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMovies()
  }, [])

  const validate = () => {
    const title = form.title.trim()
    const poster = form.poster.trim()
    const priceNum = Number(form.price)
    if (!title || !poster) {
      setError('Title and poster URL are required')
      return null
    }
    if (Number.isNaN(priceNum) || priceNum <= 0) {
      setError('Price must be greater than 0')
      return null
    }
    return {
      title,
      description: form.description.trim(),
      poster,
      price: priceNum,
    }
  }

  const submit = async (e) => {
    if (e?.preventDefault) e.preventDefault()
    setError('')
    const payload = validate()
    if (!payload) return
    try {
      if (editingId) {
        await moviesApi.update(editingId, payload)
      } else {
        await moviesApi.create(payload)
      }
      setForm(emptyForm)
      setEditingId(null)
      await loadMovies()
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to save movie')
    }
  }

  const edit = (m) => {
    setEditingId(m.id)
    setForm({
      title: m.title,
      description: m.description,
      poster: m.poster,
      price: m.price,
    })
  }

  const remove = async (id) => {
    setError('')
    try {
      await moviesApi.remove(id)
      await loadMovies()
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to delete movie')
    }
  }

  return (
    <section className="container py-4">
      <h3 className="title-font mb-3">Manage Movies</h3>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <div className="surface-card p-3">
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle">
            <thead>
              <tr>
                <th style={{ minWidth: 160 }}>Title</th>
                <th style={{ minWidth: 260 }}>Description</th>
                <th style={{ minWidth: 230 }}>Poster URL</th>
                <th style={{ minWidth: 120 }}>Price</th>
                <th style={{ minWidth: 190 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <input className="form-control form-control-sm" placeholder="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </td>
                <td>
                  <input className="form-control form-control-sm" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </td>
                <td>
                  <input className="form-control form-control-sm" placeholder="Poster URL" required value={form.poster} onChange={(e) => setForm({ ...form, poster: e.target.value })} />
                </td>
                <td>
                  <input className="form-control form-control-sm" placeholder="Price" type="number" min="1" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-warning me-2" onClick={submit}>
                    {editingId ? 'Update' : 'Add'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => {
                        setEditingId(null)
                        setForm(emptyForm)
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
              {movies.map((m) => (
                <tr key={m.id}>
                  <td>{m.title}</td>
                  <td className="text-light-emphasis">{m.description}</td>
                  <td className="text-truncate" style={{ maxWidth: 220 }}>{m.poster}</td>
                  <td>INR {m.price}</td>
                  <td>
                    <button type="button" className="btn btn-sm btn-info me-2" onClick={() => edit(m)}>Edit</button>
                    <button type="button" className="btn btn-sm btn-danger" onClick={() => remove(m.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {!loading && movies.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-light-emphasis">No movies found.</td>
                </tr>
              )}
              {loading && (
                <tr>
                  <td colSpan="5" className="text-center text-light-emphasis">Loading...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default ManageMovies
