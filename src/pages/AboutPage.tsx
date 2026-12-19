import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#080808] text-white pt-20">
      {/* Page Hero */}
      <section className="py-20 sm:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.22em] text-[#E50914]">
              About Us
            </span>
            <h1 className="mt-4 font-display font-bold text-white text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.025em]">
              Focused on building a credible international export business.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-2xl">
              {siteConfig.about.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Warehouse visual banner */}
      <section className="bg-[#080808]">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 py-12">
          <div className="relative aspect-[16/7] w-full overflow-hidden bg-[#171717]">
            <SafeImage
              src={siteConfig.media.warehouse}
              alt="Clean modern international logistics and export distribution warehouse"
              className="h-full w-full object-cover"
              eager
            />
          </div>
        </div>
      </section>

      {/* Story + Motto */}
      <section className="bg-white text-[#080808] py-24 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.2em] text-neutral-500">
                Our Identity
              </span>
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#080808]">
                {siteConfig.brand.name}
                <span className="block text-[#E50914] mt-1">{siteConfig.brand.tagline}</span>
              </h2>
            </Reveal>
            <Reveal delayMs={80} className="lg:col-span-7 space-y-5 text-base sm:text-lg text-neutral-700 leading-relaxed">
              <p>{siteConfig.about.secondParagraph}</p>
              <p>
                Whether you are an importer evaluating a new sourcing relationship, a wholesaler
                expanding product options, or a distributor seeking structured communication, we aim
                to make every early conversation clear, respectful, and commercially practical.
              </p>
            </Reveal>
          </div>

          {/* Vision & Mission */}
          <div className="mt-20 pt-16 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <Reveal>
              <span className="font-mono text-xs tracking-[0.2em] text-[#E50914]">
                Our Vision
              </span>
              <h3 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-[#080808]">
                Enduring cross-border partnerships.
              </h3>
              <p className="mt-4 text-base text-neutral-600 leading-relaxed">
                {siteConfig.about.vision}
              </p>
            </Reveal>
            <Reveal delayMs={80}>
              <span className="font-mono text-xs tracking-[0.2em] text-[#E50914]">
                Our Mission
              </span>
              <h3 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-[#080808]">
                Quality-focused sourcing and clear execution.
              </h3>
              <p className="mt-4 text-base text-neutral-600 leading-relaxed">
                {siteConfig.about.mission}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Approach to Trade */}
      <section className="bg-[#0B0B0B] text-white py-24 sm:py-28 border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <Reveal className="max-w-2xl mb-14">
            <span className="font-mono text-xs tracking-[0.2em] text-[#A3A3A3]">
              Operating Approach
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl tracking-tight">
              How we approach international trade.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteConfig.about.approach.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 60} className="pt-6 border-t border-white/15">
                <span className="font-mono text-xs text-[#E50914] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display font-semibold text-xl text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#A3A3A3] leading-relaxed">{item.description}</p>
              </Reveal>
            ))}
          </div>

          {/* Core values */}
          <div className="mt-20 pt-16 border-t border-white/10">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl mb-10">Core values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {siteConfig.values.map((val) => (
                <div key={val.index} className="bg-[#141414] border border-white/10 p-7">
                  <span className="font-mono text-xs text-neutral-500 tabular-nums">
                    {val.index}
                  </span>
                  <h3 className="mt-2 font-display font-semibold text-lg text-white">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2.5 bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-semibold tracking-[0.12em] uppercase px-7 py-4 transition-colors cursor-pointer"
            >
              Connect With Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/process')}
              className="inline-flex items-center gap-2.5 border border-white/25 hover:border-white text-white text-xs font-semibold tracking-[0.12em] uppercase px-7 py-4 transition-colors cursor-pointer"
            >
              Review Export Process
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
