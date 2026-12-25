import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone, Users } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { buildReservationWhatsAppUrl, validateReservation } from '../utils/links';
import type { FieldErrors, ReservationInput } from '../utils/links';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const TIME_SLOTS = [
  '12:30 PM',
  '1:15 PM',
  '2:00 PM',
  '6:30 PM',
  '7:15 PM',
  '8:00 PM',
  '8:45 PM',
  '9:30 PM',
];

const SEATING_OPTIONS = [
  'No Preference',
  'The Window Alcove',
  'The Main Dining Hall',
  'The Courtyard Terrace',
  'The Oak Room',
];

export function ReservePage() {
  const [searchParams] = useSearchParams();
  const initialSeating = searchParams.get('seating');

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [form, setForm] = useState<ReservationInput>({
    name: '',
    phone: '',
    date: todayStr,
    time: '8:00 PM',
    guests: '4',
    seating:
      initialSeating && SEATING_OPTIONS.includes(initialSeating)
        ? initialSeating
        : 'No Preference',
    notes: '',
  });

  const [errors, setErrors] = useState<FieldErrors<ReservationInput>>({});
  const [chatUrl, setChatUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateReservation(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setChatUrl(null);
      return;
    }

    const url = buildReservationWhatsAppUrl(SITE_CONFIG.whatsappNumber, form);
    setChatUrl(url);
  };

  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="SAVE"
        pillAsset="headline_pair"
        pillAlt="Diners toasting at Ember & Oak"
        lineOneEnd="YOUR"
        lineTwo="EVENING TABLE."
        subtitle="Fill in your preferred date, time, and seating. We validate your details and prepare a ready-to-send booking message straight to our host desk."
        wideAsset="hero_room"
        wideAlt="Ember & Oak dining room ready for evening service"
        decoration="chilli"
      />

      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Form Column */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="rounded-[20px] bg-ivory border border-teal/15 shadow-sm p-6 sm:p-10">
                <h2 className="heading-display text-3xl sm:text-4xl text-teal">
                  Reservation <span className="text-persimmon">Details</span>
                </h2>

                {chatUrl ? (
                  <div
                    role="status"
                    data-testid="reservation-confirmation"
                    className="mt-7 rounded-[18px] bg-wheat/80 border border-teal/20 p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-3 text-teal">
                      <CheckCircle2 className="w-6 h-6 text-persimmon shrink-0" />
                      <h3 className="text-xl font-bold text-teal">
                        One Last Step
                      </h3>
                    </div>

                    <p className="mt-3 text-sm font-medium text-ink leading-relaxed">
                      Press send in the chat that opens to confirm.
                    </p>

                    <dl className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4 border-y border-teal/15 py-4 text-sm">
                      <div>
                        <dt className="text-xs text-ink/60">Guest Name</dt>
                        <dd className="font-bold text-teal">{form.name}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-ink/60">Date</dt>
                        <dd className="font-bold text-teal tabular-nums">{form.date}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-ink/60">Time</dt>
                        <dd className="font-bold text-teal tabular-nums">{form.time}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-ink/60">Party Size</dt>
                        <dd className="font-bold text-teal tabular-nums">{form.guests} guests</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-ink/60">Seating</dt>
                        <dd className="font-bold text-teal">{form.seating}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-ink/60">Phone</dt>
                        <dd className="font-bold text-teal tabular-nums">{form.phone}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={chatUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-7 py-3.5 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Open Chat
                      </a>
                      <button
                        type="button"
                        onClick={() => setChatUrl(null)}
                        className="rounded-full border border-teal/25 px-6 py-3.5 text-sm font-semibold text-teal hover:bg-ivory transition-colors"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                          aria-invalid={Boolean(errors.name)}
                          placeholder="e.g. Rohan Malhotra"
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-persimmon">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="res-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                          aria-invalid={Boolean(errors.phone)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-persimmon">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label
                          htmlFor="res-date"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Date *
                        </label>
                        <input
                          id="res-date"
                          type="date"
                          min={todayStr}
                          value={form.date}
                          onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                          aria-invalid={Boolean(errors.date)}
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                        />
                        {errors.date && (
                          <p className="mt-1.5 text-xs font-medium text-persimmon">{errors.date}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-time"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Time Slot *
                        </label>
                        <select
                          id="res-time"
                          value={form.time}
                          onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))}
                          aria-invalid={Boolean(errors.time)}
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        {errors.time && (
                          <p className="mt-1.5 text-xs font-medium text-persimmon">{errors.time}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-guests"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Guests *
                        </label>
                        <input
                          id="res-guests"
                          type="number"
                          min={1}
                          max={24}
                          value={form.guests}
                          onChange={(e) => setForm((p) => ({ ...p, guests: e.target.value }))}
                          aria-invalid={Boolean(errors.guests)}
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink tabular-nums focus:border-persimmon focus:outline-none"
                        />
                        {errors.guests && (
                          <p className="mt-1.5 text-xs font-medium text-persimmon">
                            {errors.guests}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="res-seating"
                        className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                      >
                        Preferred Space
                      </label>
                      <select
                        id="res-seating"
                        value={form.seating}
                        onChange={(e) => setForm((p) => ({ ...p, seating: e.target.value }))}
                        className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                      >
                        {SEATING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                      >
                        Special Requests (Optional)
                      </label>
                      <textarea
                        id="res-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                        placeholder="Anniversary table, allergies, high chair, or cake request..."
                        className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-8 py-4 text-sm font-semibold shadow-sm hover:bg-persimmon-dark transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Reserve Table
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>

          {/* Side Policy Card */}
          <div className="lg:col-span-4 space-y-5">
            <Reveal delayMs={100}>
              <div className="rounded-[20px] bg-wheat border border-teal/12 p-6 sm:p-7 space-y-5">
                <h3 className="heading-display text-2xl text-teal">Good to Know</h3>
                <ul className="space-y-4 text-sm text-ink/80">
                  <li className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-persimmon mt-0.5 shrink-0" />
                    <span>Walk-ins are always welcome, though weekends fill fast after 7:30 PM.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-persimmon mt-0.5 shrink-0" />
                    <span>We hold reserved tables for 15 minutes past the booked slot.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="w-4 h-4 text-persimmon mt-0.5 shrink-0" />
                    <span>Groups of 8+ enjoy custom sharing menus inside The Oak Room.</span>
                  </li>
                </ul>
                <div className="pt-4 border-t border-teal/12">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal/65">
                    Prefer to call?
                  </p>
                  <a
                    href={`tel:${SITE_CONFIG.phoneHref}`}
                    className="mt-1 inline-flex items-center gap-2 text-base font-bold text-persimmon hover:underline tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
