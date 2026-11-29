import Navbar from '../Component/Navbar';
import { Footer } from '../Component/Footer';
import CoursesPageContent from './CoursesPageContent';

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-warm-100 text-navy-950">
      <Navbar />
      <main className="pt-4"><CoursesPageContent /></main>
      <Footer />
    </div>
  );
}

export const metadata = {
  title: 'Courses | Varunam for Victory',
  description: 'Explore Varunam coaching programmes for Classes 6–12 in Jehanabad, Bihar.',
};
