import { useState } from 'react';
import { BarChart3, Brain, Gamepad2, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import {
  Lang,
  MaterialCategory,
  MaterialItem,
  MATERIALS,
  UI_COPY,
} from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface MaterialsSectionProps {
  lang: Lang;
  reducedMotion: boolean;
  onSelectMaterial: (material: MaterialItem) => void;
}

const MATERIAL_ICONS: Record<MaterialItem['icon'], typeof Brain> = {
  brain: Brain,
  messages: MessageSquare,
  gamepad: Gamepad2,
  analytics: BarChart3,
};

export function MaterialsSection({
  lang,
  reducedMotion,
  onSelectMaterial,
}: MaterialsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MaterialCategory>('all');
  const t = UI_COPY[lang];

  const visibleMaterials =
    selectedCategory === 'all'
      ? MATERIALS
      : MATERIALS.filter((item) => item.category === selectedCategory);

  return (
    <section id="materyaller" className="bg-cool-surface py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-1.5">
              {t.matEyebrow}
            </p>
            <h2 className="text-3xl md:text-4xl font-normal text-ink">{t.matHeading}</h2>
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label={t.matFilterAria}
            className="flex flex-wrap items-center gap-2"
          >
            {t.filters.map((filter) => {
              const active = selectedCategory === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(filter.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-charcoal text-paper'
                      : 'border border-hairline bg-paper text-ink hover:border-charcoal'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Hairline-Ruled Rows */}
        <div className="border-t border-hairline">
          {visibleMaterials.map((item, idx) => {
            const Icon = MATERIAL_ICONS[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  delay: reducedMotion ? 0 : idx * 0.05,
                  ease: 'easeOut',
                }}
                className="group border-b border-hairline py-5 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-cool-surface px-4 -mx-4 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-paper border border-hairline hidden sm:flex items-center justify-center text-cobalt shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="text-xl md:text-2xl font-normal text-ink group-hover:translate-x-2 transition-transform">
                      {item.title[lang]}
                    </h3>
                    <p className="text-sm text-muted mt-0.5">{item.desc[lang]}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-5">
                  <span className="font-mono text-xs text-muted uppercase">
                    {item.meta[lang]}
                  </span>
                  <Magnetic strength={0.2} reducedMotion={reducedMotion}>
                    <button
                      type="button"
                      onClick={() => onSelectMaterial(item)}
                      className="rounded-full border border-hairline bg-paper px-5 py-2 text-xs font-medium text-ink group-hover:bg-cobalt group-hover:text-paper group-hover:border-cobalt transition-colors shrink-0"
                    >
                      {t.inspectBtn}
                    </button>
                  </Magnetic>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
