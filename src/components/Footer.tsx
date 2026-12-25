import { Link } from 'react-router-dom';
import { Instagram, Facebook, Share2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/story', label: 'Our Story' },
  { to: '/menu', label: 'Menu' },
  { to: '/experience', label: 'Experience' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
  { to: '/reserve', label: 'Reserve a Table' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-teal text-ivory overflow-hidden pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-ivory/15">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="wordmark text-xl sm:text-2xl uppercase text-ivory tracking-wide hover:text-marigold transition-colors"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/80">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 text-sm text-ivory/70">
              {SITE_CONFIG.addressLine1}
              <br />
              {SITE_CONFIG.addressLine2}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-marigold">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory/85 hover:text-marigold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-marigold">
              Opening Hours
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.hours.map((row) => (
                <li
                  key={row.days}
                  className="flex items-center justify-between gap-4 border-b border-ivory/12 pb-2"
                >
                  <span className="text-ivory/75">{row.days}</span>
                  <span className="text-ivory font-medium tabular-nums">{row.time}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ember & Oak on Facebook"
                className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center text-ivory/85 hover:bg-marigold hover:text-teal hover:border-marigold transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ember & Oak on Instagram"
                className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center text-ivory/85 hover:bg-marigold hover:text-teal hover:border-marigold transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ember & Oak on X"
                className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center text-ivory/85 hover:bg-marigold hover:text-teal hover:border-marigold transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Contact & Legal Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 py-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ivory/70">
            <span>
              © {year} {SITE_CONFIG.brandName}. All rights reserved.
            </span>
            <Link to="/privacy" className="hover:text-marigold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-marigold transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>

          <div className="md:text-right">
            <a
              href={`tel:${SITE_CONFIG.phoneHref}`}
              className="block text-sm font-medium text-ivory/80 hover:text-marigold transition-colors tabular-nums"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="mt-1 inline-block text-xl sm:text-3xl font-semibold tracking-tight text-ivory hover:text-marigold transition-colors break-all"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>

      {/* Giant faded EMBER & OAK wordmark cropped cleanly at bottom edge */}
      <div className="relative w-full overflow-hidden pt-4 -mb-[0.19em] select-none pointer-events-none">
        <p
          aria-hidden="true"
          className="wordmark uppercase text-center text-ivory/[0.09] whitespace-nowrap leading-[0.82] tracking-[-0.02em] w-full"
          style={{ fontSize: 'clamp(38px, 11vw, 174px)' }}
        >
          EMBER &amp; OAK
        </p>
      </div>
    </footer>
  );
}
