import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, MapPin, Package, Calendar, User, Building } from 'lucide-react'
import { toast } from 'react-hot-toast'
import Button from '../../components/ui/Button'
import api from '../../utils/api'

const AdminEnquiryDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [enquiry, setEnquiry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    fetchEnquiry()
  }, [id])

  const fetchEnquiry = async () => {
    try {
      const response = await api.get(`/admin/enquiries/${id}`)
      setEnquiry(response.data)
    } catch (error) {
      toast.error('Failed to fetch enquiry')
      navigate('/admin/enquiries')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (newStatus) => {
    setUpdating(true)
    try {
      const response = await api.put(`/admin/enquiries/${id}`, { status: newStatus })
      setEnquiry(response.data)
      toast.success('Status updated successfully')
    } catch (error) {
      toast.error('Failed to update status')
    } finally {
      setUpdating(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'closed':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!enquiry) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Enquiry Not Found</h1>
        <Button onClick={() => navigate('/admin/enquiries')} variant="outline">
          ← Back to Enquiries
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          onClick={() => navigate('/admin/enquiries')}
          variant="outline"
          size="sm"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Enquiry Details</h1>
          <p className="text-gray-600">View and manage enquiry information</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <User className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Full Name</p>
                  <p className="text-gray-900">{enquiry.name}</p>
                </div>
              </div>

              <div className="flex items-start">
                <Building className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Company</p>
                  <p className="text-gray-900">{enquiry.company}</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Email</p>
                  <a href={`mailto:${enquiry.email}`} className="text-primary-600 hover:text-primary-700">
                    {enquiry.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Phone</p>
                  <a href={`tel:${enquiry.phone}`} className="text-primary-600 hover:text-primary-700">
                    {enquiry.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Country</p>
                  <p className="text-gray-900">{enquiry.country}</p>
                </div>
              </div>

              <div className="flex items-start">
                <Calendar className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Enquiry Date</p>
                  <p className="text-gray-900">{new Date(enquiry.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Information */}
          {enquiry.productId && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Product Information</h2>
              <div className="flex items-start">
                <Package className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Product</p>
                  <p className="text-gray-900 font-medium">{enquiry.productId.name}</p>
                  <p className="text-sm text-gray-600 mt-1">Category: {enquiry.productId.category}</p>
                  {enquiry.productId.packageSize && (
                    <p className="text-sm text-gray-600">Package Size: {enquiry.productId.packageSize}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Message */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Message</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 whitespace-pre-wrap">{enquiry.message}</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Management */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Management</h3>
            
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-500 mb-2">Current Status</p>
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full border ${getStatusColor(enquiry.status)}`}>
                {enquiry.status}
              </span>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500">Update Status</p>
              <div className="space-y-2">
                {['new', 'in-progress', 'closed'].map((status) => (
                  <Button
                    key={status}
                    onClick={() => handleStatusUpdate(status)}
                    variant={enquiry.status === status ? 'primary' : 'outline'}
                    size="sm"
                    className="w-full justify-start"
                    disabled={enquiry.status === status || updating}
                    loading={updating}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Enquiry Details */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Enquiry Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-gray-500">Created</p>
                <p className="text-gray-900">{new Date(enquiry.createdAt).toLocaleString()}</p>
              </div>
              <div>
                <p className="font-medium text-gray-500">Last Updated</p>
                <p className="text-gray-900">{new Date(enquiry.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminEnquiryDetail