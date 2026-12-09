import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Lang, PILLARS, UI_COPY } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface ApproachSectionProps {
  lang: Lang;
  reducedMotion: boolean;
}

export function ApproachSection({ lang, reducedMotion }: ApproachSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>(['pillar-1']);
  const t = UI_COPY[lang];

  const togglePillar = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section id="yaklasimim" className="bg-paper py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal leading-snug text-ink text-balance">
            {t.appTitle}
          </h2>
          <p className="text-base text-muted max-w-prose leading-relaxed">{t.appDesc}</p>
        </motion.div>

        <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-8">
          <Magnetic strength={0.35} reducedMotion={reducedMotion}>
            <a
              href="#materyaller"
              className="w-36 h-36 rounded-full bg-charcoal text-paper flex items-center justify-center text-sm font-medium transition-colors duration-200 hover:bg-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
            >
              {t.appCta}
            </a>
          </Magnetic>
        </div>
      </div>

      {/* 3-Pillar Teaching Philosophy Accordion */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8">
        <div className="border-t border-hairline">
          {PILLARS.map((pillar) => {
            const isOpen = openIds.includes(pillar.id);
            const panelId = `${pillar.id}-content`;
            return (
              <div key={pillar.id} className="border-b border-hairline py-3.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => togglePillar(pillar.id)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-lg font-medium text-ink">
                    {pillar.title[lang]}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-cobalt shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-8 text-sm md:text-base text-muted max-w-3xl leading-relaxed">
                        {pillar.body[lang]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
