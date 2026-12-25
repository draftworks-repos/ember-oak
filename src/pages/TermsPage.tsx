import { SITE_CONFIG } from '../data/config';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const TERMS = [
  {
    title: 'Reservations & Seating',
    body: 'Table requests sent through our chat link are confirmed once our host desk replies. We hold confirmed tables for 15 minutes past the booked slot.',
  },
  {
    title: 'Menu Availability & Pricing',
    body: 'Dishes are prepared fresh daily with seasonal ingredients. Listed prices are in Indian Rupees (₹) and are subject to applicable taxes and seasonal updates.',
  },
  {
    title: 'Allergens & Dietary Requests',
    body: 'Please mention nut, dairy, gluten, or spice sensitivities when ordering or reserving. While our kitchen takes every precaution, shared tandoor and grill surfaces handle multiple ingredients.',
  },
  {
    title: 'Private Events & Large Groups',
    body: 'Bookings for The Oak Room or parties of 8 or more guests may require an advance deposit and preset menu confirmation prior to service.',
  },
];

export function TermsPage() {
  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="HOUSE"
        pillAsset="dish_dal"
        pillAlt="24-Hour Dal Ember"
        lineOneEnd="RULES &"
        lineTwo="TERMS."
        subtitle="Simple expectations regarding reservations, seasonal pricing, dietary notes, and private dining at Ember & Oak."
        wideAsset="env_terrace"
        wideAlt="Ember & Oak terrace dining"
        decoration="chilli"
      />

      <section className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10 pb-24">
        <Reveal>
          <div className="rounded-[20px] bg-wheat/65 border border-teal/12 p-6 sm:p-10 divide-y divide-teal/12">
            {TERMS.map((item) => (
              <div key={item.title} className="py-6 first:pt-0 last:pb-0">
                <h2 className="heading-display text-2xl sm:text-3xl text-teal">{item.title}</h2>
                <p className="mt-2.5 text-sm sm:text-base text-ink/80 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink/60">
            Last updated: December 2026 · {SITE_CONFIG.brandName}
          </p>
        </Reveal>
      </section>
    </div>
  );
}
