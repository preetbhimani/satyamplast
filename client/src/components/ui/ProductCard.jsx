import { Eye } from 'lucide-react'
import { memo } from 'react'
import MobileOptimizedImage from '../MobileOptimizedImage'

const ProductCard = memo(({ product, onEnquire, onViewDetails, priority = false }) => {

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group">
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 relative">
        <MobileOptimizedImage
          src={product.images?.[0] ? `http://localhost:5000${product.images[0]}` : null}
          alt={`${product.name} ${product.category}`}
          className="transition-transform duration-200 group-hover:scale-102"
          width={280}
          height={280}
          priority={priority}
        />
      </div>
      
      <div className="p-6">
        <div className="mb-3">
          <span className="inline-block rounded-full bg-gradient-to-r from-primary-500 to-primary-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            {product.category}
          </span>
        </div>
        
        <h3 className="mb-3 font-bold text-lg text-gray-900 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        
        <p className="mb-4 text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
          📦 {product.packageSize}
        </p>
        
        <div className="flex gap-3">
          <button
            onClick={() => onViewDetails(product)}
            className="flex-1 btn btn-outline h-10 px-4 py-2 text-sm font-medium hover:bg-primary-50 hover:border-primary-300 hover:text-primary-700 transition-all duration-200"
            aria-label={`View details for ${product.name}`}
          >
            <Eye className="mr-2 h-4 w-4" aria-hidden="true" />
            View Details
          </button>
          <button
            onClick={() => onEnquire(product)}
            className="flex-1 btn btn-primary h-10 px-4 py-2 text-sm font-medium bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 shadow-lg hover:shadow-xl transition-all duration-200"
            aria-label={`Get quote for ${product.name}`}
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  )
})

ProductCard.displayName = 'ProductCard'
export default ProductCard