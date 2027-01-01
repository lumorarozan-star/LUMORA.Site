import {SITE_CONFIG} from '../config/siteConfig';
import {LumoraLogo} from './LumoraLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-[#06070A]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <a href="#overview" className="inline-flex items-center gap-2.5">
            <LumoraLogo size="sm" />
            <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#F5F2EB]">
              {SITE_CONFIG.appName}
            </span>
          </a>
          <p className="mt-3 text-xs text-[#A2A9B8]">{SITE_CONFIG.developerCredit}</p>
          <p className="mt-1 text-xs text-[#6E7687]">
            © {year} {SITE_CONFIG.copyrightOwner}. {SITE_CONFIG.siteName}.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#A2A9B8]">
          <a href="#overview" className="py-1 transition-colors hover:text-[#F5F2EB]">
            Overview
          </a>
          <a href="#app-info" className="py-1 transition-colors hover:text-[#F5F2EB]">
            Release Info
          </a>
          <a href="#features" className="py-1 transition-colors hover:text-[#F5F2EB]">
            Features
          </a>
          <a href="#privacy" className="py-1 transition-colors hover:text-[#F5F2EB]">
            Privacy
          </a>
        </nav>
      </div>
    </footer>
  );
}
