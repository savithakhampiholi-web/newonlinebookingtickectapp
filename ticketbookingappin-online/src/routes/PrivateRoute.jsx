import { Navigate } from 'react-router-dom'
import { getNormalizedRole, isAuthenticated } from '../services/auth'

const PrivateRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  if (getNormalizedRole() !== 'USER') {
    return <Navigate to="/admin/dashboard" replace />
  }
  return children
}

export default PrivateRoute
