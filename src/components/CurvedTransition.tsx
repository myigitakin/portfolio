import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface CurvedTransitionProps {
  fromClass: string;
  toFillClass: string;
  reducedMotion?: boolean;
  tall?: boolean;
}

/**
 * Dennis Snellenberg-inspired curved transition band that gently flattens
 * on scroll between major editorial background shifts.
 */
export function CurvedTransition({
  fromClass,
  toFillClass,
  reducedMotion = false,
  tall = false,
}: CurvedTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [1.15, 0.2]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative w-full overflow-hidden ${fromClass} ${
        tall ? 'h-10 md:h-14' : 'h-8 md:h-12'
      }`}
    >
      <motion.div
        style={reducedMotion ? undefined : { scaleY, transformOrigin: 'bottom' }}
        className="w-full h-full"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className={`w-full h-full ${toFillClass} fill-current block`}
        >
          <path d="M0,120 L1440,120 L1440,36 Q720,-24 0,36 Z" />
        </svg>
      </motion.div>
    </div>
  );
}
