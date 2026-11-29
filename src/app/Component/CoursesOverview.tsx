import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Layers,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Compass,
  X,
  Target,
  Info,
  GraduationCap,
} from 'lucide-react';
import { Badge, Button } from './ui';

export interface BatchDetail {
  id: string;
  name: string;
  classes: string;
  gradeFilter: '6-7' | '8-10' | '11-12';
  whoItIsFor: string;
  subjects: string[];
  preparationFocus: string;
  overview: string;
  highlights: string[];
  focusAreas: string[];
  confirmationNotice: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: 'navy' | 'gold' | 'maritime';
}

const batches: BatchDetail[] = [
  {
    id: 'pre-foundation',
    name: 'Pre-Foundation Batch',
    classes: 'Classes 6 & 7',
    gradeFilter: '6-7',
    whoItIsFor: 'Students in Classes 6 and 7 building their early foundation in mathematics and science.',
    subjects: ['Mathematics', 'Science'],
    preparationFocus: 'CBSE & NCERT School Curriculum + Early Olympiad Skills (IMO, NSO, NTSE*)',
    overview:
      'Lays the essential groundwork in Mathematics and Science through structured, concept-first teaching. Designed to cultivate curiosity, eliminate fear of formulas, and prepare students early for school assessments and junior Olympiads.',
    highlights: [
      'Conceptual learning aligned directly with CBSE/NCERT syllabus',
      'Early Olympiad preparation: IMO, NSO, and logical reasoning',
      'Frequent chapter assessments, topic quizzes, and revision kits',
      'Comprehensive study materials, worksheets, and doubt sessions',
    ],
    focusAreas: [
      'Foundational Arithmetic & Geometry',
      'General Science Fundamentals',
      'Logical & Analytical Reasoning',
      'Olympiad Problem Solving',
    ],
    confirmationNotice:
      'Olympiad eligibility scope (e.g. NTSE stage alignment for junior grades) and daily batch schedules are subject to administrative confirmation by Varunam.',
    icon: BookOpen,
    accent: 'maritime',
  },
  {
    id: 'foundation',
    name: 'Foundation Batch',
    classes: 'Classes 8, 9 & 10',
    gradeFilter: '8-10',
    whoItIsFor: 'Secondary students in Classes 8, 9, and 10 balancing school boards with competitive readiness.',
    subjects: ['Mathematics', 'Science', 'English'],
    preparationFocus: 'School Board Exams + Early Competitive Foundations for JEE, NEET & Olympiads',
    overview:
      'Bridges secondary school syllabus mastery with early competitive entrance preparation. Strengthens core fundamentals across Physics, Chemistry, Biology, Mathematics, and English while introducing analytical problem-solving techniques.',
    highlights: [
      'Thorough coverage of Mathematics, Science, and English',
      'Foundation training for Olympiads, JEE, and NEET concepts',
      'Daily Practice Problems (DPP) & structured milestone test series',
      'Interactive classroom lectures with doubt clinics and recorded video support',
    ],
    focusAreas: [
      'Higher Secondary Mathematics & Algebra',
      'Physics: Motion, Light & Electricity',
      'Chemistry: Reactions & Equations',
      'Biology: Life Processes & Systems',
      'Grammar, Comprehension & Expression',
    ],
    confirmationNotice:
      'Delivery details for recorded video archives (online student portal vs classroom review archive) and current batch timings await final confirmation from Varunam.',
    icon: Layers,
    accent: 'gold',
  },
  {
    id: 'physics',
    name: 'Senior Physics Batch',
    classes: 'Classes 11 & 12',
    gradeFilter: '11-12',
    whoItIsFor: 'Senior secondary science students preparing for Class 11–12 boards and engineering/medical entrance.',
    subjects: ['Advanced Physics Specialization'],
    preparationFocus: 'Senior Board Exams (CBSE/State) + NEET & JEE Competitive Rigor',
    overview:
      'Deep, concept-first physics instruction covering theoretical derivations, mathematical rigor, and extensive numerical practice. Designed to help senior students master complex concepts and build speed for entrance examinations.',
    highlights: [
      'Comprehensive Mechanics, Electromagnetism, Thermodynamics & Modern Physics',
      'Advanced problem-solving workshops and numerical formula rigor',
      'Structured mock test series modeled on NEET and JEE question patterns',
      'Visual concept aids and dedicated faculty doubt resolution clinics',
    ],
    focusAreas: [
      'Classical & Rotational Mechanics',
      'Electrostatics & Magnetism',
      'Thermodynamics & Kinetic Theory',
      'Wave Optics, Ray Optics & Modern Physics',
    ],
    confirmationNotice:
      'Whether comprehensive coaching for Chemistry, Mathematics, and Biology is available alongside this Senior Physics batch awaits confirmation from Varunam.',
    icon: Calendar,
    accent: 'navy',
  },
];

interface CoursesOverviewProps {
  onBookDemoClick?: () => void;
  onCounsellingClick?: () => void;
}

export const CoursesOverview: React.FC<CoursesOverviewProps> = ({
  onBookDemoClick,
  onCounsellingClick,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedBatch, setSelectedBatch] = useState<BatchDetail | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | '6-7' | '8-10' | '11-12'>('all');

  // Dismiss modal on Escape key and lock background scrolling
  useEffect(() => {
    if (!selectedBatch) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBatch(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedBatch]);

  const filteredBatches =
    activeFilter === 'all'
      ? batches
      : batches.filter((b) => b.gradeFilter === activeFilter);

  return (
    <section
      id="courses"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-warm-200/90 relative scroll-mt-20"
      aria-labelledby="courses-heading"
    >
      {/* Subtle station marker */}
      <div
        className="absolute top-4 right-8 text-[11px] font-mono tracking-widest text-navy-400/70 uppercase pointer-events-none select-none hidden sm:block"
        aria-hidden="true"
      >
        Batches // Station: Jehanabad
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3.5">
          <Badge variant="gold" size="md">
            <Compass className="w-3.5 h-3.5 text-gold-600" />
            <span>Academic Programs</span>
          </Badge>

          <h2
            id="courses-heading"
            className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight leading-tight"
          >
            Find the Right Learning Batch for Your Child
          </h2>

          <p className="text-base sm:text-lg text-navy-700 leading-relaxed font-normal">
            Varunam for Victory organizes its coaching programs into three distinct academic tiers for students in Classes 6 through 12, balancing school board mastery with disciplined exam preparation.
          </p>
        </div>

        {/* Parent Quick Grade Selector / Filter */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-600">
            <GraduationCap className="w-4 h-4 text-gold-600" />
            <span>Filter by Student’s Current Class:</span>
          </div>

          <div
            className="flex flex-wrap gap-2 pt-1"
            role="tablist"
            aria-label="Filter programs by class range"
          >
            {[
              { id: 'all', label: 'All Batches (Classes 6–12)' },
              { id: '6-7', label: 'Pre-Foundation (Classes 6 & 7)' },
              { id: '8-10', label: 'Foundation (Classes 8, 9 & 10)' },
              { id: '11-12', label: 'Senior (Classes 11 & 12)' },
            ].map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id as typeof activeFilter)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                    isActive
                      ? 'bg-navy-950 text-white shadow-subtle border border-navy-950'
                      : 'bg-warm-100 text-navy-800 hover:bg-warm-200 border border-warm-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {filteredBatches.map((batch, index) => {
            const Icon = batch.icon;
            const isFeatured = batch.id === 'foundation';

            return (
              <motion.article
                key={batch.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: 'easeOut',
                }}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 border ${
                  isFeatured
                    ? 'bg-gradient-to-b from-warm-50 via-white to-warm-100/70 border-gold-400/80 ring-1 ring-gold-500/20 shadow-card hover:shadow-elevated hover:border-gold-500 motion-safe:hover:-translate-y-1'
                    : 'bg-white border-warm-200/90 shadow-subtle hover:shadow-card hover:border-navy-300/80 motion-safe:hover:-translate-y-1'
                }`}
              >
                {/* Featured Badge for Foundation */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase bg-gold-500 text-navy-950 shadow-xs border border-gold-600/40">
                      <Sparkles className="w-3 h-3 text-navy-950" />
                      Core Foundation
                    </span>
                  </div>
                )}

                {/* Card Top: Header & Badges */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-subtle border ${
                        isFeatured
                          ? 'bg-gradient-to-br from-gold-400 to-gold-500 text-navy-950 border-gold-600/30'
                          : 'bg-gradient-to-br from-navy-900 to-navy-950 text-gold-400 border-navy-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-navy-950 text-warm-100 font-mono tracking-wide">
                      {batch.classes}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-navy-950 tracking-tight">
                      {batch.name}
                    </h3>
                    <p className="text-xs text-navy-600 font-medium mt-1 leading-snug">
                      {batch.whoItIsFor}
                    </p>
                  </div>

                  {/* Subject Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {batch.subjects.map((subj, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold bg-warm-100 border border-warm-300 text-navy-900"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>

                  {/* Preparation Focus Callout */}
                  <div className="p-3.5 rounded-2xl bg-warm-50 border border-warm-200/90 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">
                      Preparation Scope
                    </span>
                    <p className="text-xs font-bold text-navy-950 leading-snug">
                      {batch.preparationFocus}
                    </p>
                  </div>

                  {/* Highlights list with soft circular check backgrounds */}
                  <div className="pt-2 border-t border-warm-200/80 space-y-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-navy-500 block">
                      Curriculum Highlights
                    </span>
                    <ul className="space-y-2.5" aria-label={`${batch.name} highlights`}>
                      {batch.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs text-navy-800 leading-snug"
                        >
                          <span className="w-4 h-4 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center shrink-0 mt-0.5 border border-gold-200">
                            <CheckCircle2 className="w-3 h-3 text-gold-700" />
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Subtle Flag for Unconfirmed Details */}
                  <div className="pt-2 flex items-start gap-1.5 text-[11px] text-navy-500">
                    <Info className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                    <span className="leading-tight">
                      Schedules and exact seat caps await direct confirmation from Varunam.
                    </span>
                  </div>
                </div>

                {/* Card Bottom: Simple, Accessible "Learn more" Action */}
                <div className="pt-6 mt-6 border-t border-warm-200">
                  <Button
                    variant={isFeatured ? 'brass' : 'secondary'}
                    size="md"
                    fullWidth
                    onClick={() => setSelectedBatch(batch)}
                    aria-haspopup="dialog"
                    aria-expanded={selectedBatch?.id === batch.id}
                    className="group"
                  >
                    <span>View Full Program Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1.5" />
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Reassurance Bar strictly using verified info */}
        <div className="rounded-3xl p-6 sm:p-7 bg-warm-100 border border-warm-200/90 shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1 max-w-xl">
            <h4 className="text-sm sm:text-base font-bold text-navy-950 flex items-center gap-2">
              <Target className="w-4 h-4 text-gold-600 shrink-0" />
              Need guidance choosing the right batch?
            </h4>
            <p className="text-xs sm:text-sm text-navy-700 leading-relaxed">
              Attend a demo class at Mallahchak More or speak with our academic counsellors.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <Button
              variant="secondary"
              size="sm"
              onClick={onCounsellingClick}
              className="flex-1 sm:flex-initial"
            >
              Academic Counselling
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onBookDemoClick}
              className="flex-1 sm:flex-initial"
            >
              Book Free Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Accessible Batch Detail Modal for "Learn More" */}
      {selectedBatch && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-batch-title"
          onClick={() => setSelectedBatch(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/50 backdrop-blur-sm cursor-pointer"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full bg-white rounded-3xl shadow-elevated border border-warm-300 ring-1 ring-gold-500/20 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto cursor-default"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-warm-200">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-navy-950 text-warm-100">
                  {selectedBatch.classes}
                </span>
                <h3
                  id="modal-batch-title"
                  className="font-display font-black text-2xl text-navy-950 tracking-tight pt-1.5"
                >
                  {selectedBatch.name}
                </h3>
                <p className="text-xs text-navy-600 font-medium">
                  {selectedBatch.whoItIsFor}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBatch(null)}
                className="p-2 rounded-xl text-navy-500 hover:text-navy-950 hover:bg-warm-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-4">
              {/* Subjects & Prep Scope */}
              <div className="p-4 rounded-2xl bg-warm-50 border border-warm-200 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">
                  Preparation Scope & Curriculum
                </span>
                <p className="text-sm font-bold text-navy-950">
                  {selectedBatch.preparationFocus}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedBatch.subjects.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-white border border-warm-300 text-navy-900"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-500 mb-1">
                  Program Overview
                </h4>
                <p className="text-sm text-navy-800 leading-relaxed font-normal">
                  {selectedBatch.overview}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-500 mb-2">
                  Confirmed Curriculum Features
                </h4>
                <ul className="space-y-2">
                  {selectedBatch.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-navy-800">
                      <span className="w-4 h-4 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center shrink-0 mt-0.5 border border-gold-200">
                        <CheckCircle2 className="w-3 h-3 text-gold-700" />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-500 mb-2">
                  Key Subject Focus Areas
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedBatch.focusAreas.map((area, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-warm-100 border border-warm-200 text-navy-800"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Explicit Confirmation Flag */}
              <div className="p-3.5 rounded-2xl bg-warm-100/90 border border-warm-300 text-xs text-navy-700 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-navy-900">
                  <Info className="w-4 h-4 text-gold-600 shrink-0" />
                  <span>Administrative Confirmation Notice:</span>
                </div>
                <p className="text-[11px] text-navy-600 leading-relaxed">
                  {selectedBatch.confirmationNotice}
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-warm-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedBatch(null)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setSelectedBatch(null);
                  onBookDemoClick?.();
                }}
              >
                Book Free Demo for this Batch
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
