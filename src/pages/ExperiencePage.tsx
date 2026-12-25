import { Link } from 'react-router-dom';
import { ArrowRight, Check, Users } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { AssetImage } from '../components/AssetImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export function ExperiencePage() {
  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="SPACES"
        pillAsset="env_window"
        pillAlt="Window alcove dining room"
        lineOneEnd="BUILT"
        lineTwo="FOR GATHERING."
        subtitle="From sunlit window corners for two to our 24-seat Oak Room and lantern-lit courtyard terrace, pick the setting that matches your evening."
        wideAsset="env_terrace"
        wideAlt="Lantern-lit courtyard terrace at Ember & Oak"
        decoration="chilli"
        cta={
          <Link
            to="/reserve"
            className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-7 py-3.5 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
          >
            Book a Space
            <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />

      {/* Four Spaces Alternating Editorial Spreads */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-10 sm:py-16 space-y-16 sm:space-y-24">
        {SITE_CONFIG.spaces.map((space, index) => {
          const reversed = index % 2 === 1;
          return (
            <Reveal key={space.id}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="rounded-[20px] overflow-hidden shadow-lg aspect-[16/11] bg-wheat">
                    <AssetImage
                      assetKey={space.assetKey}
                      alt={space.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-persimmon">
                    <Users className="w-4 h-4" />
                    <span>{space.capacity}</span>
                  </div>
                  <h2 className="mt-2 heading-display text-[34px] sm:text-[46px] text-teal">
                    {space.name}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-ink/80 leading-relaxed">
                    {space.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-teal/15 pt-5">
                    {space.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-3 text-sm font-medium text-ink/85"
                      >
                        <span className="w-5 h-5 rounded-full bg-marigold/40 text-teal flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        {detail}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      to={`/reserve?seating=${encodeURIComponent(space.name)}`}
                      className="inline-flex items-center gap-2 rounded-full bg-teal text-ivory px-6 py-3 text-sm font-semibold hover:bg-persimmon transition-colors"
                    >
                      Request {space.name}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* Private Events Band */}
      <section className="bg-wheat border-t border-teal/10 py-16 sm:py-24 mt-8">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 text-center">
          <Reveal>
            <h2 className="heading-display text-[36px] sm:text-[54px] text-teal max-w-3xl mx-auto">
              Planning a <span className="text-persimmon">Celebration</span> or Private Dinner?
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-ink/80 leading-relaxed">
              Our kitchen builds custom family-style feasts, printed keepsake menus, and bespoke
              mocktail pairings for groups between 8 and 24 guests.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/reserve?seating=The%20Oak%20Room"
                className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-7 py-3.5 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
              >
                Enquire for The Oak Room
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-teal/30 text-teal px-7 py-3.5 text-sm font-semibold hover:bg-ivory transition-colors"
              >
                Contact Events Desk
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
