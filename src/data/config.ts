import type { AssetKey } from './assets';

export interface HoursRow {
  days: string;
  time: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  role: string;
  rating: number;
  quote: string;
  isSample: boolean;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  isSample: boolean;
}

export interface SpaceItem {
  id: string;
  name: string;
  capacity: string;
  summary: string;
  details: string[];
  assetKey: AssetKey;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: 'flame' | 'users' | 'wine' | 'trees';
}

export const SITE_CONFIG = {
  brandName: 'Ember & Oak',
  tagline: 'Wood-fire kitchen & clay tandoor dining house.',
  description:
    'Built around an open oak hearth and blazing clay tandoor, Ember & Oak serves seasonal Indian plates and wood-roasted classics meant to be shared slowly.',
  phoneDisplay: '+91XXXXXXXXXX',
  phoneHref: '+91XXXXXXXXXX',
  whatsappNumber: '91XXXXXXXXXX',
  email: 'hello@emberandoak.in',
  addressLine1: '24 Banyan Courtyard, Indiranagar',
  addressLine2: 'Bengaluru, Karnataka 560038',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru+Karnataka',
  hoursShort: 'Mon – Sun · 12:00 PM – 11:30 PM',
  hours: [
    { days: 'Mon – Thu', time: '12:00 PM – 11:00 PM' },
    { days: 'Fri – Sat', time: '12:00 PM – 12:00 AM' },
    { days: 'Sunday', time: '12:00 PM – 10:30 PM' },
  ] as HoursRow[],
  socials: {
    instagram: 'https://instagram.com/emberandoak',
    facebook: 'https://facebook.com/emberandoak',
    x: 'https://x.com/emberandoak',
  },
  sampleNotice:
    'Sample rating, stats, and guest reviews shown below until replaced with verified figures.',
  rating: {
    score: '4.8',
    outOf: '5',
    countLabel: '2.1K',
    isSample: true,
  },
  avatarInitials: ['AK', 'RM', 'SN'],
  stats: [
    { id: 'years', value: '12+', label: 'Years of Craft', isSample: true },
    { id: 'dishes', value: '35+', label: 'Wood-Fire Dishes', isSample: true },
    { id: 'awards', value: '18', label: 'Culinary Honours', isSample: true },
  ] as StatItem[],
  reviews: [
    {
      id: 'rev-1',
      author: 'Ananya Kulkarni',
      initials: 'AK',
      role: 'Weekend Diner',
      rating: 5,
      quote:
        'Every course arrived with unmistakable oak smoke and bright spices. The atmosphere, pacing, and warmth at the table felt completely unforgettable.',
      isSample: true,
    },
    {
      id: 'rev-2',
      author: 'Rohan Malhotra',
      initials: 'RM',
      role: 'Family Celebration Host',
      rating: 5,
      quote:
        'A genuinely inviting dining room from first toast to warm gulab jamun. Easily our favourite spot for long dinners in the neighbourhood.',
      isSample: true,
    },
    {
      id: 'rev-3',
      author: 'Shruti Nair',
      initials: 'SN',
      role: 'Regular Guest',
      rating: 5,
      quote:
        'The paneer tikka and slow-simmered dal carry that deep clay-oven flavour you rarely find done this carefully anywhere else.',
      isSample: true,
    },
    {
      id: 'rev-4',
      author: 'Vikram Deshmukh',
      initials: 'VD',
      role: 'Private Dining Guest',
      rating: 5,
      quote:
        'Hosted twelve friends inside The Oak Room and the whole evening flowed effortlessly—crisp service, generous platters, zero rush.',
      isSample: true,
    },
  ] as ReviewItem[],
  environmentFeatures: [
    {
      id: 'intimate',
      title: 'Intimate Dining',
      description: 'Soft amber pendants and hushed timber booths built for unhurried conversation.',
      icon: 'flame',
    },
    {
      id: 'private',
      title: 'Private Events',
      description: 'Curated tasting menus and dedicated hosts for milestones up to 24 guests.',
      icon: 'users',
    },
    {
      id: 'bar',
      title: 'Spice-Forward Bar',
      description: 'Small-batch coolers, botanical mocktails, and cooling house-churned lassi.',
      icon: 'wine',
    },
    {
      id: 'terrace',
      title: 'Open-Air Terrace',
      description: 'Lantern-lit courtyard tables surrounded by palms and evening breeze.',
      icon: 'trees',
    },
  ] as FeatureItem[],
  spaces: [
    {
      id: 'window',
      name: 'The Window Alcove',
      capacity: '2 – 4 Guests',
      summary:
        'Tucked beside floor-to-ceiling timber frames, ideal for quiet lunches and golden-hour dinners.',
      details: [
        'Warm natural daylight by afternoon',
        'Corner booth acoustics for conversation',
        'Direct view of the lantern courtyard',
      ],
      assetKey: 'env_window',
    },
    {
      id: 'hall',
      name: 'The Main Dining Hall',
      capacity: '2 – 10 Guests',
      summary:
        'Our beating heart overlooking the glowing oak hearth, layered with terracotta plaster and hand-turned chairs.',
      details: [
        'Full view of the open tandoor pass',
        'Acoustic oak slats for comfortable warmth',
        'Best for energetic group dinners',
      ],
      assetKey: 'env_hall',
    },
    {
      id: 'terrace',
      name: 'The Courtyard Terrace',
      capacity: '2 – 12 Guests',
      summary:
        'Breezy outdoor seating beneath string lights and potted palms, welcoming evening gatherings year-round.',
      details: [
        'Weather-shaded pergola seating',
        'Warm lantern lighting after dusk',
        'Lively weekend acoustic ambiance',
      ],
      assetKey: 'env_terrace',
    },
    {
      id: 'private',
      name: 'The Oak Room',
      capacity: '8 – 24 Guests',
      summary:
        'A secluded private dining suite with a single long slab table, bespoke family-style feasts, and dedicated service.',
      details: [
        'Custom set menu from the chef',
        'Dedicated floor host and bar station',
        'Ideal for birthdays, team dinners & celebrations',
      ],
      assetKey: 'env_private',
    },
  ] as SpaceItem[],
  storyMilestones: [
    {
      year: '2014',
      title: 'The First Clay Oven',
      body: 'Started with a single hand-built tandoor, a stack of seasoned oak, and twelve heirloom family recipes.',
    },
    {
      year: '2018',
      title: 'Banyan Courtyard Home',
      body: 'Moved into our sunlit timber dining room, opening the open-fire grill and garden terrace to the neighbourhood.',
    },
    {
      year: '2022',
      title: 'The Oak Room Opens',
      body: 'Added an intimate 24-seat private dining room dedicated to slow-cooked celebratory feasts and tasting menus.',
    },
    {
      year: 'Today',
      title: 'Fresh Fire, Every Evening',
      body: 'Every spice blend is roasted whole and ground each morning; every flatbread hits hot clay seconds before serving.',
    },
  ],
  teamInitials: [
    { initials: 'KS', name: 'Kabir Sen', role: 'Head of Fire & Kitchen', note: 'Sample' },
    { initials: 'MP', name: 'Meera Patel', role: 'Pastry & Beverage Lead', note: 'Sample' },
    { initials: 'AR', name: 'Arjun Rao', role: 'Floor & Hospitality Director', note: 'Sample' },
  ],
};
