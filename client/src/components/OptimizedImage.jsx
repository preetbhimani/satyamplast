import { useState, memo } from 'react'
import { Package } from 'lucide-react'

const OptimizedImage = memo(({ 
  src, 
  alt, 
  className = '', 
  fallback = null,
  loading = 'lazy',
  width,
  height,
  ...props 
}) => {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleImageError = () => setImageError(true)
  const handleImageLoad = () => setImageLoaded(true)

  const optimizedAlt = alt || 'Product image'

  if (imageError || !src) {
    return (
      <div 
        className={`flex items-center justify-center bg-gray-100 ${className}`} 
        style={{ width, height }}
        {...props}
      >
        {fallback || <Package className="h-12 w-12 text-gray-400" />}
      </div>
    )
  }

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      {!imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="w-8 h-8 bg-gray-300 rounded animate-pulse"></div>
        </div>
      )}
      <img
        src={src}
        alt={optimizedAlt}
        loading={loading}
        width={width}
        height={height}
        onError={handleImageError}
        onLoad={handleImageLoad}
        className={`${imageLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-200 ${className}`}
        {...props}
      />
    </div>
  )
})

OptimizedImage.displayName = 'OptimizedImage'
export default OptimizedImage