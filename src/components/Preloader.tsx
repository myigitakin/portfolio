import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface PreloaderProps {
  reducedMotion: boolean;
}

const GREETINGS = ['Merhaba', 'Hello', '@myakinn'];

export function Preloader({ reducedMotion }: PreloaderProps) {
  const [visible, setVisible] = useState(!reducedMotion);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const t1 = window.setTimeout(() => setWordIndex(1), 340);
    const t2 = window.setTimeout(() => setWordIndex(2), 680);
    const tEnd = window.setTimeout(() => setVisible(false), 1100);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(tEnd);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-105%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-charcoal text-paper flex items-center justify-center pointer-events-none select-none"
        >
          <div className="flex items-center gap-3 text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight">
            <span className="w-2.5 h-2.5 rounded-full bg-paper inline-block" />
            <motion.span
              key={wordIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
            >
              {GREETINGS[wordIndex]}
            </motion.span>
          </div>

          {/* Curved Bottom SVG Edge */}
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute top-[calc(100%-1px)] left-0 w-full h-16 md:h-28 text-charcoal fill-current"
          >
            <path d="M0,0 L1440,0 L1440,24 Q720,120 0,24 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
