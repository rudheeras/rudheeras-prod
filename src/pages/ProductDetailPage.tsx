import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProductVisual } from '../components/ProductVisual';
import type { ProductItem } from '../types/domain';

interface ProductDetailPageProps {
  product: ProductItem | undefined;
  relatedProducts: ProductItem[];
  onNavigate: (path: string) => void;
  onInquire: (productName: string) => void;
}

export function ProductDetailPage({
  product,
  relatedProducts,
  onNavigate,
  onInquire,
}: ProductDetailPageProps) {
  if (!product) {
    return (
      <div className="bg-[#080808] text-white pt-32 pb-24 min-h-[70vh]">
        <div className="mx-auto max-w-[900px] px-6 sm:px-8 text-center">
          <h1 className="font-display font-bold text-3xl sm:text-4xl">Portfolio item not found</h1>
          <p className="mt-4 text-[#A3A3A3]">
            This entry may have been renamed or removed from the export portfolio.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="mt-8 inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return To Portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#080808] pt-20">
      {/* Dark top bar breadcrumb */}
      <div className="bg-[#080808] text-[#A3A3A3] py-6 border-b border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Our Products
          </button>
          <span aria-hidden="true">/</span>
          <span className="truncate text-white">{product.name}</span>
        </div>
      </div>

      {/* Main editorial split */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <div className="border border-neutral-200 bg-[#121212]">
                <ProductVisual product={product} className="aspect-[4/3]" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs tracking-[0.18em] text-[#E50914]">
                {product.category}
                {product.isPlaceholder ? ' · Editable Placeholder' : ''}
              </p>
              <h1 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#080808] leading-[1.08]">
                {product.name}
              </h1>
              <p className="mt-5 text-lg text-neutral-700 leading-relaxed">
                {product.shortDescription}
              </p>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed whitespace-pre-line">
                {product.fullDescription}
              </p>

              {/* Specifications */}
              {product.specifications.length > 0 && (
                <div className="mt-10 pt-8 border-t border-neutral-200">
                  <h2 className="font-display font-semibold text-sm uppercase tracking-[0.12em] text-neutral-500 mb-4">
                    Reference Details
                  </h2>
                  <dl className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                    {product.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-sm"
                      >
                        <dt className="text-neutral-500">{spec.label}</dt>
                        <dd className="font-medium text-[#080808] tabular-nums">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onInquire(product.name)}
                  className="inline-flex items-center gap-2.5 bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-semibold uppercase tracking-[0.12em] px-7 py-4 transition-colors cursor-pointer"
                >
                  Request Trade Inquiry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/manage')}
                  className="inline-flex items-center gap-2 border border-neutral-300 hover:border-[#080808] text-[#080808] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-4 transition-colors cursor-pointer"
                >
                  Edit Entry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related entries */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#F5F5F4] py-20 border-t border-neutral-200">
          <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#080808] mb-10">
              Other portfolio slots
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.slice(0, 3).map((item) => (
                <article
                  key={item.id}
                  className="group bg-white border border-neutral-200 hover:border-neutral-400 transition-colors"
                >
                  <a
                    href={`/products/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/products/${item.slug}`);
                    }}
                    className="block"
                  >
                    <ProductVisual product={item} className="aspect-[4/3]" />
                    <div className="p-6">
                      <p className="text-xs text-neutral-500">{item.category}</p>
                      <h3 className="mt-1.5 font-display font-semibold text-lg text-[#080808] group-hover:text-[#E50914] transition-colors">
                        {item.name}
                      </h3>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
