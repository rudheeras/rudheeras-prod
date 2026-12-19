import { ArrowUpRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import type { ProductItem } from '../types/domain';

interface ProductVisualProps {
  product: ProductItem;
  className?: string;
}

export function ProductVisual({ product, className = 'aspect-[4/3]' }: ProductVisualProps) {
  if (product.imageUrl) {
    return (
      <div className={`relative overflow-hidden bg-[#121212] ${className}`}>
        <SafeImage
          src={product.imageUrl}
          alt={product.name}
          fallbackLabel={product.category}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#121212] border-b border-white/10 ${className} flex flex-col justify-between p-6 md:p-8`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25 transition-transform duration-700 ease-out group-hover:scale-105"
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M0 240 L400 60" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />
        <path d="M0 180 L400 0" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1" />
        <path d="M60 300 L400 130" stroke="#E50914" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="290" cy="110" r="68" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
        <circle cx="290" cy="110" r="108" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
        <line x1="0" y1="110" x2="400" y2="110" stroke="#FFFFFF" strokeOpacity="0.07" />
        <line x1="290" y1="0" x2="290" y2="300" stroke="#FFFFFF" strokeOpacity="0.07" />
      </svg>

      <div className="relative flex items-center justify-between text-xs font-mono text-[#A3A3A3] tracking-[0.14em]">
        <span>TEMPLATE SLOT</span>
        <ArrowUpRight className="h-4 w-4 text-[#E50914]" aria-hidden="true" />
      </div>

      <div className="relative">
        <div className="h-px w-10 bg-[#E50914] mb-3.5" aria-hidden="true" />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-200">
          Expandable Vertical
        </p>
        <p className="mt-1.5 text-xs text-[#A3A3A3]">
          Add photography anytime in Portfolio Manager
        </p>
      </div>
    </div>
  );
}
