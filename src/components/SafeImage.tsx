import { useState } from 'react';
import { Globe2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'RUDHEERAS',
  eager = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#141414] via-[#1C1C1C] to-[#0B0B0B] text-[#A3A3A3] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Globe2 className="h-8 w-8 stroke-[1.2] text-[#E50914]/80 mb-3" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.22em] text-neutral-400">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
