export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
}

export const updateSEO = (data: SEOData) => {
  // Update title
  document.title = data.title;
  
  // Helper function to update or create meta tag
  const updateMetaTag = (selector: string, content: string, property?: string) => {
    let meta = document.querySelector(selector);
    if (!meta) {
      meta = document.createElement('meta');
      if (property) {
        meta.setAttribute('property', property);
      } else {
        const nameMatch = selector.match(/\[name="([^"]+)"\]/);
        if (nameMatch) {
          meta.setAttribute('name', nameMatch[1]);
        }
      }
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  };
  
  // Update basic meta tags
  updateMetaTag('meta[name="description"]', data.description);
  
  if (data.keywords) {
    updateMetaTag('meta[name="keywords"]', data.keywords);
  }
  
  // Update Open Graph tags
  updateMetaTag('meta[property="og:title"]', data.title, 'og:title');
  updateMetaTag('meta[property="og:description"]', data.description, 'og:description');
  updateMetaTag('meta[property="og:type"]', 'website', 'og:type');
  
  // Set og:image - use provided image or fallback to logo
  const ogImageUrl = data.ogImage || '/og/logo.png';
  updateMetaTag('meta[property="og:image"]', ogImageUrl, 'og:image');
  
  if (data.ogImageWidth) {
    updateMetaTag('meta[property="og:image:width"]', data.ogImageWidth.toString(), 'og:image:width');
  } else {
    updateMetaTag('meta[property="og:image:width"]', '1200', 'og:image:width');
  }
  
  if (data.ogImageHeight) {
    updateMetaTag('meta[property="og:image:height"]', data.ogImageHeight.toString(), 'og:image:height');
  } else {
    updateMetaTag('meta[property="og:image:height"]', '630', 'og:image:height');
  }
  
  // Update Twitter Card tags
  updateMetaTag('meta[name="twitter:card"]', 'summary_large_image');
  updateMetaTag('meta[name="twitter:title"]', data.title);
  updateMetaTag('meta[name="twitter:description"]', data.description);
  updateMetaTag('meta[name="twitter:image"]', ogImageUrl);
  
  // Update canonical URL if provided
  if (data.canonical) {
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', data.canonical);
  }
};
