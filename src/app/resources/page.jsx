import Link from 'next/link';
import { ArrowRight, BookOpen, ClipboardList, FileText, GraduationCap, NotebookPen } from 'lucide-react';
import Navbar from '../Component/Navbar';
import { Footer } from '../Component/Footer';

const resourceLinks = [
  { title: 'Study notes', description: 'Study materials for Classes 6–10.', slug: 'studynotes', icon: BookOpen },
  { title: 'Sample papers', description: 'Practice papers organized by subject.', slug: 'samplepapers', icon: FileText },
  { title: 'Previous year questions', description: 'Past questions for board exam revision.', slug: 'previousyearquestions', icon: GraduationCap },
  { title: 'Notes & formula sheets', description: 'Quick-reference notes and formula sheets.', slug: 'notesandformulas', icon: NotebookPen },
  { title: 'Assignments & worksheets', description: 'Practice worksheets and assignments.', slug: 'assignments', icon: ClipboardList },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-warm-100 text-navy-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Learning library</p>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">Resources for your next step.</h1>
          <p className="mt-3 text-base leading-relaxed text-navy-700">Find notes, practice materials, and question papers in one place.</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resourceLinks.map(({ title, description, slug, icon: Icon }) => (
            <Link key={slug} href={`/resources/${slug}`} className="group rounded-2xl border border-warm-200 bg-white p-6 shadow-subtle transition-all hover:-translate-y-1 hover:shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-950 text-gold-400"><Icon className="h-5 w-5" /></span>
              <h2 className="mt-5 text-lg font-bold text-navy-950">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-700">{description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-700">Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export const metadata = {
  title: 'Learning Resources | Varunam for Victory',
  description: 'Browse study notes, sample papers, previous year questions, and worksheets from Varunam.',
};
