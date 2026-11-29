import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  Compass,
  Lightbulb,
  Navigation2,
  Users,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { Badge, Button } from './ui';

interface WhyVarunamProps {
  onBookDemoClick?: () => void;
  onCounsellingClick?: () => void;
}

interface Pillar {
  id: string;
  offering: string;
  title: string;
  description: string;
  points: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const pillars: Pillar[] = [
  {
    id: 'expert-teaching',
    offering: 'Expert-Led Classes',
    title: 'Structured Classroom Teaching',
    description:
      'Subject lessons delivered through structured teaching methods that break down syllabus topics clearly and adapt to students’ individual learning paces.',
    points: [
      'Experienced classroom instruction',
      'Step-by-step topic breakdown',
      'Regular in-class doubt resolution',
    ],
    icon: Compass,
  },
  {
    id: 'conceptual-clarity',
    offering: 'Conceptual Clarity',
    title: 'Concepts First, Practice Always',
    description:
      'We emphasize deep understanding of core Science and Mathematics principles before advancing to complex numericals, board formats, and competitive problems.',
    points: [
      'Focus on fundamental theories',
      'Real-world problem applications',
      'Discouragement of rote memorization',
    ],
    icon: Lightbulb,
  },
  {
    id: 'career-mentorship',
    offering: 'Career Mentorship',
    title: 'Personal Academic Guidance',
    description:
      'One-on-one mentorship that helps students set academic milestones, build daily study discipline, and make informed choices for future board and competitive pathways.',
    points: [
      'Personal attention & regular check-ins',
      'Study planning and habit coaching',
      'Objective guidance on exam paths',
    ],
    icon: Navigation2,
  },
  {
    id: 'learning-community',
    offering: 'A Learning Community',
    title: 'A Motivating Peer Environment',
    description:
      'A disciplined, respectful classroom atmosphere at our Jehanabad centre where students study with purpose, ask doubts without hesitation, and support one another.',
    points: [
      'Collaborative classroom atmosphere',
      'Open doubt-clearing culture',
      'Mutual motivation among peers',
    ],
    icon: Users,
  },
];

export const WhyVarunam: React.FC<WhyVarunamProps> = ({
  onBookDemoClick,
  onCounsellingClick,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-navy-950 via-[#071629] to-navy-950 text-white relative overflow-hidden border-t border-navy-800/90 scroll-mt-20"
      aria-labelledby="why-varunam-heading"
    >
      {/* Subtle Nautical Chart Lines & Compass Watermark */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full stroke-gold-400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="why-grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray="2 4"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#why-grid)" />
          <g transform="translate(150, 120)" stroke="currentColor" fill="none">
            <circle r="120" strokeWidth="0.75" strokeDasharray="3 3" />
            <circle r="240" strokeWidth="0.5" />
          </g>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3.5">
          <Badge variant="gold" size="md">
            <Compass className="w-3.5 h-3.5 text-gold-600" />
            <span>Why Varunam</span>
          </Badge>

          <h2
            id="why-varunam-heading"
            className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight"
          >
            A Disciplined Environment Built for Student Growth
          </h2>

          <p className="text-base sm:text-lg text-navy-200 leading-relaxed font-normal">
            Varunam for Victory was founded with a commitment to bring clear teaching,
            steady mentorship, and academic focus to students in Jehanabad. Here is how our four core offerings guide everyday learning.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.id}
                variants={cardVariants}
                className="rounded-3xl bg-navy-900/90 border border-navy-800/90 p-6 sm:p-8 space-y-5 hover:border-gold-500/50 hover:bg-navy-850/90 motion-safe:hover:-translate-y-1 transition-all duration-300 shadow-card flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-navy-950 to-navy-900 border border-gold-500/30 text-gold-400 flex items-center justify-center shadow-subtle">
                      <Icon className="w-6 h-6" />
                    </div>

                    <span className="text-[11px] font-semibold tracking-wider uppercase text-gold-400 font-mono px-3 py-1 rounded-full bg-navy-950 border border-navy-800">
                      {pillar.offering}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-navy-200 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Concrete highlights */}
                  <ul className="pt-3 border-t border-navy-800 space-y-2.5">
                    {pillar.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2.5 text-xs text-warm-200 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Academic Atmosphere Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-navy-700/80 ring-1 ring-gold-500/25 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-elevated">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Compass className="w-4 h-4 text-gold-400" />
              <span>Campus Mentorship in Jehanabad</span>
            </div>
            <h4 className="font-display font-bold text-lg sm:text-xl text-white">
              Experience the Varunam Learning Environment
            </h4>
            <p className="text-xs sm:text-sm text-navy-200 leading-relaxed font-normal">
              Join a free demo session at our Mallahchak More center to experience our conceptual teaching methods and disciplined classroom atmosphere firsthand.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
            <Button
              variant="secondary"
              size="md"
              onClick={onCounsellingClick}
              className="w-full sm:w-auto"
            >
              Academic Counselling
            </Button>
            <Button
              variant="brass"
              size="md"
              onClick={onBookDemoClick}
              className="w-full sm:w-auto group"
            >
              <span>Book Your Free Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
