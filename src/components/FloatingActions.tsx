import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { buildWhatsAppUrl } from '../utils/links';
import { useOverlay } from '../context/OverlayContext';

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const { hasOpenOverlay } = useOverlay();

  if (hasOpenOverlay) {
    return null;
  }

  const orderUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    'Hi Ember & Oak! I would like to place an order or ask about today’s menu.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          className="flex flex-col items-end gap-2 mb-1"
          role="menu"
          aria-label="Quick dining actions"
        >
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            role="menuitem"
            className="inline-flex items-center gap-3 rounded-full bg-ivory text-teal pl-4 pr-2 py-2 text-sm font-semibold shadow-lg border border-teal/15 hover:bg-wheat transition-colors"
          >
            <span className="whitespace-nowrap">Order</span>
            <span className="w-9 h-9 rounded-full bg-veg text-ivory flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </span>
          </a>

          <a
            href={`tel:${SITE_CONFIG.phoneHref}`}
            onClick={() => setOpen(false)}
            role="menuitem"
            className="inline-flex items-center gap-3 rounded-full bg-ivory text-teal pl-4 pr-2 py-2 text-sm font-semibold shadow-lg border border-teal/15 hover:bg-wheat transition-colors"
          >
            <span className="whitespace-nowrap">Call</span>
            <span className="w-9 h-9 rounded-full bg-persimmon text-ivory flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
          </a>

          <Link
            to="/reserve"
            onClick={() => setOpen(false)}
            role="menuitem"
            className="inline-flex items-center gap-3 rounded-full bg-ivory text-teal pl-4 pr-2 py-2 text-sm font-semibold shadow-lg border border-teal/15 hover:bg-wheat transition-colors"
          >
            <span className="whitespace-nowrap">Reserve</span>
            <span className="w-9 h-9 rounded-full bg-marigold text-teal flex items-center justify-center shrink-0">
              <CalendarCheck className="w-4 h-4" />
            </span>
          </Link>

          <a
            href={SITE_CONFIG.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            role="menuitem"
            className="inline-flex items-center gap-3 rounded-full bg-ivory text-teal pl-4 pr-2 py-2 text-sm font-semibold shadow-lg border border-teal/15 hover:bg-wheat transition-colors"
          >
            <span className="whitespace-nowrap">Directions</span>
            <span className="w-9 h-9 rounded-full bg-teal text-ivory flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close quick actions' : 'Open quick actions'}
        className="h-14 w-14 rounded-full bg-persimmon text-ivory shadow-xl flex items-center justify-center border-2 border-ivory/90 hover:bg-persimmon-dark active:scale-95 transition-all"
      >
        {open ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
      </button>
    </div>
  );
}
