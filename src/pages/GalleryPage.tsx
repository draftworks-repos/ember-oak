import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/assets';
import type { GalleryCategory } from '../data/assets';
import { useOverlay } from '../context/OverlayContext';
import { AssetImage } from '../components/AssetImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

type GalleryFilter = 'All' | GalleryCategory;

const FILTERS: GalleryFilter[] = ['All', 'Food', 'Interior', 'People'];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { setOverlayOpen } = useOverlay();

  const items = useMemo(
    () => (filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter)),
    [filter]
  );

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  useEffect(() => {
    setOverlayOpen('gallery-lightbox', activeItem !== null);
    return () => setOverlayOpen('gallery-lightbox', false);
  }, [activeItem, setOverlayOpen]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const spanClass = (span: string) => {
    switch (span) {
      case 'featured':
        return 'md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto';
      case 'wide':
        return 'md:col-span-2 aspect-[16/9] md:aspect-auto';
      case 'tall':
        return 'md:row-span-2 aspect-[4/5] md:aspect-auto';
      default:
        return 'aspect-square md:aspect-auto';
    }
  };

  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="MOMENTS"
        pillAsset="dish_biryani"
        pillAlt="Saffron Dum Biryani"
        lineOneEnd="FROM"
        lineTwo="THE HEARTH."
        subtitle="A closer look at our food, amber-lit dining rooms, and the lively evenings unfolding around every table."
        wideAsset="reviews_scene"
        wideAlt="Guests enjoying dinner service at Ember & Oak"
        decoration="leaf"
      />

      {/* Filter Bar */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-teal/15">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Gallery filters">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              const count =
                cat === 'All'
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={active}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold border transition-colors ${
                    active
                      ? 'bg-teal text-ivory border-teal'
                      : 'bg-wheat/70 text-teal border-teal/15 hover:bg-wheat'
                  }`}
                >
                  {cat}{' '}
                  <span className={`${active ? 'text-marigold' : 'opacity-70'} text-xs tabular-nums ml-1`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs sm:text-sm text-ink/65">
            Click any photograph to open full-screen view.
          </p>
        </div>
      </section>

      {/* Mixed-Size Editorial Grid */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-20 sm:pb-28">
        <Reveal>
          <div
            data-testid="gallery-grid"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[230px] lg:auto-rows-[260px] gap-4"
          >
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className={`group relative rounded-[18px] overflow-hidden bg-wheat shadow-sm text-left focus-visible:ring-2 focus-visible:ring-persimmon ${spanClass(
                  item.span
                )}`}
              >
                <AssetImage
                  assetKey={item.assetKey}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-teal-dark/85 via-teal/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 text-ivory">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-marigold">
                      {item.category}
                    </p>
                    <p className="text-sm sm:text-base font-bold leading-tight mt-0.5">
                      {item.title}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-ivory/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-teal-dark/94 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 overflow-y-auto custom-scroll"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo lightbox: ${activeItem.title}`}
        >
          <div className="flex items-center justify-between gap-4 text-ivory">
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-widest text-marigold">
                {activeItem.category} · {lightboxIndex + 1} / {items.length}
              </span>
              <h2 className="heading-display text-xl sm:text-3xl truncate">{activeItem.title}</h2>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 rounded-full bg-ivory/15 text-ivory flex items-center justify-center hover:bg-persimmon transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous photo"
              className="absolute left-0 sm:left-2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-ivory/95 text-teal shadow-lg flex items-center justify-center hover:bg-marigold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="max-h-full max-w-5xl w-full flex items-center justify-center px-12 sm:px-16">
              <AssetImage
                assetKey={activeItem.assetKey}
                alt={activeItem.title}
                loading="eager"
                className="max-h-[68vh] w-auto rounded-[18px] object-contain shadow-2xl"
              />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
              aria-label="Next photo"
              className="absolute right-0 sm:right-2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-ivory/95 text-teal shadow-lg flex items-center justify-center hover:bg-marigold transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-sm text-ivory/85 max-w-xl mx-auto">
            {activeItem.caption}
          </p>
        </div>
      )}
    </div>
  );
}
