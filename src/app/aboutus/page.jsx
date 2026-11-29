import Link from 'next/link';
import Navbar from '../Component/Navbar';
import { Footer } from '../Component/Footer';
import { Compass, BookOpen, GraduationCap, Users } from 'lucide-react';

const commitments = [
  {
    icon: BookOpen,
    title: 'Concepts before shortcuts',
    description: 'Clear explanations help students understand the why behind every lesson.',
  },
  {
    icon: GraduationCap,
    title: 'Learning with direction',
    description: 'Structured guidance connects classroom learning with school and exam goals.',
  },
  {
    icon: Users,
    title: 'Personal attention',
    description: 'A supportive classroom encourages questions, practice, and steady progress.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-warm-100 text-navy-950">
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-warm-200 bg-gradient-to-br from-warm-50 via-warm-100 to-gold-50">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-gold-700 shadow-subtle">
                <Compass className="h-4 w-4" />
                About Varunam
              </span>
              <h1 className="mt-6 font-display text-4xl font-black leading-tight tracking-tight text-navy-950 sm:text-5xl">
                Helping every student find their way forward.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-700">
                Varunam for Victory is a learning centre in Jehanabad, Bihar, supporting students in Classes 6–12 with disciplined teaching, conceptual clarity, and personal guidance.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/courses" className="rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white shadow-card transition-colors hover:bg-navy-800">
                  Explore our courses
                </Link>
                <Link href="/#contact" className="rounded-xl border border-warm-300 bg-white px-5 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-navy-600 hover:bg-warm-50">
                  Talk to our team
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Our approach</p>
              <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-navy-950 sm:text-4xl">
                Strong foundations. Confident futures.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-navy-700">
              <p>
                We believe the best learning happens when students feel supported, challenged, and confident enough to ask questions. Our classrooms bring structure and encouragement together, turning difficult topics into clear, manageable steps.
              </p>
              <p>
                From school-board preparation to early competitive foundations, our programmes are designed to build lasting understanding—not just short-term results.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {commitments.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-warm-200 bg-white p-6 shadow-subtle">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-950 text-gold-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700">{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export const metadata = {
  title: 'About Varunam | Varunam for Victory',
  description: 'Learn about Varunam for Victory, a Jehanabad learning centre supporting students in Classes 6–12.',
};
