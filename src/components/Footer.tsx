import { siteConfig } from '../config/siteConfig';
import { formatWhatsAppUrl, getCategories, isSafeExternalHref } from '../lib/validation';
import { BrandLogo } from './BrandLogo';
import type { ProductItem } from '../types/domain';

interface FooterProps {
  products: ProductItem[];
  onNavigate: (path: string) => void;
}

export function Footer({ products, onNavigate }: FooterProps) {
  const categories = getCategories(products);
  const year = new Date().getFullYear();
  const whatsAppUrl = formatWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello ${siteConfig.brand.name}, I would like to discuss an international trade inquiry.`
  );
  const activeSocials = siteConfig.social.filter(
    (item) => item.href && isSafeExternalHref(item.href)
  );

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 text-[#A3A3A3]">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/10">
          {/* Brand overview */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              aria-label="RUDHEERAS Home"
              className="inline-block"
            >
              <BrandLogo tone="dark" size="md" showTagline />
            </a>
            <p className="text-sm leading-relaxed text-[#A3A3A3] max-w-sm">
              {siteConfig.brand.shortIntro}
            </p>
            {activeSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs">
                {activeSocials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Our Products', href: '/products' },
                { label: 'Export Process', href: '/process' },
                { label: 'Why Rudheeras', href: '/why-rudheeras' },
                { label: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLink(e, link.href)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Portfolio Categories</h3>
            <ul className="space-y-2.5 text-sm">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat}>
                  <a
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    onClick={(e) => handleLink(e, `/products?category=${encodeURIComponent(cat)}`)}
                    className="hover:text-white transition-colors"
                  >
                    {cat}
                  </a>
                </li>
              ))}
              {categories.length === 0 && (
                <li className="text-neutral-500">Categories will appear here once added.</li>
              )}
            </ul>
          </div>

          {/* Contact placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Contact Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-neutral-500 mb-0.5">Email</p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-neutral-200 hover:text-white transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
                {siteConfig.contact.contactDesignation && (
                  <p className="text-xs text-neutral-400 mt-0.5">
                    {siteConfig.contact.contactDesignation}
                  </p>
                )}
                {siteConfig.contact.emailIsPlaceholder && (
                  <span className="block text-[11px] text-neutral-500 mt-0.5">Placeholder</span>
                )}
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-0.5">Phone / WhatsApp</p>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-neutral-200 hover:text-white transition-colors tabular-nums"
                >
                  {siteConfig.contact.phone}
                </a>
                {whatsAppUrl && (
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xs text-neutral-400 hover:text-[#E50914] transition-colors mt-1"
                  >
                    Chat on WhatsApp
                  </a>
                )}
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-0.5">Business Address</p>
                <p className="text-neutral-200 leading-snug">
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display font-semibold tracking-[0.16em] text-neutral-300">
              {siteConfig.brand.name} — {siteConfig.brand.tagline}
            </span>
            <span aria-hidden="true">·</span>
            <span>&copy; {year} {siteConfig.brand.legalName}. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="/manage"
              onClick={(e) => handleLink(e, '/manage')}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Portfolio Manager
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
