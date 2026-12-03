import { useState } from 'react';
import { Calendar, ChevronDown, Minus, Plus, Users } from 'lucide-react';
import LightRays from '../reactbits/LightRays';
import SplitText from '../reactbits/SplitText';
import RotatingText from '../reactbits/RotatingText';
import BlurText from '../reactbits/BlurText';
import TextType from '../reactbits/TextType';
import FadeContent from '../reactbits/FadeContent';
import { RESORT_IMAGES, UI_COPY } from '../../data/resortData';
import {
  calculateNights,
  CurrencyCode,
  LocaleCode,
  StayQuery,
  validateStayQuery
} from '../../utils/resortBooking';

interface HeroSectionProps {
  locale: LocaleCode;
  currency: CurrencyCode;
  stayQuery: StayQuery;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onUpdateStayQuery: (next: StayQuery) => void;
  onCheckAvailability: (query: StayQuery) => void;
  onOpenReserve: () => void;
}

export function HeroSection({
  locale,
  currency,
  stayQuery,
  onChangeCurrency,
  onUpdateStayQuery,
  onCheckAvailability,
  onOpenReserve
}: HeroSectionProps) {
  const [queryError, setQueryError] = useState<string | null>(null);
  const copy = UI_COPY[locale];
  const nights = calculateNights(stayQuery.checkIn, stayQuery.checkOut);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateStayQuery(stayQuery);
    if (!result.valid) {
      setQueryError(Object.values(result.errors)[0] || 'Please check your stay dates.');
      return;
    }
    setQueryError(null);
    onCheckAvailability(stayQuery);
  };

  const adjustGuest = (field: 'adults' | 'children' | 'rooms', delta: number, min: number, max: number) => {
    const nextVal = Math.min(max, Math.max(min, stayQuery[field] + delta));
    onUpdateStayQuery({ ...stayQuery, [field]: nextVal });
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#10201D] text-[#F3EFE7] pt-24 pb-10"
    >
      {/* Background Resort Twilight Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={RESORT_IMAGES.hero}
          alt="Soraia Cove twilight infinity pool and private rainforest headland villas"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#10201D]/72 via-[#10201D]/45 to-[#10201D]/92" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10201D]/85 via-[#10201D]/50 to-transparent" />
      </div>

      {/* React Bits WebGL2 LightRays Overlay */}
      <LightRays
        raysOrigin="top-right"
        raysColor="#E8CFA7"
        raysSpeed={0.7}
        lightSpread={0.8}
        rayLength={1.35}
        opacity={0.38}
        className="z-[1]"
      />

      {/* Center Hero Editorial Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10 py-8 sm:py-10">
        <div className="max-w-3xl">
          <div className="mb-4 sm:mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#DEC29B]">
            <span>Palawan Archipelago · Private Cove Sanctuary</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-normal leading-[1.06] tracking-tight text-[#F3EFE7] drop-shadow-sm">
            <SplitText
              tag="span"
              text={copy.heroHeadline}
              effect="rise"
              splitType="words, chars"
              delay={20}
              duration={0.72}
              trigger="load"
              textAlign="left"
              className="block"
            />
            <span className="mt-1 flex flex-wrap items-baseline gap-x-3 text-[#DEC29B] italic font-normal">
              <span>Experience</span>
              <RotatingText
                texts={['the Extraordinary', 'Coastal Stillness', 'Timeless Luxury', 'Rainforest Calm']}
                rotationInterval={4600}
                staggerDuration={0.014}
                mainClassName="inline-flex text-[#DEC29B]"
              />
            </span>
          </h1>

          <div className="mt-5 sm:mt-6 max-w-xl">
            <BlurText
              text={copy.heroSubhead}
              delay={38}
              animateBy="words"
              direction="bottom"
              className="text-base sm:text-lg leading-relaxed text-[#F3EFE7]/90 font-light"
            />
          </div>

          <div className="mt-4 min-h-[1.5rem] text-xs tracking-[0.18em] uppercase text-[#DEC29B]">
            <TextType
              text={[
                '42 Secluded Private Pool Villas',
                'Botanical Rainforest Spa & Basalt Pools',
                'Overwater Candlelit Coastal Dining'
              ]}
              typingSpeed={42}
              deletingSpeed={22}
              pauseDuration={2600}
              cursorCharacter="_"
            />
          </div>

          <FadeContent delay={180} yOffset={14} className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenReserve}
              className="bg-[#C5A477] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#172D29] font-semibold hover:bg-[#DEC29B] transition-colors cursor-pointer"
            >
              {copy.reserveStay}
            </button>
            <a
              href="#villas"
              className="border border-[#F3EFE7]/35 bg-[#10201D]/55 backdrop-blur-sm px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F3EFE7] hover:border-[#C5A477] hover:text-[#C5A477] transition-colors"
            >
              {copy.exploreResort}
            </a>
          </FadeContent>
        </div>
      </div>

      {/* Floating Availability Search Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <form
          onSubmit={handleSubmit}
          aria-label="Check Suite Availability"
          className="border border-[#C5A477]/30 bg-[#172D29]/92 backdrop-blur-md p-4 sm:p-5 shadow-2xl"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            {/* Check-in */}
            <div className="md:col-span-3">
              <label
                htmlFor="hero-checkin"
                className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#C5A477] mb-1.5"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                Check-In
              </label>
              <input
                id="hero-checkin"
                type="date"
                value={stayQuery.checkIn}
                onChange={e => onUpdateStayQuery({ ...stayQuery, checkIn: e.target.value })}
                className="w-full border border-[#F3EFE7]/20 bg-[#10201D] px-3 py-2.5 text-sm text-[#F3EFE7] tabular-nums focus:border-[#C5A477] focus:outline-none"
              />
            </div>

            {/* Check-out */}
            <div className="md:col-span-3">
              <label
                htmlFor="hero-checkout"
                className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#C5A477] mb-1.5"
              >
                <span>Check-Out</span>
                {nights > 0 && (
                  <span className="text-[#F3EFE7]/70 tabular-nums">
                    {nights} {nights === 1 ? 'Night' : 'Nights'}
                  </span>
                )}
              </label>
              <input
                id="hero-checkout"
                type="date"
                value={stayQuery.checkOut}
                onChange={e => onUpdateStayQuery({ ...stayQuery, checkOut: e.target.value })}
                className="w-full border border-[#F3EFE7]/20 bg-[#10201D] px-3 py-2.5 text-sm text-[#F3EFE7] tabular-nums focus:border-[#C5A477] focus:outline-none"
              />
            </div>

            {/* Guests & Suites */}
            <div className="md:col-span-4 grid grid-cols-3 gap-2">
              <div className="border border-[#F3EFE7]/20 bg-[#10201D] px-2.5 py-1.5">
                <span className="flex items-center gap-1 text-[10px] uppercase tracking-[0.15em] text-[#A9A18F]">
                  <Users className="w-3 h-3" aria-hidden="true" />
                  Adults
                </span>
                <div className="mt-1 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Decrease adults"
                    onClick={() => adjustGuest('adults', -1, 1, 12)}
                    className="p-1 text-[#C5A477] hover:text-[#F3EFE7] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span data-testid="hero-adults-count" className="text-sm font-medium tabular-nums">
                    {stayQuery.adults}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase adults"
                    onClick={() => adjustGuest('adults', 1, 1, 12)}
                    className="p-1 text-[#C5A477] hover:text-[#F3EFE7] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="border border-[#F3EFE7]/20 bg-[#10201D] px-2.5 py-1.5">
                <span className="block text-[10px] uppercase tracking-[0.15em] text-[#A9A18F]">Children</span>
                <div className="mt-1 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Decrease children"
                    onClick={() => adjustGuest('children', -1, 0, 8)}
                    className="p-1 text-[#C5A477] hover:text-[#F3EFE7] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span data-testid="hero-children-count" className="text-sm font-medium tabular-nums">
                    {stayQuery.children}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase children"
                    onClick={() => adjustGuest('children', 1, 0, 8)}
                    className="p-1 text-[#C5A477] hover:text-[#F3EFE7] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="border border-[#F3EFE7]/20 bg-[#10201D] px-2.5 py-1.5">
                <span className="block text-[10px] uppercase tracking-[0.15em] text-[#A9A18F]">Villas</span>
                <div className="mt-1 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Decrease villas"
                    onClick={() => adjustGuest('rooms', -1, 1, 6)}
                    className="p-1 text-[#C5A477] hover:text-[#F3EFE7] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span data-testid="hero-rooms-count" className="text-sm font-medium tabular-nums">
                    {stayQuery.rooms}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase villas"
                    onClick={() => adjustGuest('rooms', 1, 1, 6)}
                    className="p-1 text-[#C5A477] hover:text-[#F3EFE7] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Currency + Submit */}
            <div className="md:col-span-2 flex flex-col sm:flex-row md:flex-col gap-2">
              <div className="flex items-center justify-between gap-2 border border-[#F3EFE7]/15 bg-[#10201D] px-2.5 py-1.5">
                <label htmlFor="hero-currency" className="text-[10px] uppercase tracking-[0.14em] text-[#A9A18F] whitespace-nowrap">
                  Currency
                </label>
                <select
                  id="hero-currency"
                  aria-label="Rate Currency"
                  value={currency}
                  onChange={e => onChangeCurrency(e.target.value as CurrencyCode)}
                  className="bg-transparent text-xs text-[#C5A477] font-medium focus:outline-none cursor-pointer"
                >
                  <option value="USD" className="bg-[#172D29]">USD ($)</option>
                  <option value="EUR" className="bg-[#172D29]">EUR (€)</option>
                  <option value="GBP" className="bg-[#172D29]">GBP (£)</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-[#C5A477] px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-[#172D29] font-semibold hover:bg-[#DEC29B] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copy.checkAvailability}
              </button>
            </div>
          </div>

          {queryError && (
            <p role="alert" className="mt-3 text-xs text-[#F5B7A3]">
              {queryError}
            </p>
          )}
        </form>

        <div className="mt-5 hidden md:flex justify-center">
          <a
            href="#sanctuary"
            aria-label="Scroll to sanctuary introduction"
            className="inline-flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.26em] text-[#F3EFE7]/60 hover:text-[#C5A477] transition-colors"
          >
            <span>Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
