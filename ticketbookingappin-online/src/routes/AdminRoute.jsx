import { Navigate } from 'react-router-dom'
import { getNormalizedRole, isAuthenticated } from '../services/auth'

const AdminRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" replace />
  }
  if (getNormalizedRole() !== 'ADMIN') {
    return <Navigate to="/dashboard" replace />
  }
  return children
}

export default AdminRoute
