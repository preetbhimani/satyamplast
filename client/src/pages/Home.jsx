import { useState, useEffect, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe, Shield, Truck, Users, Star } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import Modal from '../components/ui/Modal'
import EnquiryForm from '../components/EnquiryForm'
import SEOHead from '../components/SEOHead'
import { logSEOStatus } from '../utils/seoValidator'
import api from '../utils/api'

// Lazy load heavy sections
const HeroSection = lazy(() => import('../components/home/HeroSection'))
const FeaturesSection = lazy(() => import('../components/home/FeaturesSection'))
const TestimonialsSection = lazy(() => import('../components/home/TestimonialsSection'))
const LocationSection = lazy(() => import('../components/home/LocationSection'))

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showEnquiryModal, setShowEnquiryModal] = useState(false)
  const [showHeavySections, setShowHeavySections] = useState(false)

  useEffect(() => {
    fetchFeaturedProducts()
    logSEOStatus() // Log SEO status in development
    
    // Load heavy sections after initial render
    const timer = setTimeout(() => setShowHeavySections(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const response = await api.get('/products?limit=4')
      setFeaturedProducts(response.data.items)
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  const handleEnquire = (product) => {
    setSelectedProduct(product)
    setShowEnquiryModal(true)
  }

  const handleViewDetails = (product) => {
    window.location.href = `/products/${product.slug}`
  }

  const seoData = {
    title: 'Satyam Plast - Premium Dishwasher Cleaning Products Export | Finish, Bosch & Fortune Products',
    description: 'Leading exporter of premium dishwasher cleaning products from Gujarat, India. Wholesale Finish tablets, Bosch detergents, Fortune rinse aids. Serving 50+ countries with competitive prices & quality assurance.',
    keywords: 'dishwasher products export, Finish tablets wholesale, Bosch detergent export, Fortune rinse aid, plastic products manufacturer, Gujarat exporter, cleaning products supplier',
    canonical: 'https://satyamplast.com/',
    ogImage: 'https://satyamplast.com/og-image.jpg'
  }

  return (
    <div className="min-h-screen">
      <SEOHead
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        canonical={seoData.canonical}
        ogImage={seoData.ogImage}
      />
      <Suspense fallback={<div className="min-h-screen bg-primary-700 animate-pulse"></div>}>
        <HeroSection />
      </Suspense>

      <Suspense fallback={<div className="h-96 bg-gray-50 animate-pulse"></div>}>
        <FeaturesSection />
      </Suspense>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-6">
                To provide world-class plastic products and industrial materials that meet the 
                highest quality standards while building lasting partnerships with our global clientele. 
                We are committed to excellence in every aspect of our business operations.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <Star className="h-5 w-5 text-primary-600 mr-2" />
                  <span>Quality-first approach</span>
                </li>
                <li className="flex items-center">
                  <Star className="h-5 w-5 text-primary-600 mr-2" />
                  <span>Customer satisfaction</span>
                </li>
                <li className="flex items-center">
                  <Star className="h-5 w-5 text-primary-600 mr-2" />
                  <span>Sustainable practices</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 mb-6">
                To become the leading global supplier of plastic products and industrial materials, 
                recognized for our innovation, reliability, and commitment to sustainable business practices. 
                We envision a future where quality and trust define every transaction.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <Star className="h-5 w-5 text-primary-600 mr-2" />
                  <span>Global market leadership</span>
                </li>
                <li className="flex items-center">
                  <Star className="h-5 w-5 text-primary-600 mr-2" />
                  <span>Innovation-driven solutions</span>
                </li>
                <li className="flex items-center">
                  <Star className="h-5 w-5 text-primary-600 mr-2" />
                  <span>Environmental responsibility</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Export Markets */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Export Market Regions
            </h2>
            <p className="text-lg text-gray-600">
              We proudly serve clients across multiple continents
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {['Asia', 'Europe', 'North America', 'South America', 'Africa', 'Australia'].map((region) => (
              <div key={region} className="text-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <Globe className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">{region}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                🏆 Premium Quality Products
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover our premium range of plastic products and industrial materials, 
              trusted by businesses worldwide for their exceptional quality and reliability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product._id}
                product={product}
                onEnquire={handleEnquire}
                onViewDetails={handleViewDetails}
                priority={index < 2}
              />
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/products"
              className="btn btn-primary h-14 px-8 text-lg bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              View All Products
              <ArrowRight className="ml-3 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lazy loaded sections - only after initial load */}
      {showHeavySections && (
        <>
          <Suspense fallback={<div className="h-96 bg-gray-50"></div>}>
            <TestimonialsSection />
          </Suspense>

          <Suspense fallback={<div className="h-96 bg-white"></div>}>
            <LocationSection />
          </Suspense>
        </>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Import Journey?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Join thousands of satisfied importers worldwide. Get premium dishwasher products with competitive pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="btn h-14 px-8 text-lg bg-white text-primary-600 hover:bg-gray-100 shadow-lg"
            >
              Get Free Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/products"
              className="btn btn-outline h-14 px-8 text-lg border-2 border-white text-primary-600 hover:bg-white hover:text-primary-600"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>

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

export default Home