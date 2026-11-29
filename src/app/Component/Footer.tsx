'use client';

import React from 'react';
import { Compass, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="bg-navy-950 text-warm-200 border-t-2 border-gold-500/30 relative overflow-hidden"
      aria-labelledby="footer-heading"
    >
      {/* Subtle cartographic grid accent watermark */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5 overflow-hidden"
        aria-hidden="true"
      >
        <svg className="w-full h-full stroke-gold-400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footer-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)" />
        </svg>
      </div>

      <h2 id="footer-heading" className="sr-only">
        Varunam Footer Information
      </h2>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 space-y-12">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand & Grounded Mission (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="#"
              className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-xl p-1 -ml-1"
              aria-label="Varunam for Victory - Return to top"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-gold-500/40 flex items-center justify-center text-gold-400 shadow-subtle transition-transform duration-200 group-hover:scale-105">
                <Image
                  src="/icon.png"
                  alt=""
                  width={58}
                  height={58}
                  className="h-8 w-8 object-contain"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-gold-300 transition-colors leading-none">
                  VARUNAM
                </span>
                <span className="text-[10px] uppercase font-extrabold tracking-[0.22em] text-gold-400 mt-1">
                  For Victory
                </span>
              </div>
            </a>

            <p className="text-sm text-navy-200 leading-relaxed font-normal max-w-md">
              Varunam for Victory provides disciplined classroom coaching in Jehanabad, Bihar for students in{' '}
              <strong className="text-white font-semibold">Classes 6 through 12</strong>. Led by Director Abhishek Kumar (Former Navy Officer), our programs build conceptual foundations and study discipline.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-900/90 border border-navy-800 text-[11px] font-mono text-gold-300">
              <Compass className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>Mallahchak More • 25° 13&apos; N • 84° 59&apos; E</span>
            </div>
          </div>

          {/* Column 2: Existing Academic Batches (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold-400 font-mono">
              Academic Batches
            </h3>
            <ul className="space-y-2.5 text-sm" aria-label="Academic Batches">
              <li>
                <Link
                  href="/courses"
                  className="text-navy-200 hover:text-white hover:underline transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded block"
                >
                  Pre-Foundation <span className="text-xs text-navy-400">(Classes 6 & 7)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-navy-200 hover:text-white hover:underline transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded block"
                >
                  Foundation Batch <span className="text-xs text-navy-400">(Classes 8–10)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-navy-200 hover:text-white hover:underline transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded block"
                >
                  Senior Physics <span className="text-xs text-navy-400">(Classes 11 & 12)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-gold-400 hover:text-gold-300 hover:underline transition-colors text-xs font-semibold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded inline-block pt-1"
                >
                  View Batch Details →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Verified Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold-400 font-mono">
              Centre & Contact
            </h3>
            <div className="space-y-3 text-sm text-navy-200">
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span className="leading-snug">
                  Mallahchak More, Jehanabad, Bihar, India
                </span>
              </div>

              {/* Phone 1 */}
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href="tel:+917004221123"
                  className="text-white hover:text-gold-300 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded"
                >
                  +91 70042 21123
                </a>
              </div>

              {/* Phone 2 */}
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href="tel:+919128847256"
                  className="text-white hover:text-gold-300 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded"
                >
                  +91 91288 47256
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href="mailto:varunamforvictory@gmail.com"
                  className="text-navy-200 hover:text-white underline decoration-navy-700 transition-colors break-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded"
                >
                  varunamforvictory@gmail.com
                </a>
              </div>

              {/* Quick links across the site */}
              <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                <Link
                  href="/aboutus"
                  className="text-gold-400 hover:text-gold-300 underline"
                >
                  Why Varunam
                </Link>
                <Link
                  href="/#experience"
                  className="text-gold-400 hover:text-gold-300 underline"
                >
                  Classroom Experience
                </Link>
                <Link
                  href="/#director"
                  className="text-gold-400 hover:text-gold-300 underline"
                >
                  Director&apos;s Profile
                </Link>
                <Link
                  href="/#contact"
                  className="text-gold-400 hover:text-gold-300 underline"
                >
                  Book Free Demo
                </Link>
                <Link href="/blog" className="text-gold-400 hover:text-gold-300 underline">Blog</Link>
                <Link href="/gallery" className="text-gold-400 hover:text-gold-300 underline">Gallery</Link>
                <Link href="/resources" className="text-gold-400 hover:text-gold-300 underline">Resources</Link>
                <Link href="/freeclasses" className="text-gold-400 hover:text-gold-300 underline">Free classes</Link>
                <Link href="/terms&conditions" className="text-gold-400 hover:text-gold-300 underline">Terms</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-8 border-t border-navy-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-400">
          <p className="text-center sm:text-left">
            © {currentYear} Varunam for Victory. All rights reserved. • Jehanabad, Bihar
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-900 border border-navy-800 text-warm-200 hover:text-white hover:border-gold-500/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            aria-label="Scroll back to top of the page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-gold-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
