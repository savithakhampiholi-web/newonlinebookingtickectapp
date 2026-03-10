import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi, getApiErrorMessage } from '../services/api'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  password: '',
  city: '',
}

const AdminRegister = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required'
    if (!form.email.trim()) nextErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Enter a valid email address'
    if (!form.phone.trim()) nextErrors.phone = 'Phone is required'
    else if (!/^[0-9]{10}$/.test(form.phone.trim())) nextErrors.phone = 'Phone must be 10 digits'
    if (!form.password) nextErrors.password = 'Password is required'
    else if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters'
    if (!form.city.trim()) nextErrors.city = 'City is required'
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
    setSuccessMessage('')
    try {
      await authApi.adminRegister({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        city: form.city.trim(),
      })
      setSuccessMessage('Admin Registration Successful')
      setForm(initialForm)
      setTimeout(() => navigate('/admin/login', { replace: true }), 1000)
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Admin registration failed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="container py-5 auth-wrap">
      <div className="row justify-content-center w-100">
        <div className="col-12 col-sm-11 col-md-9 col-lg-7">
          <form className="surface-card p-4 p-md-5 auth-card" onSubmit={submit} noValidate>
            <h2 className="title-font mb-4">Admin Register</h2>
            {successMessage && <div className="alert alert-success py-2">{successMessage}</div>}
            {errorMessage && <div className="alert alert-danger py-2">{errorMessage}</div>}

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Name</label>
                <input
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  value={form.name}
                  onChange={(e) => onChange('name', e.target.value)}
                  required
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Phone</label>
                <input
                  className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                  value={form.phone}
                  onChange={(e) => onChange('phone', e.target.value)}
                  required
                />
                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
              </div>
              <div className="col-12">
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
              <div className="col-12">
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
              <div className="col-12">
                <label className="form-label">City</label>
                <input
                  className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                  value={form.city}
                  onChange={(e) => onChange('city', e.target.value)}
                  required
                />
                {errors.city && <div className="invalid-feedback">{errors.city}</div>}
              </div>
            </div>

            <button className="btn btn-warning w-100 auth-btn mt-4" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
            <p className="mt-3 mb-0 text-light-emphasis">
              Already admin? <Link to="/admin/login" className="text-warning">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default AdminRegister
