import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, Phone, MapPin, ChevronRight, Compass } from 'lucide-react';
import Image from 'next/image';
import { Button, Badge } from './ui';

interface HeaderProps {
  onBookDemoClick?: () => void;
  onCounsellingClick?: () => void;
}

export const Header = ({
  onBookDemoClick,
  onCounsellingClick,
}: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Elevate navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard accessibility: dismiss on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock background scroll when mobile navigation is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'About', href: '/aboutus' },
    { label: 'Courses', href: '/courses' },
    { label: 'Blog', href: '/blog' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Resources', href: '/resources/studynotes' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-warm-200'
          : 'bg-warm-100/90 backdrop-blur-xs border-b border-warm-200/80'
      }`}
    >
      {/* Top Maritime-Inspired Micro Bar */}
      <div className="bg-navy-950 text-warm-200 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 truncate text-[11px] sm:text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" aria-hidden="true" />
            <span className="truncate text-warm-200 font-medium">
              Varunam for Victory • Mallahchak More, Jehanabad, Bihar
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="text-gold-300 font-medium tracking-wide">
              Director and Founder: Abhishek Sir - Ex. Naval Engg. (I.Navy)
            </span>
            <span className="text-navy-700">|</span>
            <a
              href="tel:+917004221123"
              className="inline-flex items-center gap-1.5 text-warm-200 hover:text-gold-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded px-1"
            >
              <Phone className="w-3 h-3 text-gold-400" />
              <span>+91 70042 21123</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Simple Text Wordmark with Subtle Nautical Compass Accent */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-xl p-1"
            aria-label="Varunam for Victory - Return to top"
          >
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
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight text-navy-950 group-hover:text-navy-800 transition-colors leading-none">
                VARUNAM
              </span>
              <span className="text-[10px] uppercase font-extrabold tracking-[0.22em] text-gold-700 mt-1">
                For Victory
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links with Refined Hover Pill Effect */}
          <nav
            className="hidden lg:flex items-center gap-1 lg:gap-2"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-2 text-sm font-semibold text-navy-800 hover:text-navy-950 hover:bg-warm-200/80 rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/freeclasses"
              className="px-3.5 py-2 text-sm font-semibold text-navy-800 hover:text-navy-950 hover:bg-warm-200/80 rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              Free classes
            </a>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden xl:flex items-center gap-3">
            <a
              href="/auth/signin"
              className="px-3 py-2 text-sm font-semibold text-navy-800 hover:text-navy-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-lg"
            >
              Sign in
            </a>
            <Button
              variant="secondary"
              size="sm"
              onClick={onCounsellingClick}
            >
              Academic Counselling
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onBookDemoClick}
            >
              Book Your Free Demo
            </Button>
          </div>

          {/* Accessible Mobile Menu Button with 44px Minimum Target */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-navy-950 hover:bg-warm-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Mobile Drawer & Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-[97px] sm:top-[113px] bg-navy-950/45 backdrop-blur-sm lg:hidden z-40"
              aria-hidden="true"
            />

            {/* Slide Down Drawer */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: -8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0, y: 0 }
                  : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-full bg-white border-b border-warm-300 shadow-elevated lg:hidden z-50 px-5 py-6 space-y-5"
            >
              {/* Director & Location Badges for Mobile */}
              <div className="space-y-2">
                <Badge variant="gold" size="sm" className="w-full justify-start py-2">
                  <Compass className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                  <span>Director: Abhishek Kumar (Former Navy Officer)</span>
                </Badge>
                <div className="flex items-center gap-2 text-navy-600 text-[11px] px-1">
                  <MapPin className="w-3.5 h-3.5 text-navy-400 shrink-0" />
                  <span>Mallahchak More, Jehanabad, Bihar • Classes 6–12</span>
                </div>
              </div>

              {/* Navigation Links with 44px touch targets */}
              <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation Links">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold text-navy-950 hover:bg-warm-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-warm-500" />
                  </a>
                ))}
                <a
                  href="/freeclasses"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold text-navy-950 hover:bg-warm-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  Free classes
                  <ChevronRight className="w-4 h-4 text-warm-500" />
                </a>
                <a
                  href="/auth/signin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold text-navy-950 hover:bg-warm-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  Sign in
                  <ChevronRight className="w-4 h-4 text-warm-500" />
                </a>
              </nav>

              {/* Mobile Direct Action Buttons */}
              <div className="flex flex-col gap-2.5 pt-2">
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookDemoClick?.();
                  }}
                >
                  Book Your Free Demo
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onCounsellingClick?.();
                  }}
                >
                  Get a Free Academic Counselling Session
                </Button>
              </div>

              {/* Direct Phone Call */}
              <div className="pt-2 text-center">
                <a
                  href="tel:+917004221123"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-navy-700 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-500 rounded p-1"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-600" />
                  <span>Call Institute: +91 70042 21123</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
