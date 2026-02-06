// Performance monitoring utilities
export const measurePerformance = () => {
  if (typeof window === 'undefined') return

  // Measure Core Web Vitals
  const observer = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.entryType === 'largest-contentful-paint') {
        console.log('LCP:', entry.startTime)
      }
      if (entry.entryType === 'first-input') {
        console.log('FID:', entry.processingStart - entry.startTime)
      }
      if (entry.entryType === 'layout-shift') {
        if (!entry.hadRecentInput) {
          console.log('CLS:', entry.value)
        }
      }
    })
  })

  try {
    observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] })
  } catch (e) {
    // Fallback for older browsers
  }
}

// Bundle size analyzer
export const logBundleInfo = () => {
  if (process.env.NODE_ENV === 'development') {
    console.group('📦 Bundle Performance')
    console.log('React version:', React.version)
    console.log('Environment:', process.env.NODE_ENV)
    console.groupEnd()
  }
}