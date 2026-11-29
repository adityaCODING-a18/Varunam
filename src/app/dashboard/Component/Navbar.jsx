'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Compass, Menu, X } from 'lucide-react';

const links = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Post article', href: '/dashboard/Article' },
  { label: 'AI article', href: '/dashboard/aiArticle' },
  { label: 'Upload image', href: '/dashboard/GalleryImage' },
  { label: 'Upload video', href: '/dashboard/GalleryVideo' },
  { label: 'Manage content', href: '/dashboard/DeleteContent' },
];

export default function DashboardNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-warm-200 bg-white/95 shadow-subtle backdrop-blur-md">
      <nav aria-label="Dashboard navigation" className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:min-h-20 lg:px-8">
        <Link href="/dashboard" className="flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 text-gold-400"><Compass className="h-5 w-5" /></span>
          <span>
            <span className="block font-display text-lg font-black tracking-tight text-navy-950">VARUNAM</span>
            <span className="block text-[9px] font-extrabold uppercase tracking-[0.2em] text-gold-700">Team workspace</span>
          </span>
        </Link>
        <div className="hidden items-center gap-1 xl:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg px-2.5 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-warm-100 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-warm-100">Visit site</Link>
          <Link href="/auth/signin" className="rounded-xl border border-warm-300 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-warm-100">Account</Link>
        </div>
        <button type="button" className="flex h-11 w-11 items-center justify-center rounded-xl text-navy-950 hover:bg-warm-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 xl:hidden" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close dashboard navigation' : 'Open dashboard navigation'}>
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {menuOpen && (
        <div className="border-t border-warm-200 bg-white px-4 py-3 shadow-card xl:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-navy-900 hover:bg-warm-100">{link.label}</Link>
            ))}
            <Link href="/" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-navy-900 hover:bg-warm-100 sm:col-span-2">Visit public site</Link>
          </div>
        </div>
      )}
    </header>
  );
}
