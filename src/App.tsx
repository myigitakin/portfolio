import { useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { AcademicSection } from './components/AcademicSection';
import { ApproachSection } from './components/ApproachSection';
import { CommunitySection } from './components/CommunitySection';
import { CurvedTransition } from './components/CurvedTransition';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MaterialModal } from './components/MaterialModal';
import { MaterialsSection } from './components/MaterialsSection';
import { Preloader } from './components/Preloader';
import { DisplaySettings, SettingsModal } from './components/SettingsModal';
import { Lang, MaterialItem, UI_COPY } from './data/portfolioData';

const DEFAULT_SETTINGS: DisplaySettings = {
  reducedMotion: false,
  density: 'comfortable',
  highContrastFocus: false,
};

export default function App() {
  const systemPrefersReduced = useReducedMotion() ?? false;
  const [lang, setLang] = useState<Lang>('tr');
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<DisplaySettings>(() => ({
    ...DEFAULT_SETTINGS,
    reducedMotion: systemPrefersReduced,
  }));

  const effectiveReducedMotion = settings.reducedMotion || systemPrefersReduced;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY[lang].pageTitle;
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('density-compact', settings.density === 'compact');
    root.classList.toggle('high-contrast-focus', settings.highContrastFocus);
  }, [settings.density, settings.highContrastFocus]);

  const handleResetDefaults = () => {
    setLang('tr');
    setSettings({
      ...DEFAULT_SETTINGS,
      reducedMotion: systemPrefersReduced,
    });
  };

  return (
    <MotionConfig reducedMotion={effectiveReducedMotion ? 'always' : 'user'}>
      <Preloader reducedMotion={effectiveReducedMotion} />

      <div className="min-h-screen bg-paper text-ink overflow-x-clip">
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          reducedMotion={effectiveReducedMotion}
        />

        <CurvedTransition
          fromClass="bg-hero-slate"
          toFillClass="text-paper"
          reducedMotion={effectiveReducedMotion}
        />

        <main>
          <ApproachSection lang={lang} reducedMotion={effectiveReducedMotion} />

          <CurvedTransition
            fromClass="bg-paper"
            toFillClass="text-cool-surface"
            reducedMotion={effectiveReducedMotion}
          />

          <MaterialsSection
            lang={lang}
            reducedMotion={effectiveReducedMotion}
            onSelectMaterial={setSelectedMaterial}
          />

          <CurvedTransition
            fromClass="bg-cool-surface"
            toFillClass="text-paper"
            reducedMotion={effectiveReducedMotion}
          />

          <AcademicSection lang={lang} reducedMotion={effectiveReducedMotion} />

          <CurvedTransition
            fromClass="bg-paper"
            toFillClass="text-cool-surface"
            reducedMotion={effectiveReducedMotion}
          />

          <CommunitySection lang={lang} reducedMotion={effectiveReducedMotion} />
        </main>

        <CurvedTransition
          fromClass="bg-cool-surface"
          toFillClass="text-charcoal"
          reducedMotion={effectiveReducedMotion}
          tall
        />

        <Footer
          lang={lang}
          reducedMotion={effectiveReducedMotion}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        <MaterialModal
          material={selectedMaterial}
          lang={lang}
          reducedMotion={effectiveReducedMotion}
          onClose={() => setSelectedMaterial(null)}
        />

        <SettingsModal
          open={settingsOpen}
          lang={lang}
          settings={{ ...settings, reducedMotion: effectiveReducedMotion }}
          onChangeLang={setLang}
          onUpdateSettings={setSettings}
          onResetDefaults={handleResetDefaults}
          onClose={() => setSettingsOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
