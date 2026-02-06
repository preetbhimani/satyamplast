import { useState, memo } from 'react'
import { Package } from 'lucide-react'

const WebPImage = memo(({ 
  src, 
  alt, 
  className = '', 
  width,
  height,
  loading = 'lazy',
  ...props 
}) => {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  if (imageError || !src) {
    return (
      <div 
        className={`flex items-center justify-center bg-gray-100 ${className}`}
        style={{ width, height }}
        {...props}
      >
        <Package className="h-12 w-12 text-gray-400" />
      </div>
    )
  }

  // Generate WebP and fallback URLs
  const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp')
  const fallbackSrc = src

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gray-100">
          <div className="w-full h-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"></div>
        </div>
      )}
      <picture>
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={fallbackSrc}
          alt={alt}
          loading={loading}
          width={width}
          height={height}
          onError={() => setImageError(true)}
          onLoad={() => setImageLoaded(true)}
          className={`${imageLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-200 w-full h-full object-cover`}
          {...props}
        />
      </picture>
    </div>
  )
})

WebPImage.displayName = 'WebPImage'
export default WebPImage