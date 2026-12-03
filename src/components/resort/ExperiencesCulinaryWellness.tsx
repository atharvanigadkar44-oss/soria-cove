import { useState } from 'react';
import { Clock, Utensils, Waves as WavesIcon } from 'lucide-react';
import Waves from '../reactbits/Waves';
import ScrollFloat from '../reactbits/ScrollFloat';
import Threads from '../reactbits/Threads';
import Aurora from '../reactbits/Aurora';
import GradientText from '../reactbits/GradientText';
import FadeContent from '../reactbits/FadeContent';
import {
  DINING_VENUES,
  EXPERIENCES_DATA,
  RESORT_IMAGES,
  SPA_RITUALS
} from '../../data/resortData';
import { CurrencyCode, formatMoney } from '../../utils/resortBooking';
import { ResortImage } from './ResortImage';

interface ExperiencesCulinaryWellnessProps {
  currency: CurrencyCode;
  onInquireExperience: (contextNote: string) => void;
}

export function ExperiencesCulinaryWellness({
  currency,
  onInquireExperience
}: ExperiencesCulinaryWellnessProps) {
  const [selectedExpId, setSelectedExpId] = useState(EXPERIENCES_DATA[0].id);
  const [selectedVenueId, setSelectedVenueId] = useState(DINING_VENUES[0].id);
  const [selectedRitualId, setSelectedRitualId] = useState(SPA_RITUALS[0].id);

  const activeExperience = EXPERIENCES_DATA.find(e => e.id === selectedExpId) || EXPERIENCES_DATA[0];
  const activeVenue = DINING_VENUES.find(v => v.id === selectedVenueId) || DINING_VENUES[0];
  const activeRitual = SPA_RITUALS.find(r => r.id === selectedRitualId) || SPA_RITUALS[0];

  return (
    <>
      {/* Section 5: Signature Experiences with Waves + ScrollFloat */}
      <section id="experiences" className="relative overflow-hidden bg-[#EAE3D5] text-[#292725] py-20 lg:py-28">
        <Waves
          lineColor="#8E7047"
          accentColor="#172D29"
          spacing={18}
          amplitude={24}
          twist={0.8}
          speed={0.65}
          opacity={0.22}
          lightMode={true}
          dpr={1}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#7D623D] mb-2">
                Bespoke Curations
              </p>
              <ScrollFloat textClassName="font-serif text-4xl sm:text-5xl text-[#172D29]">
                Island Rituals &amp; Voyages
              </ScrollFloat>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4B463F]">
              Explore untouched limestone coves, coral nurseries, and lantern-lit gastronomy guided by local naturalists.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              {EXPERIENCES_DATA.map(exp => {
                const active = exp.id === activeExperience.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelectedExpId(exp.id)}
                    className={`w-full text-left border p-5 transition-all cursor-pointer ${
                      active
                        ? 'border-[#172D29] bg-[#172D29] text-[#F3EFE7] shadow-lg'
                        : 'border-[#172D29]/15 bg-[#F3EFE7]/85 text-[#172D29] hover:border-[#7D623D]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em]">
                      <span className={active ? 'text-[#C5A477]' : 'text-[#7D623D]'}>{exp.number}</span>
                      <span className={active ? 'text-[#F3EFE7]/75' : 'text-[#6E675C]'}>{exp.duration}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl">{exp.title}</h3>
                    <p className={`mt-1 text-xs ${active ? 'text-[#DEC29B]' : 'text-[#6E675C]'}`}>{exp.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 border border-[#172D29]/15 bg-[#F3EFE7]/95 flex flex-col justify-between overflow-hidden shadow-md">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResortImage
                  src={activeExperience.image}
                  alt={activeExperience.title}
                  className="h-full w-full transition-transform duration-700"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h3 className="font-serif text-3xl text-[#172D29]">{activeExperience.title}</h3>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#7D623D]">
                    <WavesIcon className="w-4 h-4" aria-hidden="true" />
                    {activeExperience.duration}
                  </span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#4B463F]">
                  {activeExperience.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#172D29]/10 pt-5">
                  <p className="text-xs text-[#6E675C]">{activeExperience.highlights.join(' · ')}</p>
                  <button
                    type="button"
                    onClick={() => onInquireExperience(`Experience request: ${activeExperience.title}`)}
                    className="bg-[#172D29] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F3EFE7] hover:bg-[#23433D] cursor-pointer"
                  >
                    Arrange With Concierge
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Culinary & Dining with Threads */}
      <section id="culinary" className="relative overflow-hidden bg-[#172D29] text-[#F3EFE7] py-20 lg:py-28">
        <Threads color={[0.77, 0.64, 0.47]} amplitude={1.0} distance={0.22} opacity={0.35} />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#C5A477] mb-3">
                Coastal Gastronomy
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#F3EFE7]">
                From Reef, Ember &amp; Orchard
              </h2>
            </div>

            <div role="tablist" aria-label="Dining Venues" className="flex flex-wrap gap-2">
              {DINING_VENUES.map(venue => {
                const active = venue.id === activeVenue.id;
                return (
                  <button
                    key={venue.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedVenueId(venue.id)}
                    className={`border px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#C5A477] bg-[#C5A477] text-[#172D29] font-semibold'
                        : 'border-[#F3EFE7]/25 text-[#F3EFE7]/80 hover:border-[#C5A477]'
                    }`}
                  >
                    {venue.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <FadeContent blur duration={0.8}>
                <div className="aspect-[4/3] overflow-hidden border border-[#C5A477]/30 shadow-2xl">
                  <ResortImage src={activeVenue.image} alt={activeVenue.name} className="h-full w-full" />
                </div>
              </FadeContent>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#C5A477]">{activeVenue.setting}</p>
                <h3 className="mt-1 font-serif text-3xl sm:text-4xl text-[#F3EFE7]">{activeVenue.name}</h3>
                <p className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#A9A18F]">
                  <Clock className="w-3.5 h-3.5 text-[#C5A477]" aria-hidden="true" />
                  <span>{activeVenue.hours}</span>
                  <span>·</span>
                  <span>{activeVenue.chefNote}</span>
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#F3EFE7]/80">{activeVenue.description}</p>

              <div className="border border-[#C5A477]/25 bg-[#10201D]/75 p-5 space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C5A477]">
                  <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sample Seasonal Tasting Selection</span>
                </div>
                {activeVenue.sampleMenu.map(item => (
                  <div key={item.dish} className="border-t border-[#F3EFE7]/10 pt-3 first:border-t-0 first:pt-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-serif text-lg text-[#F3EFE7]">{item.dish}</span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#C5A477] shrink-0">
                        {item.course}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#F3EFE7]/70">{item.detail}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onInquireExperience(`Dining table request at ${activeVenue.name}`)}
                className="border border-[#C5A477] bg-[#C5A477]/15 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EFE7] hover:bg-[#C5A477] hover:text-[#172D29] transition-colors cursor-pointer"
              >
                Request Private Table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Botanical Spa & Wellness with Aurora + GradientText */}
      <section id="wellness" className="relative overflow-hidden bg-[#10201D] text-[#F3EFE7] py-20 lg:py-28">
        <Aurora
          colorStops={['#1C453C', '#C5A477', '#2B574C']}
          amplitude={0.85}
          blend={0.55}
          speed={0.55}
          opacity={0.45}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.26em] text-[#C5A477]">
                Botanical Jungle Sanctuary
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-tight">
                <GradientText
                  colors={['#F3EFE7', '#DEC29B', '#9FC4B8', '#F3EFE7']}
                  animationSpeed={9}
                >
                  Circadian Rainforest Renewal
                </GradientText>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#F3EFE7]/80">
                Hidden beside cool basalt spring pools under a mist-laden palm canopy, four open-air teak pavilions
                pair wild-harvested island botanicals with gentle restorative bodywork.
              </p>

              <div className="space-y-3">
                {SPA_RITUALS.map(ritual => {
                  const active = ritual.id === activeRitual.id;
                  return (
                    <button
                      key={ritual.id}
                      type="button"
                      onClick={() => setSelectedRitualId(ritual.id)}
                      className={`w-full text-left border p-4 transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C5A477] bg-[#172D29]/90'
                          : 'border-[#F3EFE7]/15 bg-[#172D29]/45 hover:border-[#C5A477]/50'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-xl text-[#F3EFE7]">{ritual.name}</h3>
                        <span className="text-xs uppercase tracking-[0.14em] text-[#C5A477] tabular-nums">
                          {ritual.duration} · {formatMoney(ritual.priceUsd, currency)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#DEC29B]/90">{ritual.focus}</p>
                      {active && <p className="mt-2 text-xs leading-relaxed text-[#F3EFE7]/75">{ritual.description}</p>}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onInquireExperience(`Spa reservation request: ${activeRitual.name}`)}
                className="bg-[#C5A477] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#172D29] font-semibold hover:bg-[#DEC29B] transition-colors cursor-pointer"
              >
                Reserve Wellness Ritual
              </button>
            </div>

            <div className="lg:col-span-6">
              <FadeContent blur duration={0.9}>
                <div className="mx-auto max-w-md aspect-[3/4] overflow-hidden border border-[#C5A477]/35 shadow-2xl">
                  <ResortImage
                    src={RESORT_IMAGES.spa}
                    alt="Open-air botanical jungle spa teak pavilion and stone reflection pool"
                    className="h-full w-full"
                  />
                </div>
              </FadeContent>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
