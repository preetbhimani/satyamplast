import { Star } from 'lucide-react'
import { memo } from 'react'

const TestimonialsSection = memo(() => (
  <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="mb-4">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
            🌍 Global Importers
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Trusted by Importers Worldwide
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          See what our international partners say about our dishwasher cleaning products
        </p>
      </div>
      
      <div className="relative">
        <div className="flex overflow-x-auto scrollbar-hide gap-6 pb-6" style={{scrollSnapType: 'x mandatory'}}>
          {[
            { name: 'Raj Kumar', company: 'CleanTech Imports', country: '🇮🇳 India', initials: 'RK', color: 'from-blue-500 to-blue-600', text: 'Finish products are top quality! Our customers love the dishwasher tablets. Excellent packaging and fast delivery from Satyam Plast.' },
            { name: 'Ahmed Mohamed', company: 'Gulf Trading Co.', country: '🇦🇪 UAE', initials: 'AM', color: 'from-green-500 to-green-600', text: 'Fortune Rinse Aid is exceptional! Perfect for our Middle East market. Satyam Plast provides consistent quality and competitive prices.' },
            { name: 'John Lee', company: 'Pacific Imports Ltd', country: '🇸🇬 Singapore', initials: 'JL', color: 'from-purple-500 to-purple-600', text: 'Bosch detergents are bestsellers in our stores. Reliable supply chain and excellent customer service from Satyam Plast team.' },
            { name: 'Maria Johnson', company: 'Euro Clean Supplies', country: '🇩🇪 Germany', initials: 'MJ', color: 'from-red-500 to-red-600', text: 'Powerball tablets are amazing! High demand in European market. Professional packaging and timely deliveries always.' },
            { name: 'David Wilson', company: 'UK Home Solutions', country: '🇬🇧 United Kingdom', initials: 'DW', color: 'from-yellow-500 to-yellow-600', text: 'Dishwasher salt quality is outstanding! Perfect for UK hard water areas. Satyam Plast is our most trusted supplier.' },
            { name: 'Sarah Thompson', company: 'Aussie Clean Co.', country: '🇦🇺 Australia', initials: 'ST', color: 'from-indigo-500 to-indigo-600', text: 'All products exceed expectations! Great margins and customer satisfaction. Satyam Plast understands international market needs.' }
          ].map((testimonial, index) => (
            <div key={index} className="flex-none w-80 bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300" style={{scrollSnapAlign: 'start'}}>
              <div className="flex items-center mb-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                  {testimonial.initials}
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm font-medium text-primary-600">{testimonial.company}</p>
                  <p className="text-xs text-gray-500 flex items-center mt-1">
                    {testimonial.country}
                  </p>
                </div>
              </div>
              <p className="text-gray-700 italic text-sm leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex text-yellow-400 mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-6 space-x-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-gray-300 rounded-full"></div>
          ))}
        </div>
      </div>
    </div>
  </section>
))

TestimonialsSection.displayName = 'TestimonialsSection'
export default TestimonialsSection