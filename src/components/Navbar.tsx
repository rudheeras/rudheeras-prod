import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { PageRoute } from '../types/domain';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (path: string) => void;
}

const NAV_LINKS: Array<{ label: string; href: string; match: PageRoute[] }> = [
  { label: 'Home', href: '/', match: ['home'] },
  { label: 'About Us', href: '/about', match: ['about'] },
  { label: 'Our Products', href: '/products', match: ['products', 'product-detail'] },
  { label: 'Export Process', href: '/process', match: ['process'] },
  { label: 'Why Rudheeras', href: '/why-rudheeras', match: ['why'] },
  { label: 'Contact Us', href: '/contact', match: ['contact'] },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHeroRoute = currentRoute === 'home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const solidBar = !isHeroRoute || scrolled || mobileOpen;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        solidBar
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#080808]/80 via-[#080808]/35 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="shrink-0 focus-visible:outline-[#E50914]"
          aria-label="RUDHEERAS Home"
        >
          <BrandLogo tone="dark" size="sm" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active = link.match.includes(currentRoute);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-white' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#E50914] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="inline-flex items-center justify-center bg-[#E50914] hover:bg-[#c80812] text-white text-[12px] font-semibold tracking-[0.12em] uppercase px-5 py-2.5 whitespace-nowrap shrink-0 transition-colors"
          >
            Get In Touch
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 text-white border border-white/15 hover:border-white/40 transition-colors"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden bg-[#080808] border-t border-white/10 px-6 py-6 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = link.match.includes(currentRoute);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`py-3.5 text-base font-medium border-b border-white/10 transition-colors ${
                  active ? 'text-[#E50914]' : 'text-neutral-200 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="mt-5 inline-flex items-center justify-center bg-[#E50914] hover:bg-[#c80812] text-white text-sm font-semibold tracking-[0.12em] uppercase px-6 py-3.5 transition-colors"
          >
            Get In Touch
          </a>
        </nav>
      )}
    </header>
  );
}
