import { useEffect } from 'react'
import { siteMetadata } from '../data/portfolio'

const SEO = () => {
  useEffect(() => {
    // Update Title
    document.title = siteMetadata.title

    // Update Meta Tags
    const updateMetaTag = (selector: string, attr: string, value: string) => {
      let tag = document.querySelector(selector)
      if (!tag) {
        tag = document.createElement('meta')
        if (selector.startsWith('meta[name')) {
          const name = selector.match(/name="([^"]+)"/)?.[1]
          if (name) tag.setAttribute('name', name)
        } else if (selector.startsWith('meta[property')) {
          const property = selector.match(/property="([^"]+)"/)?.[1]
          if (property) tag.setAttribute('property', property)
        }
        document.head.appendChild(tag)
      }
      tag.setAttribute(attr, value)
    }

    // Standard Meta Tags
    updateMetaTag('meta[name="description"]', 'content', siteMetadata.description)
    updateMetaTag('meta[name="keywords"]', 'content', siteMetadata.keywords)
    updateMetaTag('meta[name="author"]', 'content', siteMetadata.author)

    // Open Graph
    updateMetaTag('meta[property="og:title"]', 'content', siteMetadata.title)
    updateMetaTag('meta[property="og:description"]', 'content', siteMetadata.description)
    updateMetaTag('meta[property="og:url"]', 'content', siteMetadata.siteUrl)
    updateMetaTag('meta[property="og:image"]', 'content', `${window.location.origin}${siteMetadata.ogImage}`)

    // Twitter
    updateMetaTag('meta[name="twitter:title"]', 'content', siteMetadata.title)
    updateMetaTag('meta[name="twitter:description"]', 'content', siteMetadata.description)
    updateMetaTag('meta[name="twitter:image"]', 'content', `${window.location.origin}${siteMetadata.ogImage}`)

    // Favicon
    let favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement
    if (!favicon) {
      favicon = document.createElement('link')
      favicon.rel = 'icon'
      document.head.appendChild(favicon)
    }
    favicon.href = siteMetadata.favicon
  }, [])

  return null
}

export default SEO
