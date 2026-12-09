import { motion } from 'motion/react';
import { CLUBS, Lang, UI_COPY } from '../data/portfolioData';

interface CommunitySectionProps {
  lang: Lang;
  reducedMotion: boolean;
}

export function CommunitySection({ lang, reducedMotion }: CommunitySectionProps) {
  const t = UI_COPY[lang];

  return (
    <section id="kulupler" className="bg-cool-surface py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: 'easeOut' }}
          className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-3"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-1.5">
              {t.clubEyebrow}
            </p>
            <h2 className="text-3xl md:text-4xl font-normal text-ink">{t.clubHeading}</h2>
          </div>
          <p className="text-sm text-muted max-w-md leading-relaxed">{t.clubSub}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CLUBS.map((club, idx) => (
            <motion.article
              key={idx}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: reducedMotion ? 0 : idx * 0.06,
                ease: 'easeOut',
              }}
              className="rounded-lg bg-paper p-5 border border-hairline flex flex-col gap-2"
            >
              <span className="font-mono text-xs text-cobalt uppercase">
                {club.meta[lang]}
              </span>
              <h3 className="text-lg font-medium text-ink">{club.title[lang]}</h3>
              <p className="text-sm text-muted leading-relaxed">{club.desc[lang]}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
