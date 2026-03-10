import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import BookingPage from './pages/BookingPage'
import PaymentPage from './pages/PaymentPage'
import BookingSuccess from './pages/BookingSuccess'
import MyBookings from './pages/MyBookings'
import AdminLogin from './admin/AdminLogin'
import AdminRegister from './admin/AdminRegister'
import AdminDashboard from './admin/AdminDashboard'
import ManageMovies from './admin/ManageMovies'
import ManageTheaters from './admin/ManageTheaters'
import ManageBookings from './admin/ManageBookings'
import ManageUsers from './admin/ManageUsers'
import PrivateRoute from './routes/PrivateRoute'
import AdminRoute from './routes/AdminRoute'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/landing" element={<Navigate to="/" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<PrivateRoute><Home /></PrivateRoute>} />
            <Route path="/home" element={<Navigate to="/dashboard" replace />} />
            <Route path="/movie/:id" element={<PrivateRoute><MovieDetails /></PrivateRoute>} />
            <Route path="/booking/:id" element={<PrivateRoute><BookingPage /></PrivateRoute>} />
            <Route path="/payment" element={<PrivateRoute><PaymentPage /></PrivateRoute>} />
            <Route path="/booking-success" element={<PrivateRoute><BookingSuccess /></PrivateRoute>} />
            <Route path="/my-bookings" element={<PrivateRoute><MyBookings /></PrivateRoute>} />

            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/register" element={<AdminRegister />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin/movies" element={<AdminRoute><ManageMovies /></AdminRoute>} />
            <Route path="/admin/theaters" element={<AdminRoute><ManageTheaters /></AdminRoute>} />
            <Route path="/admin/bookings" element={<AdminRoute><ManageBookings /></AdminRoute>} />
            <Route path="/admin/users" element={<AdminRoute><ManageUsers /></AdminRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
