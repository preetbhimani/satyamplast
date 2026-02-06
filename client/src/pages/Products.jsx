import { useState, useEffect, memo, useMemo } from 'react'
import { Search, Filter } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import Pagination from '../components/ui/Pagination'
import Modal from '../components/ui/Modal'
import EnquiryForm from '../components/EnquiryForm'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import SEOHead from '../components/SEOHead'
import api from '../utils/api'

const ProductGrid = memo(({ products, onEnquire, onViewDetails }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
    {products.map((product) => (
      <ProductCard
        key={product._id}
        product={product}
        onEnquire={onEnquire}
        onViewDetails={onViewDetails}
      />
    ))}
  </div>
))

ProductGrid.displayName = 'ProductGrid'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    totalPages: 1,
    totalItems: 0
  })
  const [filters, setFilters] = useState({
    search: '',
    category: ''
  })
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showEnquiryModal, setShowEnquiryModal] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const categories = [
    'Plastic Products',
    'Industrial Materials',
    'Packaging Solutions',
    'Cleaning Products'
  ]

  useEffect(() => {
    fetchProducts()
  }, [pagination.page, filters])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit,
        ...(filters.search && { search: filters.search }),
        ...(filters.category && { category: filters.category })
      })

      const response = await api.get(`/products?${params}`)
      setProducts(response.data.items)
      setPagination(prev => ({
        ...prev,
        totalPages: response.data.totalPages,
        totalItems: response.data.totalItems
      }))
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setPagination(prev => ({ ...prev, page: 1 }))
    fetchProducts()
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleEnquire = (product) => {
    setSelectedProduct(product)
    setShowEnquiryModal(true)
  }

  const handleViewDetails = (product) => {
    window.location.href = `/products/${product.slug}`
  }

  const seoData = {
    title: 'Premium Plastic Products & Dishwasher Cleaning Solutions | Satyam Plast Export Catalog',
    description: 'Browse our complete catalog of premium plastic products, dishwasher cleaning tablets, detergents & industrial materials. Finish, Bosch, Fortune products available for export. Competitive wholesale prices.',
    keywords: 'plastic products catalog, dishwasher tablets export, cleaning products wholesale, Finish products, Bosch detergent, industrial materials, plastic manufacturer Gujarat',
    canonical: 'https://satyamplast.com/products',
    ogImage: 'https://satyamplast.com/products-og.jpg'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        canonical={seoData.canonical}
        ogImage={seoData.ogImage}
      />
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-lg text-gray-600">
            Discover our comprehensive range of plastic products and industrial materials
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="input pl-10"
                />
              </div>
            </form>

            {/* Category Filter */}
            <div className="flex gap-2">
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="input min-w-[200px]"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Results Info */}
          <div className="mt-4 text-sm text-gray-600">
            Showing {products.length} of {pagination.totalItems} products
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="aspect-square bg-gray-200"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <>
            <ProductGrid
              products={products}
              onEnquire={handleEnquire}
              onViewDetails={handleViewDetails}
            />

            {/* Pagination */}
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Enquiry Modal */}
      <Modal
        isOpen={showEnquiryModal}
        onClose={() => {
          setShowEnquiryModal(false)
          setSelectedProduct(null)
        }}
        title="Product Enquiry"
        size="lg"
      >
        <EnquiryForm
          product={selectedProduct}
          onSuccess={() => {
            setShowEnquiryModal(false)
            setSelectedProduct(null)
          }}
        />
      </Modal>
    </div>
  )
}

export default Products