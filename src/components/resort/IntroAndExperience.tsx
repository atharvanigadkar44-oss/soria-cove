import { useRef } from 'react';
import { Compass, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import ShinyText from '../reactbits/ShinyText';
import ScrollReveal from '../reactbits/ScrollReveal';
import VariableProximity from '../reactbits/VariableProximity';
import CountUp from '../reactbits/CountUp';
import Silk from '../reactbits/Silk';
import CurvedLoop from '../reactbits/CurvedLoop';
import FadeContent from '../reactbits/FadeContent';
import { RESORT_IMAGES } from '../../data/resortData';
import { ResortImage } from './ResortImage';

export function IntroAndExperience() {
  const proximityContainerRef = useRef<HTMLDivElement>(null);

  const metrics = [
    { value: 42, decimals: 0, suffix: '', label: 'Private Pool Villas' },
    { value: 1.8, decimals: 1, suffix: ' km', label: 'Protected Coral Shoreline' },
    { value: 5, decimals: 0, suffix: '', label: 'Coastal Culinary Pavilions' },
    { value: 24, decimals: 0, suffix: ' h', label: 'Dedicated Island Host' }
  ];

  const pillars = [
    {
      num: '01',
      title: 'Private Lagoon Access',
      text: 'Direct shoreline entry into calm, reef-sheltered turquoise waters with zero public boat traffic.',
      icon: Compass
    },
    {
      num: '02',
      title: 'Architectural Timber Craft',
      text: 'Locally reclaimed Burmese teak, hand-carved limestone, and natural lime plaster shaped around existing palms.',
      icon: Leaf
    },
    {
      num: '03',
      title: 'Discreet Cove Privacy',
      text: 'Low-density headland siting ensures uninterrupted acoustic stillness and unobstructed ocean horizons.',
      icon: ShieldCheck
    },
    {
      num: '04',
      title: 'Tailored Daily Rhythm',
      text: 'Your personal island host orchestrates sunrise reef explorations, in-villa spa rituals, and private tastings.',
      icon: Sparkles
    }
  ];

  return (
    <>
      {/* Section 2: Luxury Editorial Introduction */}
      <section id="sanctuary" className="bg-[#F3EFE7] text-[#292725] py-20 lg:py-28 editorial-grain">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs uppercase tracking-[0.26em]">
                <ShinyText
                  text="The Sanctuary Philosophy"
                  color="#7D623D"
                  shineColor="#D9BA8C"
                  speed={4.5}
                />
              </div>

              <ScrollReveal
                baseOpacity={0.22}
                enableBlur={true}
                baseRotation={1.5}
                blurStrength={2.5}
                textClassName="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.2] text-[#172D29]"
              >
                Where ancient rainforest meets still emerald waters, architecture dissolves softly into nature.
              </ScrollReveal>

              <p className="text-base leading-relaxed text-[#4B463F] max-w-xl">
                Designed as an intimate 42-villa refuge along a crescent coral cove, Soraia Cove balances quiet
                craftsmanship with unhurried coastal rituals. Every terrace frames sunrise light over glass-calm
                shallows.
              </p>

              {/* Interactive VariableProximity Editorial Statement */}
              <div
                ref={proximityContainerRef}
                className="border-y border-[#172D29]/15 py-5 cursor-default select-none"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D623D] mb-2">
                  Move cursor across motto
                </p>
                <VariableProximity
                  label="Stillness Is The Purest Luxury"
                  fromFontVariationSettings="'wght' 300, 'opsz' 18"
                  toFontVariationSettings="'wght' 800, 'opsz' 64"
                  containerRef={proximityContainerRef}
                  radius={95}
                  falloff="gaussian"
                  className="text-2xl sm:text-3xl tracking-tight text-[#172D29]"
                />
              </div>
            </div>

            {/* Asymmetric Two-Photo Editorial Composition */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7">
                <FadeContent blur duration={0.9}>
                  <div className="aspect-[3/4] overflow-hidden border border-[#172D29]/10 shadow-lg">
                    <ResortImage
                      src={RESORT_IMAGES.spa}
                      alt="Botanical rainforest spa sanctuary reflection pool"
                      className="h-full w-full transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </FadeContent>
              </div>
              <div className="col-span-5 pb-8">
                <FadeContent blur delay={150} duration={0.9}>
                  <div className="aspect-[4/5] overflow-hidden border border-[#172D29]/10 shadow-md">
                    <ResortImage
                      src={RESORT_IMAGES.terraceSuite}
                      alt="Monolithic limestone soaking bath overlooking turquoise cove"
                      className="h-full w-full transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#6E675C]">
                    Hand-carved travertine, Burmese teak louvers, and dawn mists above the bay.
                  </p>
                </FadeContent>
              </div>
            </div>
          </div>

          {/* CountUp Property Highlights */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-[#172D29]/15 pt-10 lg:grid-cols-4">
            {metrics.map(item => (
              <div key={item.label} className="border-r last:border-r-0 border-[#172D29]/10 pr-4">
                <div className="font-serif text-4xl sm:text-5xl text-[#172D29]">
                  <CountUp to={item.value} decimals={item.decimals} suffix={item.suffix} duration={2} />
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#6E675C]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Signature Resort Experience with Silk & CurvedLoop */}
      <section className="relative overflow-hidden bg-[#172D29] text-[#F3EFE7] py-20 lg:py-28">
        <Silk
          speed={2.8}
          scale={1.1}
          color="#21423B"
          noiseIntensity={0.9}
          rotation={0.2}
          opacity={0.75}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#C5A477] mb-3">
                Crafted Hospitality
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-[#F3EFE7]">
                Intimate Scale. International Calibre.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F3EFE7]/75">
              Every arrival is choreographed without reception desks—step directly from the seaplane jetty into cool
              shaded timber pavilions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <FadeContent key={pillar.num} delay={idx * 90} yOffset={18}>
                  <div className="h-full border border-[#C5A477]/25 bg-[#10201D]/65 backdrop-blur-sm p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[#C5A477] mb-5">
                        <span className="font-serif text-xl tabular-nums">{pillar.num}</span>
                        <Icon className="w-5 h-5 opacity-80" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-2xl text-[#F3EFE7] mb-3">{pillar.title}</h3>
                      <p className="text-sm leading-relaxed text-[#F3EFE7]/75">{pillar.text}</p>
                    </div>
                  </div>
                </FadeContent>
              );
            })}
          </div>
        </div>

        {/* CurvedLoop Champagne Ribbon */}
        <div className="relative z-10 mt-14 border-y border-[#C5A477]/20 py-3 text-[#C5A477]/85">
          <CurvedLoop
            marqueeText="SORAIA COVE SANCTUARY ✦ PRIVATE POOL VILLAS ✦ RAINFOREST BOTANICAL SPA ✦ OVERWATER GASTRONOMY ✦ "
            speed={1.1}
            curveAmount={55}
            className="font-serif text-2xl sm:text-3xl tracking-[0.18em]"
          />
        </div>
      </section>
    </>
  );
}
