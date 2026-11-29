'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../Component/Navbar';

export default function FreeClasses() {
  useEffect(() => {
    window.location.assign('https://www.youtube.com/@varunamforvictory');
  }, []);

  return (
    <div className="min-h-screen bg-warm-100 text-navy-950">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Free classes</p>
        <h1 className="mt-3 font-display text-3xl font-black">Opening the Varunam learning channel</h1>
        <p className="mt-4 text-navy-700">If you are not redirected, use the link below to continue.</p>
        <a href="https://www.youtube.com/@varunamforvictory" className="mt-7 inline-flex rounded-xl bg-navy-900 px-5 py-3 font-semibold text-white hover:bg-navy-800">
          Visit our YouTube channel
        </a>
        <p className="mt-5 text-sm"><Link href="/" className="font-semibold text-gold-700 underline">Back to Varunam</Link></p>
      </main>
    </div>
  );
}
