import { SITE } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE.domain}/#organization`,
    name: SITE.legalName,
    alternateName: 'HerdX',
    url: SITE.domain,
    logo: `${SITE.domain}/icons/herdx-logo-black.svg`,
    email: SITE.email,
    telephone: '+1-844-437-3948',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: SITE.address.country,
    },
    sameAs: [
      SITE.social.facebook,
      SITE.social.instagram,
      SITE.social.linkedin,
      SITE.social.x,
      SITE.social.youtube,
    ],
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.domain}/#website`,
    url: SITE.domain,
    name: 'HerdX® — Cattle Management Software & RFID Tracking',
    publisher: { '@id': `${SITE.domain}/#organization` },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.href.startsWith('http') ? item.href : `${SITE.domain}${item.href}`,
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function softwareAppSchema(opts: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    '@type': 'SoftwareApplication',
    name: opts.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'iOS, Android, Web',
    description: opts.description,
    url: `${SITE.domain}${opts.url}`,
    ...(opts.image ? { image: `${SITE.domain}${opts.image}` } : {}),
    publisher: { '@id': `${SITE.domain}/#organization` },
  };
}

export function productSchema(opts: {
  name: string;
  description: string;
  url: string;
  image: string;
  brand?: string;
}) {
  return {
    '@type': 'Product',
    name: opts.name,
    description: opts.description,
    url: `${SITE.domain}${opts.url}`,
    image: `${SITE.domain}${opts.image}`,
    brand: {
      '@type': 'Brand',
      name: opts.brand || 'HerdX®',
    },
    manufacturer: { '@id': `${SITE.domain}/#organization` },
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  section: string;
}) {
  return {
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: `${SITE.domain}${opts.url}`,
    image: `${SITE.domain}${opts.image}`,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    articleSection: opts.section,
    author: {
      '@type': 'Person',
      name: opts.authorName,
    },
    publisher: { '@id': `${SITE.domain}/#organization` },
  };
}
