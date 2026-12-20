import { PRODUCT_CATEGORIES } from '@/data/productCategories';
import {
  getCategoryMeta,
  getProductBySlugOrId,
  getProductsByCategory,
  PRODUCTS_CATALOG,
} from '@/data/productsCatalog';

export const SITE_URL = 'https://let-s-scribble.vercel.app';
const DEFAULT_IMAGE = '/images/why-choose-us/kit-campus.jpg';

const STATIC_METADATA = {
  '/': {
    title: "Let's Scribble | Thoughtful Stationery for Study & Creativity",
    description:
      'Explore thoughtfully chosen pens, notebooks, planners and art supplies, plus curated stationery kits for students and creative minds.',
  },
  '/about': {
    title: 'About Us | Let’s Scribble',
    description:
      'Learn about Let’s Scribble, a contemporary stationery collection for students, artists and creative everyday moments.',
  },
  '/products': {
    title: 'Stationery & Study Supplies | Let’s Scribble',
    description:
      'Browse pens, notebooks, planners, art supplies and more in the Let’s Scribble stationery collection.',
  },
  '/why-choose-us': {
    title: 'Curated Student Kits & Birthday Club | Let’s Scribble',
    description:
      'Discover curated stationery kits for kids, teenagers and college students, plus the Let’s Scribble Birthday Club.',
  },
  '/contact': {
    title: 'Contact | Let’s Scribble',
    description:
      'Get in touch with Let’s Scribble with questions about our stationery collection and shopping experience.',
  },
};

const NON_PUBLIC_METADATA = {
  '/cart': [
    'Shopping Bag | Let’s Scribble',
    'Review the stationery items in your Let’s Scribble shopping bag.',
  ],
  '/checkout': [
    'Checkout | Let’s Scribble',
    'Review your order details before continuing from the Let’s Scribble checkout preview.',
  ],
  '/wishlist': [
    'Wishlist | Let’s Scribble',
    'View the stationery items saved to your Let’s Scribble wishlist.',
  ],
  '/account': [
    'My Account | Let’s Scribble',
    'View your account details and Birthday Club information.',
  ],
  '/account/orders': [
    'Order History | Let’s Scribble',
    'Order history is not available in this preview storefront.',
  ],
  '/kit-builder': [
    'Kit Builder Preview | Let’s Scribble',
    'Explore curated stationery kits on the Why Choose Us page.',
  ],
};

function absoluteUrl(pathname) {
  return new URL(pathname, SITE_URL).href;
}

function decodePathSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function normalizePathname(pathname) {
  return pathname.replace(/\/+$/, '') || '/';
}

function pageMetadata(title, description, canonicalPath, indexable = true, options = {}) {
  return {
    title,
    description,
    canonical: canonicalPath ? absoluteUrl(canonicalPath) : null,
    indexable,
    image: absoluteUrl(options.image || DEFAULT_IMAGE),
    imageAlt: options.imageAlt || title,
    openGraphType: options.openGraphType || 'website',
    product: options.product || null,
  };
}

export function getRouteMetadata(pathname, search = '') {
  const normalizedPath = normalizePathname(pathname);
  const staticMetadata = STATIC_METADATA[normalizedPath];
  if (staticMetadata) {
    return pageMetadata(
      staticMetadata.title,
      staticMetadata.description,
      normalizedPath
    );
  }

  const categoryMatch = normalizedPath.match(/^\/products\/category\/([^/]+)$/);
  if (categoryMatch) {
    const categorySlug = decodePathSegment(categoryMatch[1]);
    const products = getProductsByCategory(categorySlug);
    if (!products.length) {
      return pageMetadata(
        'Category Not Found | Let’s Scribble',
        'This stationery category could not be found.',
        null,
        false
      );
    }

    const category = getCategoryMeta(categorySlug);
    const maxPrice = new URLSearchParams(search).get('maxPrice');
    const numericMaxPrice = maxPrice === null ? null : Number(maxPrice);
    const hasBudgetFilter =
      numericMaxPrice !== null && Number.isFinite(numericMaxPrice) && numericMaxPrice > 0;
    const title = hasBudgetFilter
      ? `${category.label} Under ₹${numericMaxPrice} | Let’s Scribble`
      : `${category.label} Stationery | Let’s Scribble`;
    const description = hasBudgetFilter
      ? `Browse ${category.label.toLowerCase()} stationery priced under ₹${numericMaxPrice} in the Let’s Scribble collection.`
      : `Browse ${category.label.toLowerCase()} stationery in the Let’s Scribble collection.`;

    return pageMetadata(
      title,
      description,
      `/products/category/${categorySlug}`,
      !hasBudgetFilter,
      {
        image:
          category.image ||
          PRODUCT_CATEGORIES.find((entry) => entry.id === 'all-stationery')?.image,
        imageAlt: `${category.label} stationery collection`,
      }
    );
  }

  const productMatch = normalizedPath.match(/^\/products\/([^/]+)$/);
  if (productMatch) {
    const product = getProductBySlugOrId(decodePathSegment(productMatch[1]));
    if (product) {
      return pageMetadata(
        `${product.name} | Let’s Scribble`,
        product.description,
        `/products/${product.id}`,
        true,
        {
          image: product.image,
          imageAlt: product.name,
          openGraphType: 'product',
          product,
        }
      );
    }
  }

  const nonPublicPage = NON_PUBLIC_METADATA[normalizedPath];

  if (
    nonPublicPage ||
    /^\/account\/orders\/[^/]+$/.test(normalizedPath)
  ) {
    const [title, description] = nonPublicPage || [
      'Order Details | Let’s Scribble',
      'Order details are not available in this preview storefront.',
    ];
    return pageMetadata(title, description, null, false);
  }

  return pageMetadata(
    'Page Not Found | Let’s Scribble',
    'The requested page is not available in the Let’s Scribble stationery store.',
    null,
    false
  );
}

export function getSeoRoutePaths() {
  const categoryPaths = PRODUCT_CATEGORIES.map((category) => {
    const pathname = new URL(category.to, SITE_URL).pathname;
    const match = pathname.match(/^\/products\/category\/([^/]+)$/);
    if (!match || !getProductsByCategory(decodePathSegment(match[1])).length) {
      throw new Error(`Category "${category.id}" has no valid product route: ${category.to}`);
    }
    return pathname;
  });
  const productIds = PRODUCTS_CATALOG.map((product) => product.id);

  if (new Set(productIds).size !== productIds.length) {
    throw new Error('The product catalog contains duplicate product IDs.');
  }

  return [
    ...Object.keys(STATIC_METADATA),
    ...categoryPaths,
    ...productIds.map((productId) => `/products/${encodeURIComponent(productId)}`),
    ...Object.keys(NON_PUBLIC_METADATA),
  ];
}

export function getStructuredData(metadata) {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: "Let's Scribble",
      url: `${SITE_URL}/`,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: "Let's Scribble",
      url: `${SITE_URL}/`,
      description: STATIC_METADATA['/'].description,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ];

  if (metadata.product && metadata.canonical) {
    const { product } = metadata;
    graph.push({
      '@type': 'Product',
      '@id': `${metadata.canonical}#product`,
      name: product.name,
      description: product.description,
      sku: product.id,
      category: product.categoryLabel,
      image: metadata.image,
      brand: {
        '@type': 'Brand',
        name: product.brand,
      },
      offers: {
        '@type': 'Offer',
        url: metadata.canonical,
        priceCurrency: 'INR',
        price: product.price,
        availability:
          product.stock > 0
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        itemCondition: 'https://schema.org/NewCondition',
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
