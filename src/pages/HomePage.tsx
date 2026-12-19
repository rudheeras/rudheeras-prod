import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Globe2,
  Handshake,
  Layers,
  ShieldCheck,
  Ship,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { GlobalRouteMap } from '../components/GlobalRouteMap';
import { ProductVisual } from '../components/ProductVisual';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import type { ProductItem } from '../types/domain';

interface HomePageProps {
  products: ProductItem[];
  onNavigate: (path: string) => void;
  onInquire: (productName?: string) => void;
}

const CAPABILITY_ICONS = [Globe2, Layers, Handshake, ShieldCheck, Ship, Compass];

export function HomePage({ products, onNavigate, onInquire }: HomePageProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 700));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const showcaseProducts = products.slice(0, 4);

  return (
    <div className="bg-[#080808] text-white">
      {/* A. HERO SECTION */}
      <section className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden flex items-end">
        {/* Background photography with subtle parallax & drift */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${scrollY * 0.16}px, 0)` }}
        >
          <SafeImage
            src={siteConfig.media.heroPort}
            alt="International deep-water container port at twilight with gantry cranes and cargo vessels"
            className="h-full w-full object-cover object-center animate-hero-drift"
            eager
          />
        </div>

        {/* Contrast scrim for WCAG AA legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/68 to-[#080808]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/88 via-[#080808]/45 to-transparent"
          aria-hidden="true"
        />

        {/* Subtle animated international route line overlay */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          aria-hidden="true"
        >
          <path
            d="M 780 620 Q 1060 280 1460 320"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <path
            d="M 780 620 Q 1060 280 1460 320"
            fill="none"
            stroke="#E50914"
            strokeWidth="1.5"
            className="animate-route-dash"
          />
          <path
            d="M 620 760 Q 1020 460 1480 510"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <path
            d="M 620 760 Q 1020 460 1480 510"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            className="animate-route-dash-slow"
          />
        </svg>

        <div className="relative z-10 w-full mx-auto max-w-[1400px] px-6 sm:px-8 pt-36 pb-20 sm:pb-24">
          <div className="max-w-5xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-[#E50914]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.26em] text-neutral-300">
                {siteConfig.brand.name} · {siteConfig.brand.tagline}
              </span>
            </div>

            <h1 className="font-display font-bold text-white text-[clamp(2.25rem,4.3vw,3.95rem)] leading-[1.06] tracking-[-0.025em]">
              Connecting businesses.
              <br />
              Expanding global horizons.
            </h1>

            <p className="mt-7 text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl">
              At RUDHEERAS, we are building opportunities through international trade, connecting
              businesses with global markets through a commitment to quality, reliability and
              professional partnerships.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2.5 bg-[#E50914] hover:bg-[#c80812] text-white text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase px-7 py-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Our Business
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2.5 border border-white/35 hover:border-white bg-[#080808]/45 hover:bg-white/10 text-white text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase px-7 py-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                Let&apos;s Connect
              </button>
            </div>
          </div>

          <div className="mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-neutral-300">
            <span>International Export &amp; Trading Business</span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-neutral-400">
              <span>Quality-Focused Sourcing</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>Structured Documentation</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>Partnership-First</span>
            </div>
          </div>
        </div>
      </section>

      {/* B. INTRODUCTION SECTION (High-contrast light editorial split) */}
      <section className="bg-white text-[#080808] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] lg:min-h-[460px] overflow-hidden bg-[#171717]">
                <SafeImage
                  src={siteConfig.media.introShip}
                  alt="Modern container cargo ship sailing across calm deep ocean waters"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
              <span className="font-mono text-xs tracking-[0.2em] text-neutral-500">
                About Rudheeras
              </span>
              <h2 className="mt-4 font-display font-bold text-[#080808] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em]">
                Trade without borders.
              </h2>
              <div className="mt-6 h-px w-12 bg-[#E50914]" aria-hidden="true" />
              <p className="mt-6 text-base sm:text-lg text-neutral-700 leading-relaxed max-w-xl">
                RUDHEERAS is an emerging export business driven by ambition, opportunity and a
                vision to connect markets across borders. We aim to create meaningful international
                business relationships through quality-focused sourcing, dependable trade practices
                and professional service.
              </p>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl">
                Every inquiry is approached with care — grounded in clear communication, honest
                representation of our capabilities, and structured coordination from initial
                requirement through dispatch.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#080808] hover:text-[#E50914] transition-colors cursor-pointer"
                >
                  <span>Read our story and vision</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* C. OUR BUSINESS / WHAT WE DO (Asymmetric Bento Grid on Obsidian) */}
      <section className="bg-[#080808] text-white py-24 sm:py-32 border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14 border-b border-white/10">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-[#A3A3A3]">
                Our Business
              </span>
              <h2 className="mt-3 font-display font-bold text-white text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em]">
                Built for global trade.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#A3A3A3] max-w-md leading-relaxed">
              Our operating structure focuses on core export fundamentals — designed to remain
              flexible and transparent as buyer mandates evolve.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteConfig.capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <Reveal
                  key={cap.index}
                  delayMs={idx * 50}
                  className={cap.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1'}
                >
                  <div className="group h-full bg-[#111111] hover:bg-[#171717] border border-white/10 hover:border-white/20 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200">
                    <div>
                      <div className="flex items-center justify-between mb-10">
                        <Icon
                          className="h-5 w-5 stroke-[1.5] text-neutral-300 group-hover:text-[#E50914] transition-colors"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs text-neutral-500 tabular-nums">
                          {cap.index}
                        </span>
                      </div>
                      <h3 className="font-display font-semibold text-xl text-white tracking-tight">
                        {cap.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#A3A3A3] leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. OUR PRODUCTS (Clean Light Editorial Showcase) */}
      <section className="bg-[#F5F5F4] text-[#080808] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-neutral-300">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-neutral-500">
                Editable Catalog Structure
              </span>
              <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em]">
                Our export portfolio.
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-xs text-neutral-600 max-w-xs">
                Placeholder categories displayed below until confirmed product lines are added in
                the Portfolio Manager.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="inline-flex items-center gap-2 border border-[#080808] hover:bg-[#080808] hover:text-white text-[#080808] text-xs font-semibold tracking-[0.12em] uppercase px-5 py-3 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                View Full Catalog
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {showcaseProducts.map((product, idx) => (
              <Reveal key={product.id} delayMs={idx * 60}>
                <article className="group h-full bg-white border border-neutral-200 flex flex-col justify-between transition-colors hover:border-neutral-400">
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
                    <div className="p-6">
                      <p className="text-xs text-neutral-500">
                        {product.category}
                        {product.isPlaceholder ? ' · Template' : ''}
                      </p>
                      <h3 className="mt-2 font-display font-semibold text-lg text-[#080808] leading-snug">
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
                      </h3>
                      <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed line-clamp-3">
                        {product.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-neutral-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/products/${product.slug}`)}
                      className="text-xs font-medium text-neutral-700 hover:text-[#080808] transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onInquire(product.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E50914] hover:text-[#b40710] transition-colors cursor-pointer"
                    >
                      Inquire
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. WHY CHOOSE RUDHEERAS */}
      <section className="bg-[#0B0B0B] text-white py-24 sm:py-32 border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#E50914]">
                Our Principles
              </span>
              <h2 className="mt-4 font-display font-bold text-white text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.02em]">
                Why partner with Rudheeras?
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                As a growing export company, our credibility rests on disciplined habits, clear
                expectations, and earning partner confidence with every interaction.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/why-rudheeras')}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E50914] transition-colors cursor-pointer"
              >
                Explore our approach
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </Reveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {siteConfig.values.map((val, idx) => (
                <Reveal
                  key={val.index}
                  delayMs={idx * 45}
                  className="pt-6 border-t border-white/15"
                >
                  <span className="font-mono text-xs text-[#E50914] tabular-nums">{val.index}</span>
                  <h3 className="mt-2.5 font-display font-semibold text-lg text-white">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">{val.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. GLOBAL REACH SECTION */}
      <section className="bg-[#080808] text-white py-24 sm:py-32 border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-[#A3A3A3]">
                Global Outlook
              </span>
              <h2 className="mt-3 font-display font-bold text-white text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em]">
                One vision. Global opportunities.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#A3A3A3] max-w-lg leading-relaxed">
              We welcome trade inquiries from importers, wholesalers, and distributors across
              international markets. Every potential corridor starts with a focused conversation.
            </p>
          </Reveal>

          <Reveal>
            <GlobalRouteMap />
          </Reveal>
        </div>
      </section>

      {/* G. OUR PROCESS (Horizontal Desktop / Vertical Mobile Timeline) */}
      <section className="bg-white text-[#080808] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-neutral-200">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-neutral-500">
                Export Process
              </span>
              <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em]">
                From opportunity to delivery.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/process')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#080808] hover:text-[#E50914] transition-colors cursor-pointer whitespace-nowrap"
            >
              See full workflow details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Reveal>

          <div className="mt-14 relative">
            {/* Horizontal connecting line on desktop */}
            <div
              className="hidden lg:block absolute top-[22px] left-0 right-0 h-px bg-neutral-300"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
              {siteConfig.processSteps.map((step, idx) => (
                <Reveal key={step.step} delayMs={idx * 70} className="relative pl-12 lg:pl-0">
                  {/* Vertical connecting line on mobile */}
                  {idx < siteConfig.processSteps.length - 1 && (
                    <div
                      className="lg:hidden absolute left-[17px] top-11 bottom-[-28px] w-px bg-neutral-300"
                      aria-hidden="true"
                    />
                  )}
                  <div className="lg:relative inline-flex items-center justify-center absolute left-0 top-0 h-9 w-9 lg:h-11 lg:w-11 bg-[#080808] text-white font-mono text-xs font-medium tabular-nums">
                    {step.step}
                  </div>
                  <h3 className="lg:mt-7 font-display font-semibold text-xl text-[#080808]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{step.summary}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. CALL TO ACTION */}
      <section className="relative overflow-hidden bg-[#080808] text-white py-28 sm:py-36 border-t border-white/10">
        <div
          className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-[#E50914]/12 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1100px] px-6 sm:px-8 text-center">
          <Reveal>
            <span className="font-mono text-xs tracking-[0.24em] text-[#E50914]">
              Start A Conversation
            </span>
            <h2 className="mt-5 font-display font-bold text-white text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.025em] max-w-3xl mx-auto">
              Let&apos;s build global opportunities together.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#A3A3A3] max-w-xl mx-auto leading-relaxed">
              Looking for a dependable export business partner? Let&apos;s start a conversation and
              explore new possibilities.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2.5 bg-[#E50914] hover:bg-[#c80812] text-white text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase px-8 py-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                Start A Business Inquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
