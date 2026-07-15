import { useEffect } from 'react';

type SEOProps = {
  title?: string;
  description?: string;
  keywords?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  canonical?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

const siteUrl = 'https://neuraspinephysio.com';
const defaultTitle = 'NeuraSpine Physiotherapy & Wellness | Lahore';
const defaultDescription =
  'NeuraSpine Physiotherapy & Wellness offers evidence-based physiotherapy in Lahore for back pain, neck pain, sports injury rehab, stroke rehabilitation, pelvic floor physiotherapy and more.';
const defaultKeywords =
  'physiotherapy clinic lahore, physiotherapist lahore, back pain treatment lahore, neck pain treatment lahore, sciatica physiotherapy, frozen shoulder treatment, sports injury rehab lahore, pelvic floor physiotherapy, stroke rehabilitation lahore, Parkinson rehab lahore';
const defaultImage = '/PHYSIOTHERAPY_&_WELLNESS_2.png';

function setMetaTag(attr: 'name' | 'property', key: string, value: string) {
  let element = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', value);
}

export default function SEO({
  title,
  description = defaultDescription,
  keywords = defaultKeywords,
  path = '/',
  image = defaultImage,
  type = 'website',
  canonical,
  noIndex = false,
  jsonLd,
}: SEOProps) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const pageTitle = title ? `${title} | NeuraSpine` : defaultTitle;
    const fullUrl = `${siteUrl}${normalizedPath}`;
    const imageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;

    document.title = pageTitle;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);
    setMetaTag('name', 'robots', noIndex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
    setMetaTag('name', 'author', 'NeuraSpine Physiotherapy & Wellness');
    setMetaTag('name', 'theme-color', '#592E8C');
    setMetaTag('property', 'og:title', pageTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('property', 'og:image', imageUrl);
    setMetaTag('property', 'og:site_name', 'NeuraSpine Physiotherapy & Wellness');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', pageTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', imageUrl);

    let canonicalTag = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonical || fullUrl);

    let existingScript = document.head.querySelector('script[data-seo="structured-data"]') as HTMLScriptElement | null;
    if (existingScript) {
      existingScript.remove();
    }

    if (jsonLd) {
      existingScript = document.createElement('script');
      existingScript.setAttribute('type', 'application/ld+json');
      existingScript.setAttribute('data-seo', 'structured-data');
      existingScript.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(existingScript);
    }
  }, [canonical, description, image, jsonLd, keywords, noIndex, path, title, type]);

  return null;
}
