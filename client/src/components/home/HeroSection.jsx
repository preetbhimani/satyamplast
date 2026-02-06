import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { memo } from 'react'

const HeroSection = memo(() => (
  <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white min-h-screen flex items-center">
    <div className="absolute inset-0 bg-black opacity-30"></div>
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
      <div className="text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-primary-100 border border-white/20">
            🌍 Serving 50+ Countries Worldwide
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          Premium Plastic Products
          <span className="block bg-gradient-to-r from-primary-200 to-white bg-clip-text text-transparent">
            Global Excellence
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-primary-100 max-w-4xl mx-auto leading-relaxed">
          Your trusted partner for premium dishwasher cleaning products and solutions. 
          From sourcing to delivery, we ensure excellence at every step.
        </p>
        <div className="flex justify-center mb-16">
          <Link
            to="/products"
            className="btn btn-primary h-16 px-12 text-lg font-semibold shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-2xl"
            aria-label="Explore our premium plastic products"
          >
            Explore Products
            <ArrowRight className="ml-3 h-6 w-6" aria-hidden="true" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">500+</div>
            <div className="text-primary-200 text-sm">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">50+</div>
            <div className="text-primary-200 text-sm">Countries Served</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">10+</div>
            <div className="text-primary-200 text-sm">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">99%</div>
            <div className="text-primary-200 text-sm">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  </section>
))

HeroSection.displayName = 'HeroSection'
export default HeroSection