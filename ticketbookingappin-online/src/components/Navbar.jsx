import { Link, useNavigate } from 'react-router-dom'
import { getCurrentUser, logout } from '../services/auth'

const Navbar = () => {
  const user = getCurrentUser()
  const userRole = user?.role
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate(userRole === 'ADMIN' ? '/admin/login' : '/login')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-blur sticky-top border-bottom border-secondary-subtle">
      <div className="container">
        <Link className="navbar-brand fw-bold title-font" to={user ? (userRole === 'ADMIN' ? '/admin/dashboard' : '/dashboard') : '/'}>
          CineSphere
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#topNav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="topNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-2">
            {!user && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/">Landing</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/login">Admin Login</Link></li>
              </>
            )}
            {user && userRole === 'USER' && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/my-bookings">My Bookings</Link></li>
              </>
            )}
            {user && userRole === 'ADMIN' && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/admin/dashboard">Dashboard</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/movies">Movies</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/theaters">Theaters</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/bookings">Bookings</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/users">Users</Link></li>
              </>
            )}
            {user && (
              <li className="nav-item">
                <button type="button" className="btn btn-sm btn-warning ms-lg-2" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
