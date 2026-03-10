import { Link } from 'react-router-dom'

const Landing = () => {
  return (
    <section className="container py-5">
      <div className="surface-card hero-gradient p-5">
        <p className="text-uppercase text-warning fw-semibold mb-2">Online Movie Ticket Booking</p>
        <h1 className="display-4 fw-bold title-font">Book Movies. Select Seats. Pay Fast.</h1>
        <p className="text-light-emphasis fs-5 mt-3 mb-4">
          Professional full-stack booking platform with JWT auth, real-time seat blocking, admin management,
          and a modern UI inspired by top cinema products.
        </p>
        <div className="d-flex flex-wrap gap-3">
          <Link to="/register" className="btn btn-warning btn-lg">User Register</Link>
          <Link to="/login" className="btn btn-outline-light btn-lg">Login</Link>
          <Link to="/admin/login" className="btn btn-outline-info btn-lg">Admin Login</Link>
          <Link to="/admin/register" className="btn btn-outline-warning btn-lg">Admin Register</Link>
        </div>
      </div>
    </section>
  )
}

export default Landing
