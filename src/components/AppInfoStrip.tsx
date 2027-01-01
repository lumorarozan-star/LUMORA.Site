import {useState} from 'react';
import {Check, Copy, ShieldCheck} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {
  formatApkSize,
  formatExactBytes,
  formatReleaseDate,
  type ReleaseLoadState,
} from '../lib/release';

interface AppInfoStripProps {
  releaseState: ReleaseLoadState;
}

export function AppInfoStrip({releaseState}: AppInfoStripProps) {
  const [copied, setCopied] = useState(false);

  const release = releaseState.status === 'ready' ? releaseState.release : null;

  const infoItems = [
    {label: 'App name', value: SITE_CONFIG.appName},
    {label: 'Version', value: release ? release.version : '—'},
    {label: 'Build', value: release ? release.build : '—'},
    {label: 'Platform', value: 'Android'},
    {label: 'File format', value: 'APK'},
    {
      label: 'APK size',
      value: release ? formatApkSize(release.sizeBytes) : '—',
      detail: release ? formatExactBytes(release.sizeBytes) : undefined,
    },
    {
      label: 'Last updated',
      value: release ? formatReleaseDate(release.publishedAt) : '—',
    },
  ];

  const handleCopySha = async () => {
    if (!release?.sha256) return;
    try {
      await navigator.clipboard.writeText(release.sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts.
    }
  };

  return (
    <section
      id="app-info"
      aria-labelledby="app-info-heading"
      className="border-b border-white/[0.06] bg-[#0B0E14]/55"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="app-info-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[#F5F2EB] sm:text-3xl"
            >
              Release Information
            </h2>
            <p className="mt-1 text-sm text-[#A2A9B8]">
              Verified package specifications for the current Android release.
            </p>
          </div>
          <p className="text-xs text-[#6E7687]">
            Direct release APK · Optimized for Android devices
          </p>
        </div>

        {/* Clean hairline-divided spec grid (no pill clutter, zero download count) */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/[0.07] pt-6 sm:grid-cols-4 lg:grid-cols-7 lg:gap-x-4">
          {infoItems.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="text-xs text-[#6E7687]">{item.label}</dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#F5F2EB] tabular-nums">
                {item.value}
              </dd>
              {item.detail && (
                <dd className="mt-0.5 text-[11px] text-[#6E7687] tabular-nums truncate">
                  {item.detail}
                </dd>
              )}
            </div>
          ))}
        </dl>

        {/* Integrity checksum and honest security transparency note */}
        {release?.sha256 && (
          <div className="mt-8 border-t border-white/[0.07] pt-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-2.5 min-w-0">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B272]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#D5DAE4]">
                    SHA-256 checksum ({release.assetName})
                  </p>
                  <p className="mt-1 break-all font-mono text-[11px] leading-relaxed text-[#A2A9B8] select-all">
                    {release.sha256}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopySha}
                className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-lg border border-white/[0.1] px-4 py-2 text-xs font-medium text-[#D5DAE4] transition-all duration-200 hover:border-[#D4B272]/45 hover:bg-white/[0.03] hover:text-[#F5F2EB] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D4B272]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy checksum</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 max-w-3xl text-xs leading-relaxed text-[#6E7687]">
              This download links directly to the official release APK over HTTPS and never uses
              debug builds or deceptive redirects. Because APK files downloaded outside Google Play
              are sideloaded, Chrome, Android, or Google Play Protect may display standard security
              notices; this website does not attempt to bypass or suppress those warnings. You can
              verify the file by matching its SHA-256 checksum above.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
