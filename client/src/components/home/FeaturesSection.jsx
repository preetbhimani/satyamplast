import { Globe, Shield, Truck, Users } from 'lucide-react'
import { memo } from 'react'

const FeaturesSection = memo(() => (
  <section className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Why Choose Satyam Plast?
        </h2>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Established as a trusted name in the import-export industry, we specialize in 
          delivering high-quality plastic products and industrial materials to clients worldwide.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-100">
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Globe className="h-10 w-10 text-white" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">Global Reach</h3>
          <p className="text-gray-600 leading-relaxed">Serving clients across 50+ countries with reliable international shipping and logistics</p>
        </div>
        
        <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-100">
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Shield className="h-10 w-10 text-white" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">Quality Assured</h3>
          <p className="text-gray-600 leading-relaxed">ISO certified processes ensuring premium products meeting international quality standards</p>
        </div>
        
        <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-100">
          <div className="bg-gradient-to-br from-primary-500 to-primary-700 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Truck className="h-10 w-10 text-white" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">Fast Delivery</h3>
          <p className="text-gray-600 leading-relaxed">Efficient logistics network ensuring on-time delivery with real-time tracking</p>
        </div>
        
        <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-100">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Users className="h-10 w-10 text-white" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">Expert Team</h3>
          <p className="text-gray-600 leading-relaxed">Experienced professionals with 10+ years of industry expertise at your service</p>
        </div>
      </div>
    </div>
  </section>
))

FeaturesSection.displayName = 'FeaturesSection'
export default FeaturesSection