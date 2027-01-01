import {Download} from 'lucide-react';
import {LUMORA_FEATURES} from '../config/siteConfig';

interface FeaturesSectionProps {
  canDownload: boolean;
  onDownloadClick: () => void;
}

export function FeaturesSection({canDownload, onDownloadClick}: FeaturesSectionProps) {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-b border-white/[0.06] bg-[#07080B] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky editorial intro column on desktop */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2
                id="features-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#F5F2EB] sm:text-4xl text-balance"
              >
                Designed for Quiet Reading
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#A2A9B8]">
                Every essential capability of LUMORA focuses on making your digital library calm,
                readable, and effortless to return to on Android.
              </p>

              {canDownload && (
                <button
                  type="button"
                  onClick={onDownloadClick}
                  className="btn-champagne mt-8 inline-flex min-h-[50px] items-center gap-2.5 rounded-xl px-7 py-3 text-sm font-bold tracking-[0.05em] uppercase text-[#07080B] transition-transform duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download APK</span>
                </button>
              )}
            </div>
          </div>

          {/* Numbered editorial feature index — strictly the 7 real LUMORA features */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {LUMORA_FEATURES.map((feature) => (
                <li
                  key={feature.number}
                  className="group grid grid-cols-[2.5rem_1fr] gap-4 py-6 transition-colors duration-200 hover:bg-white/[0.018] sm:grid-cols-[3.5rem_1fr] sm:gap-6 sm:px-3 sm:py-7"
                >
                  <span className="font-mono text-xs pt-1 text-[#D4B272] tabular-nums transition-transform duration-200 group-hover:translate-x-0.5">
                    {feature.number}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#F5F2EB] transition-colors duration-200 group-hover:text-[#E7CCA0] sm:text-[17px]">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A2A9B8]">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
