import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi, getApiErrorMessage } from '../services/api'
import { saveUser } from '../services/auth'

const AdminLogin = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address'
    }
    if (!form.password) {
      nextErrors.password = 'Password is required'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const onChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setErrorMessage('')
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setLoading(true)
    setErrorMessage('')
    try {
      const { data } = await authApi.adminLogin({
        email: form.email.trim(),
        password: form.password,
      })
      saveUser(data)
      navigate('/admin/dashboard', { replace: true })
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Admin login failed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="container py-5 auth-wrap">
      <div className="row justify-content-center w-100">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <form className="surface-card p-4 p-md-5 auth-card" onSubmit={submit} noValidate>
            <h2 className="title-font mb-4">Admin Login</h2>
            {errorMessage && <div className="alert alert-danger py-2">{errorMessage}</div>}

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                type="email"
                value={form.email}
                onChange={(e) => onChange('email', e.target.value)}
                required
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                type="password"
                value={form.password}
                onChange={(e) => onChange('password', e.target.value)}
                required
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            <button className="btn btn-warning w-100 auth-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>
            <p className="mt-3 mb-0 text-light-emphasis">
              Need admin account? <Link to="/admin/register" className="text-warning">Register</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default AdminLogin
