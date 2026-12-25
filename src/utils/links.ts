import type { Dish } from '../data/menu';
import { formatINR } from './menuFilter';

export interface ReservationInput {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  notes: string;
}

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const cleanNumber = whatsappNumber.replace(/[^\d+]/g, '').replace(/^\+/, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDishWhatsAppUrl(whatsappNumber: string, dish: Dish): string {
  const message = `Hi Ember & Oak! I'd like to order ${dish.name} (${formatINR(dish.price)}). Please confirm availability.`;
  return buildWhatsAppUrl(whatsappNumber, message);
}

export function buildReservationWhatsAppUrl(
  whatsappNumber: string,
  data: ReservationInput
): string {
  const lines = [
    'Hi Ember & Oak! I would like to reserve a table:',
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Date: ${data.date}`,
    `Time: ${data.time}`,
    `Guests: ${data.guests}`,
    `Seating: ${data.seating}`,
  ];
  if (data.notes.trim()) {
    lines.push(`Special Notes: ${data.notes.trim()}`);
  }
  return buildWhatsAppUrl(whatsappNumber, lines.join('\n'));
}

export function validateReservation(input: ReservationInput): FieldErrors<ReservationInput> {
  const errors: FieldErrors<ReservationInput> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const phoneDigits = input.phone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Enter a valid phone number (at least 10 digits).';
  }

  if (!input.date) {
    errors.date = 'Choose your preferred dining date.';
  }

  if (!input.time) {
    errors.time = 'Select a reservation time slot.';
  }

  const guestsNum = Number(input.guests);
  if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > 24) {
    errors.guests = 'Party size must be between 1 and 24 guests.';
  }

  return errors;
}

export function validateContact(input: ContactInput): FieldErrors<ContactInput> {
  const errors: FieldErrors<ContactInput> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Share at least a short message (10+ characters).';
  }

  return errors;
}
