import {SITE_CONFIG} from '../config/siteConfig';

/**
 * Optional private download-request telemetry sender.
 * Completely disabled (no-op) unless the developer deploys the separate
 * Cloudflare Worker backend (see /analytics-backend/) and sets analyticsEndpoint.
 *
 * Limitations: records download *requests* (clicks), not guaranteed APK install
 * completions or interrupted transfers. Never sends personal data or cookies,
 * and never displays counts publicly.
 */
function detectCoarsePlatform(): 'android' | 'desktop' | 'other' {
  const ua = (navigator.userAgent || '').toLowerCase();
  if (ua.includes('android')) return 'android';
  if (ua.includes('windows') || ua.includes('macintosh') || ua.includes('linux')) return 'desktop';
  return 'other';
}

export function recordDownloadRequest(version: string, build: string): void {
  const endpoint = SITE_CONFIG.analyticsEndpoint.trim();
  if (!endpoint) return;

  const payload = JSON.stringify({
    version,
    build,
    platform: detectCoarsePlatform(),
    ts: new Date().toISOString(),
  });

  try {
    if (typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], {type: 'application/json'});
      const queued = navigator.sendBeacon(endpoint, blob);
      if (queued) return;
    }

    void fetch(endpoint, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: payload,
      keepalive: true,
      mode: 'cors',
      credentials: 'omit',
    }).catch(() => {
      // Never block or disrupt an APK download if optional analytics is unreachable.
    });
  } catch {
    // Silent no-op to preserve download reliability.
  }
}
