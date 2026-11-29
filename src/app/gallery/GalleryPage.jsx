"use client"
import React from 'react';
import Link from 'next/link';
import Navbar from '../Component/Navbar';
import { Images, Video, ArrowRight } from 'lucide-react';
import { Footer } from '../Component/Footer';

const Page = () => {
  return (
    <div className="min-h-screen bg-warm-100 text-navy-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Life at Varunam</p>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">Moments worth remembering.</h1>
          <p className="mt-4 text-base leading-relaxed text-navy-700">Take a look at the people, learning, and experiences that make our community.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          <Link href="/gallery/images" className="group rounded-2xl border border-warm-200 bg-white p-7 shadow-subtle transition-all hover:-translate-y-1 hover:shadow-card sm:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-400"><Images className="h-6 w-6" /></span>
            <h2 className="mt-6 text-xl font-bold text-navy-950">Photo gallery</h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-700">Browse classroom and community moments captured in photos.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-700">View photos <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
          <Link href="/gallery/videos" className="group rounded-2xl border border-warm-200 bg-white p-7 shadow-subtle transition-all hover:-translate-y-1 hover:shadow-card sm:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-400"><Video className="h-6 w-6" /></span>
            <h2 className="mt-6 text-xl font-bold text-navy-950">Video gallery</h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-700">Watch highlights and shared experiences from the Varunam community.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-700">Watch videos <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Page;
