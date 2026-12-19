import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface WhyRudheerasPageProps {
  onNavigate: (path: string) => void;
}

export function WhyRudheerasPage({ onNavigate }: WhyRudheerasPageProps) {
  return (
    <div className="bg-[#080808] text-white pt-20">
      <section className="py-20 sm:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs tracking-[0.22em] text-[#E50914]">
                Why Rudheeras
              </span>
              <h1 className="mt-4 font-display font-bold text-white text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.025em]">
                Built on trust, discipline, and transparent trade standards.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-2xl">
                International buyers deserve partners who communicate clearly and stand behind their
                commitments. We do not inflate credentials or list unverified awards — we focus on
                getting the fundamentals right for every trade relationship.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#171717] border border-white/10">
                <SafeImage
                  src={siteConfig.media.introShip}
                  alt="International cargo vessel representing disciplined global export vision"
                  className="h-full w-full object-cover"
                  eager
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-24 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {siteConfig.values.map((val, idx) => (
              <Reveal key={val.index} delayMs={idx * 50} className="pt-7 border-t border-white/15">
                <span className="font-mono text-xs text-[#E50914] tabular-nums">{val.index}</span>
                <h2 className="mt-3 font-display font-semibold text-xl text-white">
                  {val.title}
                </h2>
                <p className="mt-3 text-sm text-[#A3A3A3] leading-relaxed">{val.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-[#080808] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-neutral-500">
              Our Commitment
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl tracking-tight">
              Start a direct conversation with RUDHEERAS.
            </h2>
            <p className="mt-3 text-base text-neutral-600 max-w-2xl">
              Reach out to discuss potential product sourcing, long-term supply partnerships, or
              upcoming international procurement requirements.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2.5 bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-semibold tracking-[0.12em] uppercase px-7 py-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Start A Business Inquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
