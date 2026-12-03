import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateNights,
  calculateRateBreakdown,
  filterCompatibleSuites,
  formatMoney,
  generateDemoBookingReference,
  isValidEmail,
  PRIVATE_TRANSFER_USD,
  SuiteSpec,
  SeasonalOffer,
  validateBookingGuestForm,
  validateStayQuery
} from './resortBooking';

const mockSuites: SuiteSpec[] = [
  {
    id: 'pavilion-1',
    name: 'Beachfront Pool Pavilion',
    category: 'Beachfront Villa',
    nightlyRateUsd: 1200,
    maxAdults: 2,
    maxChildren: 1,
    maxTotalGuests: 3,
    areaSqm: 165,
    bedConfig: '1 King Canopy Bed',
    viewType: 'Direct Lagoon & Beach',
    tagline: 'Private plunge pool steps from powder sand',
    description: 'Architectural teak sanctuary.',
    image: '/test.jpg',
    highlights: ['Private pool'],
    availableRooms: 4
  },
  {
    id: 'estate-2',
    name: 'Two-Bedroom Ocean Sanctuary',
    category: 'Overwater Residence',
    nightlyRateUsd: 2600,
    maxAdults: 4,
    maxChildren: 2,
    maxTotalGuests: 6,
    areaSqm: 340,
    bedConfig: '2 King Canopy Suites',
    viewType: 'Panoramic Coral Cove',
    tagline: 'Dual-pavilion residence',
    description: 'Expansive waterfront living.',
    image: '/test2.jpg',
    highlights: ['Butler service'],
    availableRooms: 2
  }
];

const honeymoodOffer: SeasonalOffer = {
  id: 'sanctuary-4',
  title: 'Extended Sanctuary Retreat',
  subtitle: 'Complimentary fourth night equivalent',
  discountPercent: 20,
  minNights: 4,
  validThrough: '2026-12-20',
  inclusions: ['Daily breakfast'],
  terms: 'Minimum 4 nights.',
  badgeLabel: '20% Privilege'
};

test('calculateNights computes exact night count and rejects reversed dates', () => {
  assert.equal(calculateNights('2026-06-10', '2026-06-14'), 4);
  assert.equal(calculateNights('2026-06-14', '2026-06-14'), 0);
  assert.equal(calculateNights('2026-06-15', '2026-06-10'), 0);
  assert.equal(calculateNights('2026-02-30', '2026-03-02'), 0);
});

test('validateStayQuery catches invalid date ordering and room limits', () => {
  const valid = validateStayQuery({
    checkIn: '2026-07-01',
    checkOut: '2026-07-05',
    adults: 2,
    children: 1,
    rooms: 1
  });
  assert.equal(valid.valid, true);

  const reversed = validateStayQuery({
    checkIn: '2026-07-05',
    checkOut: '2026-07-01',
    adults: 2,
    children: 0,
    rooms: 1
  });
  assert.equal(reversed.valid, false);
  assert.ok(reversed.errors.checkOut);
});

test('filterCompatibleSuites enforces room capacity and inventory', () => {
  const smallParty = filterCompatibleSuites(mockSuites, {
    checkIn: '2026-07-01',
    checkOut: '2026-07-05',
    adults: 2,
    children: 0,
    rooms: 1
  });
  assert.equal(smallParty.length, 2);

  const largePartySingleRoom = filterCompatibleSuites(mockSuites, {
    checkIn: '2026-07-01',
    checkOut: '2026-07-05',
    adults: 4,
    children: 0,
    rooms: 1
  });
  assert.equal(largePartySingleRoom.length, 1);
  assert.equal(largePartySingleRoom[0].id, 'estate-2');

  const tooManyRooms = filterCompatibleSuites(mockSuites, {
    checkIn: '2026-07-01',
    checkOut: '2026-07-05',
    adults: 4,
    children: 0,
    rooms: 3
  });
  assert.equal(tooManyRooms.length, 1);
  assert.equal(tooManyRooms[0].id, 'pavilion-1');
});

test('calculateRateBreakdown applies seasonal offer discount, taxes, and transfer', () => {
  const breakdown = calculateRateBreakdown({
    suite: mockSuites[0],
    query: { checkIn: '2026-08-01', checkOut: '2026-08-05', adults: 2, children: 0, rooms: 1 },
    offer: honeymoodOffer,
    includePrivateTransfer: true
  });
  assert.equal(breakdown.nights, 4);
  assert.equal(breakdown.subtotalUsd, 4800);
  assert.equal(breakdown.offerApplied, true);
  assert.equal(breakdown.offerDiscountUsd, 960);
  // discounted = 3840, tax 18% = 691, transfer = 280 -> 4811
  assert.equal(breakdown.taxesAndServiceUsd, 691);
  assert.equal(breakdown.transferFeeUsd, PRIVATE_TRANSFER_USD);
  assert.equal(breakdown.totalUsd, 3840 + 691 + PRIVATE_TRANSFER_USD);

  const ineligible = calculateRateBreakdown({
    suite: mockSuites[0],
    query: { checkIn: '2026-08-01', checkOut: '2026-08-03', adults: 2, children: 0, rooms: 1 },
    offer: honeymoodOffer,
    includePrivateTransfer: false
  });
  assert.equal(ineligible.offerApplied, false);
  assert.equal(ineligible.offerDiscountUsd, 0);
});

test('formatMoney converts and formats USD, EUR, GBP accurately', () => {
  assert.equal(formatMoney(1000, 'USD'), '$1,000');
  assert.equal(formatMoney(1000, 'EUR'), '€920');
  assert.equal(formatMoney(1000, 'GBP'), '£790');
});

test('validateBookingGuestForm validates name, email, and phone digits', () => {
  assert.equal(isValidEmail('guest@soraiacove.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);

  const bad = validateBookingGuestForm({
    fullName: 'A',
    email: 'nope',
    phone: '123',
    specialRequests: ''
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName && bad.errors.email && bad.errors.phone);

  const good = validateBookingGuestForm({
    fullName: 'Elena Rostova',
    email: 'elena@example.com',
    phone: '+1 (415) 555-0192',
    specialRequests: 'Late arrival'
  });
  assert.equal(good.valid, true);
  assert.match(generateDemoBookingReference('pavilion-1', '2026-08-01'), /^SC-PAV-260801-DEMO$/);
});
