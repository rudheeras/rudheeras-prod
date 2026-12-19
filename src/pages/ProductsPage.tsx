import { useMemo, useState } from 'react';
import { ArrowRight, Search, SlidersHorizontal } from 'lucide-react';
import { filterProducts, getCategories } from '../lib/validation';
import { ProductVisual } from '../components/ProductVisual';
import { Reveal } from '../components/Reveal';
import type { ProductItem } from '../types/domain';

interface ProductsPageProps {
  products: ProductItem[];
  loading: boolean;
  initialCategory?: string;
  onNavigate: (path: string) => void;
  onInquire: (productName: string) => void;
}

export function ProductsPage({
  products,
  loading,
  initialCategory = 'all',
  onNavigate,
  onInquire,
}: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => getCategories(products), [products]);
  const filtered = useMemo(
    () => filterProducts(products, selectedCategory, searchQuery),
    [products, selectedCategory, searchQuery]
  );

  return (
    <div className="bg-[#080808] text-white pt-20">
      {/* Header */}
      <section className="py-20 sm:py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs tracking-[0.22em] text-[#E50914]">
              Our Products
            </span>
            <h1 className="mt-4 font-display font-bold text-white text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.025em]">
              Our export portfolio.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#A3A3A3] leading-relaxed">
              This catalog uses editable placeholder category slots so you can structure and expand
              your confirmed export lines cleanly over time.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/manage')}
            className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white text-xs font-semibold tracking-[0.12em] uppercase px-5 py-3.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Manage Portfolio
          </button>
        </div>
      </section>

      {/* Catalog Controls & Grid */}
      <section className="bg-[#F5F5F4] text-[#080808] py-16 sm:py-24 min-h-[60vh]">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          {/* Interactive Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-neutral-300">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter products by category"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                  selectedCategory === 'all'
                    ? 'bg-[#080808] text-white border-[#080808]'
                    : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#080808]'
                }`}
              >
                All Categories ({products.length})
              </button>
              {categories.map((cat) => {
                const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-[#080808] text-white border-[#080808]'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#080808]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <label htmlFor="catalog-search" className="sr-only">
                Search portfolio
              </label>
              <Search
                className="pointer-events-none h-4 w-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search categories or items..."
                className="w-full bg-white border border-neutral-300 focus:border-[#080808] pl-10 pr-4 py-2.5 text-sm text-[#080808] placeholder:text-neutral-500 transition-colors"
              />
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white border border-neutral-200 animate-pulse">
                  <div className="aspect-[4/3] bg-neutral-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-3 w-28 bg-neutral-200" />
                    <div className="h-5 w-48 bg-neutral-200" />
                    <div className="h-4 w-full bg-neutral-100" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && filtered.length === 0 && (
            <div className="mt-16 bg-white border border-neutral-200 p-12 text-center max-w-xl mx-auto">
              <h2 className="font-display font-semibold text-xl text-[#080808]">
                No matching portfolio items
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Try clearing your filters or add a new product line inside the Portfolio Manager.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] border border-[#080808] text-[#080808] hover:bg-[#080808] hover:text-white transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/manage')}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] bg-[#E50914] text-white hover:bg-[#c80812] transition-colors cursor-pointer"
                >
                  Add Product
                </button>
              </div>
            </div>
          )}

          {/* Product Grid */}
          {!loading && filtered.length > 0 && (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((product, idx) => (
                <Reveal key={product.id} delayMs={idx * 40}>
                  <article className="group h-full bg-white border border-neutral-200 hover:border-neutral-400 flex flex-col justify-between transition-colors">
                    <div>
                      <a
                        href={`/products/${product.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/products/${product.slug}`);
                        }}
                        className="block"
                        aria-label={`View details for ${product.name}`}
                      >
                        <ProductVisual product={product} className="aspect-[4/3]" />
                      </a>
                      <div className="p-7">
                        <p className="text-xs text-neutral-500">
                          {product.category}
                          {product.isPlaceholder ? ' · Editable Placeholder' : ''}
                        </p>
                        <h2 className="mt-2 font-display font-semibold text-xl text-[#080808]">
                          <a
                            href={`/products/${product.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/products/${product.slug}`);
                            }}
                            className="hover:text-[#E50914] transition-colors"
                          >
                            {product.name}
                          </a>
                        </h2>
                        <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                          {product.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-7 pb-7 pt-4 border-t border-neutral-100 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/products/${product.slug}`)}
                        className="text-xs font-semibold text-[#080808] hover:text-[#E50914] transition-colors cursor-pointer"
                      >
                        View Specifications
                      </button>
                      <button
                        type="button"
                        onClick={() => onInquire(product.name)}
                        className="inline-flex items-center gap-1.5 bg-[#080808] hover:bg-[#E50914] text-white text-xs font-semibold uppercase tracking-[0.08em] px-4 py-2 transition-colors cursor-pointer"
                      >
                        Inquire
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
