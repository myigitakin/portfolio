import { motion } from 'motion/react';
import { CERTIFICATES, COURSES, Lang, UI_COPY } from '../data/portfolioData';

interface AcademicSectionProps {
  lang: Lang;
  reducedMotion: boolean;
}

export function AcademicSection({ lang, reducedMotion }: AcademicSectionProps) {
  const t = UI_COPY[lang];

  return (
    <section id="sertifikalar" className="bg-paper py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: 'easeOut' }}
          className="mb-6"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-1.5">
            {t.certEyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-normal text-ink">{t.certHeading}</h2>
        </motion.div>

        <div className="cert-grid grid grid-cols-1 md:grid-cols-2 gap-4">
          {CERTIFICATES.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: reducedMotion ? 0 : idx * 0.06,
                ease: 'easeOut',
              }}
              className="p-5 md:p-6 rounded-lg border border-hairline bg-paper"
            >
              <span className="font-mono text-xs text-cobalt uppercase">
                {cert.meta[lang]}
              </span>
              <h3 className="text-xl font-medium text-ink mt-2">{cert.title[lang]}</h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">{cert.desc[lang]}</p>
            </motion.div>
          ))}
        </div>

        {/* Current Semester Courses (Year 1, Fall 2026) */}
        <div className="mt-8 pt-8 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
            <div>
              <p
                id="courses-eyebrow"
                className="font-mono text-xs uppercase tracking-widest text-muted mb-1"
              >
                {t.coursesEyebrow}
              </p>
              <h3 id="courses-heading" className="text-2xl font-normal text-ink">
                {t.coursesHeading}
              </h3>
            </div>
            <span id="courses-meta" className="font-mono text-xs text-muted">
              {t.coursesMeta}
            </span>
          </div>

          <div id="courses-grid" className="border-t border-hairline">
            {COURSES.map((course) => (
              <div
                key={course.code}
                className="grid grid-cols-12 items-center gap-3 py-3 border-b border-hairline"
              >
                <span className="col-span-3 sm:col-span-2 font-mono text-xs text-cobalt font-medium">
                  {course.code}
                </span>
                <p className="col-span-7 sm:col-span-8 text-sm sm:text-base font-medium text-ink">
                  {course.name}
                </p>
                <span className="col-span-2 text-right font-mono text-xs text-muted tabular-nums">
                  {course.credits}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
