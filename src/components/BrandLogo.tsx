import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

/**
 * Official logo wrapper for RUDHEERAS.
 * When `siteConfig.brand.logoImageUrl` is populated with the uploaded logo file,
 * it renders the unmodified image preserving original aspect ratio.
 * Until then, it renders a crisp architectural placeholder mark matching the brand identity.
 */
export function BrandLogo({ tone = 'dark', size = 'md', showTagline = false }: BrandLogoProps) {
  const { logoImageUrl, logoLightImageUrl, logoAlt, name, tagline } = siteConfig.brand;

  const sizeMap = {
    sm: { mark: 'h-7 w-7', text: 'text-base tracking-[0.18em]', img: 'h-9 sm:h-10' },
    md: { mark: 'h-8 w-8', text: 'text-lg tracking-[0.2em]', img: 'h-12 sm:h-14' },
    lg: { mark: 'h-10 w-10', text: 'text-2xl tracking-[0.22em]', img: 'h-14 sm:h-16' },
  }[size];

  const primaryColor = tone === 'dark' ? '#FFFFFF' : '#080808';
  const textColor = tone === 'dark' ? 'text-white' : 'text-[#080808]';
  const taglineColor = tone === 'dark' ? 'text-[#A3A3A3]' : 'text-neutral-600';

  const activeLogoSrc = tone === 'dark' ? logoImageUrl : (logoLightImageUrl || logoImageUrl);

  if (activeLogoSrc) {
    return (
      <span className="inline-flex items-center shrink-0 select-none">
        <img
          src={activeLogoSrc}
          alt={logoAlt}
          className={`${sizeMap.img} w-auto object-contain shrink-0 block`}
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 shrink-0 select-none whitespace-nowrap">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeMap.mark} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          stroke={primaryColor}
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        <path
          d="M11 30V10H22.2C26.4 10 29 12.2 29 15.8C29 18.7 27.2 20.8 24.2 21.4L29.6 30H24.6L19.9 22H15.2V30H11ZM15.2 18.4H21.7C23.7 18.4 24.8 17.4 24.8 15.8C24.8 14.2 23.7 13.4 21.7 13.4H15.2V18.4Z"
          fill={primaryColor}
        />
        <rect x="11" y="32" width="18" height="2" fill="#E50914" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold ${sizeMap.text} ${textColor}`}>
          {name}
        </span>
        {showTagline && (
          <span className={`mt-1.5 text-[10px] font-medium tracking-[0.26em] ${taglineColor}`}>
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
