import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import Image from 'next/image';
import {
  Compass,
  Camera,
  BookOpen,
  HelpCircle,
  FileText,
  Layers,
  Sparkles,
  Info,
  MapPin,
} from 'lucide-react';
import { Badge } from './ui';

export interface ExperienceItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  confirmedCaption: string;
  icon: React.ComponentType<{ className?: string }>;
  // Easy replacement field: when real photos are added, supply the image path here
  imageUrl?: string;
  imageAlt?: string;
}

const learningActivities: ExperienceItem[] = [
  {
    id: 'classroom-lectures',
    title: 'Concept-First Classroom Teaching',
    tag: 'Classes 6–12 Syllabus',
    description:
      'Daily lectures structured around CBSE and NCERT frameworks, focusing on breaking down complex Mathematics and Science concepts into clear, digestible steps.',
    confirmedCaption:
      'Daily subject lectures with interactive whiteboard instruction for Classes 6 to 12.',
    icon: BookOpen,
  },
  {
    id: 'doubt-clinics',
    title: 'Dedicated Doubt-Clearing Sessions',
    tag: 'Personal Attention',
    description:
      'Post-class sessions where students get dedicated time to resolve individual questions, review quiz mistakes, and clarify difficult numerical steps.',
    confirmedCaption:
      'Open doubt resolution clinics conducted after class hours at our Mallahchak More center.',
    icon: HelpCircle,
  },
  {
    id: 'study-materials',
    title: 'Structured DPPs & Revision Kits',
    tag: 'Comprehensive Materials',
    description:
      'Distribution of Daily Practice Problems (DPP), printed topic worksheets, formula handbooks, and structured revision kits aligned with school and competitive syllabi.',
    confirmedCaption:
      'Physical study packages, practice sheets, and revision booklets provided to enrolled students.',
    icon: FileText,
  },
  {
    id: 'senior-physics',
    title: 'Senior Physics Numerical Rigor',
    tag: 'Classes 11 & 12',
    description:
      'Focused problem-solving workshops for senior secondary students, covering Mechanics, Electromagnetism, Thermodynamics, and Modern Physics for boards and JEE/NEET prep.',
    confirmedCaption:
      'Advanced problem clinics and NEET/JEE pattern mock tests for Classes 11 and 12.',
    icon: Layers,
  },
];

export const LearningExperience: React.FC = () => {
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
      transition: { duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 lg:py-24 bg-warm-100 border-t border-warm-200/90 relative scroll-mt-20 overflow-hidden"
      aria-labelledby="experience-heading"
    >
      {/* Subtle coordinate watermark */}
      <div
        className="absolute top-4 right-8 text-[11px] font-mono tracking-widest text-navy-400/60 uppercase pointer-events-none select-none hidden sm:block"
        aria-hidden="true"
      >
        Classroom // Mallahchak More
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3.5">
          <Badge variant="gold" size="md">
            <Compass className="w-3.5 h-3.5 text-gold-600" />
            <span>Classroom Experience</span>
          </Badge>

          <h2
            id="experience-heading"
            className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight leading-tight"
          >
            What Learning at Varunam Looks Like
          </h2>

          <p className="text-base sm:text-lg text-navy-700 leading-relaxed font-normal">
            Inside our Jehanabad classrooms, daily education combines structured teaching,
            regular practice problems, and personal doubt resolution to build genuine academic confidence.
          </p>
        </div>

        {/* Media Authenticity Notice (Strict adherence: No generic stock photos) */}
        <div className="rounded-2xl p-4 sm:p-5 bg-white border border-warm-300 shadow-2xs flex items-start gap-3 text-xs text-navy-700 leading-relaxed">
          <Info className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-bold text-navy-950">
              Media Authenticity Policy
            </p>
            <p className="text-navy-600">
              To preserve authentic trust with students and parents, Varunam does not display generic stock photos. The placeholders below represent our verified classroom activities and will be replaced with genuine center photography once provided by the institute.
            </p>
          </div>
        </div>

        {/* 4 Learning Activity Showcase Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch"
        >
          {learningActivities.map((activity) => {
            const Icon = activity.icon;

            return (
              <motion.article
                key={activity.id}
                variants={cardVariants}
                className="rounded-3xl bg-white border border-warm-200/90 shadow-card hover:shadow-elevated hover:border-gold-500/40 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between space-y-5"
              >
                {/* Media Container (Easy to update: shows image if available, else polished placeholder) */}
                <div className="relative">
                  {activity.imageUrl ? (
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-warm-200 shadow-subtle">
                      <Image
                        src={activity.imageUrl}
                        alt={activity.imageAlt || activity.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        unoptimized
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    /* Tasteful, clearly labeled media placeholder */
                    <div className="aspect-[16/10] rounded-2xl bg-gradient-to-b from-navy-950 via-[#0B1B2D] to-navy-950 text-white p-5 border-2 border-dashed border-navy-700/80 flex flex-col items-center justify-center text-center relative overflow-hidden group shadow-subtle">
                      {/* Subtle watermark background */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                        <Compass className="w-48 h-48 text-gold-400" />
                      </div>

                      <div className="relative space-y-2.5 max-w-xs mx-auto">
                        <div className="w-12 h-12 rounded-xl bg-navy-900 border border-gold-500/40 text-gold-400 flex items-center justify-center mx-auto shadow-2xs">
                          <Camera className="w-6 h-6 text-gold-400" />
                        </div>

                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold-500/15 text-gold-300 border border-gold-500/25">
                            <Sparkles className="w-3 h-3" />
                            Awaiting Campus Photo
                          </span>
                          <p className="text-xs font-bold text-warm-100">
                            {activity.title}
                          </p>
                          <p className="text-[10px] text-navy-400 leading-snug">
                            Official photo of Mallahchak More center will appear here. No stock imagery used.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Corner Class Tag */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-navy-950/90 text-warm-100 backdrop-blur-xs border border-navy-800 font-mono shadow-xs">
                      {activity.tag}
                    </span>
                  </div>
                </div>

                {/* Content & Confirmed Caption */}
                <div className="space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-gold-700 text-xs font-bold">
                      <Icon className="w-4 h-4 text-gold-600" />
                      <span>Confirmed Learning Activity</span>
                    </div>

                    <h3 className="font-display font-extrabold text-lg sm:text-xl text-navy-950 tracking-tight">
                      {activity.title}
                    </h3>

                    <p className="text-sm text-navy-700 leading-relaxed font-normal">
                      {activity.description}
                    </p>
                  </div>

                  {/* Verified Caption Strip */}
                  <div className="pt-3 border-t border-warm-200/80 flex items-start gap-2 text-xs text-navy-600">
                    <MapPin className="w-3.5 h-3.5 text-navy-400 shrink-0 mt-0.5" />
                    <p className="leading-snug">
                      <strong className="text-navy-900 font-semibold">Location note:</strong>{' '}
                      {activity.confirmedCaption}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
