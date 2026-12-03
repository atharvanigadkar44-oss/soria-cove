import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CurrencyCode, LocaleCode } from '../../utils/resortBooking';
import { UI_COPY } from '../../data/resortData';

interface NavbarProps {
  locale: LocaleCode;
  currency: CurrencyCode;
  onChangeLocale: (locale: LocaleCode) => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onOpenReserve: () => void;
}

export function Navbar({ locale, currency, onChangeLocale, onChangeCurrency, onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#sanctuary', label: copy.navSanctuary },
    { href: '#villas', label: copy.navVillas },
    { href: '#culinary', label: copy.navCulinary },
    { href: '#wellness', label: copy.navWellness },
    { href: '#offers', label: copy.navOffers }
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#172D29]/92 backdrop-blur-md border-b border-[#C5A477]/20 py-3.5 shadow-sm'
            : 'bg-gradient-to-b from-[#10201D]/75 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-xl md:text-2xl tracking-[0.22em] text-[#F3EFE7] uppercase whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A477]"
          >
            Soraia Cove
          </a>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-[#F3EFE7]/85 hover:text-[#C5A477] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenReserve}
              className="hidden sm:inline-flex items-center justify-center border border-[#C5A477] bg-[#C5A477]/15 px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#F3EFE7] hover:bg-[#C5A477] hover:text-[#172D29] transition-colors whitespace-nowrap cursor-pointer"
            >
              {copy.reserveCta}
            </button>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(prev => !prev)}
              className="lg:hidden inline-flex items-center justify-center p-2 text-[#F3EFE7] hover:text-[#C5A477] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#172D29] text-[#F3EFE7] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-[#C5A477]/20 pb-4">
            <span className="font-serif text-xl tracking-[0.22em] uppercase">Soraia Cove</span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="p-2 text-[#F3EFE7] hover:text-[#C5A477] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav aria-label="Mobile Section Links" className="my-8 flex flex-col gap-5">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl tracking-wide text-[#F3EFE7] hover:text-[#C5A477] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#experiences"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-3xl tracking-wide text-[#F3EFE7] hover:text-[#C5A477] transition-colors"
            >
              Experiences
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-3xl tracking-wide text-[#F3EFE7] hover:text-[#C5A477] transition-colors"
            >
              Gallery
            </a>
          </nav>

          <div className="space-y-5 border-t border-[#C5A477]/20 pt-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <label htmlFor="mobile-locale" className="block text-[11px] uppercase tracking-[0.18em] text-[#A9A18F] mb-1">
                  Language
                </label>
                <select
                  id="mobile-locale"
                  value={locale}
                  onChange={e => onChangeLocale(e.target.value as LocaleCode)}
                  className="bg-[#10201D] border border-[#C5A477]/40 px-3 py-1.5 text-xs text-[#F3EFE7]"
                >
                  <option value="en">English (EN)</option>
                  <option value="fr">Français (FR)</option>
                  <option value="es">Español (ES)</option>
                </select>
              </div>
              <div>
                <label htmlFor="mobile-currency" className="block text-[11px] uppercase tracking-[0.18em] text-[#A9A18F] mb-1">
                  Currency
                </label>
                <select
                  id="mobile-currency"
                  value={currency}
                  onChange={e => onChangeCurrency(e.target.value as CurrencyCode)}
                  className="bg-[#10201D] border border-[#C5A477]/40 px-3 py-1.5 text-xs text-[#F3EFE7]"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReserve();
              }}
              className="w-full bg-[#C5A477] py-3.5 text-xs uppercase tracking-[0.22em] text-[#172D29] font-semibold hover:bg-[#DEC29B] transition-colors cursor-pointer"
            >
              {copy.reserveStay}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
