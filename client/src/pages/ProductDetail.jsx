import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Package, Tag, Box, MessageCircle } from 'lucide-react'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import EnquiryForm from '../components/EnquiryForm'
import SEOHead from '../components/SEOHead'
import api from '../utils/api'

const ProductDetail = () => {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showEnquiryModal, setShowEnquiryModal] = useState(false)
  const [imageError, setImageError] = useState({})

  useEffect(() => {
    fetchProduct()
  }, [slug])

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${slug}`)
      setProduct(response.data)
    } catch (error) {
      console.error('Error fetching product:', error)
    } finally {
      setLoading(false)
    }
  }

  // Generate SEO data for product
  const generateSEOData = (product) => {
    if (!product) return {}
    
    const title = `${product.name} - Premium ${product.category} | Satyam Plast Export`
    const description = `Buy ${product.name} - ${product.description.substring(0, 150)}... Premium quality ${product.category.toLowerCase()} for export. Get competitive wholesale prices from Satyam Plast.`
    const keywords = `${product.name}, ${product.category}, plastic products export, dishwasher cleaning, wholesale ${product.category.toLowerCase()}, Satyam Plast`
    const canonical = `https://satyamplast.com/products/${product.slug}`
    const ogImage = product.images?.[0] ? `https://satyamplast.com${product.images[0]}` : 'https://satyamplast.com/og-image.jpg'
    
    const structuredData = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": product.name,
      "description": product.description,
      "category": product.category,
      "brand": {
        "@type": "Brand",
        "name": "Satyam Plast"
      },
      "manufacturer": {
        "@type": "Organization",
        "name": "Satyam Plast",
        "url": "https://satyamplast.com"
      },
      "image": ogImage,
      "url": canonical,
      "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "USD",
        "seller": {
          "@type": "Organization",
          "name": "Satyam Plast"
        }
      }
    }
    
    return { title, description, keywords, canonical, ogImage, structuredData }
  }

  const handleImageError = (index) => {
    setImageError(prev => ({ ...prev, [index]: true }))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-32 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-gray-200 rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/products" className="text-primary-600 hover:text-primary-700">
            ← Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const seoData = generateSEOData(product)

  return (
    <div className="min-h-screen bg-gray-50">
      {product && (
        <SEOHead
          title={seoData.title}
          description={seoData.description}
          keywords={seoData.keywords}
          canonical={seoData.canonical}
          ogImage={seoData.ogImage}
          structuredData={seoData.structuredData}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
              {product.images && product.images.length > 0 && !imageError[selectedImage] ? (
                <img
                  src={`http://localhost:5000${product.images[selectedImage]}`}
                  alt={product.name}
                  className="h-full w-full object-cover"
                  onError={() => handleImageError(selectedImage)}
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Package className="h-24 w-24 text-gray-400" />
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 ${
                      selectedImage === index ? 'border-primary-500' : 'border-gray-200'
                    }`}
                  >
                    {!imageError[index] ? (
                      <img
                        src={`http://localhost:5000${image}`}
                        alt={`${product.name} ${index + 1}`}
                        className="h-full w-full object-cover"
                        onError={() => handleImageError(index)}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gray-100">
                        <Package className="h-8 w-8 text-gray-400" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="mb-2">
                <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-800">
                  {product.category}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <div className="flex items-center">
                <Box className="h-5 w-5 text-gray-400 mr-3" />
                <span className="text-gray-600">Package Size:</span>
                <span className="ml-2 font-medium">{product.packageSize}</span>
              </div>
              
              <div className="flex items-center">
                <Tag className="h-5 w-5 text-gray-400 mr-3" />
                <span className="text-gray-600">Category:</span>
                <span className="ml-2 font-medium">{product.category}</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <div className="text-gray-600 leading-relaxed space-y-2">
                {product.description.split(',').map((point, index) => (
                  <div key={index} className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>{point.trim()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4 pt-6 border-t border-gray-200">
              <Button
                onClick={() => setShowEnquiryModal(true)}
                variant="primary"
                size="lg"
                className="w-full"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Send Enquiry
              </Button>
              
              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Get personalized quotes and detailed product information
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Need Help?</h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-600">
                  <span className="font-medium">Phone:</span> +91 6356059940
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Email:</span> satyamplast7@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      <Modal
        isOpen={showEnquiryModal}
        onClose={() => setShowEnquiryModal(false)}
        title="Product Enquiry"
        size="lg"
      >
        <EnquiryForm
          product={product}
          onSuccess={() => setShowEnquiryModal(false)}
        />
      </Modal>
    </div>
  )
}

export default ProductDetail