import {SITE_CONFIG, type VerifiedRelease} from '../config/siteConfig';

interface GitHubAsset {
  name?: string;
  content_type?: string;
  size?: number;
  digest?: string | null;
  browser_download_url?: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  name?: string;
  draft?: boolean;
  prerelease?: boolean;
  published_at?: string;
  assets?: GitHubAsset[];
}

export type ReleaseLoadState =
  | {status: 'loading'}
  | {status: 'ready'; release: VerifiedRelease}
  | {status: 'unavailable'; reason: string};

function parseVersionAndBuild(tagName: string, releaseName?: string): {version: string; build: string} {
  const combined = `${tagName} ${releaseName ?? ''}`;

  const versionMatch = tagName.match(/v?(\d+\.\d+\.\d+)/i) ?? combined.match(/v?(\d+\.\d+\.\d+)/i);
  const buildMatch =
    tagName.match(/build[-_#.\s]*(\d+)/i) ?? combined.match(/build[-_#.\s]*(\d+)/i);

  return {
    version: versionMatch?.[1] ?? tagName.replace(/^v/i, ''),
    build: buildMatch?.[1] ?? '—',
  };
}

const OFFICIAL_DOWNLOAD_PREFIX = `https://github.com/${SITE_CONFIG.githubRepo}/releases/download/`;

/**
 * Selects the verified official release APK and strictly excludes debug,
 * unsigned, test, or third-party host assets.
 */
function selectReleaseApkAsset(assets: GitHubAsset[] | undefined): GitHubAsset | null {
  if (!Array.isArray(assets) || assets.length === 0) {
    return null;
  }

  const releaseApks = assets.filter((asset) => {
    const name = (asset.name ?? '').toLowerCase();
    const rawUrl = asset.browser_download_url ?? '';
    const isApk = name.endsWith('.apk') && rawUrl.toLowerCase().endsWith('.apk');
    const isOfficialHttps = rawUrl.startsWith(OFFICIAL_DOWNLOAD_PREFIX);
    const isExcluded =
      name.includes('debug') || name.includes('unsigned') || name.includes('test');
    return isApk && isOfficialHttps && !isExcluded && (asset.size ?? 0) > 0;
  });

  if (releaseApks.length === 0) {
    return null;
  }

  // Prefer canonical app-release.apk or any asset containing "release".
  const exactRelease = releaseApks.find((a) => (a.name ?? '').toLowerCase() === 'app-release.apk');
  if (exactRelease) return exactRelease;

  const namedRelease = releaseApks.find((a) => (a.name ?? '').toLowerCase().includes('release'));
  return namedRelease ?? releaseApks[0];
}

function normalizeSha256(digest?: string | null): string {
  if (!digest) return '';
  return digest.replace(/^sha256:/i, '').trim();
}

function parseReleasePayload(data: GitHubReleaseResponse): VerifiedRelease | null {
  if (data.draft || data.prerelease || !data.tag_name) {
    return null;
  }

  const asset = selectReleaseApkAsset(data.assets);
  if (!asset || !asset.browser_download_url || !asset.name || !asset.size) {
    return null;
  }

  const {version, build} = parseVersionAndBuild(data.tag_name, data.name);

  return {
    tagName: data.tag_name,
    version,
    build,
    platform: 'Android',
    fileFormat: 'APK',
    assetName: asset.name,
    sizeBytes: asset.size,
    publishedAt: data.published_at ?? '',
    sha256: normalizeSha256(asset.digest),
    downloadUrl: asset.browser_download_url,
    source: 'live',
  };
}

export async function fetchLatestLumoraRelease(signal?: AbortSignal): Promise<ReleaseLoadState> {
  const headers = {Accept: 'application/vnd.github+json'};

  // Attempt 1: Automatically detect the latest published release.
  try {
    const response = await fetch(SITE_CONFIG.latestReleaseApiUrl, {
      headers,
      signal,
      cache: 'no-store',
    });

    if (response.ok) {
      const data = (await response.json()) as GitHubReleaseResponse;
      const parsed = parseReleasePayload(data);
      if (parsed) {
        return {status: 'ready', release: parsed};
      }
      return {
        status: 'unavailable',
        reason: 'The latest release does not currently include an Android release APK.',
      };
    }

    if (response.status === 404) {
      return {
        status: 'unavailable',
        reason: 'No published Android release is currently available.',
      };
    }

    // Rate-limited by GitHub unauthenticated API (403 / 429): use verified v1.0.0-build11 snapshot.
    if (response.status === 403 || response.status === 429) {
      return {
        status: 'ready',
        release: SITE_CONFIG.verifiedRelease,
      };
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    // Fall through to pinned tag attempt on transient failure.
  }

  // Attempt 2: Check the known pinned release tag.
  try {
    const pinnedResponse = await fetch(SITE_CONFIG.pinnedReleaseApiUrl, {
      headers,
      signal,
      cache: 'no-store',
    });

    if (pinnedResponse.ok) {
      const data = (await pinnedResponse.json()) as GitHubReleaseResponse;
      const parsed = parseReleasePayload(data);
      if (parsed) {
        return {status: 'ready', release: parsed};
      }
      return {
        status: 'unavailable',
        reason: 'No valid release APK asset was found for the current build.',
      };
    }

    if (pinnedResponse.status === 403 || pinnedResponse.status === 429) {
      return {
        status: 'ready',
        release: SITE_CONFIG.verifiedRelease,
      };
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
  }

  return {
    status: 'unavailable',
    reason: 'Unable to verify the latest APK release right now. Please check your connection and try again.',
  };
}

export function formatApkSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mib = bytes / (1024 * 1024);
  return `${mib.toFixed(1)} MB`;
}

export function formatExactBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  return `${bytes.toLocaleString('en-US')} bytes`;
}

export function formatReleaseDate(isoDate: string): string {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Starts a direct APK file download without redirecting to any GitHub page.
 */
export function triggerDirectApkDownload(downloadUrl: string, fileName: string): void {
  const link = document.createElement('a');
  link.href = downloadUrl;
  link.setAttribute('download', fileName);
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
