import { LocaleCode, SeasonalOffer, SuiteSpec } from '../utils/resortBooking';

export const RESORT_IMAGES = {
  hero: '/src/assets/images/hero_tropical_sanctuary_1796329801075.jpg',
  villaOcean: '/src/assets/images/villa_ocean_pavilion_1796329802193.jpg',
  terraceSuite: '/src/assets/images/infinity_terrace_suite_1796329801955.jpg',
  dining: '/src/assets/images/culinary_ocean_dining_1796329801550.jpg',
  spa: '/src/assets/images/botanical_jungle_spa_1796329804105.jpg',
  lagoonAerial: '/src/assets/images/coastal_lagoon_aerial_1796329802358.jpg'
} as const;

export const SUITES_DATA: SuiteSpec[] = [
  {
    id: 'beachfront-pool-pavilion',
    name: 'Beachfront Pool Pavilion',
    category: 'Beachfront Villa',
    nightlyRateUsd: 1350,
    maxAdults: 2,
    maxChildren: 1,
    maxTotalGuests: 3,
    areaSqm: 168,
    bedConfig: '1 King Teak Canopy Bed',
    viewType: 'Direct Cove & Powder Sand',
    tagline: 'Private travertine plunge pool steps from calm turquoise shallows.',
    description:
      'Framed by hand-milled Burmese teak and sunlit raw linen drapery, each single-story pavilion opens uninterrupted onto a heated saltwater plunge pool and a private stretch of coral-white beach.',
    image: RESORT_IMAGES.villaOcean,
    highlights: [
      'Private 8m heated saltwater plunge pool',
      'Outdoor limestone rain shower & garden daybed',
      'Dedicated island host & daily sunset apéritif service',
      'Bespoke organic cotton & raw silk bedding'
    ],
    availableRooms: 5
  },
  {
    id: 'cliffside-canopy-suite',
    name: 'Cliffside Canopy Terrace Suite',
    category: 'Canopy Suite',
    nightlyRateUsd: 1680,
    maxAdults: 2,
    maxChildren: 2,
    maxTotalGuests: 4,
    areaSqm: 205,
    bedConfig: '1 King Bed + Convertible Day Pavilion',
    viewType: 'Elevated Headland & Emerald Horizon',
    tagline: 'Hand-carved monolithic limestone bath suspended above the rainforest canopy.',
    description:
      'Elevated among ancient dipterocarp trees, the Canopy Terrace Suite commands sweeping 220-degree sunset vistas across the archipelago with louvered teak privacy screens and an outdoor stone soaking vessel.',
    image: RESORT_IMAGES.terraceSuite,
    highlights: [
      'Monolithic hand-carved outdoor limestone soaking tub',
      'Wrap-around shaded teak sunset veranda',
      'Private espresso bar & curated vinyl listening library',
      'Direct private trail to the Botanical Spa'
    ],
    availableRooms: 4
  },
  {
    id: 'two-bedroom-cove-residence',
    name: 'Two-Bedroom Sanctuary Residence',
    category: 'Overwater Residence',
    nightlyRateUsd: 3250,
    maxAdults: 4,
    maxChildren: 2,
    maxTotalGuests: 6,
    areaSqm: 380,
    bedConfig: '2 King Canopy Suites',
    viewType: 'Private Peninsula & Coral Lagoon',
    tagline: 'Dual-pavilion beachfront estate with 16-meter infinity edge pool and private chef pantry.',
    description:
      'Designed for extended family retreats or intimate gatherings, this dual-wing sanctuary spans its own secluded headland with a dining sala over the tide line and priority yacht charter access.',
    image: RESORT_IMAGES.hero,
    highlights: [
      '16m infinity horizon pool & private coral jetty access',
      '24-hour dedicated butler & private in-villa dining pavilion',
      'Complimentary private round-trip seaplane or yacht transfer (4+ nights)',
      'Two spa treatment pavilions inside the estate grounds'
    ],
    availableRooms: 2
  },
  {
    id: 'lagoon-reserve-villa',
    name: 'Lagoon Horizon Pool Villa',
    category: 'Beachfront Villa',
    nightlyRateUsd: 1950,
    maxAdults: 3,
    maxChildren: 1,
    maxTotalGuests: 4,
    areaSqm: 240,
    bedConfig: '1 King + Garden Alcove Suite',
    viewType: 'Turquoise Coral Lagoon',
    tagline: 'Expansive indoor-outdoor sanctuary overlooking the eastern sunrise lagoon.',
    description:
      'Positioned along the quietest curve of the crescent cove, featuring sunken living salas, hand-troweled lime plaster walls, and direct kayak launch into the protected coral reef.',
    image: RESORT_IMAGES.lagoonAerial,
    highlights: [
      '11m infinity plunge pool with sunken fire lounge',
      'Complimentary sunrise sea kayaking & guided reef snorkel',
      'Custom botanical bath rituals replenished daily',
      'Sound-insulated study alcove for extended island stays'
    ],
    availableRooms: 3
  }
];

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  highlights: string[];
  image: string;
}

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: 'yacht-voyage',
    number: '01',
    title: 'Twilight Archipelago Voyage',
    subtitle: 'Private Teak Schooner Charter',
    duration: '3.5 Hours · Sunset',
    description:
      'Set sail aboard our restored 22-meter teak ketch across uninhabited limestone islets. Anchor inside emerald coves for cold-water freediving before an onboard champagne supper under emerging stars.',
    highlights: ['Captain & marine naturalist crew', 'Champagne & grilled reef-to-table canapés', 'Secluded cove anchorage'],
    image: RESORT_IMAGES.lagoonAerial
  },
  {
    id: 'reef-ecology',
    number: '02',
    title: 'Coral Conservatory Immersion',
    subtitle: 'Marine Biologist Led Exploration',
    duration: '2 Hours · Morning Tide',
    description:
      'Glide above thriving staghorn coral gardens with our resident marine conservationist. Guests may adopt and plant a living coral fragment in the sanctuary nursery.',
    highlights: ['Small-group or private guide', 'Custom optical masks & underwater photography', 'Coral nursery stewardship'],
    image: RESORT_IMAGES.villaOcean
  },
  {
    id: 'firelight-cove',
    number: '03',
    title: 'Lantern Beachfront Gastronomy',
    subtitle: 'Private Shoreline Tasting',
    duration: 'Evening · Bespoke Timing',
    description:
      'An intimate table sculpted into warm cove sand, lit solely by hand-blown brass lanterns as our executive chef prepares wild-caught line fish over fragrant coconut husk embers.',
    highlights: ['Five-course coastal degustation', 'Sommelier-selected biodynamic pairings', 'Dedicated sommelier & server'],
    image: RESORT_IMAGES.dining
  },
  {
    id: 'canopy-meditation',
    number: '04',
    title: 'Dawn Rainforest Sound & Breath',
    subtitle: 'Guided Awakening Ritual',
    duration: '75 Minutes · Sunrise',
    description:
      'As mist rises off the basalt forest pools, join our wellness master inside the open teak pavilion for Tibetan singing-bowl resonance, breathwork, and wild hibiscus infusion.',
    highlights: ['Open-air rainforest pavilion', 'Tibetan bronze bowl acoustics', 'Pressed herbal tonic service'],
    image: RESORT_IMAGES.spa
  }
];

export interface DiningVenue {
  id: string;
  name: string;
  setting: string;
  hours: string;
  chefNote: string;
  description: string;
  image: string;
  sampleMenu: { course: string; dish: string; detail: string }[];
}

export const DINING_VENUES: DiningVenue[] = [
  {
    id: 'kaia-overwater',
    name: 'Kaia Overwater Pavilion',
    setting: 'Signature Coastal Fine Dining',
    hours: 'Dinner · 18:00 – 22:30',
    chefNote: 'Curated by Executive Chef Mateo Alvarez',
    description:
      'Cantilevered above crystal-clear tidal shallows, Kaia celebrates hyper-seasonal island harvests, line-caught Pelagic fish, and wood-fired botanical glazes.',
    image: RESORT_IMAGES.dining,
    sampleMenu: [
      { course: 'First Tide', dish: 'Coral Sea Scallop Crudo', detail: 'Green mango aguachile, pickled sea fennel, cold-pressed calamansi oil' },
      { course: 'Hearth', dish: 'Wild Red Snapper in Banana Leaf', detail: 'Charred lemongrass emulsion, heirloom black rice, blistered sea asparagus' },
      { course: 'Cellar Finish', dish: 'Roasted Coconut & Smoked Vanilla Mille-Feuille', detail: 'Salted palm caramel, cacao nib tuile' }
    ]
  },
  {
    id: 'veranda-terraces',
    name: 'The Teak Veranda',
    setting: 'All-Day Coastal Bistro & Conservatory',
    hours: '07:00 – 17:00',
    chefNote: 'Artisanal morning bakery & raw botanical bar',
    description:
      'Breezy travertine terraces steps from the infinity pool serving single-origin pour-over coffee, stone-ground sourdough pastries, and sun-ripened tropical plates.',
    image: RESORT_IMAGES.villaOcean,
    sampleMenu: [
      { course: 'Morning', dish: 'Heirloom Crab & Soft-Herb Omelette', detail: 'Sourdough tartine, fermented chili butter, garden micro-greens' },
      { course: 'Midday', dish: 'Charred Octopus & Pomelo Salad', detail: 'Toasted cashew, wild coriander, tamarind vinaigrette' },
      { course: 'Elixir', dish: 'Turmeric, Ginger & Green Coconut Tonic', detail: 'Cold-pressed island harvest over hand-cut ice' }
    ]
  },
  {
    id: 'cliff-lantern-bar',
    name: 'Solstice Horizon Salon',
    setting: 'Sunset Apéritif & Rare Spirits Lounge',
    hours: '16:30 – 00:00',
    chefNote: 'Botanical distillations & vintage coastal cellar',
    description:
      'Perched above the headland with unobstructed views of the sinking sun, offering small-batch botanical cocktails and aged island rums.',
    image: RESORT_IMAGES.terraceSuite,
    sampleMenu: [
      { course: 'Signature', dish: 'Soraia Golden Hour Martini', detail: 'Ylang-ylang botanical gin, dry vermouth, saline mist' },
      { course: 'Small Plate', dish: 'Wagyu Tataki & Sea Urchin Toast', detail: 'Brioche, aged soy glaze, shaved mountain radish' },
      { course: 'Zero-Proof', dish: 'Smoked Pineapple & Vetiver Spritz', detail: 'Botanical distillate, sparkling mineral water' }
    ]
  }
];

export interface SpaRitual {
  id: string;
  name: string;
  duration: string;
  priceUsd: number;
  focus: string;
  description: string;
}

export const SPA_RITUALS: SpaRitual[] = [
  {
    id: 'rainforest-stone',
    name: 'Volcanic Basalt & Vetiver Restoration',
    duration: '90 Minutes',
    priceUsd: 290,
    focus: 'Deep muscular release & circadian grounding',
    description: 'Heated river basalt stones paired with warm wild vetiver and cold-pressed moringa oil in an open-air jungle pavilion.'
  },
  {
    id: 'pearl-mineral',
    name: 'Marine Pearl & Sea Kelp Renewal',
    duration: '120 Minutes',
    priceUsd: 360,
    focus: 'Cellular hydration & sun-kissed luminosity',
    description: 'Crushed sea pearl exfoliation followed by mineral-rich lagoon algae wrap and cool jade facial sculpting.'
  },
  {
    id: 'sound-immersion',
    name: 'Private Sanctuary Sound & Breath Journey',
    duration: '75 Minutes',
    priceUsd: 240,
    focus: 'Nervous system stillness & restorative sleep',
    description: 'Guided pranayama and acoustic resonance beside the misty reflection pool, concluding with warm lotus blossom tea.'
  }
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'All' | 'Villas' | 'Culinary' | 'Sanctuary';
  caption: string;
  image: string;
  aspectClass: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Twilight Reflection Pool',
    category: 'Sanctuary',
    caption: 'Lantern-lit main infinity pool mirroring dusk colors across Soraia Cove.',
    image: RESORT_IMAGES.hero,
    aspectClass: 'md:col-span-2 aspect-[16/10]'
  },
  {
    id: 'gal-2',
    title: 'Botanical Mist Pavilion',
    category: 'Sanctuary',
    caption: 'Morning sunlight filtering through rainforest ferns beside the basalt spa pool.',
    image: RESORT_IMAGES.spa,
    aspectClass: 'aspect-[3/4]'
  },
  {
    id: 'gal-3',
    title: 'Beachfront Linen Sanctuary',
    category: 'Villas',
    caption: 'Direct beach-access teak suite opening onto private heated plunge waters.',
    image: RESORT_IMAGES.villaOcean,
    aspectClass: 'aspect-[4/3]'
  },
  {
    id: 'gal-4',
    title: 'Limestone Horizon Bath',
    category: 'Villas',
    caption: 'Carved cliffside soaking tub framed by tropical palms at sunset.',
    image: RESORT_IMAGES.terraceSuite,
    aspectClass: 'aspect-[4/3]'
  },
  {
    id: 'gal-5',
    title: 'Kaia Overwater Dusk',
    category: 'Culinary',
    caption: 'Candlelit overwater fine dining pavilion set for intimate evening tastings.',
    image: RESORT_IMAGES.dining,
    aspectClass: 'aspect-[4/3]'
  },
  {
    id: 'gal-6',
    title: 'Crescent Coral Anchorage',
    category: 'Sanctuary',
    caption: 'Private crescent shoreline and teak schooner anchored in the turquoise lagoon.',
    image: RESORT_IMAGES.lagoonAerial,
    aspectClass: 'md:col-span-2 aspect-[16/9]'
  }
];

export interface GuestTestimonial {
  id: string;
  quote: string;
  guestName: string;
  origin: string;
  stayDetail: string;
}

export const TESTIMONIALS_DATA: GuestTestimonial[] = [
  {
    id: 't1',
    quote:
      'Waking to mist drifting over the teak veranda and diving straight into glass-calm coral water ten steps away redefined stillness for us.',
    guestName: 'Claire & Henri Moreau',
    origin: 'Zurich, Switzerland',
    stayDetail: 'Illustrative Guest Story · Beachfront Pool Pavilion'
  },
  {
    id: 't2',
    quote:
      'Every architectural detail feels inevitable rather than staged—raw limestone, warm cedarwood, and effortless hospitality that anticipates every mood.',
    guestName: 'Kenji Takahashi',
    origin: 'Tokyo, Japan',
    stayDetail: 'Illustrative Guest Story · Cliffside Canopy Suite'
  },
  {
    id: 't3',
    quote:
      'Our evening voyage on the teak schooner followed by lantern-lit grilled snapper on the pier remains the single finest travel memory our family shares.',
    guestName: 'Eleanor & Marcus Vance',
    origin: 'London, United Kingdom',
    stayDetail: 'Illustrative Guest Story · Two-Bedroom Sanctuary'
  }
];

export const SEASONAL_OFFERS: SeasonalOffer[] = [
  {
    id: 'sanctuary-extended',
    title: 'Sanctuary Extended Stay',
    subtitle: '20% savings on stays of four nights or longer',
    discountPercent: 20,
    minNights: 4,
    validThrough: 'December 20, 2026',
    inclusions: [
      'Daily coastal breakfast at The Teak Veranda',
      'Complimentary 60-minute welcome botanical massage for two',
      'Early check-in & late afternoon departure (subject to availability)'
    ],
    terms: 'Applies to all villa categories for consecutive stays of 4+ nights. Calculated automatically upon selection.',
    badgeLabel: 'Stay 4+ Nights · 20% Off'
  },
  {
    id: 'honeymoon-horizon',
    title: 'Intimate Horizon Romance',
    subtitle: '15% privilege with lantern beachfront dinner',
    discountPercent: 15,
    minNights: 3,
    validThrough: 'March 31, 2027',
    inclusions: [
      'Private five-course lantern dinner on the cove sand',
      'Chilled vintage champagne & floral limestone bath ritual',
      'Sunset archipelago sailing excursion for two'
    ],
    terms: 'Valid on stays of 3 nights or more for two adults. Private dinner scheduled with island host upon arrival.',
    badgeLabel: '3+ Nights · Romance'
  },
  {
    id: 'wellness-immersion',
    title: 'Rainforest Wellness Immersion',
    subtitle: '18% privilege with daily spa & sound healing',
    discountPercent: 18,
    minNights: 5,
    validThrough: 'February 28, 2027',
    inclusions: [
      'Daily 90-minute holistic ritual at the Botanical Jungle Spa',
      'Personal wellness consultation & customized botanical menus',
      'Dawn rainforest sound & breathwork sessions'
    ],
    terms: 'Requires minimum 5 consecutive nights. Daily spa slots curated prior to check-in.',
    badgeLabel: '5+ Nights · Wellness'
  }
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'How do guests arrive at Soraia Cove Sanctuary?',
    answer:
      'Guests arrive via private 35-minute seaplane transfer directly into the sanctuary lagoon from the regional international airport, or via scenic coastal motor-yacht transfer from the mainland pier. Private arrival coordination can be added directly within your reservation request.'
  },
  {
    id: 'faq-2',
    question: 'When is the ideal season to visit the island sanctuary?',
    answer:
      'Soraia Cove enjoys warm tropical clarity year-round (27°C–31°C). November through May brings exceptionally calm turquoise lagoon seas ideal for diving and sailing, while June through October offers lush emerald rainforest mists and serene private tranquility.'
  },
  {
    id: 'faq-3',
    question: 'Are children welcomed, and are family residences available?',
    answer:
      'Yes. While our Cliffside Canopy Suites and Beachfront Pavilions offer quiet seclusion for couples, the Two-Bedroom Sanctuary Residence and Lagoon Horizon Villas warmly accommodate families with tailored marine naturalist programs and flexible dining.'
  },
  {
    id: 'faq-4',
    question: 'What is included in the nightly villa tariff?',
    answer:
      'All villa tariffs include daily bespoke breakfast, non-motorized lagoon watercraft (kayaks, paddleboards, snorkel gear), morning rainforest sound meditation, dedicated island host service, and artisanal in-villa refreshments.'
  },
  {
    id: 'faq-5',
    question: 'How does the reservation request and cancellation policy work?',
    answer:
      'This showcase submits a non-binding reservation request demonstration; live property confirmations require Property Management System (PMS) and payment gateway integration. Standard luxury seasonal policy permits complimentary modifications up to 14 days prior to arrival.'
  }
];

export const MAP_LANDMARKS = [
  {
    id: 'cove-beach',
    label: 'Crescent White-Sand Cove',
    coords: { x: 46, y: 58 },
    distance: 'Steps from Beachfront Pavilions',
    detail: 'Sheltered coral sanctuary with calm year-round swimming and sunset lantern dining.'
  },
  {
    id: 'kaia-pier',
    label: 'Kaia Overwater Dining Pier',
    coords: { x: 64, y: 49 },
    distance: '3-minute lantern walkway',
    detail: 'Architectural timber pavilion perched directly above luminous reef waters.'
  },
  {
    id: 'jungle-spa',
    label: 'Botanical Jungle Spa',
    coords: { x: 28, y: 34 },
    distance: '5-minute shaded buggy or walk',
    detail: 'Basalt reflection pools, open-air treatment salas, and dawn meditation sanctuary.'
  },
  {
    id: 'seaplane-jetty',
    label: 'Private Yacht & Seaplane Jetty',
    coords: { x: 76, y: 69 },
    distance: '35 min flight to Intl Airport',
    detail: 'Seamless private seaplane moorage and 22-meter teak schooner anchorage.'
  }
];

export const UI_COPY: Record<
  LocaleCode,
  {
    navSanctuary: string;
    navVillas: string;
    navCulinary: string;
    navWellness: string;
    navOffers: string;
    reserveCta: string;
    heroHeadline: string;
    heroSubhead: string;
    exploreResort: string;
    reserveStay: string;
    checkAvailability: string;
  }
> = {
  en: {
    navSanctuary: 'Sanctuary',
    navVillas: 'Villas',
    navCulinary: 'Culinary',
    navWellness: 'Wellness',
    navOffers: 'Offers',
    reserveCta: 'Reserve',
    heroHeadline: 'Escape the Ordinary',
    heroSubhead:
      'A secluded architectural sanctuary where rainforest headlands meet private turquoise lagoon waters.',
    exploreResort: 'Explore the Sanctuary',
    reserveStay: 'Reserve Your Stay',
    checkAvailability: 'Check Availability'
  },
  fr: {
    navSanctuary: 'Sanctuaire',
    navVillas: 'Villas',
    navCulinary: 'Gastronomie',
    navWellness: 'Bien-être',
    navOffers: 'Offres',
    reserveCta: 'Réserver',
    heroHeadline: 'Échappez à l’Ordinaire',
    heroSubhead:
      'Un sanctuaire architectural confidentiel où la forêt tropicale rejoint un lagon turquoise privé.',
    exploreResort: 'Découvrir le Sanctuaire',
    reserveStay: 'Réserver Votre Séjour',
    checkAvailability: 'Vérifier les Disponibilités'
  },
  es: {
    navSanctuary: 'Santuario',
    navVillas: 'Villas',
    navCulinary: 'Gastronomía',
    navWellness: 'Bienestar',
    navOffers: 'Ofertas',
    reserveCta: 'Reservar',
    heroHeadline: 'Escapa de lo Ordinario',
    heroSubhead:
      'Un santuario arquitectónico privado donde la selva tropical se funde con una laguna turquesa.',
    exploreResort: 'Explorar el Santuario',
    reserveStay: 'Reservar Estancia',
    checkAvailability: 'Ver Disponibilidad'
  }
};
