import { useEffect, useState } from 'react'
import { adminApi } from '../services/api'

const ManageUsers = () => {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const { data } = await adminApi.users()
        setUsers(data)
      } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load users')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <section className="container py-4">
      <h3 className="title-font mb-3">Registered Users</h3>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <div className="surface-card p-3">
        <div className="table-responsive">
          <table className="table table-dark table-hover">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>City</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td>{u.city}</td>
                  <td>{u.role}</td>
                </tr>
              ))}
              {!loading && users.length === 0 && <tr><td colSpan="5" className="text-center">No users available.</td></tr>}
              {loading && <tr><td colSpan="5" className="text-center text-light-emphasis">Loading...</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default ManageUsers
