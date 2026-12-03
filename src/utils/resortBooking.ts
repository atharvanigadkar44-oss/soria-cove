export type CurrencyCode = 'USD' | 'EUR' | 'GBP';
export type LocaleCode = 'en' | 'fr' | 'es';

export interface SuiteSpec {
  id: string;
  name: string;
  category: 'Beachfront Villa' | 'Canopy Suite' | 'Overwater Residence';
  nightlyRateUsd: number;
  maxAdults: number;
  maxChildren: number;
  maxTotalGuests: number;
  areaSqm: number;
  bedConfig: string;
  viewType: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  availableRooms: number;
}

export interface StayQuery {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
}

export interface SeasonalOffer {
  id: string;
  title: string;
  subtitle: string;
  discountPercent: number;
  minNights: number;
  validThrough: string;
  inclusions: string[];
  terms: string;
  badgeLabel: string;
}

export interface RateBreakdown {
  nights: number;
  nightlyRateUsd: number;
  roomsCount: number;
  subtotalUsd: number;
  offerDiscountUsd: number;
  offerApplied: boolean;
  transferFeeUsd: number;
  taxesAndServiceUsd: number;
  totalUsd: number;
}

export interface BookingGuestForm {
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; rate: number; locale: string }> = {
  USD: { symbol: '$', rate: 1, locale: 'en-US' },
  EUR: { symbol: '€', rate: 0.92, locale: 'de-DE' },
  GBP: { symbol: '£', rate: 0.79, locale: 'en-GB' }
};

export const TAX_AND_SERVICE_RATE = 0.18; // 10% service charge + 8% local hospitality tax
export const PRIVATE_TRANSFER_USD = 280;

export function parseIsoDate(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseIsoDate(checkIn);
  const end = parseIsoDate(checkOut);
  if (!start || !end) return 0;
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 0;
}

export function validateStayQuery(query: StayQuery): ValidationResult {
  const errors: Record<string, string> = {};
  const start = parseIsoDate(query.checkIn);
  const end = parseIsoDate(query.checkOut);

  if (!start) errors.checkIn = 'Please enter a valid check-in date.';
  if (!end) errors.checkOut = 'Please enter a valid check-out date.';

  if (start && end) {
    const nights = calculateNights(query.checkIn, query.checkOut);
    if (nights < 1) {
      errors.checkOut = 'Check-out must be at least one night after check-in.';
    } else if (nights > 30) {
      errors.checkOut = 'Online reservation requests support stays up to 30 nights.';
    }
  }

  if (!Number.isInteger(query.adults) || query.adults < 1 || query.adults > 12) {
    errors.adults = 'Select between 1 and 12 adults.';
  }
  if (!Number.isInteger(query.children) || query.children < 0 || query.children > 8) {
    errors.children = 'Select between 0 and 8 children.';
  }
  if (!Number.isInteger(query.rooms) || query.rooms < 1 || query.rooms > 6) {
    errors.rooms = 'Select between 1 and 6 villas or suites.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function isSuiteCompatible(suite: SuiteSpec, query: StayQuery): boolean {
  if (query.rooms > suite.availableRooms) return false;
  const adultsPerRoom = Math.ceil(query.adults / Math.max(1, query.rooms));
  const totalPerRoom = Math.ceil((query.adults + query.children) / Math.max(1, query.rooms));
  return adultsPerRoom <= suite.maxAdults && totalPerRoom <= suite.maxTotalGuests;
}

export function filterCompatibleSuites(suites: SuiteSpec[], query: StayQuery): SuiteSpec[] {
  return suites.filter(suite => isSuiteCompatible(suite, query));
}

export function calculateRateBreakdown(params: {
  suite: SuiteSpec;
  query: StayQuery;
  offer?: SeasonalOffer | null;
  includePrivateTransfer?: boolean;
}): RateBreakdown {
  const nights = Math.max(1, calculateNights(params.query.checkIn, params.query.checkOut));
  const roomsCount = Math.max(1, params.query.rooms);
  const subtotalUsd = params.suite.nightlyRateUsd * nights * roomsCount;

  const offerEligible = Boolean(params.offer && nights >= params.offer.minNights);
  const offerDiscountUsd =
    offerEligible && params.offer
      ? Math.round(subtotalUsd * (params.offer.discountPercent / 100))
      : 0;

  const discountedRoomUsd = Math.max(0, subtotalUsd - offerDiscountUsd);
  const transferFeeUsd = params.includePrivateTransfer ? PRIVATE_TRANSFER_USD : 0;
  const taxesAndServiceUsd = Math.round(discountedRoomUsd * TAX_AND_SERVICE_RATE);
  const totalUsd = discountedRoomUsd + taxesAndServiceUsd + transferFeeUsd;

  return {
    nights,
    nightlyRateUsd: params.suite.nightlyRateUsd,
    roomsCount,
    subtotalUsd,
    offerDiscountUsd,
    offerApplied: offerEligible,
    transferFeeUsd,
    taxesAndServiceUsd,
    totalUsd
  };
}

export function convertUsdAmount(amountUsd: number, currency: CurrencyCode): number {
  const cfg = CURRENCY_CONFIG[currency];
  return Math.round(amountUsd * cfg.rate);
}

export function formatMoney(amountUsd: number, currency: CurrencyCode): string {
  const cfg = CURRENCY_CONFIG[currency];
  const converted = convertUsdAmount(amountUsd, currency);
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateBookingGuestForm(form: BookingGuestForm): ValidationResult {
  const errors: Record<string, string> = {};
  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the primary guest full name.';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Please enter a valid contact phone number (at least 7 digits).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function generateDemoBookingReference(suiteId: string, checkIn: string): string {
  const code = suiteId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 3).toUpperCase() || 'SRC';
  const dateTag = checkIn.replace(/-/g, '').slice(2) || '260000';
  return `SC-${code}-${dateTag}-DEMO`;
}

export function getDefaultStayDates(baseDate = new Date()): { checkIn: string; checkOut: string } {
  const inDate = new Date(Date.UTC(baseDate.getUTCFullYear(), baseDate.getUTCMonth(), baseDate.getUTCDate() + 14));
  const outDate = new Date(Date.UTC(baseDate.getUTCFullYear(), baseDate.getUTCMonth(), baseDate.getUTCDate() + 18));
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { checkIn: fmt(inDate), checkOut: fmt(outDate) };
}
