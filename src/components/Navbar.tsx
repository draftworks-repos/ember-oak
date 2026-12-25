import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Clock, Menu, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { useOverlay } from '../context/OverlayContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/story', label: 'Our Story' },
  { to: '/experience', label: 'Experience' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setOverlayOpen } = useOverlay();
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOverlayOpen('nav-drawer', drawerOpen);
    return () => setOverlayOpen('nav-drawer', false);
  }, [drawerOpen, setOverlayOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-30 transition-all duration-300 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md shadow-sm border-b border-teal/10'
            : 'bg-ivory'
        }`}
      >
        {/* Slim deep teal top strip — hides smoothly on scroll */}
        <div
          className={`bg-teal text-ivory overflow-hidden transition-all duration-300 ${
            scrolled ? 'max-h-0 opacity-0 pointer-events-none' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between gap-4 text-[11px] sm:text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-ivory/90 truncate tabular-nums">
              <Clock className="w-3.5 h-3.5 text-marigold shrink-0" aria-hidden="true" />
              <span className="truncate">{SITE_CONFIG.hoursShort}</span>
            </span>
            <a
              href={`tel:${SITE_CONFIG.phoneHref}`}
              className="inline-flex items-center gap-1.5 text-ivory hover:text-marigold transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-marigold shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Main navigation bar: logo LEFT, rounded teal capsule CENTRE, persimmon CTA RIGHT */}
        <div
          className={`mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'h-[62px]' : 'h-[72px] lg:h-[78px]'
          }`}
        >
          {/* Logo LEFT */}
          <Link
            to="/"
            className="wordmark text-lg sm:text-xl lg:text-[22px] text-teal uppercase tracking-tight whitespace-nowrap shrink-0 hover:text-persimmon transition-colors"
            aria-label="Ember & Oak Home"
          >
            {SITE_CONFIG.brandName}
          </Link>

          {/* Rounded teal capsule CENTRE (desktop >= 1024px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-teal p-1.5 shadow-sm"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-full text-xs xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                    isActive
                      ? 'bg-marigold text-teal shadow-xs'
                      : 'text-ivory/90 hover:text-ivory hover:bg-teal-soft'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Persimmon CTA RIGHT (desktop >= 1024px) */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/reserve"
              className="rounded-full bg-persimmon text-ivory px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 shadow-sm hover:bg-persimmon-dark transition-colors"
            >
              Reserve a Table
            </Link>
          </div>

          {/* Mobile Hamburger (< 1024px) */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-teal text-ivory hover:bg-persimmon transition-colors shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Full-screen deep teal mobile menu (< 1024px) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-teal text-ivory flex flex-col justify-between p-6 overflow-y-auto custom-scroll"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setDrawerOpen(false)}
              className="wordmark text-xl text-ivory uppercase whitespace-nowrap"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-full border border-ivory/30 text-ivory flex items-center justify-center hover:bg-marigold hover:text-teal hover:border-marigold transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="my-8 flex flex-col gap-1" aria-label="Full screen mobile links">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) =>
                  `heading-display text-4xl sm:text-5xl py-2.5 px-3 rounded-[14px] transition-colors ${
                    isActive
                      ? 'text-marigold'
                      : 'text-ivory hover:text-marigold'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-ivory/15 space-y-4">
            <div className="flex flex-col gap-1.5 text-sm text-ivory/80">
              <span className="inline-flex items-center gap-2 tabular-nums">
                <Clock className="w-4 h-4 text-marigold shrink-0" aria-hidden="true" />
                {SITE_CONFIG.hoursShort}
              </span>
              <a
                href={`tel:${SITE_CONFIG.phoneHref}`}
                className="inline-flex items-center gap-2 text-base font-bold text-ivory hover:text-marigold transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-marigold shrink-0" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
            <Link
              to="/reserve"
              onClick={() => setDrawerOpen(false)}
              className="block w-full text-center rounded-full bg-persimmon text-ivory font-semibold text-base py-4 px-6 hover:bg-persimmon-dark transition-colors shadow-md"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
