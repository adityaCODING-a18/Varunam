import React, { forwardRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'brass' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      className = '',
      ...props
    },
    ref,
  ) => {
    const shouldReduceMotion = useReducedMotion();

    const baseStyles =
      'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-warm-100 disabled:opacity-50 disabled:pointer-events-none select-none tracking-tight';

    const motionStyles = shouldReduceMotion
      ? ''
      : 'motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.99]';

    const sizeStyles = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-5 py-2.5 sm:py-3 text-sm',
      lg: 'px-6 py-3 sm:py-3.5 text-sm sm:text-base',
    };

    const variantStyles = {
      // Deep Ocean Navy primary with subtle brass accent border
      primary:
        'bg-navy-900 text-warm-50 border border-navy-950 shadow-subtle hover:bg-navy-850 hover:shadow-card hover:border-gold-500/40 active:bg-navy-950',
      // Sail / Warm White secondary with crisp border
      secondary:
        'bg-white text-navy-900 border border-warm-300 shadow-2xs hover:bg-warm-100 hover:border-navy-400 hover:text-navy-950 active:bg-warm-200',
      // Muted Brass Gold focal
      brass:
        'bg-gold-500 text-navy-950 border border-gold-600/50 shadow-subtle hover:bg-gold-400 hover:shadow-brass-glow font-bold',
      // Subtle ghost
      ghost:
        'bg-transparent text-navy-800 hover:bg-warm-200/70 hover:text-navy-950',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${motionStyles} ${
          fullWidth ? 'w-full' : ''
        } ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
