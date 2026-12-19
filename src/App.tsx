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

const ROUTE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'RUDHEERAS — International Export & Global Trade',
    description:
      'RUDHEERAS (SPARDHA SAMAPTA) is an emerging international export company connecting businesses with global markets through quality-focused sourcing and reliable trade partnerships.',
  },
  about: {
    title: 'About Us — RUDHEERAS International Export',
    description:
      'Learn about RUDHEERAS, our vision, mission, core values, and transparent approach to international export trading.',
  },
  products: {
    title: 'Our Export Portfolio — RUDHEERAS',
    description:
      'Explore the editable RUDHEERAS export portfolio structure and submit trade inquiries directly to our team.',
  },
  'product-detail': {
    title: 'Portfolio Item Details — RUDHEERAS',
    description:
      'Review reference details and request a trade inquiry for this RUDHEERAS export portfolio slot.',
  },
  process: {
    title: 'Export Process — RUDHEERAS',
    description:
      'Discover our structured four-step workflow: Understand Requirements, Product Sourcing, Quality & Documentation, and Export Coordination.',
  },
  why: {
    title: 'Why Partner With Rudheeras — RUDHEERAS',
    description:
      'Quality commitment, professional communication, reliable partnerships, and a global business vision built for long-term relationships.',
  },
  contact: {
    title: 'Contact Us — RUDHEERAS International Export',
    description:
      'Start a business inquiry with RUDHEERAS to discuss product sourcing, export opportunities, and international partnerships.',
  },
  manage: {
    title: 'Portfolio & Inquiries Manager — RUDHEERAS',
    description: 'Manage RUDHEERAS product portfolio entries and submitted buyer inquiries.',
  },
};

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

  // Sync dynamic SEO title & meta description per page
  useEffect(() => {
    const meta = ROUTE_META[locationState.route];
    if (locationState.route === 'product-detail' && locationState.slug) {
      const activeItem = products.find(
        (p) => p.slug === locationState.slug || p.id === locationState.slug
      );
      if (activeItem) {
        document.title = `${activeItem.name} — RUDHEERAS`;
        const desc = document.querySelector('meta[name="description"]');
        if (desc) desc.setAttribute('content', activeItem.shortDescription);
        return;
      }
    }
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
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
