import { SITE_CONFIG } from '../data/config';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const SECTIONS = [
  {
    title: 'Information You Share',
    body: 'When you fill out our reservation or contact forms, your name, phone number, email address, and dining notes are kept strictly in your browser to compose a message for our host desk. We do not store personal data on external servers from this site.',
  },
  {
    title: 'External Messaging & Map Links',
    body: 'Clicking "Order", "Open Chat", or "Directions" opens external messaging or mapping services governed by their own privacy policies.',
  },
  {
    title: 'Analytics & Cookies',
    body: 'This website does not run invasive advertising trackers or sell visitor information. Standard hosting logs may record basic performance metrics.',
  },
  {
    title: 'Updates & Contact',
    body: `If you have any questions about how ${SITE_CONFIG.brandName} handles guest information, email us at ${SITE_CONFIG.email} or call ${SITE_CONFIG.phoneDisplay}.`,
  },
];

export function PrivacyPage() {
  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="YOUR"
        pillAsset="env_window"
        pillAlt="Window alcove"
        lineOneEnd="DATA &"
        lineTwo="PRIVACY."
        subtitle="Plain-language details on how Ember & Oak handles reservation notes, contact messages, and external links."
        wideAsset="env_hall"
        wideAlt="Ember & Oak dining hall"
        decoration="leaf"
      />

      <section className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10 pb-24">
        <Reveal>
          <div className="rounded-[20px] bg-wheat/65 border border-teal/12 p-6 sm:p-10 divide-y divide-teal/12">
            {SECTIONS.map((sec) => (
              <div key={sec.title} className="py-6 first:pt-0 last:pb-0">
                <h2 className="heading-display text-2xl sm:text-3xl text-teal">{sec.title}</h2>
                <p className="mt-2.5 text-sm sm:text-base text-ink/80 leading-relaxed">
                  {sec.body}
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
