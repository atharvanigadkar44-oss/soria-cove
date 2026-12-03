import { useEffect, useState } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { SEASONAL_OFFERS, SUITES_DATA } from '../../data/resortData';
import {
  BookingGuestForm,
  calculateRateBreakdown,
  CurrencyCode,
  formatMoney,
  generateDemoBookingReference,
  SeasonalOffer,
  StayQuery,
  SuiteSpec,
  validateBookingGuestForm,
  validateStayQuery
} from '../../utils/resortBooking';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  stayQuery: StayQuery;
  onUpdateStayQuery: (next: StayQuery) => void;
  selectedSuite: SuiteSpec;
  onSelectSuite: (suite: SuiteSpec) => void;
  selectedOffer: SeasonalOffer | null;
  onSelectOffer: (offer: SeasonalOffer | null) => void;
  initialNote?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  currency,
  stayQuery,
  onUpdateStayQuery,
  selectedSuite,
  onSelectSuite,
  selectedOffer,
  onSelectOffer,
  initialNote = ''
}: BookingModalProps) {
  const [includeTransfer, setIncludeTransfer] = useState(true);
  const [guestForm, setGuestForm] = useState<BookingGuestForm>({
    fullName: '',
    email: '',
    phone: '',
    specialRequests: initialNote
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSubmittedRef(null);
      setErrors({});
      if (initialNote) {
        setGuestForm(prev => ({ ...prev, specialRequests: initialNote }));
      }
    }
  }, [isOpen, initialNote]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const breakdown = calculateRateBreakdown({
    suite: selectedSuite,
    query: stayQuery,
    offer: selectedOffer,
    includePrivateTransfer: includeTransfer
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const stayCheck = validateStayQuery(stayQuery);
    const formCheck = validateBookingGuestForm(guestForm);

    if (!stayCheck.valid || !formCheck.valid) {
      setErrors({ ...stayCheck.errors, ...formCheck.errors });
      return;
    }

    setErrors({});
    setSubmittedRef(generateDemoBookingReference(selectedSuite.id, stayQuery.checkIn));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10201D]/85 backdrop-blur-sm p-4"
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-[#F3EFE7] text-[#292725] border border-[#C5A477]/45 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#172D29]/15 bg-[#172D29] px-6 py-5 text-[#F3EFE7]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A477]">
              Soraia Cove Reservations Desk
            </p>
            <h2 id="booking-modal-title" className="font-serif text-2xl sm:text-3xl">
              {submittedRef ? 'Reservation Request Logged' : 'Configure Your Stay Request'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close reservation modal"
            onClick={onClose}
            className="p-2 text-[#F3EFE7] hover:text-[#C5A477] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedRef ? (
          <div data-testid="booking-confirmation" className="p-6 sm:p-10 space-y-6">
            <div className="flex items-start gap-4 border border-[#172D29]/20 bg-[#EAE3D5] p-6">
              <CheckCircle2 className="w-7 h-7 text-[#172D29] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7D623D]">
                  Demo Reference · <span className="tabular-nums font-semibold">{submittedRef}</span>
                </p>
                <h3 className="font-serif text-3xl text-[#172D29]">
                  Thank you, {guestForm.fullName}.
                </h3>
                <p className="text-sm leading-relaxed text-[#4B463F]">
                  Your sanctuary request for <strong>{stayQuery.rooms} × {selectedSuite.name}</strong> ({stayQuery.checkIn}{' '}
                  to {stayQuery.checkOut}, {breakdown.nights} {breakdown.nights === 1 ? 'night' : 'nights'}) has been
                  prepared for an estimated total of{' '}
                  <strong className="tabular-nums">{formatMoney(breakdown.totalUsd, currency)}</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border border-[#7D623D]/35 bg-white/75 p-4 text-xs leading-relaxed text-[#4B463F]">
              <Info className="w-4 h-4 text-[#7D623D] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Demonstration Notice:</strong> Live availability locking, payment authorization, and instant email
                confirmation require integrating a Property Management System (PMS) and payment gateway. No payment
                was processed.
              </span>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="border border-[#172D29]/25 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#172D29] cursor-pointer"
              >
                Modify Request
              </button>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#172D29] px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F3EFE7] cursor-pointer"
              >
                Return to Sanctuary
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Stay & Guest Inputs */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 border-b lg:border-b-0 lg:border-r border-[#172D29]/15">
              <div>
                <label htmlFor="modal-suite" className="block text-xs uppercase tracking-[0.18em] text-[#7D623D] mb-1.5">
                  Villa or Suite Category
                </label>
                <select
                  id="modal-suite"
                  value={selectedSuite.id}
                  onChange={e => {
                    const found = SUITES_DATA.find(s => s.id === e.target.value);
                    if (found) onSelectSuite(found);
                  }}
                  className="w-full border border-[#172D29]/25 bg-white px-3.5 py-2.5 text-sm text-[#172D29]"
                >
                  {SUITES_DATA.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({formatMoney(s.nightlyRateUsd, currency)} / night)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-checkin" className="block text-xs uppercase tracking-[0.18em] text-[#7D623D] mb-1.5">
                    Check-In Date
                  </label>
                  <input
                    id="modal-checkin"
                    type="date"
                    value={stayQuery.checkIn}
                    onChange={e => onUpdateStayQuery({ ...stayQuery, checkIn: e.target.value })}
                    className="w-full border border-[#172D29]/25 bg-white px-3.5 py-2 text-sm tabular-nums"
                  />
                  {errors.checkIn && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.checkIn}</p>}
                </div>
                <div>
                  <label htmlFor="modal-checkout" className="block text-xs uppercase tracking-[0.18em] text-[#7D623D] mb-1.5">
                    Check-Out Date
                  </label>
                  <input
                    id="modal-checkout"
                    type="date"
                    value={stayQuery.checkOut}
                    onChange={e => onUpdateStayQuery({ ...stayQuery, checkOut: e.target.value })}
                    className="w-full border border-[#172D29]/25 bg-white px-3.5 py-2 text-sm tabular-nums"
                  />
                  {errors.checkOut && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.checkOut}</p>}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="modal-adults" className="block text-xs uppercase tracking-[0.14em] text-[#7D623D] mb-1">
                    Adults
                  </label>
                  <input
                    id="modal-adults"
                    type="number"
                    min={1}
                    max={12}
                    value={stayQuery.adults}
                    onChange={e =>
                      onUpdateStayQuery({ ...stayQuery, adults: Math.max(1, parseInt(e.target.value || '1', 10)) })
                    }
                    className="w-full border border-[#172D29]/25 bg-white px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="modal-children" className="block text-xs uppercase tracking-[0.14em] text-[#7D623D] mb-1">
                    Children
                  </label>
                  <input
                    id="modal-children"
                    type="number"
                    min={0}
                    max={8}
                    value={stayQuery.children}
                    onChange={e =>
                      onUpdateStayQuery({ ...stayQuery, children: Math.max(0, parseInt(e.target.value || '0', 10)) })
                    }
                    className="w-full border border-[#172D29]/25 bg-white px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="modal-rooms" className="block text-xs uppercase tracking-[0.14em] text-[#7D623D] mb-1">
                    Villas
                  </label>
                  <input
                    id="modal-rooms"
                    type="number"
                    min={1}
                    max={6}
                    value={stayQuery.rooms}
                    onChange={e =>
                      onUpdateStayQuery({ ...stayQuery, rooms: Math.max(1, parseInt(e.target.value || '1', 10)) })
                    }
                    className="w-full border border-[#172D29]/25 bg-white px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-offer" className="block text-xs uppercase tracking-[0.18em] text-[#7D623D] mb-1.5">
                  Seasonal Offer Privilege
                </label>
                <select
                  id="modal-offer"
                  value={selectedOffer?.id || ''}
                  onChange={e => {
                    const offer = SEASONAL_OFFERS.find(o => o.id === e.target.value) || null;
                    onSelectOffer(offer);
                  }}
                  className="w-full border border-[#172D29]/25 bg-white px-3.5 py-2.5 text-sm text-[#172D29]"
                >
                  <option value="">Standard Best Available Rate</option>
                  {SEASONAL_OFFERS.map(offer => (
                    <option key={offer.id} value={offer.id}>
                      {offer.title} ({offer.discountPercent}% off · min {offer.minNights} nights)
                    </option>
                  ))}
                </select>
                {selectedOffer && !breakdown.offerApplied && (
                  <p className="mt-1 text-xs text-[#7D623D]">
                    Add {selectedOffer.minNights - breakdown.nights} more night(s) to unlock {selectedOffer.title}.
                  </p>
                )}
              </div>

              <label className="flex items-start gap-2.5 border border-[#172D29]/15 bg-[#EAE3D5]/60 p-3 text-xs text-[#172D29] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeTransfer}
                  onChange={e => setIncludeTransfer(e.target.checked)}
                  className="mt-0.5 accent-[#172D29]"
                />
                <span>
                  Include Private Round-Trip Seaplane / Yacht Lagoon Transfer (+{formatMoney(280, currency)})
                </span>
              </label>

              <div className="space-y-3 pt-2 border-t border-[#172D29]/15">
                <p className="text-xs uppercase tracking-[0.18em] text-[#172D29] font-semibold">
                  Primary Guest Details
                </p>
                <div>
                  <label htmlFor="guest-name" className="block text-xs text-[#4B463F] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={guestForm.fullName}
                    onChange={e => setGuestForm({ ...guestForm, fullName: e.target.value })}
                    placeholder="e.g. Elena Rostova"
                    className="w-full border border-[#172D29]/25 bg-white px-3.5 py-2 text-sm"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs text-[#9E2A2B]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="guest-email" className="block text-xs text-[#4B463F] mb-1">
                      Email Address *
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={guestForm.email}
                      onChange={e => setGuestForm({ ...guestForm, email: e.target.value })}
                      placeholder="elena@example.com"
                      className="w-full border border-[#172D29]/25 bg-white px-3.5 py-2 text-sm"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#9E2A2B]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="guest-phone" className="block text-xs text-[#4B463F] mb-1">
                      Telephone *
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      value={guestForm.phone}
                      onChange={e => setGuestForm({ ...guestForm, phone: e.target.value })}
                      placeholder="+1 415 555 0192"
                      className="w-full border border-[#172D29]/25 bg-white px-3.5 py-2 text-sm"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#9E2A2B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="guest-notes" className="block text-xs text-[#4B463F] mb-1">
                    Concierge Notes &amp; Occasions (Optional)
                  </label>
                  <textarea
                    id="guest-notes"
                    rows={2}
                    value={guestForm.specialRequests}
                    onChange={e => setGuestForm({ ...guestForm, specialRequests: e.target.value })}
                    placeholder="Dietary preferences, milestone celebration, flight arrival details..."
                    className="w-full border border-[#172D29]/25 bg-white px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Live Summary */}
            <div className="lg:col-span-5 bg-[#EAE3D5] p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7D623D]">Stay Summary</p>
                <div className="border-b border-[#172D29]/15 pb-4">
                  <h3 className="font-serif text-2xl text-[#172D29]">{selectedSuite.name}</h3>
                  <p className="mt-1 text-xs text-[#4B463F] tabular-nums">
                    {breakdown.nights} {breakdown.nights === 1 ? 'night' : 'nights'} · {stayQuery.rooms}{' '}
                    {stayQuery.rooms === 1 ? 'villa' : 'villas'} · {stayQuery.adults} adults
                    {stayQuery.children > 0 ? `, ${stayQuery.children} children` : ''}
                  </p>
                </div>

                <div className="space-y-2.5 text-sm text-[#292725] tabular-nums">
                  <div className="flex justify-between">
                    <span>
                      Accommodation ({formatMoney(breakdown.nightlyRateUsd, currency)} × {breakdown.nights}n ×{' '}
                      {breakdown.roomsCount})
                    </span>
                    <span>{formatMoney(breakdown.subtotalUsd, currency)}</span>
                  </div>

                  {breakdown.offerApplied && (
                    <div className="flex justify-between text-[#172D29] font-medium">
                      <span>{selectedOffer?.title} Privilege</span>
                      <span>-{formatMoney(breakdown.offerDiscountUsd, currency)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#4B463F]">
                    <span>Hospitality Tax &amp; Service (18%)</span>
                    <span>{formatMoney(breakdown.taxesAndServiceUsd, currency)}</span>
                  </div>

                  {breakdown.transferFeeUsd > 0 && (
                    <div className="flex justify-between text-[#4B463F]">
                      <span>Private Seaplane / Yacht Transfer</span>
                      <span>{formatMoney(breakdown.transferFeeUsd, currency)}</span>
                    </div>
                  )}

                  <div className="flex justify-between border-t border-[#172D29]/20 pt-3 font-serif text-2xl text-[#172D29]">
                    <span>Estimated Total</span>
                    <span>{formatMoney(breakdown.totalUsd, currency)}</span>
                  </div>
                </div>

                <p className="text-[11px] leading-relaxed text-[#6E675C]">
                  Includes daily coastal breakfast, morning rainforest breathwork, non-motorized lagoon watercraft, and
                  dedicated island host.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  type="submit"
                  className="w-full bg-[#172D29] py-3.5 text-xs uppercase tracking-[0.2em] text-[#F3EFE7] font-semibold hover:bg-[#23433D] transition-colors cursor-pointer"
                >
                  Submit Reservation Request
                </button>
                <p className="text-[11px] text-center text-[#6E675C]">
                  Demonstration request — no card charged until confirmed via live PMS integration.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
