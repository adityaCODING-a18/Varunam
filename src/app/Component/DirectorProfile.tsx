import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Compass,
  Shield,
  CheckCircle2,
  ArrowRight,
  Info,
  MapPin,
} from 'lucide-react';
import { Badge, Button } from './ui';

interface DirectorProfileProps {
  onBookDemoClick?: () => void;
  onCounsellingClick?: () => void;
}

export const DirectorProfile: React.FC<DirectorProfileProps> = ({
  onBookDemoClick,
  onCounsellingClick,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="director"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-warm-200/90 relative scroll-mt-20 overflow-hidden"
      aria-labelledby="director-heading"
    >
      {/* Subtle cartographic watermark */}
      <div
        className="absolute top-4 right-8 text-[11px] font-mono tracking-widest text-navy-400/60 uppercase pointer-events-none select-none hidden sm:block"
        aria-hidden="true"
      >
        Leadership // Jehanabad Station
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Director portrait card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-gradient-to-b from-navy-950 via-[#0B1B2D] to-navy-950 text-white p-6 sm:p-8 shadow-elevated border border-navy-800 ring-1 ring-gold-500/30 space-y-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-b from-navy-900 to-white">
                <Image
                  src="/standedbanner.png"
                  alt="Abhishek Kumar, Director of Varunam for Victory"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-contain object-bottom"
                />
              </div>

              {/* Verified Identity Strip */}
              <div className="pt-2 border-t border-navy-800 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-extrabold text-lg text-white">
                    Abhishek Kumar
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono bg-gold-500/20 text-gold-300 border border-gold-500/30">
                    Ex. Naval Engg. (I.Navy)
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-navy-300">
                  <span>Director, Varunam for Victory</span>
                  <span className="flex items-center gap-1 text-gold-400/80">
                    <MapPin className="w-3 h-3" />
                    Jehanabad, Bihar
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Leadership Profile & Verified Direction */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            {/* Leadership Badge */}
            <div className="space-y-3.5">
              <Badge variant="gold" size="md">
                <Compass className="w-3.5 h-3.5 text-gold-600" />
                <span>Institute Leadership</span>
              </Badge>

              <h2
                id="director-heading"
                className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight leading-tight"
              >
                Director’s Direction: Discipline & Conceptual Depth
              </h2>

              <p className="text-base sm:text-lg text-navy-800 leading-relaxed font-normal">
                Varunam for Victory is guided under the directorship of{' '}
                <strong className="font-bold text-navy-950">Abhishek Kumar</strong>, an Ex. Naval Engg. (I.Navy). His leadership establishes a culture of disciplined study habits, consistency, and clear educational purpose for students across Jehanabad.
              </p>
            </div>

            {/* Core Leadership Pillars (Strictly Verified Facts) */}
            <div className="space-y-3 pt-1">
              <div className="p-4 rounded-2xl bg-warm-50 border border-warm-200/90 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <Shield className="w-4 h-4 text-gold-400" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-navy-950">
                    Naval Discipline in Academic Routine
                  </h3>
                  <p className="text-xs text-navy-700 leading-relaxed font-normal">
                    Drawing from his naval background, Director Abhishek Kumar instills punctuality, regular classroom attendance, and structured study schedules as essential cornerstones for academic progress.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-warm-50 border border-warm-200/90 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <Compass className="w-4 h-4 text-gold-400" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-navy-950">
                    Focus on Classes 6 to 12
                  </h3>
                  <p className="text-xs text-navy-700 leading-relaxed font-normal">
                    Committed to school students in Jehanabad, ensuring early foundational clarity in Classes 6–10 and rigorous conceptual training in Classes 11–12 for board and competitive readiness.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-warm-50 border border-warm-200/90 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-gold-400" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-navy-950">
                    Accessible Guidance for Parents
                  </h3>
                  <p className="text-xs text-navy-700 leading-relaxed font-normal">
                    Regular academic counselling sessions and transparent feedback to help parents stay closely involved in their child’s learning trajectory.
                  </p>
                </div>
              </div>
            </div>

            {/* Easy-to-Update Biography Notice */}
            <div className="p-4 rounded-2xl bg-warm-100 border border-warm-200 text-xs text-navy-700 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-navy-500 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Profile Status:</strong> This section presents verified baseline information. An expanded director message can be added when approved content is available.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={onBookDemoClick}
                className="group"
              >
                <span>Book Your Free Demo</span>
                <ArrowRight className="w-4 h-4 text-gold-400 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
              </Button>

              <Button
                variant="secondary"
                size="md"
                onClick={onCounsellingClick}
              >
                <span>Request Academic Counselling</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
