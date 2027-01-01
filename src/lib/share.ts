import {SITE_CONFIG} from '../config/siteConfig';

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'error';

export function getOfficialShareUrl(): string {
  if (typeof window === 'undefined') {
    return '';
  }
  return `${window.location.origin}${window.location.pathname}`;
}

export function buildShareMessage(url: string): string {
  return `Discover ${SITE_CONFIG.appName} – ${SITE_CONFIG.tagline}. Explore a beautiful reading experience and download the app here: ${url}`;
}

async function copyTextFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea selection copy for restricted WebViews.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

/**
 * Opens the native Android / browser Web Share sheet when supported.
 * Falls back cleanly to copying the official website link when unavailable.
 * User dismissal (AbortError) resolves quietly as 'cancelled'.
 */
export async function shareLumoraApp(): Promise<ShareOutcome> {
  const url = getOfficialShareUrl();
  const title = `${SITE_CONFIG.appName} — ${SITE_CONFIG.tagline}`;
  const text = buildShareMessage(url);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    const shareData: ShareData = {title, text, url};
    const canShare =
      typeof navigator.canShare !== 'function' || navigator.canShare(shareData);

    if (canShare) {
      try {
        await navigator.share(shareData);
        return 'shared';
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return 'cancelled';
        }
        // If native share fails unexpectedly (e.g. desktop permissions), fall back to copy.
      }
    }
  }

  const copied = await copyTextFallback(url);
  return copied ? 'copied' : 'error';
}
