'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Compass, Menu, X } from 'lucide-react';
import Image from 'next/image';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/aboutus' },
  { label: 'Courses', href: '/courses' },
  { label: 'Blog', href: '/blog' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Resources', href: '/resources' },
  { label: 'Free classes', href: '/freeclasses' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-warm-200 bg-white/95 shadow-subtle backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:min-h-20 lg:px-8"
      >
        <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 text-gold-400 shadow-subtle">
            <div className="w-10 h-10 bg-white rounded-xl bg-gradient-to-br border border-navy-800 ring-1 ring-gold-500/30 flex items-center justify-center text-gold-400 shadow-subtle transition-all duration-200 group-hover:scale-105 group-hover:ring-gold-500/60">
              <Image
                src="/icon.png"
                alt=""
                width={48}
                height={48}
                className="h-8 w-8 object-contain"
                aria-hidden="true"
              />
            </div>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-black tracking-tight text-navy-950 sm:text-xl">VARUNAM</span>
            <span className="block text-[9px] font-extrabold uppercase tracking-[0.2em] text-gold-700">For Victory</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-2.5 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-warm-100 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 xl:px-3"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/auth/signin"
            className="rounded-xl border border-warm-300 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-700 hover:bg-warm-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            Sign in
          </Link>
          <Link
            href="/#contact"
            className="rounded-xl border border-navy-950 bg-navy-900 px-4 py-2 text-sm font-semibold text-warm-50 shadow-subtle transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            Book a demo
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-navy-950 transition-colors hover:bg-warm-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-warm-200 bg-white px-4 py-3 shadow-card lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-warm-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/auth/signin"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-warm-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 sm:col-span-2"
            >
              Sign in to your dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
