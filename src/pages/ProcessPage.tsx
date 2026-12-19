import { ArrowRight, Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';

interface ProcessPageProps {
  onNavigate: (path: string) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  return (
    <div className="bg-[#080808] text-white pt-20">
      <section className="py-20 sm:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.22em] text-[#E50914]">
              Export Process
            </span>
            <h1 className="mt-4 font-display font-bold text-white text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.025em]">
              From opportunity to delivery.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-2xl">
              Our four-step workflow keeps every international trade conversation structured,
              documented, and transparent. This framework can be tailored to match your specific
              product category and destination requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white text-[#080808] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 divide-y divide-neutral-200">
          {siteConfig.processSteps.map((step, idx) => (
            <Reveal
              key={step.step}
              delayMs={idx * 50}
              className="py-12 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-2">
                <span className="inline-flex items-center justify-center h-12 w-12 bg-[#080808] text-white font-mono text-sm font-medium tabular-nums">
                  {step.step}
                </span>
              </div>
              <div className="lg:col-span-5">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#080808] tracking-tight">
                  {step.title}
                </h2>
                <p className="mt-4 text-base text-neutral-600 leading-relaxed">{step.summary}</p>
              </div>
              <div className="lg:col-span-5 bg-[#F5F5F4] border border-neutral-200 p-6 sm:p-8">
                <p className="text-xs font-mono tracking-[0.14em] text-neutral-500 mb-4">
                  Key Focus Areas
                </p>
                <ul className="space-y-3">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3 text-sm text-neutral-800">
                      <Check
                        className="h-4 w-4 text-[#E50914] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#0B0B0B] text-white py-20 sm:py-24 border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              Ready to initiate step 01?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A3A3A3] max-w-xl">
              Share your target product specifications, destination country, and estimated timeline
              through our inquiry form.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2.5 bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-semibold tracking-[0.12em] uppercase px-7 py-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Submit Requirements
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
