import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  Compass,
  MapPin,
  GraduationCap,
  ArrowRight,
  BookOpen,
  Calendar,
  Layers,
  Camera,
  Navigation2,
} from 'lucide-react';
import { Button, Badge, NauticalBackdrop } from './ui';

interface HeroProps {
  onBookDemoClick?: () => void;
  onCounsellingClick?: () => void;
}

export const Hero = ({
  onBookDemoClick,
  onCounsellingClick,
}: HeroProps) => {
  const shouldReduceMotion = useReducedMotion();

  // Refined entrance animation variants with restrained easing
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28 bg-warm-100">
      {/* Subtle Nautical Chart & Navigation Lines SVG Background */}
      <NauticalBackdrop />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Educational Leadership, Headline, CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 sm:space-y-8"
          >
            {/* Leadership & Location Badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2.5"
            >
              <Badge variant="warm" size="md">
                <Compass className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                <span>Director: Abhishek Kumar (Ex. Naval Engg (I.Navy))</span>
              </Badge>

              <Badge variant="navy" size="md">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span>Jehanabad, Bihar • Classes 6–12</span>
              </Badge>
            </motion.div>

            {/* Main Headline & Supporting Paragraph */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] tracking-tight text-navy-950 leading-[1.12]">
                Chart a clear course to academic excellence.
              </h1>
              <p className="text-base sm:text-lg text-navy-800 leading-relaxed font-normal max-w-2xl">
                Varunam for Victory provides disciplined classroom coaching in Jehanabad for students in{' '}
                <strong className="font-bold text-navy-950">Classes 6 through 12</strong>. Guided by dedication and focus, our programs build strong conceptual foundations for school boards and competitive examinations.
              </p>
            </motion.div>

            {/* Calls to Action */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={onBookDemoClick}
                className="group shadow-card"
              >
                <span>Book Your Free Demo</span>
                <ArrowRight className="w-4 h-4 text-gold-400 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={onCounsellingClick}
              >
                <span>Get a Free Academic Counselling Session</span>
              </Button>
            </motion.div>

            {/* Grounded Academic Pillar Badges */}
            <motion.div
              variants={itemVariants}
              className="pt-6 border-t border-warm-200/90 grid grid-cols-2 sm:grid-cols-3 gap-5"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-gold-700 text-xs font-bold uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Student Scope</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-navy-950">
                  Classes 6th to 12th
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-gold-700 text-xs font-bold uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Campus Location</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-navy-950">
                  Mallahchak More
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1 space-y-1">
                <div className="flex items-center gap-1.5 text-gold-700 text-xs font-bold uppercase tracking-wider">
                  <Navigation2 className="w-3.5 h-3.5" />
                  <span>Curriculum Plan</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-navy-950">
                  Board & Foundational
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Nautical-Inspired Academic Board (No fake stock photos) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Nautical Container with Brass Bezel Accents */}
              <div className="relative rounded-3xl bg-gradient-to-b from-navy-950 to-[#071526] text-warm-100 p-6 sm:p-8 shadow-elevated border border-navy-800 ring-1 ring-gold-500/25 space-y-5">
                {/* Header within frame */}
                <div className="flex items-center justify-between pb-4 border-b border-navy-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-900 border border-gold-500/40 text-gold-400 flex items-center justify-center shadow-subtle">
                      <Compass className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-widest font-extrabold text-gold-400 block">
                        Academic Navigation
                      </span>
                      <span className="text-sm font-bold text-white tracking-tight">
                        Varunam Batch Pathways
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md bg-navy-900 text-warm-200 border border-navy-700/80">
                    Jehanabad
                  </span>
                </div>

                {/* Batch Highlights based strictly on verified courses */}
                <div className="space-y-3">
                  {/* Pre-Foundation */}
                  <div className="p-3.5 rounded-2xl bg-navy-900/80 border border-navy-800/90 flex items-start gap-3 hover:border-gold-500/40 hover:bg-navy-850/90 transition-all duration-200">
                    <div className="p-2 rounded-xl bg-navy-950 text-gold-400 shrink-0 mt-0.5 border border-navy-800">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-xs font-bold text-white tracking-wide">
                          Pre-Foundation Batch
                        </h2>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-gold-500/15 text-gold-300 border border-gold-500/25 font-mono">
                          Classes 6 & 7
                        </span>
                      </div>
                      <p className="text-xs text-navy-200">
                        Maths & Science conceptual clarity aligned with CBSE/NCERT syllabus.
                      </p>
                    </div>
                  </div>

                  {/* Foundation */}
                  <div className="p-3.5 rounded-2xl bg-navy-900/80 border border-navy-800/90 flex items-start gap-3 hover:border-gold-500/40 hover:bg-navy-850/90 transition-all duration-200">
                    <div className="p-2 rounded-xl bg-navy-950 text-gold-400 shrink-0 mt-0.5 border border-navy-800">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-xs font-bold text-white tracking-wide">
                          Foundation Batch
                        </h2>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-gold-500/15 text-gold-300 border border-gold-500/25 font-mono">
                          Classes 8, 9 & 10
                        </span>
                      </div>
                      <p className="text-xs text-navy-200">
                        Maths, Science & English with structured test series and Olympiad readiness.
                      </p>
                    </div>
                  </div>

                  {/* Senior Physics */}
                  <div className="p-3.5 rounded-2xl bg-navy-900/80 border border-navy-800/90 flex items-start gap-3 hover:border-gold-500/40 hover:bg-navy-850/90 transition-all duration-200">
                    <div className="p-2 rounded-xl bg-navy-950 text-gold-400 shrink-0 mt-0.5 border border-navy-800">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-xs font-bold text-white tracking-wide">
                          Senior Physics Batch
                        </h2>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-gold-500/15 text-gold-300 border border-gold-500/25 font-mono">
                          Classes 11 & 12
                        </span>
                      </div>
                      <p className="text-xs text-navy-200">
                        Core concepts across Mechanics, Electromagnetism, and advanced problem-solving.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clearly Identified Campus Photography Placeholder */}
                <div className="pt-1">
                  <div className="rounded-2xl border border-dashed border-navy-700/80 bg-navy-900/40 p-4 text-center space-y-1.5">
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-navy-800 text-gold-400/90 mx-auto">
                      <Camera className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-warm-100">
                      Varunam Center Campus Photography
                    </p>
                    <p className="text-[11px] text-navy-400 leading-snug max-w-xs mx-auto">
                      Authentic photographs of the Mallahchak More center will be integrated once provided by Varunam. No stock imagery is used.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
