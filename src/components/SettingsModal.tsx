import { useEffect } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Lang, UI_COPY } from '../data/portfolioData';

export type DensityMode = 'comfortable' | 'compact';

export interface DisplaySettings {
  reducedMotion: boolean;
  density: DensityMode;
  highContrastFocus: boolean;
}

interface SettingsModalProps {
  open: boolean;
  lang: Lang;
  settings: DisplaySettings;
  onChangeLang: (lang: Lang) => void;
  onUpdateSettings: (next: DisplaySettings) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

export function SettingsModal({
  open,
  lang,
  settings,
  onChangeLang,
  onUpdateSettings,
  onResetDefaults,
  onClose,
}: SettingsModalProps) {
  const t = UI_COPY[lang];
  const s = t.settingsModal;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="settings-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: settings.reducedMotion ? 0 : 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-charcoal/60 p-6 flex items-center justify-center"
        >
          <motion.div
            initial={
              settings.reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              settings.reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }
            }
            transition={{ duration: settings.reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="w-full max-w-lg rounded-xl bg-paper p-8 border border-hairline flex flex-col gap-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-cobalt uppercase">{s.eyebrow}</span>
                <h3
                  id="settings-modal-title"
                  className="text-2xl font-medium text-ink mt-1"
                >
                  {s.title}
                </h3>
                <p className="text-sm text-muted mt-1">{s.desc}</p>
              </div>
              <button
                type="button"
                aria-label={t.modalCloseAria}
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-ink hover:bg-cool-surface transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col divide-y divide-hairline border-y border-hairline">
              {/* Language Switch */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-medium text-ink">{s.langLabel}</span>
                  <span className="block text-xs text-muted mt-0.5">{s.langHint}</span>
                </div>
                <div
                  role="group"
                  aria-label={t.langGroupAria}
                  className="inline-flex items-center rounded-full bg-cool-surface border border-hairline p-0.5 shrink-0"
                >
                  {(['tr', 'en'] as Lang[]).map((code) => {
                    const active = lang === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChangeLang(code)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors uppercase ${
                          active
                            ? 'bg-cobalt text-paper'
                            : 'text-ink/75 hover:text-ink'
                        }`}
                      >
                        {code.toUpperCase()}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Display Density */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-medium text-ink">
                    {s.densityLabel}
                  </span>
                </div>
                <div
                  role="group"
                  aria-label={s.densityLabel}
                  className="inline-flex items-center rounded-full bg-cool-surface border border-hairline p-0.5 shrink-0"
                >
                  {(['comfortable', 'compact'] as DensityMode[]).map((mode) => {
                    const active = settings.density === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          onUpdateSettings({ ...settings, density: mode })
                        }
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-charcoal text-paper'
                            : 'text-ink/75 hover:text-ink'
                        }`}
                      >
                        {mode === 'comfortable' ? s.densityComfort : s.densityCompact}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reduced Motion Toggle */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-medium text-ink">
                    {s.motionLabel}
                  </span>
                  <span className="block text-xs text-muted mt-0.5">{s.motionHint}</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.reducedMotion}
                  aria-label={s.motionLabel}
                  onClick={() =>
                    onUpdateSettings({
                      ...settings,
                      reducedMotion: !settings.reducedMotion,
                    })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                    settings.reducedMotion ? 'bg-cobalt' : 'bg-hairline'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-paper transition-transform ${
                      settings.reducedMotion ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* High-Contrast Focus Toggle */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-medium text-ink">
                    {s.focusLabel}
                  </span>
                  <span className="block text-xs text-muted mt-0.5">{s.focusHint}</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.highContrastFocus}
                  aria-label={s.focusLabel}
                  onClick={() =>
                    onUpdateSettings({
                      ...settings,
                      highContrastFocus: !settings.highContrastFocus,
                    })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                    settings.highContrastFocus ? 'bg-cobalt' : 'bg-hairline'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-paper transition-transform ${
                      settings.highContrastFocus ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2 text-xs font-medium text-muted hover:text-ink hover:border-charcoal transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{s.resetBtn}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-charcoal hover:bg-cobalt text-paper px-6 py-2.5 text-sm font-medium transition-colors"
              >
                {s.doneBtn}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
