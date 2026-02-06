import { Globe, Shield, Users, Award, Target, Eye, Heart } from 'lucide-react'
import SEOHead from '../components/SEOHead'

const About = () => {
  const seoData = {
    title: 'About Satyam Plast - Leading Plastic Products Manufacturer & Exporter | Gujarat, India',
    description: 'Learn about Satyam Plast - Gujarat-based plastic products manufacturer & exporter serving 50+ countries. ISO certified quality, 10+ years experience in dishwasher cleaning products export.',
    keywords: 'about Satyam Plast, plastic manufacturer Gujarat, export company India, dishwasher products exporter, ISO certified manufacturer, plastic products company',
    canonical: 'https://satyamplast.com/about',
    ogImage: 'https://satyamplast.com/about-og.jpg'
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
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Satyam Plast
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading the way in global import-export solutions with a commitment to quality, 
              innovation, and customer satisfaction since our establishment.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Satyam Plast was founded with a vision to bridge the gap between quality 
                  manufacturers and global markets. Located in the industrial hub of Gujarat, 
                  we have established ourselves as a trusted partner in the import-export industry.
                </p>
                <p>
                  Our journey began with a simple mission: to provide world-class dishwasher cleaning products 
                  and solutions that meet international standards while maintaining 
                  competitive pricing and exceptional service quality.
                </p>
                <p>
                  Today, we serve clients across multiple continents, handling everything from 
                  sourcing and quality control to logistics and delivery. Our expertise spans 
                  various product categories, making us a one-stop solution for all your 
                  import-export needs.
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Company Highlights</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Globe className="h-6 w-6 text-primary-600 mr-3" />
                  <span>Global presence across 6 continents</span>
                </div>
                <div className="flex items-center">
                  <Shield className="h-6 w-6 text-primary-600 mr-3" />
                  <span>ISO certified quality processes</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-primary-600 mr-3" />
                  <span>500+ satisfied customers worldwide</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-6 w-6 text-primary-600 mr-3" />
                  <span>Excellence in export quality</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mission & Vision</h2>
            <p className="text-lg text-gray-600">
              Driving our commitment to excellence and global growth
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-primary-50 rounded-lg p-8">
              <div className="flex items-center mb-4">
                <Target className="h-8 w-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 mb-6">
                To provide world-class plastic products and industrial materials that meet the 
                highest quality standards while building lasting partnerships with our global clientele. 
                We are committed to excellence in every aspect of our business operations.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Deliver superior quality products that exceed customer expectations</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Maintain transparent and ethical business practices</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Foster long-term relationships based on trust and reliability</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Contribute to sustainable business practices and environmental responsibility</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="flex items-center mb-4">
                <Eye className="h-8 w-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 mb-6">
                To become the leading global supplier of plastic products and industrial materials, 
                recognized for our innovation, reliability, and commitment to sustainable business practices. 
                We envision a future where quality and trust define every transaction.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Achieve global market leadership in our product categories</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Drive innovation through technology and process improvement</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Expand our global footprint while maintaining service excellence</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Set industry standards for quality and environmental stewardship</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Satyam Plast?</h2>
            <p className="text-lg text-gray-600">
              Discover what sets us apart in the competitive import-export industry
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Assurance</h3>
              <p className="text-gray-600">
                Rigorous quality control processes ensure every product meets international standards 
                and customer specifications.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Global Network</h3>
              <p className="text-gray-600">
                Extensive network of suppliers and logistics partners enables us to serve 
                clients efficiently across the globe.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Team</h3>
              <p className="text-gray-600">
                Experienced professionals with deep industry knowledge provide personalized 
                solutions and exceptional service.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Competitive Pricing</h3>
              <p className="text-gray-600">
                Direct relationships with manufacturers and efficient operations enable us 
                to offer competitive pricing without compromising quality.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Customer Focus</h3>
              <p className="text-gray-600">
                Customer satisfaction is our top priority. We go above and beyond to 
                ensure every client receives exceptional service and support.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Timely Delivery</h3>
              <p className="text-gray-600">
                Efficient logistics and supply chain management ensure on-time delivery 
                and reliable service you can count on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Product Categories</h2>
            <p className="text-lg text-gray-600">
              Comprehensive range of products to meet diverse industry needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Dishwasher Detergents</h3>
              <p className="text-gray-600 text-sm">
                Premium dishwasher detergents including Bosch branded products, 
                specially formulated for optimal cleaning performance.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Rinse Aids</h3>
              <p className="text-gray-600 text-sm">
                Fortune branded rinse aids ensuring spot-free drying and 
                crystal-clear results on all dishware and glassware.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Dishwasher Tablets</h3>
              <p className="text-gray-600 text-sm">
                All-in-one dishwasher tablets including Finish and Powerball brands 
                with superior cleaning technology and built-in functions.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Cleaning Solutions</h3>
              <p className="text-gray-600 text-sm">
                Comprehensive cleaning solutions including dishwasher salt 
                and specialized products for optimal dishwasher maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About