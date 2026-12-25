import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { buildWhatsAppUrl, validateContact } from '../utils/links';
import type { ContactInput, FieldErrors } from '../utils/links';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const INITIAL_CONTACT: ContactInput = {
  name: '',
  email: '',
  phone: '',
  topic: 'General Enquiry',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactInput>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<FieldErrors<ContactInput>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContact(form);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  const chatMessage = `Hi Ember & Oak! (${form.topic}) My name is ${form.name}. ${form.message}`;

  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="FIND"
        pillAsset="env_terrace"
        pillAlt="Courtyard terrace"
        lineOneEnd="OUR"
        lineTwo="COURTYARD."
        subtitle="Questions about private dining, dietary requests, or tonight's service? Reach us by phone, chat, email, or the note box below."
        wideAsset="env_private"
        wideAlt="Private dining table inside Ember & Oak"
        decoration="leaf"
      />

      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="rounded-[20px] bg-wheat border border-teal/12 p-6 sm:p-8 space-y-6">
                <h2 className="heading-display text-3xl text-teal">
                  Visit &amp; <span className="text-persimmon">Reach Us</span>
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-ivory text-persimmon flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-bold text-teal">Address</p>
                      <p className="mt-0.5 text-ink/80">
                        {SITE_CONFIG.addressLine1}
                        <br />
                        {SITE_CONFIG.addressLine2}
                      </p>
                      <a
                        href={SITE_CONFIG.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-persimmon hover:underline"
                      >
                        Directions
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-4 border-t border-teal/12">
                    <span className="w-10 h-10 rounded-full bg-ivory text-persimmon flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-bold text-teal">Phone &amp; Chat</p>
                      <a
                        href={`tel:${SITE_CONFIG.phoneHref}`}
                        className="mt-0.5 block text-ink/85 hover:text-persimmon font-medium tabular-nums"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          SITE_CONFIG.whatsappNumber,
                          'Hi Ember & Oak! I have a question.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-veg hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Open Chat
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-4 border-t border-teal/12">
                    <span className="w-10 h-10 rounded-full bg-ivory text-persimmon flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-bold text-teal">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-0.5 block text-ink/85 hover:text-persimmon font-medium break-all"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-4 border-t border-teal/12">
                    <span className="w-10 h-10 rounded-full bg-ivory text-persimmon flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div className="flex-1">
                      <p className="font-bold text-teal">Opening Hours</p>
                      <ul className="mt-1.5 space-y-1">
                        {SITE_CONFIG.hours.map((row) => (
                          <li
                            key={row.days}
                            className="flex items-center justify-between gap-2 text-xs sm:text-sm text-ink/75"
                          >
                            <span>{row.days}</span>
                            <span className="font-medium text-teal tabular-nums">{row.time}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <div className="rounded-[20px] bg-ivory border border-teal/15 shadow-sm p-6 sm:p-10">
                <h2 className="heading-display text-3xl sm:text-4xl text-teal">
                  Send a <span className="text-persimmon">Message</span>
                </h2>
                <p className="mt-2 text-sm text-ink/75">
                  We reply to most messages within a few hours during service days.
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-8 rounded-[18px] bg-wheat/80 border border-teal/20 p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-3 text-teal">
                      <CheckCircle2 className="w-6 h-6 text-persimmon shrink-0" />
                      <h3 className="text-lg font-bold text-teal">
                        Almost Done
                      </h3>
                    </div>
                    <p className="mt-3 text-sm text-ink/85 leading-relaxed">
                      Thank you, <strong>{form.name}</strong>. Press send in the chat that opens
                      to confirm.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, chatMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-6 py-3 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Open Chat
                      </a>
                      <a
                        href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                          `${form.topic} — ${form.name}`
                        )}&body=${encodeURIComponent(form.message)}`}
                        className="inline-flex items-center gap-2 rounded-full bg-teal text-ivory px-6 py-3 text-sm font-semibold hover:bg-teal-soft transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        Email
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(INITIAL_CONTACT);
                          setSubmitted(false);
                        }}
                        className="rounded-full border border-teal/25 px-5 py-3 text-sm font-semibold text-teal hover:bg-ivory transition-colors"
                      >
                        Write Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                          aria-invalid={Boolean(errors.name)}
                          placeholder="Your name"
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-persimmon">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                          aria-invalid={Boolean(errors.email)}
                          placeholder="you@example.com"
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-persimmon">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Phone (Optional)
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                        >
                          Topic
                        </label>
                        <select
                          id="contact-topic"
                          value={form.topic}
                          onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                          className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none"
                        >
                          <option>General Enquiry</option>
                          <option>Private Event / The Oak Room</option>
                          <option>Catering &amp; Large Orders</option>
                          <option>Dietary &amp; Allergens</option>
                          <option>Feedback</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold uppercase tracking-wider text-teal/80 mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                        aria-invalid={Boolean(errors.message)}
                        placeholder="Tell us how we can help..."
                        className="w-full rounded-[14px] bg-wheat/45 border border-teal/15 px-4 py-3 text-sm text-ink focus:border-persimmon focus:outline-none resize-y"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-persimmon">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="rounded-full bg-persimmon text-ivory px-8 py-3.5 text-sm font-semibold shadow-sm hover:bg-persimmon-dark transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
