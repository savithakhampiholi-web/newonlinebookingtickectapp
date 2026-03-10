import api from './api'

export const registerUser = (data) => {
  return api.post('/api/users/register', data)
}
