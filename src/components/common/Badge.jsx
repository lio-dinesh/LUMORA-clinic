import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Badge = ({
  children,
  variant = 'sapphire',
  size = 'md',
  dot = false,
  className = '',
  icon: Icon
}) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-full transition-colors';

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1',
    md: 'text-xs px-3 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2',
  };

  const variantStyles = {
    sapphire: 'bg-brand-50 text-brand-700 border border-brand-200/80',
    cyan: 'bg-sky-50 text-sky-700 border border-sky-200/80',
    emerald: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
    amber: 'bg-amber-50 text-amber-700 border border-amber-200/80',
    neutral: 'bg-slate-100 text-slate-700 border border-slate-200',
    glass: 'bg-white/70 backdrop-blur-md text-navy-900 border border-white/80 shadow-xs',
    dark: 'bg-navy-900/80 backdrop-blur-md text-white border border-white/10',
  };

  const dotColors = {
    sapphire: 'bg-brand-500',
    cyan: 'bg-sky-400',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    neutral: 'bg-slate-400',
    glass: 'bg-brand-500',
    dark: 'bg-emerald-400',
  };

  return (
    <span className={twMerge(clsx(baseStyles, sizeStyles[size], variantStyles[variant], className))}>
      {dot && (
        <span className="relative flex h-2 w-2">
          <span className={clsx("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", dotColors[variant])}></span>
          <span className={clsx("relative inline-flex rounded-full h-2 w-2", dotColors[variant])}></span>
        </span>
      )}
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </span>
  );
};
