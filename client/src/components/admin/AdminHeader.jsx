import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { User, Bell } from 'lucide-react'
import api from '../../utils/api'

const AdminHeader = () => {
  const { admin } = useAuth()
  const [newEnquiries, setNewEnquiries] = useState(0)

  useEffect(() => {
    fetchNewEnquiries()
    const interval = setInterval(fetchNewEnquiries, 30000) // Check every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchNewEnquiries = async () => {
    try {
      const response = await api.get('/admin/enquiries?status=new&limit=1')
      setNewEnquiries(response.data.totalItems)
    } catch (error) {
      console.error('Failed to fetch new enquiries:', error)
    }
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Welcome back, Admin
          </h2>
          <p className="text-sm text-gray-600">
            Manage your products and enquiries
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Bell className="h-5 w-5" />
            {newEnquiries > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {newEnquiries > 99 ? '99+' : newEnquiries}
              </span>
            )}
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="bg-primary-100 p-2 rounded-full">
              <User className="h-5 w-5 text-primary-600" />
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-900">{admin?.email}</p>
              <p className="text-gray-500 capitalize">{admin?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AdminHeader