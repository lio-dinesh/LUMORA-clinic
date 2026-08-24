import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  dark = false,
  onClick,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={twMerge(
        clsx(
          'rounded-2xl transition-all duration-300',
          dark
            ? 'glass-panel-dark text-white border border-white/10'
            : 'glass-card bg-white/90 shadow-card border border-slate-200/80',
          hoverEffect && (dark ? 'hover:border-white/25 hover:shadow-glass-hover hover:-translate-y-1' : 'hover:border-brand-300 hover:shadow-glass-hover hover:-translate-y-1'),
          onClick && 'cursor-pointer',
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  );
};
