import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'navy' | 'gold' | 'warm' | 'maritime';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'warm',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center gap-1.5 font-semibold rounded-full select-none transition-colors';

  const sizeStyles = {
    sm: 'px-2.5 py-1 text-[11px]',
    md: 'px-3.5 py-1.5 text-xs',
  };

  const variantStyles = {
    navy: 'bg-navy-950 text-warm-100 border border-navy-800 shadow-2xs',
    gold: 'bg-gold-50 text-gold-700 border border-gold-300 shadow-2xs',
    warm: 'bg-white text-navy-900 border border-warm-300 shadow-2xs',
    maritime: 'bg-maritime-100 text-maritime-600 border border-maritime-300/40',
  };

  return (
    <span
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
