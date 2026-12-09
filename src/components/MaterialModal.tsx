import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Lang, MaterialItem, UI_COPY } from '../data/portfolioData';

interface MaterialModalProps {
  material: MaterialItem | null;
  lang: Lang;
  reducedMotion: boolean;
  onClose: () => void;
}

export function MaterialModal({
  material,
  lang,
  reducedMotion,
  onClose,
}: MaterialModalProps) {
  const t = UI_COPY[lang];

  useEffect(() => {
    if (!material) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [material, onClose]);

  return (
    <AnimatePresence>
      {material && (
        <motion.div
          id="dennis-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="d-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-charcoal/60 p-6 flex items-center justify-center"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="w-full max-w-lg rounded-xl bg-paper p-8 border border-hairline flex flex-col gap-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span id="d-modal-meta" className="font-mono text-xs text-cobalt uppercase">
                  {material.modalMeta[lang]}
                </span>
                <h3 id="d-modal-title" className="text-2xl font-medium text-ink mt-1">
                  {material.modalTitle[lang]}
                </h3>
              </div>
              <button
                id="d-modal-close"
                type="button"
                aria-label={t.modalCloseAria}
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-ink hover:bg-cool-surface transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p id="d-modal-desc" className="text-sm text-muted leading-relaxed">
              {material.modalDesc[lang]}
            </p>

            <div className="rounded-lg bg-cool-surface p-4 border border-hairline">
              <span className="block text-xs font-medium text-ink mb-1">
                {t.modalFlowLabel}
              </span>
              <p id="d-modal-flow" className="text-sm text-muted">
                {material.modalFlow[lang]}
              </p>
            </div>

            <div className="flex justify-end">
              <button
                id="d-modal-done"
                type="button"
                onClick={onClose}
                className="rounded-full bg-charcoal hover:bg-cobalt text-paper px-6 py-2.5 text-sm font-medium transition-colors"
              >
                {t.modalDone}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
