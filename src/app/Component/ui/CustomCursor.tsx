import React, { useEffect, useState } from 'react';
import { motion, useSpring, useReducedMotion } from 'framer-motion';

/**
 * CustomCursor: A restrained, naval-inspired compass follower ring for desktop pointer devices.
 * 
 * Usability & Accessibility Guarantees:
 * 1. Strictly disabled on touch devices via media query: (hover: hover) and (pointer: fine).
 * 2. Strictly disabled when the user or operating system prefers reduced motion (useReducedMotion).
 * 3. Never blocks pointer events: 100% pointer-events-none, never interferes with clicks, drags, or links.
 * 4. Automatically hides when hovering over editable text inputs (text, tel, email, textarea) to keep the native I-beam cursor clear.
 * 5. Does not hide the native system cursor; acts solely as a subtle, elegant navigational follower.
 * 6. Completely transparent to keyboard navigation and screen readers (aria-hidden="true").
 */
export const CustomCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isTextInput, setIsTextInput] = useState(false);

  // High-precision, fluid spring follower with zero perceptible drag
  const cursorX = useSpring(-100, { stiffness: 600, damping: 36, mass: 0.2 });
  const cursorY = useSpring(-100, { stiffness: 600, damping: 36, mass: 0.2 });

  // Only enable on precise mouse pointer devices (never touch) and when motion is permitted
  useEffect(() => {
    if (typeof window === 'undefined' || shouldReduceMotion) {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setEnabled(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setEnabled(e.matches);
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        // Detect text inputs / editable text where follower should be hidden to keep I-beam clear
        const isText = Boolean(
          target.closest(
            'input[type="text"], input[type="tel"], input[type="email"], input[type="search"], textarea, [contenteditable="true"]'
          )
        );
        setIsTextInput(isText);

        // Detect interactive clickable controls (buttons, links, selects, tabs)
        const interactive = Boolean(
          target.closest('button, a, select, [role="button"], [data-cursor="interactive"]')
        );
        setIsInteractive(interactive);
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled, cursorX, cursorY, visible]);

  // If disabled (touch screen or reduced motion), or hidden (off-window or over text fields)
  if (!enabled || !visible || isTextInput) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle naval compass follower ring */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 pointer-events-none"
      >
        <motion.div
          animate={{
            width: isInteractive ? 38 : 22,
            height: isInteractive ? 38 : 22,
            borderColor: isInteractive ? 'rgba(197, 155, 39, 0.85)' : 'rgba(11, 27, 45, 0.28)',
            backgroundColor: isInteractive ? 'rgba(197, 155, 39, 0.07)' : 'transparent',
            boxShadow: isInteractive ? '0 0 10px rgba(197, 155, 39, 0.2)' : 'none',
          }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="relative rounded-full border border-solid flex items-center justify-center pointer-events-none"
        >
          {/* Subtle cardinal compass tick marks when hovering interactive controls */}
          {isInteractive && (
            <>
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-gold-500 rounded-full" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-gold-500 rounded-full" />
              <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-0.5 bg-gold-500 rounded-full" />
              <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-0.5 bg-gold-500 rounded-full" />
            </>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};
