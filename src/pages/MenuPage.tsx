import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { DISHES, MENU_CATEGORIES } from '../data/menu';
import type { MenuCategoryId, SpiceLevel } from '../data/menu';
import {
  DEFAULT_MENU_FILTERS,
  countActiveFilters,
  filterAndSortDishes,
  formatINR,
  toggleArrayValue,
} from '../utils/menuFilter';
import type {
  DietFilter,
  MenuFilterState,
  PriceRangeId,
  SortOption,
} from '../utils/menuFilter';
import { buildDishWhatsAppUrl } from '../utils/links';
import { useOverlay } from '../context/OverlayContext';
import { AssetImage } from '../components/AssetImage';
import { DietMark, SpiceIndicator, TandoorStamp } from '../components/Decorations';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const SPICE_OPTIONS: { id: SpiceLevel; label: string }[] = [
  { id: 'mild', label: 'Mild' },
  { id: 'medium', label: 'Medium' },
  { id: 'hot', label: 'Hot' },
];

const DIET_OPTIONS: { id: DietFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'non-veg', label: 'Non-Veg' },
];

const PRICE_OPTIONS: { id: PriceRangeId; label: string }[] = [
  { id: 'all', label: 'Any Price' },
  { id: 'under-350', label: 'Under ₹350' },
  { id: '350-550', label: '₹350 – ₹550' },
  { id: 'above-550', label: 'Above ₹550' },
];

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'name-asc', label: 'Name: A to Z' },
];

const VALID_CATEGORIES = new Set<string>(MENU_CATEGORIES.map((c) => c.id));

export function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category');

  const [filters, setFilters] = useState<MenuFilterState>(() => ({
    ...DEFAULT_MENU_FILTERS,
    categories:
      initialCat && VALID_CATEGORIES.has(initialCat) ? [initialCat as MenuCategoryId] : [],
  }));

  const [drawerOpen, setDrawerOpen] = useState(false);
  const { setOverlayOpen } = useOverlay();

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && VALID_CATEGORIES.has(paramCat)) {
      setFilters((prev) => ({
        ...prev,
        categories: [paramCat as MenuCategoryId],
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    setOverlayOpen('menu-filters', drawerOpen);
    return () => setOverlayOpen('menu-filters', false);
  }, [drawerOpen, setOverlayOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const filteredDishes = useMemo(() => filterAndSortDishes(DISHES, filters), [filters]);
  const activeCount = useMemo(() => countActiveFilters(filters), [filters]);

  const clearAll = () => {
    setFilters(DEFAULT_MENU_FILTERS);
    if (searchParams.has('category')) {
      setSearchParams({}, { replace: true });
    }
  };

  const toggleCategory = (catId: MenuCategoryId) => {
    setFilters((prev) => ({
      ...prev,
      categories: toggleArrayValue(prev.categories, catId),
    }));
  };

  const toggleSpice = (spiceId: SpiceLevel) => {
    setFilters((prev) => ({
      ...prev,
      spices: toggleArrayValue(prev.spices, spiceId),
    }));
  };

  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="FIRE-KISSED"
        pillAsset="dish_butter_chicken"
        pillAlt="Smoked Butter Chicken"
        lineTwo="HOUSE MENU."
        subtitle="Sixteen seasonal dishes roasted over seasoned oak, slow-simmered on dying coals, and finished fresh before service. Tap Order on any plate to start a quick chat."
        wideAsset="cat_main"
        wideAlt="Feast table spread of Ember & Oak dishes"
        decoration="chilli"
      >
        <div className="hidden sm:block absolute bottom-5 right-5 z-10">
          <TandoorStamp />
        </div>
      </PageHero>

      {/* Category Photo Tiles */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-12 sm:pb-16">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="heading-display text-2xl sm:text-4xl text-teal">
              Browse by <span className="text-persimmon">Course</span>
            </h2>
            {filters.categories.length > 0 && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, categories: [] }))}
                className="text-xs sm:text-sm font-semibold text-persimmon hover:underline"
              >
                Show all courses
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {MENU_CATEGORIES.map((cat) => {
              const isSelected = filters.categories.includes(cat.id);
              const count = DISHES.filter((d) => d.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-[16px] overflow-hidden border transition-all ${
                    isSelected
                      ? 'border-teal ring-2 ring-marigold/60 bg-teal text-ivory shadow-md'
                      : 'border-teal/12 bg-wheat/70 text-teal hover:bg-wheat'
                  }`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-wheat">
                    <AssetImage
                      assetKey={cat.assetKey}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 sm:p-3.5">
                    <span className="block text-sm font-bold leading-tight">{cat.title}</span>
                    <span
                      className={`mt-0.5 block text-xs tabular-nums ${
                        isSelected ? 'text-marigold' : 'text-ink/65'
                      }`}
                    >
                      {count} {count === 1 ? 'dish' : 'dishes'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Filter Bar (Desktop inline, <1024px single "Filters" button opening bottom drawer) */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-8">
        {/* Desktop Controls (>= 1024px) */}
        <div className="hidden lg:block rounded-[20px] bg-wheat/85 border border-teal/12 p-6">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-teal/12">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <label htmlFor="menu-search-desktop" className="sr-only">
                Search dishes
              </label>
              <Search className="w-4 h-4 text-teal/55 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="menu-search-desktop"
                type="search"
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                placeholder="Search dish, spice, or ingredient..."
                className="w-full rounded-full bg-ivory border border-teal/15 pl-11 pr-4 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-persimmon focus:outline-none"
              />
            </div>

            {/* Diet / Price / Sort dropdowns */}
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full bg-ivory border border-teal/15 p-1">
                {DIET_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilters((prev) => ({ ...prev, diet: opt.id }))}
                    aria-pressed={filters.diet === opt.id}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                      filters.diet === opt.id
                        ? 'bg-persimmon text-ivory'
                        : 'text-ink/75 hover:text-teal'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <label className="sr-only" htmlFor="menu-price-desktop">
                Price range
              </label>
              <select
                id="menu-price-desktop"
                value={filters.priceRange}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, priceRange: e.target.value as PriceRangeId }))
                }
                className="rounded-full bg-ivory border border-teal/15 px-4 py-2.5 text-xs font-semibold text-teal focus:border-persimmon focus:outline-none"
              >
                {PRICE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor="menu-sort-desktop">
                Sort dishes
              </label>
              <select
                id="menu-sort-desktop"
                value={filters.sort}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sort: e.target.value as SortOption }))
                }
                className="rounded-full bg-ivory border border-teal/15 px-4 py-2.5 text-xs font-semibold text-teal focus:border-persimmon focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    Sort: {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Multi-select chips: Categories & Spice */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal/65 mr-1">
                Category:
              </span>
              {MENU_CATEGORIES.map((cat) => {
                const active = filters.categories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    aria-pressed={active}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-teal text-ivory border-teal'
                        : 'bg-ivory text-teal border-teal/15 hover:border-persimmon'
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal/65 mr-1">
                Spice:
              </span>
              {SPICE_OPTIONS.map((sp) => {
                const active = filters.spices.includes(sp.id);
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => toggleSpice(sp.id)}
                    aria-pressed={active}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-persimmon text-ivory border-persimmon'
                        : 'bg-ivory text-teal border-teal/15 hover:border-persimmon'
                    }`}
                  >
                    {sp.label}
                  </button>
                );
              })}

              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="ml-2 inline-flex items-center gap-1.5 text-xs font-semibold text-persimmon hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear ({activeCount})
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet (< 1024px): ONE "Filters" button with count */}
        <div className="lg:hidden flex items-center justify-between gap-3 py-3 border-y border-teal/12">
          <p className="text-sm font-semibold text-teal tabular-nums">
            {filteredDishes.length} {filteredDishes.length === 1 ? 'dish' : 'dishes'}
          </p>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-teal text-ivory px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-persimmon transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters{activeCount > 0 ? ` (${activeCount})` : ''}</span>
          </button>
        </div>

        {/* Results Count (Desktop) */}
        <div className="hidden lg:flex items-center justify-between mt-6">
          <p className="text-sm font-medium text-ink/75 tabular-nums">
            Showing <strong className="text-teal">{filteredDishes.length}</strong> of{' '}
            {DISHES.length} dishes
          </p>
        </div>
      </section>

      {/* Dishes Grid (all 16 dishes with circular photos, ₹ price, veg/non-veg mark, Order button) */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-20 sm:pb-28">
        {filteredDishes.length === 0 ? (
          <div className="rounded-[20px] bg-wheat/70 border border-teal/12 py-16 px-6 text-center">
            <p className="heading-display text-3xl text-teal">No dishes match those filters</p>
            <p className="mt-2 text-sm text-ink/75">
              Try clearing a spice or category filter to see our full wood-fire menu.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-6 py-3 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Clear all filters
            </button>
          </div>
        ) : (
          <div
            data-testid="menu-dish-grid"
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 border-t border-teal/15"
          >
            {filteredDishes.map((dish) => (
              <article
                key={dish.id}
                className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 py-6 px-3 -mx-3 rounded-[18px] border-b border-teal/15 hover:bg-wheat/60 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shrink-0 border-2 border-ivory shadow-md bg-wheat">
                    <AssetImage
                      assetKey={dish.assetKey}
                      alt={dish.name}
                      compactPlaceholder
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <DietMark isVeg={dish.isVeg} />
                      <h3 className="text-base sm:text-lg font-bold text-teal group-hover:text-persimmon transition-colors">
                        {dish.name}
                      </h3>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink/65">
                      <span>{dish.category}</span>
                      <span aria-hidden="true">·</span>
                      <SpiceIndicator level={dish.spice} />
                    </div>

                    <p className="mt-2 text-xs sm:text-sm text-ink/75 leading-relaxed line-clamp-2">
                      {dish.description}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2.5 sm:shrink-0 pt-2 sm:pt-0 pl-24 sm:pl-0">
                  <span className="text-lg sm:text-xl font-bold text-persimmon tabular-nums">
                    {formatINR(dish.price)}
                  </span>
                  <a
                    href={buildDishWhatsAppUrl(SITE_CONFIG.whatsappNumber, dish)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-teal text-ivory px-5 py-2 text-xs font-semibold hover:bg-persimmon transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Order
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Mobile / Tablet Bottom Filter Drawer (< 1024px) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter menu options"
        >
          <button
            type="button"
            aria-label="Close filters drawer"
            onClick={() => setDrawerOpen(false)}
            className="flex-1 bg-teal-dark/60 backdrop-blur-[2px]"
          />

          <div className="bg-ivory rounded-t-[24px] shadow-2xl max-h-[84vh] flex flex-col border-t border-teal/15">
            <div className="flex items-center justify-between px-5 py-4 border-b border-teal/12">
              <h2 className="heading-display text-2xl text-teal">
                Filters {activeCount > 0 && <span className="text-persimmon">({activeCount})</span>}
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="w-10 h-10 rounded-full border border-teal/20 text-teal flex items-center justify-center hover:bg-wheat transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto custom-scroll px-5 py-5 space-y-6">
              {/* Search */}
              <div>
                <label
                  htmlFor="menu-search-mobile"
                  className="block text-xs font-bold uppercase tracking-wider text-teal/70 mb-2"
                >
                  Search
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-teal/55 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="menu-search-mobile"
                    type="search"
                    value={filters.search}
                    onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                    placeholder="Search dish or ingredient..."
                    className="w-full rounded-full bg-wheat/55 border border-teal/15 pl-11 pr-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                  />
                </div>
              </div>

              {/* Diet */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal/70 mb-2">
                  Preference
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {DIET_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, diet: opt.id }))}
                      aria-pressed={filters.diet === opt.id}
                      className={`rounded-full py-2.5 px-3 text-xs font-semibold border transition-colors ${
                        filters.diet === opt.id
                          ? 'bg-persimmon text-ivory border-persimmon'
                          : 'bg-ivory text-teal border-teal/20'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories (multi-select) */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal/70 mb-2">
                  Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {MENU_CATEGORIES.map((cat) => {
                    const active = filters.categories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleCategory(cat.id)}
                        aria-pressed={active}
                        className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors ${
                          active
                            ? 'bg-teal text-ivory border-teal'
                            : 'bg-ivory text-teal border-teal/20'
                        }`}
                      >
                        {cat.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Spice (multi-select) */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal/70 mb-2">
                  Spice Level
                </p>
                <div className="flex flex-wrap gap-2">
                  {SPICE_OPTIONS.map((sp) => {
                    const active = filters.spices.includes(sp.id);
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => toggleSpice(sp.id)}
                        aria-pressed={active}
                        className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors ${
                          active
                            ? 'bg-persimmon text-ivory border-persimmon'
                            : 'bg-ivory text-teal border-teal/20'
                        }`}
                      >
                        {sp.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Range & Sort */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="menu-price-mobile"
                    className="block text-xs font-bold uppercase tracking-wider text-teal/70 mb-2"
                  >
                    Price Range
                  </label>
                  <select
                    id="menu-price-mobile"
                    value={filters.priceRange}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: e.target.value as PriceRangeId,
                      }))
                    }
                    className="w-full rounded-full bg-wheat/55 border border-teal/15 px-4 py-3 text-sm font-medium text-teal"
                  >
                    {PRICE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="menu-sort-mobile"
                    className="block text-xs font-bold uppercase tracking-wider text-teal/70 mb-2"
                  >
                    Sort By
                  </label>
                  <select
                    id="menu-sort-mobile"
                    value={filters.sort}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, sort: e.target.value as SortOption }))
                    }
                    className="w-full rounded-full bg-wheat/55 border border-teal/15 px-4 py-3 text-sm font-medium text-teal"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="px-5 py-4 border-t border-teal/12 bg-ivory flex items-center gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 rounded-full border border-teal/25 py-3.5 text-sm font-semibold text-teal hover:bg-wheat transition-colors"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex-[1.6] rounded-full bg-persimmon text-ivory py-3.5 text-sm font-semibold hover:bg-persimmon-dark transition-colors tabular-nums"
              >
                Show {filteredDishes.length} {filteredDishes.length === 1 ? 'result' : 'results'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
