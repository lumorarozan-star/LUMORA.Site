/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useState} from 'react';
import {AppInfoStrip} from './components/AppInfoStrip';
import {FeaturesSection} from './components/FeaturesSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {PrivacySection} from './components/PrivacySection';
import {recordDownloadRequest} from './lib/analytics';
import {
  fetchLatestLumoraRelease,
  triggerDirectApkDownload,
  type ReleaseLoadState,
} from './lib/release';

export default function App() {
  const [releaseState, setReleaseState] = useState<ReleaseLoadState>({status: 'loading'});
  const [downloadStarted, setDownloadStarted] = useState(false);

  const loadRelease = useCallback((signal?: AbortSignal) => {
    setReleaseState({status: 'loading'});
    fetchLatestLumoraRelease(signal)
      .then((result) => {
        if (!signal?.aborted) {
          setReleaseState(result);
        }
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (!signal?.aborted) {
          setReleaseState({
            status: 'unavailable',
            reason:
              'Unable to verify the latest APK release right now. Please check your connection and try again.',
          });
        }
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadRelease(controller.signal);
    return () => controller.abort();
  }, [loadRelease]);

  const handleDownload = useCallback(() => {
    if (releaseState.status !== 'ready') return;
    const {release} = releaseState;

    // Optional silent analytics hook (no-op unless separate private backend is configured).
    recordDownloadRequest(release.version, release.build);

    // Start direct APK download immediately without redirecting to GitHub.
    triggerDirectApkDownload(release.downloadUrl, release.assetName);
    setDownloadStarted(true);
  }, [releaseState]);

  const handleRetry = useCallback(() => {
    loadRelease();
  }, [loadRelease]);

  const canDownload = releaseState.status === 'ready';

  return (
    <div className="min-h-dvh bg-[#07080B] text-[#F5F2EB] flex flex-col">
      <Header canDownload={canDownload} onDownloadClick={handleDownload} />

      <main className="flex-1">
        <HeroSection
          releaseState={releaseState}
          downloadStarted={downloadStarted}
          onDownload={handleDownload}
          onRetry={handleRetry}
        />
        <AppInfoStrip releaseState={releaseState} />
        <FeaturesSection canDownload={canDownload} onDownloadClick={handleDownload} />
        <PrivacySection />
      </main>

      <Footer />
    </div>
  );
}
