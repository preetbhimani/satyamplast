import { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      checkAuth()
    } else {
      setLoading(false)
    }
  }, [])

  const checkAuth = async () => {
    try {
      const response = await api.get('/admin/auth/me')
      setAdmin(response.data.admin)
    } catch (error) {
      localStorage.removeItem('adminToken')
      delete api.defaults.headers.common['Authorization']
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    const response = await api.post('/admin/auth/login', { email, password })
    const { token, admin } = response.data
    
    localStorage.setItem('adminToken', token)
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setAdmin(admin)
    
    return response.data
  }

  const logout = () => {
    localStorage.removeItem('adminToken')
    delete api.defaults.headers.common['Authorization']
    setAdmin(null)
  }

  const value = {
    admin,
    login,
    logout,
    loading,
    isAuthenticated: !!admin
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}