import {useState} from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  Loader2,
  RefreshCw,
  Share2,
} from 'lucide-react';
import heroBackdropUrl from '../assets/images/lumora_hero_backdrop_1798792983360.jpg';
import {SITE_CONFIG} from '../config/siteConfig';
import {
  formatApkSize,
  formatReleaseDate,
  type ReleaseLoadState,
} from '../lib/release';
import {shareLumoraApp, type ShareOutcome} from '../lib/share';
import {LumoraLogo} from './LumoraLogo';

interface HeroSectionProps {
  releaseState: ReleaseLoadState;
  downloadStarted: boolean;
  onDownload: () => void;
  onRetry: () => void;
}

export function HeroSection({
  releaseState,
  downloadStarted,
  onDownload,
  onRetry,
}: HeroSectionProps) {
  const [installHelpOpen, setInstallHelpOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<ShareOutcome | null>(null);

  const isLoading = releaseState.status === 'loading';
  const isReady = releaseState.status === 'ready';
  const isUnavailable = releaseState.status === 'unavailable';
  const release = isReady ? releaseState.release : null;

  const handleShare = async () => {
    const outcome = await shareLumoraApp();
    if (outcome === 'cancelled') return;
    setShareFeedback(outcome);
    window.setTimeout(() => {
      setShareFeedback((prev) => (prev === outcome ? null : prev));
    }, 3200);
  };

  return (
    <section
      id="overview"
      className="relative flex min-h-[calc(100dvh-3.5rem)] items-center overflow-hidden border-b border-white/[0.06]"
    >
      {/* Subtle architectural dark-library backdrop with strong contrast scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={heroBackdropUrl}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-right opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080B]/70 via-[#07080B]/88 to-[#07080B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080B] via-[#07080B]/86 to-[#07080B]/38" />
        {/* Restrained warm champagne ambient glow */}
        <div className="absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-[#D4B272]/[0.07] blur-[90px] lg:left-auto lg:right-[14%] lg:top-1/2 lg:h-80 lg:w-80 lg:translate-x-0 lg:-translate-y-1/2" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4B272]/28 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Primary Identity & Download Action Column */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            {/* Quiet unboxed official website kicker */}
            <p className="lumora-enter mb-6 flex items-center gap-2.5 text-[11px] font-medium tracking-[0.26em] text-[#D4B272] uppercase sm:text-xs">
              <span>{SITE_CONFIG.officialLabel}</span>
              <span aria-hidden="true" className="text-[#D4B272]/45">
                ·
              </span>
              <span className="text-[#A2A9B8]">Android</span>
            </p>

            {/* Mobile-first prominent app icon */}
            <div className="lumora-enter relative mb-7 lg:hidden">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[36px] bg-[#D4B272]/[0.09] blur-2xl"
                aria-hidden="true"
              />
              <LumoraLogo
                size="lg"
                className="relative h-28 w-28 rounded-[30px] border-[#D4B272]/30 sm:h-32 sm:w-32 sm:rounded-[32px]"
              />
            </div>

            <h1 className="lumora-enter font-display text-[clamp(3.35rem,11vw,5.5rem)] font-semibold leading-[0.95] tracking-[0.08em] text-[#F5F2EB] text-balance">
              {SITE_CONFIG.appName}
            </h1>

            <p className="lumora-enter lumora-enter-delay-1 mt-4 font-display text-[clamp(1.45rem,3.4vw,2.15rem)] font-medium leading-snug tracking-[0.02em] text-[#E7CCA0] text-balance">
              {SITE_CONFIG.tagline}
            </p>

            <p className="lumora-enter lumora-enter-delay-1 mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[#A2A9B8] sm:max-w-lg sm:text-base">
              {SITE_CONFIG.shortDescription}
            </p>

            {/* Dominant Primary Download Area */}
            <div className="lumora-enter lumora-enter-delay-2 mt-9 w-full max-w-sm sm:max-w-md lg:mx-0">
              {isReady && release && (
                <div className="flex flex-col items-center gap-3 lg:items-start">
                  <button
                    type="button"
                    onClick={onDownload}
                    className="btn-champagne group flex min-h-[58px] w-full items-center justify-center gap-3 rounded-xl px-8 py-4 text-[15px] font-bold tracking-[0.06em] uppercase text-[#07080B] transition-transform duration-200 active:scale-[0.98] cursor-pointer sm:w-[310px]"
                  >
                    <Download
                      className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">Download APK</span>
                  </button>

                  {/* Prominent Share This App button immediately below Download APK */}
                  <button
                    type="button"
                    onClick={handleShare}
                    className="group flex min-h-[58px] w-full flex-col items-center justify-center rounded-xl border border-[#D4B272]/45 bg-[#0E131E]/85 px-7 py-3 text-center transition-all duration-200 hover:border-[#D4B272]/80 hover:bg-[#141A28] active:scale-[0.98] cursor-pointer sm:w-[310px]"
                  >
                    <span className="inline-flex items-center gap-2.5 text-[14px] font-bold tracking-[0.07em] uppercase text-[#E7CCA0] transition-colors duration-200 group-hover:text-[#F5F2EB]">
                      {shareFeedback === 'copied' ? (
                        <Check className="h-4 w-4 shrink-0 text-[#D4B272]" aria-hidden="true" />
                      ) : (
                        <Share2
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span className="whitespace-nowrap">
                        {shareFeedback === 'copied' ? 'Link Copied' : 'Share This App'}
                      </span>
                    </span>
                    <span className="mt-0.5 text-[11px] font-normal text-[#A2A9B8]">
                      Share LUMORA with your friends and family.
                    </span>
                  </button>

                  {shareFeedback === 'copied' && (
                    <p
                      className="flex items-center gap-2 text-xs text-[#E7CCA0]"
                      role="status"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Official website link copied — paste it anywhere to share.</span>
                    </p>
                  )}

                  {shareFeedback === 'shared' && (
                    <p
                      className="flex items-center gap-2 text-xs text-[#E7CCA0]"
                      role="status"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Thanks for sharing LUMORA.</span>
                    </p>
                  )}

                  {shareFeedback === 'error' && (
                    <p
                      className="text-xs text-[#F5B4A1]"
                      role="alert"
                    >
                      Could not copy the link automatically. Please copy the page URL from your
                      browser address bar.
                    </p>
                  )}

                  {/* Clean unboxed single-line release specs beneath buttons — zero download count */}
                  <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#A2A9B8] tabular-nums lg:justify-start">
                    <span>Version {release.version}</span>
                    <span aria-hidden="true" className="text-[#6E7687]">
                      ·
                    </span>
                    <span>Build {release.build}</span>
                    <span aria-hidden="true" className="text-[#6E7687]">
                      ·
                    </span>
                    <span>{formatApkSize(release.sizeBytes)}</span>
                    {release.publishedAt && (
                      <>
                        <span aria-hidden="true" className="text-[#6E7687]">
                          ·
                        </span>
                        <span>{formatReleaseDate(release.publishedAt)}</span>
                      </>
                    )}
                  </p>
                </div>
              )}

              {isLoading && (
                <div
                  className="flex min-h-[58px] w-full items-center justify-center gap-3 rounded-xl border border-white/[0.1] bg-[#0E131E] px-8 py-4 text-sm font-medium text-[#A2A9B8] sm:w-[310px] lg:justify-start"
                  role="status"
                >
                  <Loader2 className="h-4 w-4 animate-spin text-[#D4B272]" aria-hidden="true" />
                  <span>Preparing latest APK release…</span>
                </div>
              )}

              {isUnavailable && (
                <div className="space-y-3">
                  <div
                    className="rounded-xl border border-[#D4B272]/25 bg-[#0E131E]/90 p-5 text-left"
                    role="alert"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#D4B272]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#F5F2EB]">
                          Download temporarily unavailable
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#A2A9B8]">
                          {releaseState.reason}
                        </p>
                        <button
                          type="button"
                          onClick={onRetry}
                          className="mt-3.5 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4B272]/40 px-4 py-2 text-xs font-medium text-[#E7CCA0] transition-all duration-200 hover:bg-[#D4B272]/10 active:scale-[0.98] cursor-pointer"
                        >
                          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Try again</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Allow sharing even when release check is temporarily offline */}
                  <button
                    type="button"
                    onClick={handleShare}
                    className="group flex min-h-[56px] w-full flex-col items-center justify-center rounded-xl border border-[#D4B272]/40 bg-[#0E131E]/85 px-7 py-3 text-center transition-all duration-200 hover:border-[#D4B272]/75 hover:bg-[#141A28] active:scale-[0.98] cursor-pointer sm:w-[310px]"
                  >
                    <span className="inline-flex items-center gap-2.5 text-[14px] font-bold tracking-[0.07em] uppercase text-[#E7CCA0]">
                      {shareFeedback === 'copied' ? (
                        <Check className="h-4 w-4 shrink-0 text-[#D4B272]" aria-hidden="true" />
                      ) : (
                        <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{shareFeedback === 'copied' ? 'Link Copied' : 'Share This App'}</span>
                    </span>
                    <span className="mt-0.5 text-[11px] font-normal text-[#A2A9B8]">
                      Share LUMORA with your friends and family.
                    </span>
                  </button>

                  {shareFeedback === 'copied' && (
                    <p className="flex items-center gap-2 text-xs text-[#E7CCA0]" role="status">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Official website link copied — paste it anywhere to share.</span>
                    </p>
                  )}

                  {shareFeedback === 'shared' && (
                    <p className="flex items-center gap-2 text-xs text-[#E7CCA0]" role="status">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Thanks for sharing LUMORA.</span>
                    </p>
                  )}

                  {shareFeedback === 'error' && (
                    <p className="text-xs text-[#F5B4A1]" role="alert">
                      Could not copy the link automatically. Please copy the page URL from your
                      browser address bar.
                    </p>
                  )}
                </div>
              )}

              {/* Subtle confirmation feedback once download starts */}
              {downloadStarted && isReady && release && (
                <div
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#D4B272]/20 bg-[#D4B272]/[0.05] px-3.5 py-2.5 text-left text-xs leading-relaxed text-[#E7CCA0]"
                  role="status"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Starting direct download of{' '}
                    <span className="font-mono text-[#F5F2EB]">{release.assetName}</span>. Confirm
                    if your browser shows a standard APK download prompt.
                  </span>
                </div>
              )}

              {/* Compact Android install guidance disclosure */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setInstallHelpOpen((prev) => !prev)}
                  aria-expanded={installHelpOpen}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#A2A9B8] transition-colors duration-200 hover:text-[#F5F2EB] active:opacity-80 cursor-pointer"
                >
                  <span>How to install on Android</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      installHelpOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {installHelpOpen && (
                  <ol className="mt-2 space-y-2.5 border-t border-white/[0.08] pt-3.5 text-left text-xs leading-relaxed text-[#A2A9B8]">
                    <li>
                      <span className="mr-2 font-mono text-[#D4B272]">1.</span>
                      Tap <span className="text-[#F5F2EB]">Download APK</span> to save the official
                      Android package directly to your phone.
                    </li>
                    <li>
                      <span className="mr-2 font-mono text-[#D4B272]">2.</span>
                      Open the downloaded APK from your browser downloads or notification shade.
                    </li>
                    <li>
                      <span className="mr-2 font-mono text-[#D4B272]">3.</span>
                      Allow installs from your browser under{' '}
                      <span className="text-[#F5F2EB]">Install unknown apps</span>, then tap{' '}
                      <span className="text-[#F5F2EB]">Install</span>.
                    </li>
                  </ol>
                )}
              </div>
            </div>

            <p className="lumora-enter lumora-enter-delay-2 mt-9 text-xs text-[#6E7687]">
              {SITE_CONFIG.developerCredit}
            </p>
          </div>

          {/* Desktop Emblem Presentation Panel */}
          <div className="lumora-enter lumora-enter-delay-1 hidden lg:col-span-5 lg:flex lg:flex-col lg:items-center lg:justify-center">
            <div className="group relative flex w-full max-w-[380px] flex-col items-center rounded-[32px] border border-white/[0.08] bg-[#0B0E14]/82 px-12 py-14 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
              <div
                className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#D4B272]/50 to-transparent"
                aria-hidden="true"
              />
              <div className="relative">
                <div
                  className="pointer-events-none absolute -inset-5 rounded-[44px] bg-[#D4B272]/[0.07] blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-75"
                  aria-hidden="true"
                />
                <LumoraLogo
                  size="lg"
                  className="relative h-40 w-40 rounded-[38px] border-[#D4B272]/30"
                />
              </div>
              <p className="mt-9 font-display text-2xl font-semibold tracking-[0.16em] text-[#F5F2EB]">
                {SITE_CONFIG.appName}
              </p>
              <p className="mt-2 text-xs tracking-wide text-[#A2A9B8]">
                Direct Android Package · No account required
              </p>
              {isReady && release && (
                <div className="mt-7 flex w-full items-center justify-between gap-6 border-t border-white/[0.08] pt-5 text-xs tabular-nums">
                  <div>
                    <span className="block text-[#6E7687]">Release</span>
                    <span className="mt-1 block font-semibold text-[#F5F2EB]">
                      v{release.version} ({release.build})
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[#6E7687]">Package</span>
                    <span className="mt-1 block font-semibold text-[#F5F2EB]">
                      {formatApkSize(release.sizeBytes)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
