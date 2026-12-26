import { CATEGORY_INTROS, COMPANY_INFO, FAQS, PRODUCTS } from '../data/palappallilData';

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://palappallilagencies.in'
).replace(/\/+$/, '');

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const CATEGORY_SLUGS = {
  kitchen: 'Modular Kitchens',
  hall: 'Living & Hall',
  bedroom: 'Bedroom Systems',
  stair: 'Architectural Stairs',
  partition: 'Designer Partitions',
};

const STATIC_META = {
  '/': {
    title:
      'Palappallil Agencies — Modular Kitchens, Living Halls, Bedroom, Stair & Partition | Kerala',
    description:
      'Established in 2018 in Karunagappally, Kerala, Palappallil Agencies supplies modular kitchens, living hall consoles, bedroom wardrobes, staircases, and partitions in retail and bulk.',
    canonical: '/',
  },
  '/collections': {
    title: 'Architectural Catalog — 15 Kitchen, Hall, Bedroom, Stair & Partition Systems | Palappallil Agencies',
    description:
      'Browse all 15 architectural systems — IS:710 BWP modular kitchens, living hall walls, fluted bedroom wardrobes, cantilevered stairs, and reeded glass partitions from Karunagappally, Kerala.',
    canonical: '/collections',
  },
  '/services': {
    title: 'Services & Bulk Trade Supply — Tiered Project Pricing | Palappallil Agencies',
    description:
      'Wholesale and project supply from Karunagappally: bulk kitchen, hall, bedroom, stair and partition tiers, builder packages, swatch kits, coastal engineering and crated Kerala delivery.',
    canonical: '/services',
  },
  '/about': {
    title: 'About Palappallil Agencies — Architectural Woodwork Since 2018, Karunagappally',
    description:
      'Founded in 2018 in Karunagappally, Kerala. Learn how Palappallil Agencies supplies coastal-grade modular kitchens, living halls, bedrooms, staircases and partitions in retail and bulk.',
    canonical: '/about',
  },
  '/contact': {
    title: 'Request a Quote & Contact the Sales Desk | Palappallil Agencies',
    description:
      'Request a retail or bulk furniture quote from Palappallil Agencies, Karunagappally. Same-day callback, physical finish swatch kits, showroom map, phone and WhatsApp contact.',
    canonical: '/contact',
  },
  '/projects': {
    title: 'Projects & Trade Programmes — Builders, Resorts, Showrooms | Palappallil Agencies',
    description:
      'Furniture programmes delivered from Karunagappally for apartment builders, boutique resorts, furniture showrooms and private residences across Kerala and South India.',
    canonical: '/projects',
  },
  '/privacy': {
    title: 'Privacy Policy | Palappallil Agencies',
    description:
      'How Palappallil Agencies collects, uses and protects the details you share through quote, contact and catalog request forms.',
    canonical: '/privacy',
  },
  '/terms': {
    title: 'Terms of Use & Supply | Palappallil Agencies',
    description:
      'Quotation, order, payment, delivery, warranty and returns terms for retail and bulk furniture supply from Palappallil Agencies, Karunagappally.',
    canonical: '/terms',
  },
};

const NOT_FOUND_META = {
  title: 'Page Not Found — Palappallil Agencies',
  description:
    'The page you were looking for does not exist. Explore the furniture catalog, bulk supply services or contact the Karunagappally sales desk.',
  canonical: '/',
  noindex: true,
};

function trimDescription(text, max = 165) {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

function absoluteUrl(pathname = '/') {
  if (/^https?:\/\//i.test(pathname)) return pathname;
  return `${SITE_URL}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

function productJsonLd(product, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.overview,
    image: [absoluteUrl(product.image)],
    sku: product.id,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: COMPANY_INFO.name,
    },
    additionalProperty: product.specsTable.map((row) => ({
      '@type': 'PropertyValue',
      name: row.label,
      value: row.value,
    })),
    url,
  };
}

function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

function servicesJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Wholesale and retail furniture supply',
    name: 'Furniture supply, bulk pricing and builder packages',
    provider: {
      '@type': 'FurnitureStore',
      name: COMPANY_INFO.name,
      telephone: COMPANY_INFO.primaryPhoneDisplay,
      email: COMPANY_INFO.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Main Road',
        addressLocality: 'Karunagappally',
        addressRegion: 'Kerala',
        postalCode: '690518',
        addressCountry: 'IN',
      },
    },
    areaServed: ['Kollam', 'Kochi', 'Thiruvananthapuram', 'Kerala', 'South India'],
    url: absoluteUrl('/services'),
  };
}

/**
 * Resolve the SEO record (title, description, canonical, social image,
 * JSON-LD) for a client-side route.
 */
export function getRouteMeta(rawPath = '/') {
  let path = rawPath.split('?')[0].split('#')[0] || '/';
  if (path.length > 1) path = path.replace(/\/+$/, '');
  if (!path.startsWith('/')) path = `/${path}`;

  if (STATIC_META[path]) {
    const meta = STATIC_META[path];
    const jsonLd = [];
    if (path === '/contact') jsonLd.push(faqJsonLd());
    if (path === '/services') jsonLd.push(servicesJsonLd());
    return {
      ...meta,
      image: DEFAULT_OG_IMAGE,
      type: 'website',
      noindex: false,
      jsonLd,
    };
  }

  if (path.startsWith('/collections/')) {
    const slug = path.replace('/collections/', '');
    const category = CATEGORY_SLUGS[slug];
    if (!category) return { ...NOT_FOUND_META, image: DEFAULT_OG_IMAGE, type: 'website', jsonLd: [] };
    const intro = CATEGORY_INTROS[category];
    return {
      title: `${category} — ${COMPANY_INFO.established} Kerala Trade Supplier | Palappallil Agencies`,
      description: trimDescription(
        `${intro.note} Retail and bulk ${category.toLowerCase()} supplied from Karunagappally, Kerala.`
      ),
      canonical: `/collections/${slug}`,
      image: DEFAULT_OG_IMAGE,
      type: 'website',
      noindex: false,
      jsonLd: [
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/collections' },
          { name: category, path: `/collections/${slug}` },
        ]),
      ],
    };
  }

  if (path.startsWith('/product/')) {
    const id = path.replace('/product/', '');
    const product = PRODUCTS.find((item) => item.id === id);
    if (!product) return { ...NOT_FOUND_META, image: DEFAULT_OG_IMAGE, type: 'website', jsonLd: [] };
    const url = absoluteUrl(`/product/${product.id}`);
    return {
      title: `${product.title} — ${product.category} | Palappallil Agencies`,
      description: trimDescription(
        `${product.excerpt} ${product.dimensions} · ${product.moq} · ${product.leadTime} dispatch from Karunagappally, Kerala.`
      ),
      canonical: `/product/${product.id}`,
      image: absoluteUrl(product.image),
      type: 'product',
      noindex: false,
      jsonLd: [
        productJsonLd(product, url),
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/collections' },
          {
            name: product.category,
            path: `/collections/${product.categorySlug}`,
          },
          { name: product.title, path: `/product/${product.id}` },
        ]),
      ],
    };
  }

  return { ...NOT_FOUND_META, image: DEFAULT_OG_IMAGE, type: 'website', jsonLd: [] };
}

function upsertMeta(attribute, key, content) {
  if (content === undefined || content === null) return;
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertPageJsonLd(jsonLd) {
  document.head
    .querySelectorAll('script[data-seo-jsonld="page"]')
    .forEach((node) => node.remove());

  if (!jsonLd || jsonLd.length === 0) return;

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.dataset.seoJsonld = 'page';
  script.textContent = JSON.stringify(
    jsonLd.length === 1 ? jsonLd[0] : { '@context': 'https://schema.org', '@graph': jsonLd }
  );
  document.head.appendChild(script);
}

/**
 * Apply document-level SEO tags for the current route. Returns the resolved
 * meta so callers can reuse the title for analytics or tests.
 */
export function applyRouteSeo(rawPath) {
  const meta = getRouteMeta(rawPath);
  const canonical = absoluteUrl(meta.canonical);
  const description = trimDescription(meta.description, 160);

  document.title = meta.title;

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  upsertMeta('property', 'og:type', meta.type);
  upsertMeta('property', 'og:site_name', COMPANY_INFO.name);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:image', meta.image);
  upsertMeta('property', 'og:image:alt', `${COMPANY_INFO.name} — ${meta.title}`);
  upsertMeta('property', 'og:locale', 'en_IN');
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', meta.image);
  upsertCanonical(canonical);
  upsertPageJsonLd(meta.jsonLd);

  return meta;
}
