import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { DEFAULT_PRODUCTS } from './data/defaultCatalog';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ManagePage } from './pages/ManagePage';
import { ProcessPage } from './pages/ProcessPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { WhyRudheerasPage } from './pages/WhyRudheerasPage';
import type { PageRoute, ProductItem } from './types/domain';

interface ParsedLocation {
  route: PageRoute;
  slug?: string;
  category?: string;
}

function parseLocation(pathname: string, search: string): ParsedLocation {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/') return { route: 'home' };
  if (cleanPath === '/about') return { route: 'about' };
  if (cleanPath === '/products') {
    return { route: 'products', category: params.get('category') || 'all' };
  }
  if (cleanPath.startsWith('/products/')) {
    const slug = decodeURIComponent(cleanPath.slice('/products/'.length));
    return { route: 'product-detail', slug };
  }
  if (cleanPath === '/process') return { route: 'process' };
  if (cleanPath === '/why-rudheeras') return { route: 'why' };
  if (cleanPath === '/contact') return { route: 'contact' };
  if (cleanPath === '/manage') return { route: 'manage' };
  return { route: 'home' };
}

const SITE_ORIGIN = 'https://rudheeras.com';
const SITE_NAME = 'Rudheeras Exports Pvt Ltd';

const ROUTE_META: Record<PageRoute, { title: string; description: string; noindex?: boolean }> = {
  home: {
    title: 'Rudheeras Exports Pvt Ltd',
    description:
      'Rudheeras Exports Pvt Ltd (SPARDHA SAMAPTA) is an international export and global trade company in Bengaluru, India, offering quality-focused sourcing and dependable export partnerships.',
  },
  about: {
    title: `About Us | ${SITE_NAME}`,
    description:
      'Learn about Rudheeras Exports Pvt Ltd, our vision, mission, core values, and transparent approach to international export trading from Bengaluru, India.',
  },
  products: {
    title: `Our Products | ${SITE_NAME}`,
    description:
      'Explore the Rudheeras Exports Pvt Ltd export portfolio and submit international sourcing or wholesale trade inquiries directly to our team.',
  },
  'product-detail': {
    title: `Product Details | ${SITE_NAME}`,
    description:
      'Review export specifications and submit a business inquiry directly to Rudheeras Exports Pvt Ltd.',
  },
  process: {
    title: `Export Process | ${SITE_NAME}`,
    description:
      'Discover how Rudheeras Exports Pvt Ltd manages international exports: Understand Requirements, Product Sourcing, Quality & Documentation, and Export Coordination.',
  },
  why: {
    title: `Why Rudheeras | ${SITE_NAME}`,
    description:
      'Why importers and distributors partner with Rudheeras Exports Pvt Ltd: quality commitment, clear communication, and long-term global trade reliability.',
  },
  contact: {
    title: `Contact Us | ${SITE_NAME}`,
    description:
      'Contact Rudheeras Exports Pvt Ltd in Yelahanka, Bengaluru for international trade inquiries, sourcing requests, and global export partnerships.',
  },
  manage: {
    title: `Portfolio Manager | ${SITE_NAME}`,
    description: 'Internal portfolio and inquiries workspace for Rudheeras Exports Pvt Ltd.',
    noindex: true,
  },
};

function setMetaTag(selector: string, attrName: string, attrValue: string, content: string): void {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const [locationState, setLocationState] = useState<ParsedLocation>(() =>
    parseLocation(window.location.pathname, window.location.search)
  );
  const [products, setProducts] = useState<ProductItem[]>(DEFAULT_PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [inquiryProduct, setInquiryProduct] = useState<string>('');

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = (await res.json()) as { products?: ProductItem[] };
        if (Array.isArray(data.products)) {
          setProducts(data.products);
        }
      }
    } catch {
      // Keep current default catalog if offline
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const onPopState = () => {
      setLocationState(parseLocation(window.location.pathname, window.location.search));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const url = new URL(path, window.location.origin);
    window.history.pushState({}, '', `${url.pathname}${url.search}`);
    setLocationState(parseLocation(url.pathname, url.search));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleInquire = useCallback(
    (productName?: string) => {
      if (productName) setInquiryProduct(productName);
      navigate('/contact');
    },
    [navigate]
  );

  // Sync dynamic SEO title, description, canonical, robots & social meta per page
  useEffect(() => {
    const meta = ROUTE_META[locationState.route];
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`;

    let pageTitle = meta.title;
    let pageDescription = meta.description;

    if (locationState.route === 'product-detail' && locationState.slug) {
      const activeItem = products.find(
        (p) => p.slug === locationState.slug || p.id === locationState.slug
      );
      if (activeItem) {
        pageTitle = `${activeItem.name} | ${SITE_NAME}`;
        pageDescription = activeItem.shortDescription;
      }
    }

    document.title = pageTitle;
    setMetaTag('meta[name="description"]', 'name', 'description', pageDescription);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'
    );
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', pageTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', pageDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [locationState, products]);

  const activeProduct =
    locationState.route === 'product-detail' && locationState.slug
      ? products.find((p) => p.slug === locationState.slug || p.id === locationState.slug)
      : undefined;

  const relatedProducts = activeProduct
    ? products.filter((p) => p.id !== activeProduct.id)
    : products;

  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      <Navbar currentRoute={locationState.route} onNavigate={navigate} />

      <main className="flex-1">
        {locationState.route === 'home' && (
          <HomePage products={products} onNavigate={navigate} onInquire={handleInquire} />
        )}
        {locationState.route === 'about' && <AboutPage onNavigate={navigate} />}
        {locationState.route === 'products' && (
          <ProductsPage
            products={products}
            loading={loadingProducts}
            initialCategory={locationState.category}
            onNavigate={navigate}
            onInquire={handleInquire}
          />
        )}
        {locationState.route === 'product-detail' && (
          <ProductDetailPage
            product={activeProduct}
            relatedProducts={relatedProducts}
            onNavigate={navigate}
            onInquire={handleInquire}
          />
        )}
        {locationState.route === 'process' && <ProcessPage onNavigate={navigate} />}
        {locationState.route === 'why' && <WhyRudheerasPage onNavigate={navigate} />}
        {locationState.route === 'contact' && (
          <ContactPage products={products} preselectedProduct={inquiryProduct} />
        )}
        {locationState.route === 'manage' && (
          <ManagePage
            products={products}
            onProductsChanged={fetchProducts}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer products={products} onNavigate={navigate} />
    </div>
  );
}
