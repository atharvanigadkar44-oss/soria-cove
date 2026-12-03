/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/resort/Navbar';
import { HeroSection } from './components/resort/HeroSection';
import { IntroAndExperience } from './components/resort/IntroAndExperience';
import { AccommodationsSection } from './components/resort/AccommodationsSection';
import { ExperiencesCulinaryWellness } from './components/resort/ExperiencesCulinaryWellness';
import { GalleryOffersLocationFaq } from './components/resort/GalleryOffersLocationFaq';
import { BookingModal } from './components/resort/BookingModal';
import { SUITES_DATA } from './data/resortData';
import {
  CurrencyCode,
  getDefaultStayDates,
  LocaleCode,
  SeasonalOffer,
  StayQuery,
  SuiteSpec
} from './utils/resortBooking';

export default function App() {
  const defaultDates = getDefaultStayDates();
  const [locale, setLocale] = useState<LocaleCode>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [stayQuery, setStayQuery] = useState<StayQuery>({
    checkIn: defaultDates.checkIn,
    checkOut: defaultDates.checkOut,
    adults: 2,
    children: 0,
    rooms: 1
  });
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState<SuiteSpec>(SUITES_DATA[0]);
  const [selectedOffer, setSelectedOffer] = useState<SeasonalOffer | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingNote, setBookingNote] = useState('');

  const handleCheckAvailability = (nextQuery: StayQuery) => {
    setStayQuery(nextQuery);
    setHasSearched(true);
    const el = document.getElementById('villas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReserveSuite = (suite: SuiteSpec) => {
    setSelectedSuite(suite);
    setBookingNote('');
    setBookingOpen(true);
  };

  const handleOpenReserve = (note = '') => {
    setBookingNote(note);
    setBookingOpen(true);
  };

  const handleApplyOffer = (offer: SeasonalOffer) => {
    setSelectedOffer(offer);
    setBookingNote(`Seasonal privilege requested: ${offer.title}`);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F3EFE7] text-[#292725] overflow-x-clip">
      <Navbar
        locale={locale}
        currency={currency}
        onChangeLocale={setLocale}
        onChangeCurrency={setCurrency}
        onOpenReserve={() => handleOpenReserve()}
      />

      <main>
        <HeroSection
          locale={locale}
          currency={currency}
          stayQuery={stayQuery}
          onChangeCurrency={setCurrency}
          onUpdateStayQuery={setStayQuery}
          onCheckAvailability={handleCheckAvailability}
          onOpenReserve={() => handleOpenReserve()}
        />

        <IntroAndExperience />

        <AccommodationsSection
          currency={currency}
          stayQuery={stayQuery}
          hasSearched={hasSearched}
          onResetSearch={() => setHasSearched(false)}
          onReserveSuite={handleReserveSuite}
        />

        <ExperiencesCulinaryWellness
          currency={currency}
          onInquireExperience={note => handleOpenReserve(note)}
        />

        <GalleryOffersLocationFaq
          locale={locale}
          currency={currency}
          onChangeLocale={setLocale}
          onChangeCurrency={setCurrency}
          onApplyOffer={handleApplyOffer}
          onOpenReserve={handleOpenReserve}
        />
      </main>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        currency={currency}
        stayQuery={stayQuery}
        onUpdateStayQuery={setStayQuery}
        selectedSuite={selectedSuite}
        onSelectSuite={setSelectedSuite}
        selectedOffer={selectedOffer}
        onSelectOffer={setSelectedOffer}
        initialNote={bookingNote}
      />
    </div>
  );
}
