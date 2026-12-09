import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Lang, UI_COPY } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang];

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { id: 'nav-approach', href: '#yaklasimim', label: t.navApproach },
    { id: 'nav-materials', href: '#materyaller', label: t.navMaterials },
    { id: 'nav-academic', href: '#sertifikalar', label: t.navAcademic },
    { id: 'nav-contact', href: '#iletisim', label: t.navContact },
  ];

  const renderLangToggle = (size: 'sm' | 'md' = 'sm') => (
    <div
      role="group"
      aria-label={t.langGroupAria}
      className="inline-flex items-center rounded-full bg-charcoal p-0.5 shrink-0"
    >
      {(['tr', 'en'] as Lang[]).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            data-lang={code}
            aria-pressed={active}
            onClick={() => onChangeLang(code)}
            className={`rounded-full px-2.5 py-1 font-medium transition-colors uppercase ${
              size === 'md' ? 'text-xs' : 'text-[11px]'
            } ${
              active
                ? 'bg-cobalt text-paper'
                : 'text-paper/75 hover:text-paper'
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <header className="max-w-7xl mx-auto px-4 md:px-12 h-20 flex items-center justify-between gap-2">
        <a
          href="#ust"
          className="text-sm font-mono font-medium tracking-tight text-paper hover:opacity-80 transition-opacity shrink-0"
        >
          @myakinn
        </a>

        <nav
          aria-label={t.navAria}
          className="flex items-center gap-3 md:gap-8 text-xs sm:text-sm font-medium min-w-0"
        >
          {/* Desktop horizontal navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                id={link.id}
                href={link.href}
                className="text-paper hover:opacity-75 transition-opacity"
              >
                {link.label}
              </a>
            ))}
          </div>

          {renderLangToggle('sm')}

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? t.menuCloseAria : t.menuOpenAria}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 rounded-full bg-charcoal/80 hover:bg-cobalt text-paper flex items-center justify-center transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-charcoal/60 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={t.navAria}
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative bg-charcoal text-paper border-b border-dark-hairline px-6 pt-5 pb-8 shadow-xl"
            >
              <div className="flex items-center justify-between pb-5 border-b border-dark-hairline">
                <a
                  href="#ust"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-mono font-medium tracking-tight text-paper"
                >
                  @myakinn
                </a>
                <div className="flex items-center gap-3">
                  {renderLangToggle('md')}
                  <button
                    type="button"
                    aria-label={t.menuCloseAria}
                    onClick={() => setMobileOpen(false)}
                    className="w-9 h-9 rounded-full border border-dark-hairline text-paper hover:bg-cobalt hover:border-cobalt flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col divide-y divide-dark-hairline pt-2">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-4 text-lg font-medium text-paper hover:text-cobalt transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
