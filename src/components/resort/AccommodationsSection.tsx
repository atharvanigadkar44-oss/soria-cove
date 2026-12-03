import { useMemo, useState } from 'react';
import { ArrowRight, BedDouble, Check, Eye, Maximize2, X } from 'lucide-react';
import MaskedHeading from '../reactbits/MaskedHeading';
import FadeContent from '../reactbits/FadeContent';
import { RESORT_IMAGES, SUITES_DATA } from '../../data/resortData';
import {
  calculateNights,
  CurrencyCode,
  filterCompatibleSuites,
  formatMoney,
  StayQuery,
  SuiteSpec
} from '../../utils/resortBooking';
import { ResortImage } from './ResortImage';

interface AccommodationsSectionProps {
  currency: CurrencyCode;
  stayQuery: StayQuery;
  hasSearched: boolean;
  onResetSearch: () => void;
  onReserveSuite: (suite: SuiteSpec) => void;
}

type CategoryFilter = 'All' | SuiteSpec['category'];

export function AccommodationsSection({
  currency,
  stayQuery,
  hasSearched,
  onResetSearch,
  onReserveSuite
}: AccommodationsSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [activeSuiteModal, setActiveSuiteModal] = useState<SuiteSpec | null>(null);
  const nights = Math.max(1, calculateNights(stayQuery.checkIn, stayQuery.checkOut));

  const visibleSuites = useMemo(() => {
    const base = hasSearched ? filterCompatibleSuites(SUITES_DATA, stayQuery) : SUITES_DATA;
    if (categoryFilter === 'All') return base;
    return base.filter(s => s.category === categoryFilter);
  }, [hasSearched, stayQuery, categoryFilter]);

  const categories: CategoryFilter[] = ['All', 'Beachfront Villa', 'Canopy Suite', 'Overwater Residence'];

  return (
    <section id="villas" className="bg-[#F3EFE7] text-[#292725] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* MaskedHeading Showcase Title */}
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[#7D623D] mb-2">
            Private Architectural Sanctuaries
          </p>
          <MaskedHeading
            text="COASTAL LIVING"
            tag="h2"
            src={RESORT_IMAGES.villaOcean}
            fillScale={1.25}
            parallax={22}
            reveal="rise"
            spotlight={true}
            spotlightRadius={190}
            outline={true}
            outlineColor="#172D29"
            outlineWidth={0.8}
            textScale={0.095}
            className="font-serif uppercase tracking-tight text-[#172D29]"
          />
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#4B463F]">
            Each pavilion and estate is oriented for morning sun, ocean breeze cross-ventilation, and complete private
            immersion.
          </p>
        </div>

        {/* Availability Search Results Banner */}
        {hasSearched && (
          <div
            data-testid="availability-results-banner"
            className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#172D29]/20 bg-[#EAE3D5] px-5 py-4"
          >
            <div className="text-sm text-[#172D29]">
              <span className="font-semibold">Availability Filter Active:</span>{' '}
              <span className="tabular-nums">
                {nights} {nights === 1 ? 'night' : 'nights'} · {stayQuery.adults} adults
                {stayQuery.children > 0 ? `, ${stayQuery.children} children` : ''} · {stayQuery.rooms}{' '}
                {stayQuery.rooms === 1 ? 'villa' : 'villas'}
              </span>
              <span className="ml-2 text-[#6E675C]">
                ({visibleSuites.length} matching {visibleSuites.length === 1 ? 'category' : 'categories'})
              </span>
            </div>
            <button
              type="button"
              onClick={onResetSearch}
              className="self-start sm:self-auto text-xs uppercase tracking-[0.18em] text-[#172D29] underline underline-offset-4 hover:text-[#7D623D] cursor-pointer"
            >
              Show All Villas
            </button>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div role="tablist" aria-label="Villa Categories" className="mb-10 flex flex-wrap items-center gap-6 border-b border-[#172D29]/15 pb-3">
          {categories.map(cat => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(cat)}
                className={`pb-2 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  active
                    ? 'border-b-2 border-[#172D29] text-[#172D29] font-semibold'
                    : 'text-[#6E675C] hover:text-[#172D29]'
                }`}
              >
                {cat === 'All' ? 'All Sanctuaries' : cat}
              </button>
            );
          })}
        </div>

        {/* Empty State if party requires resetting */}
        {visibleSuites.length === 0 ? (
          <div className="border border-[#172D29]/15 bg-[#EAE3D5]/60 p-10 text-center">
            <h3 className="font-serif text-2xl text-[#172D29]">No Single Category Matches That Occupancy</h3>
            <p className="mt-2 text-sm text-[#4B463F]">
              Try increasing the number of villas in the availability bar or reset filters to browse our Two-Bedroom
              Sanctuary Residence.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                onResetSearch();
              }}
              className="mt-5 bg-[#172D29] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EFE7] hover:bg-[#23433D] cursor-pointer"
            >
              Reset Availability Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            {visibleSuites.map((suite, index) => {
              const estTotalUsd = suite.nightlyRateUsd * nights * stayQuery.rooms;
              return (
                <FadeContent key={suite.id} delay={index * 70} yOffset={20}>
                  <article className="group flex h-full flex-col border border-[#172D29]/15 bg-white/75 transition-shadow hover:shadow-xl">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <ResortImage
                        src={suite.image}
                        alt={suite.name}
                        className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute bottom-4 left-4 bg-[#172D29]/90 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F3EFE7]">
                        {suite.category}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-serif text-2xl sm:text-3xl text-[#172D29]">{suite.name}</h3>
                          <div className="text-right shrink-0">
                            <p className="font-serif text-2xl text-[#172D29] tabular-nums">
                              {formatMoney(suite.nightlyRateUsd, currency)}
                            </p>
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E675C]">Per Night</p>
                          </div>
                        </div>

                        <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#7D623D] tabular-nums">
                          {suite.areaSqm} m² · {suite.bedConfig} · {suite.viewType}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-[#4B463F]">{suite.tagline}</p>

                        {hasSearched && (
                          <p className="mt-3 text-xs text-[#172D29] font-medium tabular-nums">
                            Estimated {nights} {nights === 1 ? 'night' : 'nights'} ({stayQuery.rooms}{' '}
                            {stayQuery.rooms === 1 ? 'villa' : 'villas'}):{' '}
                            <span className="text-[#7D623D] font-semibold">
                              {formatMoney(estTotalUsd, currency)}
                            </span>{' '}
                            before taxes
                          </p>
                        )}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#172D29]/10 pt-5">
                        <button
                          type="button"
                          onClick={() => setActiveSuiteModal(suite)}
                          className="text-xs uppercase tracking-[0.18em] text-[#172D29] underline underline-offset-4 hover:text-[#7D623D] cursor-pointer"
                        >
                          Explore Suite
                        </button>
                        <button
                          type="button"
                          onClick={() => onReserveSuite(suite)}
                          className="inline-flex items-center gap-2 bg-[#172D29] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F3EFE7] hover:bg-[#23433D] transition-colors cursor-pointer"
                        >
                          <span>Reserve Suite</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </FadeContent>
              );
            })}
          </div>
        )}
      </div>

      {/* Suite Detail Modal */}
      {activeSuiteModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="suite-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10201D]/80 backdrop-blur-sm p-4"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#F3EFE7] text-[#292725] border border-[#C5A477]/40 shadow-2xl">
            <button
              type="button"
              aria-label="Close suite details"
              onClick={() => setActiveSuiteModal(null)}
              className="absolute right-4 top-4 z-10 bg-[#172D29] p-2 text-[#F3EFE7] hover:text-[#C5A477] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden">
              <ResortImage src={activeSuiteModal.image} alt={activeSuiteModal.name} className="h-full w-full" />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7D623D]">{activeSuiteModal.category}</p>
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-4">
                <h3 id="suite-modal-title" className="font-serif text-3xl sm:text-4xl text-[#172D29]">
                  {activeSuiteModal.name}
                </h3>
                <p className="font-serif text-2xl text-[#172D29] tabular-nums">
                  {formatMoney(activeSuiteModal.nightlyRateUsd, currency)}{' '}
                  <span className="text-xs font-sans uppercase tracking-wider text-[#6E675C]">/ night</span>
                </p>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 border-y border-[#172D29]/15 py-4 text-xs uppercase tracking-[0.14em] text-[#4B463F] sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-4 h-4 text-[#7D623D]" aria-hidden="true" />
                  <span className="tabular-nums">{activeSuiteModal.areaSqm} m² Total Living</span>
                </div>
                <div className="flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-[#7D623D]" aria-hidden="true" />
                  <span>{activeSuiteModal.bedConfig}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#7D623D]" aria-hidden="true" />
                  <span>{activeSuiteModal.viewType}</span>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#4B463F]">
                {activeSuiteModal.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs uppercase tracking-[0.2em] text-[#172D29] font-semibold mb-3">
                  Architectural Highlights &amp; Inclusions
                </h4>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeSuiteModal.highlights.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#4B463F]">
                      <Check className="w-4 h-4 text-[#7D623D] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#172D29]/15 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveSuiteModal(null)}
                  className="border border-[#172D29]/25 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#172D29] hover:border-[#172D29] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const suite = activeSuiteModal;
                    setActiveSuiteModal(null);
                    onReserveSuite(suite);
                  }}
                  className="bg-[#172D29] px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F3EFE7] hover:bg-[#23433D] cursor-pointer"
                >
                  Reserve This Suite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
