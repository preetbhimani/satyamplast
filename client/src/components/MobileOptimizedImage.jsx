import { useState, memo, useEffect } from 'react'
import { Package } from 'lucide-react'

const MobileOptimizedImage = memo(({ 
  src, 
  alt, 
  className = '', 
  width = 300,
  height = 300,
  priority = false
}) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [shouldLoad, setShouldLoad] = useState(priority)

  useEffect(() => {
    if (!priority) {
      const timer = setTimeout(() => setShouldLoad(true), 100)
      return () => clearTimeout(timer)
    }
  }, [priority])

  if (imageError || !src || !shouldLoad) {
    return (
      <div 
        className={`flex items-center justify-center bg-gray-100 ${className}`}
        style={{ width, height }}
      >
        <Package className="h-8 w-8 text-gray-400" />
      </div>
    )
  }

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageError(true)}
        className={`w-full h-full object-cover transition-opacity duration-200 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
})

MobileOptimizedImage.displayName = 'MobileOptimizedImage'
export default MobileOptimizedImage