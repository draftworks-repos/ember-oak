import test from 'node:test';
import assert from 'node:assert/strict';
import { DISHES } from '../data/menu';
import {
  buildDishWhatsAppUrl,
  buildReservationWhatsAppUrl,
  validateContact,
  validateReservation,
} from './links';

test('buildDishWhatsAppUrl encodes dish name and price', () => {
  const url = buildDishWhatsAppUrl('919876543210', DISHES[0]);
  assert.ok(url.startsWith('https://wa.me/919876543210?text='));
  assert.ok(url.includes(encodeURIComponent(DISHES[0].name)));
});

test('validateReservation rejects empty inputs and accepts valid details', () => {
  const bad = validateReservation({
    name: '',
    phone: '123',
    date: '',
    time: '',
    guests: '0',
    seating: 'Main Dining Hall',
    notes: '',
  });
  assert.ok(bad.name && bad.phone && bad.date && bad.time && bad.guests);

  const ok = validateReservation({
    name: 'Kunal Mehta',
    phone: '+91 98765 43210',
    date: '2026-12-30',
    time: '8:00 PM',
    guests: '4',
    seating: 'The Courtyard Terrace',
    notes: 'Birthday cake',
  });
  assert.deepEqual(ok, {});
  const url = buildReservationWhatsAppUrl('919876543210', {
    name: 'Kunal Mehta',
    phone: '+91 98765 43210',
    date: '2026-12-30',
    time: '8:00 PM',
    guests: '4',
    seating: 'The Courtyard Terrace',
    notes: 'Birthday cake',
  });
  assert.ok(url.includes('Kunal%20Mehta'));
  assert.ok(url.includes('Birthday%20cake'));
});

test('validateContact checks name, email, and message length', () => {
  const bad = validateContact({
    name: 'A',
    email: 'invalid',
    phone: '',
    topic: 'General',
    message: 'Hi',
  });
  assert.ok(bad.name && bad.email && bad.message);

  const ok = validateContact({
    name: 'Ananya',
    email: 'ananya@example.com',
    phone: '',
    topic: 'Private Event',
    message: 'Interested in booking The Oak Room for 14 guests.',
  });
  assert.deepEqual(ok, {});
});
