import {useEffect, useState} from 'react';
import {Download, Menu, X} from 'lucide-react';
import {LumoraLogo} from './LumoraLogo';
import {SITE_CONFIG} from '../config/siteConfig';

interface HeaderProps {
  canDownload: boolean;
  onDownloadClick: () => void;
}

const NAV_LINKS = [
  {label: 'Overview', href: '#overview'},
  {label: 'Details', href: '#app-info'},
  {label: 'Features', href: '#features'},
  {label: 'Privacy', href: '#privacy'},
];

export function Header({canDownload, onDownloadClick}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#07080B]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#overview"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label="LUMORA home"
        >
          <LumoraLogo size="sm" />
          <span className="font-display text-xl font-semibold tracking-[0.14em] text-[#F5F2EB] transition-colors duration-200 group-hover:text-[#E7CCA0]">
            {SITE_CONFIG.appName}
          </span>
        </a>

        {/* Zone 2: Minimal single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#A2A9B8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#F5F2EB] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#D4B272] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu button) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDownloadClick}
            disabled={!canDownload}
            className="btn-champagne hidden sm:inline-flex items-center gap-2 min-h-[38px] rounded-lg px-4 py-2 text-xs font-bold tracking-[0.04em] text-[#07080B] transition-transform duration-200 active:scale-[0.97] disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download APK</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg text-[#F5F2EB] transition-colors hover:bg-white/[0.06] cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Minimal mobile dropdown navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.07] bg-[#0B0E14] px-4 py-4"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[46px] items-center border-b border-white/[0.05] text-sm font-medium text-[#D5DAE4] transition-colors hover:text-[#D4B272] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
          {canDownload && (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDownloadClick();
              }}
              className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4B272] px-5 text-sm font-semibold text-[#07080B] transition-colors hover:bg-[#E7CCA0] cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download APK</span>
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
