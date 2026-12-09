import { useEffect, useState } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES, Lang, UI_COPY } from '../data/portfolioData';
import { Navbar } from './Navbar';

interface HeroSectionProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  reducedMotion: boolean;
}

export function HeroSection({ lang, onChangeLang, reducedMotion }: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = UI_COPY[lang];

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[slideIndex];

  const goToSlide = (nextIdx: number) => {
    setSlideIndex((nextIdx + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (reducedMotion || isPaused || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isPaused, totalSlides]);

  return (
    <section id="ust" className="relative bg-hero-slate text-paper overflow-hidden">
      <Navbar lang={lang} onChangeLang={onChangeLang} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-4 pb-8 md:pb-10 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          {/* Left Location Pill (Signature Dennis Snellenberg Pill) */}
          <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-4 rounded-full bg-charcoal text-paper pl-5 pr-2 py-2">
              <span className="text-xs font-medium leading-tight">
                {t.locLine1}
                <br />
                {t.locLine2}
              </span>
              <span className="w-9 h-9 rounded-full bg-hero-slate/30 flex items-center justify-center">
                <Globe className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <p className="text-base md:text-lg text-paper/90 max-w-sm leading-relaxed">
              {t.heroDesc}
            </p>
          </div>

          {/* Center/Right Framed Portrait Gallery (Smooth Cross-Fade) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <figure
              id="hero-gallery"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="w-full max-w-md flex flex-col gap-2.5"
            >
              <div className="relative w-full aspect-[3/2] overflow-hidden rounded-lg bg-charcoal/35">
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={slideIndex}
                    src={activeSlide.src}
                    alt={activeSlide.alt[lang]}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeInOut' }}
                    className={`absolute inset-0 w-full h-full object-contain ${activeSlide.objectPositionClass}`}
                  />
                </AnimatePresence>
              </div>

              <figcaption className="flex items-center justify-between gap-2 text-xs font-mono text-paper/95 tracking-wide">
                <span id="photo-caption" className="min-w-0 flex-1 transition-opacity duration-300 truncate">
                  {activeSlide.caption[lang]}
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    id="gallery-prev"
                    aria-label={t.prevPhotoAria}
                    onClick={() => goToSlide(slideIndex - 1)}
                    className="w-6 h-6 rounded-full bg-charcoal/80 hover:bg-cobalt text-paper flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-1.5" role="tablist" aria-label={t.photoTablistAria}>
                    {HERO_SLIDES.map((_, idx) => {
                      const active = idx === slideIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`${t.photoLabelPrefix} ${idx + 1}`}
                          onClick={() => goToSlide(idx)}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            active
                              ? 'w-4 bg-paper'
                              : 'w-1.5 bg-paper/45 hover:bg-paper/75'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    id="gallery-next"
                    aria-label={t.nextPhotoAria}
                    onClick={() => goToSlide(slideIndex + 1)}
                    className="w-6 h-6 rounded-full bg-charcoal/80 hover:bg-cobalt text-paper flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </figcaption>
            </figure>
          </div>

          {/* Right Role & Arrow Indicator */}
          <div className="lg:col-span-3 order-3 flex flex-col items-start lg:items-end justify-end gap-4">
            <ArrowDownRight className="w-8 h-8 text-paper stroke-[1.75]" aria-hidden="true" />
            <div className="lg:text-right">
              <p className="text-xl md:text-2xl font-normal leading-snug text-paper">
                {t.roleLine1}
                <br />
                {t.roleLine2}
              </p>
            </div>
          </div>
        </div>

        {/* Oversized Display Name (Dennis Snellenberg Continuous Marquee) */}
        <div className="pt-4 border-t border-paper/20 overflow-hidden">
          {reducedMotion ? (
            <h1 className="text-5xl sm:text-7xl lg:text-[96px] font-medium tracking-tight leading-none text-paper">
              Mehmet Yiğit Akın —
            </h1>
          ) : (
            <div className="relative flex overflow-hidden select-none">
              <h1 className="sr-only">Mehmet Yiğit Akın</h1>
              <motion.div
                aria-hidden="true"
                className="flex shrink-0 items-center whitespace-nowrap will-change-transform"
                animate={{ x: ['0%', '-50%'] }}
                transition={{
                  repeat: Infinity,
                  repeatType: 'loop',
                  ease: 'linear',
                  duration: 24,
                }}
              >
                <span className="text-5xl sm:text-7xl lg:text-[96px] font-medium tracking-tight leading-none text-paper pr-8 md:pr-12">
                  Mehmet Yiğit Akın —
                </span>
                <span className="text-5xl sm:text-7xl lg:text-[96px] font-medium tracking-tight leading-none text-paper pr-8 md:pr-12">
                  Mehmet Yiğit Akın —
                </span>
                <span className="text-5xl sm:text-7xl lg:text-[96px] font-medium tracking-tight leading-none text-paper pr-8 md:pr-12">
                  Mehmet Yiğit Akın —
                </span>
                <span className="text-5xl sm:text-7xl lg:text-[96px] font-medium tracking-tight leading-none text-paper pr-8 md:pr-12">
                  Mehmet Yiğit Akın —
                </span>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
