import { useState, memo } from 'react'
import { toast } from 'react-hot-toast'
import Button from './ui/Button'
import Input from './ui/Input'
import api from '../utils/api'

const EnquiryForm = memo(({ product, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const enquiryData = {
        ...formData,
        productId: product?._id || null
      }

      await api.post('/enquiries', enquiryData)
      toast.success('Enquiry submitted successfully! We will contact you soon.')
      
      if (onSuccess) {
        onSuccess()
      }
      
      // Reset form
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        country: '',
        message: ''
      })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit enquiry')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {product && (
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <h4 className="font-semibold text-gray-900">Product: {product.name}</h4>
          <p className="text-sm text-gray-600">Category: {product.category}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name *"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <Input
          label="Company Name *"
          name="company"
          value={formData.company}
          onChange={handleChange}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Email Address *"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <Input
          label="Phone Number *"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>

      <Input
        label="Country *"
        name="country"
        value={formData.country}
        onChange={handleChange}
        required
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Message *
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={8}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-vertical"
          placeholder="Please describe your requirements in detail..."
          required
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        className="w-full"
        loading={loading}
      >
        Submit Enquiry
      </Button>
    </form>
  )
})

EnquiryForm.displayName = 'EnquiryForm'
export default EnquiryForm