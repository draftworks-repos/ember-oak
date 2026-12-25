import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Leaf, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { AssetImage } from '../components/AssetImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const PILLARS = [
  {
    icon: Flame,
    title: 'Seasoned Oak Hearth',
    body: 'We fire our brick hearth and clay tandoor exclusively with dry-seasoned hardwood charcoal so every dish carries clean, gentle smoke.',
  },
  {
    icon: Leaf,
    title: 'Whole Spices, Ground Daily',
    body: 'Cumin, green cardamom, Kashmiri chilli, and mace are toasted in small pans each morning—never drawn from pre-ground tins.',
  },
  {
    icon: Sparkles,
    title: 'Unhurried Warmth',
    body: 'Whether you arrive for a quick weekday lunch or a three-hour celebration, every plate moves at the pace of your table.',
  },
];

export function StoryPage() {
  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="ROOTED IN"
        pillAsset="story_table"
        pillAlt="Shared dining table at Ember & Oak"
        lineTwo="SMOKE & CRAFT."
        subtitle="Ember & Oak began with a simple promise: slow down the kitchen, honour live fire, and make every guest feel like they are seated at our family table."
        wideAsset="env_hall"
        wideAlt="Inside the main dining hall at Ember & Oak"
        decoration="leaf"
        cta={
          <Link
            to="/reserve"
            className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-7 py-3.5 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
          >
            Reserve a Table
            <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />

      {/* Editorial Statement & Photo */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="heading-display text-[32px] sm:text-[46px] text-teal">
                Slow fire cannot be <span className="text-persimmon">rushed</span> — and neither
                can good hospitality.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-ink/80 leading-relaxed">
                Our black urad dal simmers for twenty-four quiet hours as the clay oven cools
                overnight. Our marinades rest chilled until the yoghurt and mustard oil hug every
                edge of fresh paneer and free-range chicken.
              </p>
              <p className="mt-4 text-sm sm:text-base text-ink/80 leading-relaxed">
                Behind the glowing pass, our kitchen blends North Indian tandoor tradition with
                wood-fired flatbreads, coastal sea bass, and thoughtful botanical drinks so every
                diner at the table finds a favourite.
              </p>

              <div className="mt-8 grid grid-cols-3 divide-x divide-teal/15 border-t border-teal/15 pt-6">
                {SITE_CONFIG.stats.map((stat) => (
                  <div key={stat.id} className="px-3 first:pl-0 last:pr-0">
                    <p className="heading-display text-3xl sm:text-4xl text-persimmon tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-ink/75">{stat.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-ink/55">
                * Sample figures — update in site configuration when ready.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[18px] overflow-hidden aspect-[4/5] shadow-md bg-wheat">
                  <AssetImage
                    assetKey="signature_server"
                    alt="Warm service at Ember & Oak"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="rounded-[18px] overflow-hidden aspect-[4/5] shadow-md bg-wheat mt-8">
                  <AssetImage
                    assetKey="cat_grill"
                    alt="Live oak fire skewers"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Three Craft Pillars on Pale Wheat */}
      <section className="bg-wheat border-y border-teal/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <h2 className="heading-display text-3xl sm:text-5xl text-teal mb-10">
              How We <span className="text-persimmon">Cook</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="rounded-[18px] bg-ivory p-7 border border-teal/10 shadow-xs"
                  >
                    <span className="w-11 h-11 rounded-full bg-teal text-marigold flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-teal">{pillar.title}</h3>
                    <p className="mt-2 text-sm text-ink/75 leading-relaxed">{pillar.body}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <Reveal>
          <h2 className="heading-display text-3xl sm:text-5xl text-teal mb-10">
            Our <span className="text-persimmon">Journey</span>
          </h2>
          <div className="divide-y divide-teal/15 border-y border-teal/15">
            {SITE_CONFIG.storyMilestones.map((item) => (
              <div
                key={item.year}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 items-baseline"
              >
                <span className="md:col-span-2 heading-display text-3xl sm:text-4xl text-persimmon tabular-nums">
                  {item.year}
                </span>
                <h3 className="md:col-span-4 text-lg sm:text-xl font-bold text-teal">
                  {item.title}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base text-ink/75 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Team (Initials placeholders, tagged Sample) */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-20 sm:pb-28">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="heading-display text-3xl sm:text-5xl text-teal">
                People Behind <span className="text-persimmon">The Pass</span>
              </h2>
              <p className="mt-2 text-xs text-ink/60">
                Sample team entries using initials — update with real names before publishing.
              </p>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-teal text-ivory px-6 py-3 text-sm font-semibold hover:bg-persimmon transition-colors shrink-0 self-start sm:self-auto"
            >
              Explore the Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {SITE_CONFIG.teamInitials.map((member, idx) => (
              <div
                key={member.name}
                className="rounded-[18px] bg-wheat/70 border border-teal/12 p-6 flex items-center gap-4"
              >
                <span
                  className={`w-14 h-14 rounded-full flex items-center justify-center heading-display text-2xl shrink-0 ${
                    idx === 0
                      ? 'bg-persimmon text-ivory'
                      : idx === 1
                        ? 'bg-marigold text-teal'
                        : 'bg-teal text-ivory'
                  }`}
                >
                  {member.initials}
                </span>
                <div>
                  <p className="text-base font-bold text-teal">{member.name}</p>
                  <p className="text-xs sm:text-sm text-ink/75">{member.role}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-persimmon">
                    {member.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
