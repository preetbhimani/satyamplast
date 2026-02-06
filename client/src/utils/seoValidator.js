// SEO Validation Utility
export const validateSEO = () => {
  const results = {
    title: false,
    description: false,
    canonical: false,
    openGraph: false,
    structuredData: false,
    robots: false
  }

  // Check title
  const title = document.querySelector('title')
  if (title && title.textContent.length > 10 && title.textContent.length < 60) {
    results.title = true
  }

  // Check meta description
  const description = document.querySelector('meta[name="description"]')
  if (description && description.content.length > 50 && description.content.length < 160) {
    results.description = true
  }

  // Check canonical URL
  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical && canonical.href) {
    results.canonical = true
  }

  // Check Open Graph
  const ogTitle = document.querySelector('meta[property="og:title"]')
  const ogDescription = document.querySelector('meta[property="og:description"]')
  const ogImage = document.querySelector('meta[property="og:image"]')
  if (ogTitle && ogDescription && ogImage) {
    results.openGraph = true
  }

  // Check structured data
  const structuredData = document.querySelector('script[type="application/ld+json"]')
  if (structuredData) {
    try {
      JSON.parse(structuredData.textContent)
      results.structuredData = true
    } catch (e) {
      // Invalid JSON
    }
  }

  // Check robots meta
  const robots = document.querySelector('meta[name="robots"]')
  if (!robots || robots.content.includes('index')) {
    results.robots = true
  }

  return results
}

// Console log SEO status (for development)
export const logSEOStatus = () => {
  if (process.env.NODE_ENV === 'development') {
    const results = validateSEO()
    console.group('🔍 SEO Validation Results')
    Object.entries(results).forEach(([key, value]) => {
      console.log(`${value ? '✅' : '❌'} ${key}:`, value)
    })
    console.groupEnd()
  }
}