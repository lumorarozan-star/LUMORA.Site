export interface FeatureItem {
  number: string;
  title: string;
  description: string;
}

export interface VerifiedRelease {
  tagName: string;
  version: string;
  build: string;
  platform: string;
  fileFormat: string;
  assetName: string;
  sizeBytes: number;
  publishedAt: string;
  sha256: string;
  downloadUrl: string;
  source: 'live' | 'verified-cache';
}

export const SITE_CONFIG = {
  siteName: 'LUMORA SITE',
  appName: 'LUMORA',
  officialLabel: 'Official Website',
  tagline: 'Your Personal Digital Library',
  shortDescription: 'Discover a beautiful reading experience with LUMORA.',
  developerCredit: 'This application is developed by ROZAN.',
  copyrightOwner: 'ROZAN',

  // GitHub release configuration (API used solely for release metadata & direct APK asset URL;
  // visitors are never redirected to GitHub release pages).
  githubRepo: 'lumorarozan-star/LUMORA',
  latestReleaseApiUrl: 'https://api.github.com/repos/lumorarozan-star/LUMORA/releases/latest',
  pinnedTag: 'v1.0.0-build11',
  pinnedReleaseApiUrl:
    'https://api.github.com/repos/lumorarozan-star/LUMORA/releases/tags/v1.0.0-build11',

  // Verified live snapshot of v1.0.0-build11 fetched from GitHub Releases API & HEAD verified.
  // Contains zero download_count fields.
  verifiedRelease: {
    tagName: 'v1.0.0-build11',
    version: '1.0.0',
    build: '11',
    platform: 'Android',
    fileFormat: 'APK',
    assetName: 'app-release.apk',
    sizeBytes: 39972102,
    publishedAt: '2026-12-31T21:22:28Z',
    sha256: '6342cf67a49155f71a8afade9d22b58b50d4149ea30b450b22d20d0ef23d45b7',
    downloadUrl:
      'https://github.com/lumorarozan-star/LUMORA/releases/download/v1.0.0-build11/app-release.apk',
    source: 'verified-cache',
  } satisfies VerifiedRelease,

  // Optional private analytics backend endpoint (Cloudflare Worker — see /analytics-backend/).
  // Leave empty to disable completely. Never expose secrets or admin passwords here.
  analyticsEndpoint: '',
} as const;

// Strictly the verified LUMORA features — no invented capabilities.
export const LUMORA_FEATURES: FeatureItem[] = [
  {
    number: '01',
    title: 'Digital Book Library',
    description: 'Keep your collection organized in a calm, dedicated reading library on Android.',
  },
  {
    number: '02',
    title: 'English and Hinglish Reading',
    description: 'Read naturally in English or Hinglish with balanced spacing and clear typography.',
  },
  {
    number: '03',
    title: 'Reading Progress',
    description: 'Track where you stopped so returning to any chapter feels immediate.',
  },
  {
    number: '04',
    title: 'Bookmarks',
    description: 'Save meaningful pages and passages for quick return whenever you need them.',
  },
  {
    number: '05',
    title: 'Categories and Book Discovery',
    description: 'Navigate curated categories and explore new titles without clutter.',
  },
  {
    number: '06',
    title: 'Comfortable Reading Experience',
    description: 'Designed for long sessions with generous margins and distraction-free pages.',
  },
  {
    number: '07',
    title: 'Dark Mode',
    description: 'Restful low-light reading tailored for OLED displays and quiet evenings.',
  },
];
