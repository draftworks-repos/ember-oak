import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Flame,
  Star,
  Trees,
  Users,
  Wine,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { DISHES, MENU_CATEGORIES, RIBBON_DISHES } from '../data/menu';
import { formatINR } from '../utils/menuFilter';
import { AssetImage } from '../components/AssetImage';
import {
  ChilliDecoration,
  DietMark,
  LeafDecoration,
  TandoorStamp,
} from '../components/Decorations';
import { Reveal } from '../components/Reveal';

const FEATURE_ICONS = {
  flame: Flame,
  users: Users,
  wine: Wine,
  trees: Trees,
};

export function HomePage() {
  const signatureDishes = useMemo(() => DISHES.filter((d) => d.isSignature).slice(0, 4), []);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [reviewPairIndex, setReviewPairIndex] = useState(0);

  const reviewPairsCount = Math.ceil(SITE_CONFIG.reviews.length / 2);
  const visibleReviews = [
    SITE_CONFIG.reviews[(reviewPairIndex * 2) % SITE_CONFIG.reviews.length],
    SITE_CONFIG.reviews[(reviewPairIndex * 2 + 1) % SITE_CONFIG.reviews.length],
  ];

  const scrollCarousel = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.62));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div className="bg-ivory text-ink">
      {/* 2 & 3. FIRST SCREEN: Two columns (Left: 3-line headline w/ pill, copy, 2 buttons; Right: tall hero_room flush to right edge w/ left rounding only, stamp top-left, reservation card overlapping lower-left) */}
      <section className="relative overflow-hidden bg-ivory pt-6 sm:pt-10 lg:pt-8 pb-14 sm:pb-16 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 px-4 sm:px-6 lg:pl-[max(2.5rem,calc((100vw-1380px)/2+2.5rem))] lg:pr-12 xl:pr-16">
            <Reveal>
              <h1 className="heading-hero text-teal text-left">
                <span className="block">WHERE EVERY</span>
                <span className="mt-1 sm:mt-1.5 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 gap-y-2">
                  <span className="inline-block w-[68px] h-[38px] sm:w-[104px] sm:h-[56px] xl:w-[126px] xl:h-[68px] rounded-full overflow-hidden shadow-md border-2 border-ivory shrink-0 -translate-y-0.5">
                    <AssetImage
                      assetKey="headline_pair"
                      alt="Guests dining together at Ember & Oak"
                      loading="eager"
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span className="text-persimmon">BITE</span>
                  <LeafDecoration className="w-8 h-8 sm:w-12 sm:h-12 xl:w-14 xl:h-14 -rotate-12 shrink-0" />
                </span>
                <span className="block mt-1 sm:mt-1.5">BECOMES A MEMORY.</span>
              </h1>

              <p className="mt-5 sm:mt-6 max-w-lg text-sm sm:text-base text-ink/80 leading-relaxed">
                Wood-fire plates, slow-simmered gravies, and warm tandoor breads served inside an
                amber-lit dining room made for lingering evenings.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/reserve"
                  className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-7 py-3.5 text-sm font-semibold shadow-sm hover:bg-persimmon-dark active:scale-[0.98] transition-all"
                >
                  Reserve a Table
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-teal text-teal px-7 py-3 text-sm font-semibold hover:bg-teal hover:text-ivory transition-colors"
                >
                  View Menu
                </Link>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: tall hero_room flush to screen's right edge, rounded LEFT side only on desktop */}
          <div className="lg:col-span-6 relative px-4 sm:px-6 lg:px-0 lg:pl-8 pt-6 lg:pt-6 pb-8 lg:pb-6">
            <Reveal delayMs={100}>
              <div className="relative">
                {/* Round Tandoor Stamp overlapping photo's top-left corner */}
                <div className="absolute -top-9 left-3 sm:-top-11 sm:left-4 lg:-top-6 lg:-left-10 z-20">
                  <TandoorStamp />
                </div>

                {/* Tall hero photo */}
                <div className="relative rounded-[20px] lg:rounded-l-[28px] lg:rounded-r-none overflow-hidden shadow-xl aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[600px] xl:h-[640px] bg-wheat">
                  <AssetImage
                    assetKey="hero_room"
                    alt="Ember & Oak warm dining room with pendant lamps and oak tables"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-teal-dark/50 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Reservation card overlapping photo's lower-left edge on desktop, bottom edge on mobile */}
                <Link
                  to="/reserve"
                  className="group relative sm:absolute -mt-8 mx-4 sm:mx-0 sm:mt-0 sm:bottom-6 sm:left-6 lg:bottom-8 lg:-left-10 z-20 flex items-center gap-3.5 sm:gap-4 rounded-[18px] bg-ivory text-teal px-4 sm:px-5 py-3.5 sm:py-4 shadow-xl border border-teal/15 hover:bg-wheat hover:-translate-y-0.5 transition-all max-w-[320px] sm:max-w-[340px]"
                >
                  <span className="w-11 h-11 rounded-[12px] bg-persimmon text-ivory flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-sm font-bold text-teal leading-tight group-hover:text-persimmon transition-colors">
                      Make a Reservation
                    </span>
                    <span className="mt-0.5 block text-xs text-ink/70 tabular-nums truncate">
                      {SITE_CONFIG.hoursShort}
                    </span>
                  </div>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. SLOW SCROLLING TEAL RIBBON with dish names */}
      <section
        aria-label="Signature dishes marquee"
        className="marquee-wrap w-full overflow-hidden bg-teal text-ivory py-3.5 sm:py-4 border-y border-teal-dark"
      >
        <div className="marquee-track flex items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
              {RIBBON_DISHES.map((dishName) => (
                <span
                  key={`${dup}-${dishName}`}
                  className="inline-flex items-center gap-6 px-6 heading-display text-lg sm:text-2xl tracking-tight whitespace-nowrap"
                >
                  <span>{dishName}</span>
                  <span className="w-2 h-2 rounded-full bg-marigold shrink-0" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 5. STORY: large condensed statement with persimmon phrases, story_table RIGHT, avatars/rating, 3 stats with dividers, Our Story button */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <Reveal>
              {/* Initial avatars + sample rating */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="flex items-center -space-x-2.5" aria-hidden="true">
                  {SITE_CONFIG.avatarInitials.map((initials, idx) => (
                    <span
                      key={initials}
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 border-ivory ${
                        idx === 0
                          ? 'bg-persimmon text-ivory'
                          : idx === 1
                            ? 'bg-marigold text-teal'
                            : 'bg-teal text-ivory'
                      }`}
                    >
                      {initials}
                    </span>
                  ))}
                  <span className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold bg-wheat text-teal border-2 border-ivory">
                    {SITE_CONFIG.rating.countLabel}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3.5 h-3.5 fill-marigold text-marigold" />
                    ))}
                    <span className="ml-1 text-xs font-bold text-teal tabular-nums">
                      {SITE_CONFIG.rating.score}/{SITE_CONFIG.rating.outOf}
                    </span>
                    <span className="text-[11px] text-ink/55 ml-1">(sample)</span>
                  </div>
                  <p className="text-xs text-ink/65">
                    Trusted guest rating placeholder · replace with verified reviews
                  </p>
                </div>
              </div>

              <h2 className="heading-display text-[28px] sm:text-[40px] lg:text-[48px] text-teal leading-[0.98]">
                At <span className="text-persimmon">Ember &amp; Oak</span>, dining is more than a
                meal. It is an{' '}
                <span className="text-persimmon">experience shaped</span> by oak smoke,
                whole-roasted spices, and a passion for bringing{' '}
                <span className="text-persimmon">people together</span>.
              </h2>

              {/* Three big numbers with dividers (tagged sample) */}
              <div className="mt-10 pt-8 border-t border-teal/15">
                <div className="grid grid-cols-3 divide-x divide-teal/15">
                  {SITE_CONFIG.stats.map((stat) => (
                    <div key={stat.id} className="px-3 sm:px-6 first:pl-0 last:pr-0">
                      <p className="heading-display text-[32px] sm:text-[52px] text-teal tabular-nums">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm font-medium text-ink/75 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-ink/55">
                  * Sample restaurant figures — edit in site configuration before launch.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/story"
                  className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-7 py-3.5 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
                >
                  Our Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-full border border-teal/30 text-teal px-6 py-3.5 text-sm font-semibold hover:bg-wheat transition-colors"
                >
                  Explore Menu
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Photo Column */}
          <div className="lg:col-span-5">
            <Reveal delayMs={120}>
              <div className="relative rounded-[20px] overflow-hidden shadow-md aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] bg-wheat">
                <AssetImage
                  assetKey="story_table"
                  alt="Warm table spread shared by diners at Ember & Oak"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. SIGNATURES: tall signature_server LEFT, 4 dishes with circular thumbs RIGHT */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Tall server photo LEFT */}
          <div className="lg:col-span-5">
            <Reveal className="h-full">
              <div className="rounded-[20px] overflow-hidden shadow-md aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[540px] bg-wheat">
                <AssetImage
                  assetKey="signature_server"
                  alt="Server presenting signature dishes at the table"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Reveal>
          </div>

          {/* Four Signature Dishes RIGHT */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Reveal delayMs={80}>
              <div className="flex items-start justify-between gap-4 mb-8">
                <div>
                  <h2 className="heading-display text-[36px] sm:text-[50px] lg:text-[58px] text-teal">
                    <span className="block">A Taste Worth</span>
                    <span className="inline-flex items-center gap-2.5 mt-0.5">
                      <span>Remembering.</span>
                      <ChilliDecoration className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rotate-12" />
                    </span>
                  </h2>
                </div>
              </div>

              <div className="divide-y divide-teal/15 border-y border-teal/15">
                {signatureDishes.map((dish) => (
                  <Link
                    key={dish.id}
                    to={`/menu?category=${encodeURIComponent(dish.category)}`}
                    className="group flex items-center gap-4 sm:gap-5 py-5 px-3 -mx-3 rounded-[16px] hover:bg-wheat/80 transition-colors duration-200"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border-2 border-ivory shadow-sm bg-wheat">
                      <AssetImage
                        assetKey={dish.assetKey}
                        alt={dish.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <DietMark isVeg={dish.isVeg} />
                        <h3 className="text-base sm:text-lg font-bold text-teal group-hover:text-persimmon transition-colors truncate">
                          {dish.name}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-ink/75 line-clamp-2 sm:truncate">
                        {dish.ingredients}
                      </p>
                    </div>

                    <div className="text-right shrink-0 flex flex-col items-end gap-1">
                      <span className="text-base sm:text-xl font-bold text-persimmon tabular-nums">
                        {formatINR(dish.price)}
                      </span>
                      <span className="text-xs font-medium text-ink/60 group-hover:text-teal inline-flex items-center gap-1 transition-colors">
                        View
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-ink/75">
                  16 wood-fire dishes, fresh breads, and cooling house drinks on our full menu.
                </p>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-teal text-ivory px-6 py-3 text-sm font-semibold hover:bg-persimmon transition-colors shrink-0"
                >
                  See Full Menu
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. ENVIRONMENT (pale wheat background): big heading, overlapping env_window & env_hall, 4 features with icons */}
      <section className="bg-wheat border-y border-teal/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Heading + intro + 4 icon features */}
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="heading-display text-[38px] sm:text-[52px] lg:text-[62px] text-teal">
                  Our <span className="text-persimmon">Environment</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-ink/80 leading-relaxed max-w-md">
                  Step into a room of soft lighting, natural oak, warm plaster, and open-fire
                  glow—balanced equally for intimate dinners and joyful tables of ten.
                </p>

                <ul className="mt-8 space-y-4">
                  {SITE_CONFIG.environmentFeatures.map((feat) => {
                    const Icon = FEATURE_ICONS[feat.icon];
                    return (
                      <li
                        key={feat.id}
                        className="flex items-start gap-3.5 pb-4 border-b border-teal/12 last:border-b-0 last:pb-0"
                      >
                        <span className="w-10 h-10 rounded-full bg-ivory text-persimmon flex items-center justify-center shrink-0 shadow-xs border border-teal/10">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-teal">{feat.title}</h3>
                          <p className="mt-0.5 text-xs sm:text-sm text-ink/75 leading-relaxed">
                            {feat.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8">
                  <Link
                    to="/experience"
                    className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-6 py-3 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
                  >
                    Explore Our Spaces
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Overlapping env_window & env_hall at different sizes */}
            <div className="lg:col-span-7">
              <Reveal delayMs={120}>
                <div className="relative pb-12 sm:pb-16 lg:pb-14">
                  <div className="w-[84%] sm:w-[74%] rounded-[20px] overflow-hidden shadow-lg aspect-[4/5] sm:aspect-[4/4] bg-ivory border-4 border-ivory">
                    <AssetImage
                      assetKey="env_window"
                      alt="Sunlit window dining alcove at Ember & Oak"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="w-[56%] sm:w-[50%] rounded-[18px] overflow-hidden shadow-xl aspect-[4/3] absolute bottom-0 right-0 bg-ivory border-4 border-ivory">
                    <AssetImage
                      assetKey="env_hall"
                      alt="Warm oak booths inside the main dining hall"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 8. "SOMETHING FOR EVERY OCCASION": horizontal carousel of the 5 cat_ images, arrows + swipe, next card peeks in */}
      <section className="py-16 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 sm:mb-10">
            <Reveal>
              <h2 className="heading-display text-[36px] sm:text-[50px] lg:text-[58px] text-teal">
                Something for
                <br />
                <span className="text-persimmon">Every Occasion.</span>
              </h2>
            </Reveal>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll categories left"
                className="w-11 h-11 rounded-full bg-wheat text-teal flex items-center justify-center hover:bg-teal hover:text-ivory transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll categories right"
                className="w-11 h-11 rounded-full bg-persimmon text-ivory flex items-center justify-center hover:bg-persimmon-dark transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Peeking horizontal swipe track (hidden scrollbar on all devices, swipe + arrows work) */}
        <div
          ref={carouselRef}
          className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pl-4 sm:pl-6 lg:pl-[max(2.5rem,calc((100%-1380px)/2+2.5rem))] pr-6 pb-3 scroll-pl-4 sm:scroll-pl-6 lg:scroll-pl-[max(2.5rem,calc((100%-1380px)/2+2.5rem))]"
          aria-label="Menu categories carousel"
        >
          {MENU_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${encodeURIComponent(cat.id)}`}
              className="group snap-start shrink-0 w-[76vw] sm:w-[300px] lg:w-[310px] flex flex-col"
            >
              <div className="rounded-[18px] overflow-hidden aspect-[4/4] bg-wheat shadow-sm">
                <AssetImage
                  assetKey={cat.assetKey}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="pt-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-teal group-hover:text-persimmon transition-colors">
                    {cat.title}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-persimmon opacity-80 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                </div>
                <p className="mt-1 text-sm text-ink/75 leading-relaxed">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. REVIEWS: huge reviews_scene photo with 2 floating quote cards at opposite corners + arrows (below photo on mobile) */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-20 sm:pb-28">
        <Reveal>
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="heading-display text-[36px] sm:text-[50px] lg:text-[58px] text-teal">
              Loved by Those
              <br />
              Who <span className="text-persimmon">Dine With Us.</span>
            </h2>
            <p className="mt-2 text-xs text-ink/60">
              Sample guest reviews shown with initials until replaced with real testimonials.
            </p>
          </div>

          <div className="relative">
            <div className="relative rounded-[20px] overflow-hidden shadow-lg aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/8.2] bg-wheat">
              <AssetImage
                assetKey="reviews_scene"
                alt="Warm dinner service moment at Ember & Oak"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-teal-dark/45 via-transparent to-teal-dark/15 pointer-events-none"
                aria-hidden="true"
              />

              {/* Opposite corner quote cards — desktop/tablet overlay */}
              <div className="hidden md:block absolute top-6 left-6 lg:top-8 lg:left-8 max-w-[340px] lg:max-w-[360px] rounded-[18px] bg-ivory text-ink p-6 shadow-xl border border-teal/12">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-marigold text-marigold" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-persimmon">
                    Sample
                  </span>
                </div>
                <p className="heading-display text-[17px] lg:text-[19px] leading-[1.15] text-teal">
                  “{visibleReviews[0].quote}”
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-teal text-ivory text-xs font-bold flex items-center justify-center shrink-0">
                    {visibleReviews[0].initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-teal truncate">
                      {visibleReviews[0].author}
                    </p>
                    <p className="text-[11px] text-ink/65 truncate">{visibleReviews[0].role}</p>
                  </div>
                </div>
              </div>

              <div className="hidden md:block absolute bottom-6 right-6 lg:bottom-8 lg:right-8 max-w-[330px] lg:max-w-[350px] rounded-[18px] bg-ivory text-ink p-6 shadow-xl border border-teal/12">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-marigold text-marigold" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-persimmon">
                    Sample
                  </span>
                </div>
                <p className="heading-display text-[17px] lg:text-[19px] leading-[1.15] text-teal">
                  “{visibleReviews[1].quote}”
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-marigold text-teal text-xs font-bold flex items-center justify-center shrink-0">
                    {visibleReviews[1].initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-teal truncate">
                      {visibleReviews[1].author}
                    </p>
                    <p className="text-[11px] text-ink/65 truncate">{visibleReviews[1].role}</p>
                  </div>
                </div>
              </div>

              {/* Arrows centered at bottom edge on desktop */}
              <div className="hidden md:flex items-center gap-2.5 absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
                <button
                  type="button"
                  onClick={() =>
                    setReviewPairIndex((prev) => (prev - 1 + reviewPairsCount) % reviewPairsCount)
                  }
                  aria-label="Previous guest reviews"
                  className="w-11 h-11 rounded-full bg-ivory/95 text-teal shadow-md flex items-center justify-center hover:bg-persimmon hover:text-ivory transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setReviewPairIndex((prev) => (prev + 1) % reviewPairsCount)}
                  aria-label="Next guest reviews"
                  className="w-11 h-11 rounded-full bg-ivory text-teal shadow-md flex items-center justify-center hover:bg-persimmon hover:text-ivory transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile review cards sit cleanly below the photo */}
            <div className="md:hidden mt-4 grid grid-cols-1 gap-3.5">
              {visibleReviews.map((review, idx) => (
                <article
                  key={review.id}
                  className="rounded-[18px] bg-ivory text-ink p-5 shadow-md border border-teal/15"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-marigold text-marigold" />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-persimmon">
                      Sample
                    </span>
                  </div>
                  <p className="heading-display text-[17px] leading-[1.15] text-teal">
                    “{review.quote}”
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                        idx === 0 ? 'bg-teal text-ivory' : 'bg-marigold text-teal'
                      }`}
                    >
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-teal">{review.author}</p>
                      <p className="text-[11px] text-ink/65">{review.role}</p>
                    </div>
                  </div>
                </article>
              ))}

              <div className="flex items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setReviewPairIndex((prev) => (prev - 1 + reviewPairsCount) % reviewPairsCount)
                  }
                  aria-label="Previous guest reviews"
                  className="w-11 h-11 rounded-full bg-wheat text-teal flex items-center justify-center hover:bg-teal hover:text-ivory transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-ink/70 tabular-nums">
                  {reviewPairIndex + 1} / {reviewPairsCount}
                </span>
                <button
                  type="button"
                  onClick={() => setReviewPairIndex((prev) => (prev + 1) % reviewPairsCount)}
                  aria-label="Next guest reviews"
                  className="w-11 h-11 rounded-full bg-persimmon text-ivory flex items-center justify-center hover:bg-persimmon-dark transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
