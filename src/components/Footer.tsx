import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Lang, LINKEDIN_URL, UI_COPY } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface FooterProps {
  lang: Lang;
  reducedMotion: boolean;
  onOpenSettings: () => void;
}

export function Footer({ lang, reducedMotion, onOpenSettings }: FooterProps) {
  const t = UI_COPY[lang];

  return (
    <footer id="iletisim" className="bg-charcoal text-paper pt-8 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-dark-hairline">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: 'easeOut' }}
            className="max-w-xl"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-tight text-paper">
              {t.footerLine1}
              <br />
              {t.footerLine2}
            </h2>
          </motion.div>

          <Magnetic strength={0.35} reducedMotion={reducedMotion}>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-40 h-40 rounded-full bg-cobalt hover:bg-cobalt-hover text-paper flex flex-col items-center justify-center gap-1 text-sm font-medium transition-colors shrink-0"
            >
              <span>{t.footerCta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Magnetic>
        </div>

        <div className="flex flex-wrap items-center gap-4 py-6 border-b border-dark-hairline">
          <Magnetic strength={0.2} reducedMotion={reducedMotion}>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border border-dark-hairline px-6 py-3 text-sm text-paper hover:bg-cobalt hover:border-cobalt transition-colors"
            >
              linkedin.com/in/myakinn
            </a>
          </Magnetic>
          <Magnetic strength={0.2} reducedMotion={reducedMotion}>
            <button
              type="button"
              id="footer-settings-pill"
              onClick={onOpenSettings}
              className="rounded-full border border-dark-hairline px-6 py-3 text-sm text-dark-muted hover:text-paper hover:border-paper/40 transition-colors"
            >
              {t.footerSettings}
            </button>
          </Magnetic>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-dark-muted">
          <div className="flex items-center gap-8">
            <div>
              <span className="block uppercase tracking-wider text-[10px] mb-1">
                {t.footerVerLabel}
              </span>
              <span className="text-paper">2026</span>
            </div>
            <div>
              <span className="block uppercase tracking-wider text-[10px] mb-1">
                {t.footerLocLabel}
              </span>
              <span className="text-paper">Learning Sciences &amp; EdTech</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            {t.footerNav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-paper hover:opacity-75 transition-opacity"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
