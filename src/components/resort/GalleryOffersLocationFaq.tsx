import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Mail,
  MapPin,
  Plane,
  Quote,
  X
} from 'lucide-react';
import Iridescence from '../reactbits/Iridescence';
import LightPillar from '../reactbits/LightPillar';
import Particles from '../reactbits/Particles';
import FadeContent from '../reactbits/FadeContent';
import {
  FAQ_ITEMS,
  GALLERY_PHOTOS,
  MAP_LANDMARKS,
  RESORT_IMAGES,
  SEASONAL_OFFERS,
  TESTIMONIALS_DATA
} from '../../data/resortData';
import {
  CurrencyCode,
  isValidEmail,
  LocaleCode,
  SeasonalOffer
} from '../../utils/resortBooking';
import { ResortImage } from './ResortImage';

interface GalleryOffersLocationFaqProps {
  locale: LocaleCode;
  currency: CurrencyCode;
  onChangeLocale: (locale: LocaleCode) => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onApplyOffer: (offer: SeasonalOffer) => void;
  onOpenReserve: (note?: string) => void;
}

type GalleryCategory = 'All' | 'Villas' | 'Culinary' | 'Sanctuary';

export function GalleryOffersLocationFaq({
  locale,
  currency,
  onChangeLocale,
  onChangeCurrency,
  onApplyOffer,
  onOpenReserve
}: GalleryOffersLocationFaqProps) {
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [expandedOfferTerms, setExpandedOfferTerms] = useState<Record<string, boolean>>({});
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(MAP_LANDMARKS[0].id);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  const filteredPhotos =
    galleryCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter(photo => photo.category === galleryCategory);

  const activeLandmark = MAP_LANDMARKS.find(l => l.id === selectedLandmarkId) || MAP_LANDMARKS[0];
  const currentTestimonial = TESTIMONIALS_DATA[testimonialIndex];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex(prev => (prev === null ? null : (prev + 1) % filteredPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(prev =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      setNewsletterSuccess(false);
      return;
    }
    setNewsletterError(null);
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* Section 8: Visual Gallery + Iridescence Editorial Header + Lightbox */}
      <section id="gallery" className="bg-[#F3EFE7] text-[#292725] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="relative overflow-hidden border border-[#172D29]/15 bg-[#EAE3D5] p-6 sm:p-8 mb-10">
            <Iridescence color={[0.88, 0.78, 0.64]} speed={0.55} amplitude={0.07} opacity={0.28} />
            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-[#7D623D] mb-2">
                  Editorial Monograph
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#172D29]">
                  Light, Teak &amp; Turquoise Horizon
                </h2>
              </div>
              <div role="tablist" aria-label="Gallery Categories" className="flex flex-wrap gap-4">
                {(['All', 'Villas', 'Culinary', 'Sanctuary'] as GalleryCategory[]).map(cat => {
                  const active = galleryCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setGalleryCategory(cat);
                        setLightboxIndex(null);
                      }}
                      className={`pb-1 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                        active
                          ? 'border-b-2 border-[#172D29] text-[#172D29] font-semibold'
                          : 'text-[#6E675C] hover:text-[#172D29]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {filteredPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                aria-label={`Open gallery image: ${photo.title}`}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden border border-[#172D29]/10 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172D29] ${photo.aspectClass}`}
              >
                <ResortImage
                  src={photo.image}
                  alt={photo.title}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10201D]/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-[#F3EFE7]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#DEC29B]">{photo.category}</p>
                  <p className="font-serif text-xl">{photo.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Fullscreen Lightbox */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo Lightbox"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#10201D]/95 p-4 sm:p-8 text-[#F3EFE7]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A477] tabular-nums">
              {lightboxIndex + 1} / {filteredPhotos.length} · {filteredPhotos[lightboxIndex].category}
            </span>
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIndex(null)}
              className="border border-[#F3EFE7]/25 p-2 text-[#F3EFE7] hover:border-[#C5A477] hover:text-[#C5A477] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="my-auto flex items-center justify-between gap-4">
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() => setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length)}
              className="border border-[#F3EFE7]/25 p-3 text-[#F3EFE7] hover:border-[#C5A477] hover:text-[#C5A477] cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-h-[72vh] max-w-4xl overflow-hidden border border-[#C5A477]/30">
              <ResortImage
                src={filteredPhotos[lightboxIndex].image}
                alt={filteredPhotos[lightboxIndex].title}
                className="max-h-[70vh] w-full object-contain bg-[#10201D]"
              />
            </div>

            <button
              type="button"
              aria-label="Next photograph"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)}
              className="border border-[#F3EFE7]/25 p-3 text-[#F3EFE7] hover:border-[#C5A477] hover:text-[#C5A477] cursor-pointer shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center">
            <h3 className="font-serif text-2xl text-[#F3EFE7]">{filteredPhotos[lightboxIndex].title}</h3>
            <p className="mt-1 text-xs text-[#F3EFE7]/75">{filteredPhotos[lightboxIndex].caption}</p>
          </div>
        </div>
      )}

      {/* Section 9: Guest Stories & Editorial Impressions */}
      <section className="bg-[#EAE3D5] text-[#292725] py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 text-center">
          <Quote className="mx-auto w-8 h-8 text-[#C5A477] mb-6" aria-hidden="true" />
          <blockquote className="font-serif text-2xl sm:text-4xl leading-snug text-[#172D29]">
            “{currentTestimonial.quote}”
          </blockquote>
          <div className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#172D29]">
              {currentTestimonial.guestName}
            </p>
            <p className="mt-1 text-xs text-[#6E675C]">
              {currentTestimonial.origin} · {currentTestimonial.stayDetail}
            </p>
          </div>
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous guest story"
              onClick={() =>
                setTestimonialIndex(prev => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length)
              }
              className="border border-[#172D29]/25 p-2.5 text-[#172D29] hover:border-[#172D29] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs uppercase tracking-[0.2em] text-[#6E675C] tabular-nums">
              {testimonialIndex + 1} / {TESTIMONIALS_DATA.length}
            </span>
            <button
              type="button"
              aria-label="Next guest story"
              onClick={() => setTestimonialIndex(prev => (prev + 1) % TESTIMONIALS_DATA.length)}
              className="border border-[#172D29]/25 p-2.5 text-[#172D29] hover:border-[#172D29] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 10: Exclusive Offers & Privileges with LightPillar */}
      <section id="offers" className="relative overflow-hidden bg-[#172D29] text-[#F3EFE7] py-20 lg:py-28">
        <LightPillar
          topColor="#C5A477"
          bottomColor="#28584D"
          intensity={0.75}
          glowAmount={0.0018}
          bloom={0.35}
          pillarWidth={2.8}
          pillarHeight={0.45}
          pillarRotation={18}
          rotationSpeed={0.22}
          quality="low"
          mixBlendMode="screen"
          style={{ opacity: 0.48 }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#C5A477] mb-2">
                Seasonal Privileges
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#F3EFE7]">
                Curated Stay Offers
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#F3EFE7]/75">
              Select a privilege below to automatically apply its savings and inclusions to your reservation inquiry.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SEASONAL_OFFERS.map((offer, idx) => {
              const showTerms = Boolean(expandedOfferTerms[offer.id]);
              return (
                <FadeContent key={offer.id} delay={idx * 90}>
                  <article className="flex h-full flex-col justify-between border border-[#C5A477]/30 bg-[#10201D]/85 backdrop-blur-sm p-7">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A477] mb-2">
                        {offer.badgeLabel} · Valid through {offer.validThrough}
                      </p>
                      <h3 className="font-serif text-3xl text-[#F3EFE7]">{offer.title}</h3>
                      <p className="mt-2 text-sm text-[#DEC29B]">{offer.subtitle}</p>

                      <ul className="mt-5 space-y-2 border-t border-[#F3EFE7]/10 pt-5 text-sm text-[#F3EFE7]/80">
                        {offer.inclusions.map(inc => (
                          <li key={inc} className="leading-relaxed">
                            — {inc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F3EFE7]/10 space-y-3">
                      <button
                        type="button"
                        aria-expanded={showTerms}
                        onClick={() =>
                          setExpandedOfferTerms(prev => ({ ...prev, [offer.id]: !prev[offer.id] }))
                        }
                        className="text-xs uppercase tracking-[0.16em] text-[#A9A18F] hover:text-[#F3EFE7] cursor-pointer"
                      >
                        {showTerms ? 'Hide Conditions' : 'View Offer Conditions'}
                      </button>
                      {showTerms && <p className="text-xs leading-relaxed text-[#F3EFE7]/70">{offer.terms}</p>}
                      <button
                        type="button"
                        onClick={() => onApplyOffer(offer)}
                        className="w-full bg-[#C5A477] py-3 text-xs uppercase tracking-[0.2em] text-[#172D29] font-semibold hover:bg-[#DEC29B] transition-colors cursor-pointer"
                      >
                        Apply Offer to Stay
                      </button>
                    </div>
                  </article>
                </FadeContent>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 11: Location, Coastal Cove Schematic Map & Arrival */}
      <section className="bg-[#F3EFE7] text-[#292725] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.26em] text-[#7D623D]">
                Arrival &amp; Geography
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#172D29]">
                Palawan Outer Archipelago
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#4B463F]">
                Tucked along a sheltered limestone peninsula reachable only by private 35-minute seaplane or coastal
                motor-yacht. Select a sanctuary landmark on the schematic chart to inspect island distances.
              </p>

              <div className="border border-[#172D29]/15 bg-[#EAE3D5] p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#7D623D]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{activeLandmark.distance}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#172D29]">{activeLandmark.label}</h3>
                <p className="text-sm text-[#4B463F]">{activeLandmark.detail}</p>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#6E675C]">
                <Plane className="w-4 h-4 text-[#7D623D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Sample Resort Coordinates: 11°11&apos;N 119°23&apos;E · Private VIP airport greeting included with
                  transfer bookings.
                </span>
              </div>
            </div>

            {/* Interactive SVG Cove Chart */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#172D29]/20 bg-[#172D29] p-4 shadow-lg">
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full"
                  role="img"
                  aria-label="Interactive Soraia Cove Sanctuary Peninsula Map"
                >
                  {/* Lagoon bathymetry contours */}
                  <rect x="0" y="0" width="100" height="100" fill="#132926" />
                  <path
                    d="M0,18 Q28,12 48,30 T90,46 L100,48 L100,0 L0,0 Z"
                    fill="#1D3E36"
                  />
                  <path
                    d="M0,0 L72,0 Q60,24 38,34 T0,55 Z"
                    fill="#264D43"
                  />
                  <path
                    d="M8,66 Q45,50 86,72"
                    fill="none"
                    stroke="#C5A477"
                    strokeWidth="0.35"
                    strokeDasharray="1.5 1.5"
                    opacity="0.55"
                  />
                  <text x="6" y="92" fill="#A9A18F" fontSize="3.2" letterSpacing="0.8">
                    TURQUOISE CORAL LAGOON · SCHEMATIC PENINSULA CHART
                  </text>
                </svg>

                {MAP_LANDMARKS.map(landmark => {
                  const active = landmark.id === activeLandmark.id;
                  return (
                    <button
                      key={landmark.id}
                      type="button"
                      onClick={() => setSelectedLandmarkId(landmark.id)}
                      style={{ left: `${landmark.coords.x}%`, top: `${landmark.coords.y}%` }}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute flex items-center gap-1.5 border px-2.5 py-1 text-[11px] transition-all cursor-pointer ${
                        active
                          ? 'z-20 border-[#C5A477] bg-[#C5A477] text-[#172D29] font-semibold shadow-md'
                          : 'z-10 border-[#C5A477]/50 bg-[#10201D]/90 text-[#F3EFE7] hover:border-[#C5A477]'
                      }`}
                    >
                      <Compass className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">{landmark.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: Frequently Asked Questions */}
      <section className="bg-[#EAE3D5] text-[#292725] py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.26em] text-[#7D623D] mb-2">
              Guest Information
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#172D29]">
              Essential Questions
            </h2>
          </div>

          <div className="divide-y divide-[#172D29]/15 border-y border-[#172D29]/15">
            {FAQ_ITEMS.map(item => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#172D29]">{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#7D623D] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-[#4B463F]">{item.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 13: Final Booking CTA with Particles */}
      <section className="relative overflow-hidden bg-[#10201D] text-[#F3EFE7] py-24 lg:py-32">
        <div className="absolute inset-0">
          <img
            src={RESORT_IMAGES.lagoonAerial}
            alt="Crescent white-sand cove and anchored schooner"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10201D] via-[#10201D]/75 to-[#172D29]/90" />
        </div>

        <Particles
          particleCount={90}
          particleSpread={10}
          speed={0.08}
          particleColors={['#C5A477', '#F3EFE7', '#DEC29B']}
          particleBaseSize={85}
          glow={0.55}
          twinkle={0.35}
          drift="up"
          driftSpeed={0.35}
          opacity={0.75}
          pixelRatio={1}
          className="!absolute inset-0 z-[1]"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#C5A477] mb-3">
            Your Island Horizon Awaits
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-tight text-[#F3EFE7]">
            Reserve Your Private Sanctuary
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#F3EFE7]/80">
            Speak with our island host team or configure your dates, villa preference, and arrival transfers online.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenReserve()}
              className="bg-[#C5A477] px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#172D29] font-semibold hover:bg-[#DEC29B] transition-colors cursor-pointer"
            >
              Configure Reservation Request
            </button>
          </div>
        </div>
      </section>

      {/* Section 14: Quiet Editorial Footer */}
      <footer className="bg-[#10201D] border-t border-[#C5A477]/20 text-[#F3EFE7] pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-[#F3EFE7]/10">
            <div className="md:col-span-4 space-y-4">
              <p className="font-serif text-2xl tracking-[0.22em] uppercase text-[#F3EFE7]">
                Soraia Cove
              </p>
              <p className="text-xs leading-relaxed text-[#A9A18F] max-w-sm">
                Architectural tropical beachfront resort sanctuary. Note: Property details, tariffs, and guest stories
                are illustrative sample content for this showcase.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div>
                  <label htmlFor="footer-locale" className="block text-[10px] uppercase tracking-[0.16em] text-[#A9A18F] mb-1">
                    Language
                  </label>
                  <select
                    id="footer-locale"
                    value={locale}
                    onChange={e => onChangeLocale(e.target.value as LocaleCode)}
                    className="border border-[#C5A477]/35 bg-[#172D29] px-3 py-1.5 text-xs text-[#F3EFE7]"
                  >
                    <option value="en">EN</option>
                    <option value="fr">FR</option>
                    <option value="es">ES</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="footer-currency" className="block text-[10px] uppercase tracking-[0.16em] text-[#A9A18F] mb-1">
                    Currency
                  </label>
                  <select
                    id="footer-currency"
                    value={currency}
                    onChange={e => onChangeCurrency(e.target.value as CurrencyCode)}
                    className="border border-[#C5A477]/35 bg-[#172D29] px-3 py-1.5 text-xs text-[#F3EFE7]"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs">
              <div className="space-y-2.5">
                <p className="uppercase tracking-[0.2em] text-[#C5A477] mb-3">Sanctuary</p>
                <a href="#sanctuary" className="block text-[#F3EFE7]/75 hover:text-[#C5A477]">Philosophy</a>
                <a href="#villas" className="block text-[#F3EFE7]/75 hover:text-[#C5A477]">Private Villas</a>
                <a href="#experiences" className="block text-[#F3EFE7]/75 hover:text-[#C5A477]">Island Rituals</a>
                <a href="#culinary" className="block text-[#F3EFE7]/75 hover:text-[#C5A477]">Culinary</a>
              </div>
              <div className="space-y-2.5">
                <p className="uppercase tracking-[0.2em] text-[#C5A477] mb-3">Concierge</p>
                <a href="#wellness" className="block text-[#F3EFE7]/75 hover:text-[#C5A477]">Botanical Spa</a>
                <a href="#offers" className="block text-[#F3EFE7]/75 hover:text-[#C5A477]">Seasonal Offers</a>
                <a href="#gallery" className="block text-[#F3EFE7]/75 hover:text-[#C5A477]">Gallery</a>
                <button
                  type="button"
                  onClick={() => onOpenReserve('Concierge inquiry')}
                  className="block text-left text-[#F3EFE7]/75 hover:text-[#C5A477] cursor-pointer"
                >
                  Direct Inquiry
                </button>
              </div>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A477]">
                Seasonal Dispatches
              </p>
              <p className="text-xs text-[#F3EFE7]/70">
                Receive private seasonal invitations and sanctuary journals.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="concierge@domain.com"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  className="flex-1 border border-[#F3EFE7]/20 bg-[#172D29] px-3.5 py-2.5 text-xs text-[#F3EFE7] placeholder:text-[#A9A18F] focus:border-[#C5A477] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#C5A477] px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-[#172D29] font-semibold hover:bg-[#DEC29B] cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Join</span>
                </button>
              </form>
              {newsletterError && (
                <p role="alert" className="text-xs text-[#F5B7A3]">
                  {newsletterError}
                </p>
              )}
              {newsletterSuccess && (
                <p data-testid="newsletter-success" className="text-xs text-[#A7D7C5]">
                  Thank you. Your address has been noted for Soraia Cove dispatches (demo confirmation).
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A9A18F]">
            <p>© {new Date().getFullYear()} Soraia Cove Sanctuary &amp; Spa. Illustrative Hospitality Concept.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setPolicyModal('privacy')}
                className="hover:text-[#C5A477] cursor-pointer"
              >
                Privacy Notice
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal('terms')}
                className="hover:text-[#C5A477] cursor-pointer"
              >
                Booking Terms &amp; Cancellation
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Policy & Terms Modal */}
      {policyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sanctuary Policies"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10201D]/80 backdrop-blur-sm p-4"
        >
          <div className="max-w-lg w-full bg-[#F3EFE7] text-[#292725] border border-[#C5A477]/40 p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#172D29]/15 pb-3">
              <h3 className="font-serif text-2xl text-[#172D29]">
                {policyModal === 'privacy' ? 'Guest Privacy Notice' : 'Reservation & Cancellation Policy'}
              </h3>
              <button
                type="button"
                aria-label="Close policy notice"
                onClick={() => setPolicyModal(null)}
                className="p-1 text-[#172D29] hover:text-[#7D623D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#4B463F]">
              {policyModal === 'privacy'
                ? 'This resort showcase runs locally in your browser without third-party tracking beacons. Reservation inquiries and newsletter inputs are demonstrated locally and are not transmitted to an external hospitality database.'
                : 'Standard flexible bookings allow complimentary date modifications up to 14 days prior to arrival. Live instant room confirmations and payment processing require connecting a Property Management System (PMS) and payment provider.'}
            </p>
            <div className="mt-6 text-right">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="bg-[#172D29] px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#F3EFE7] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
