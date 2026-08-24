import React from 'react';
import { clsx } from 'clsx';
import { Badge } from './Badge';

export const SectionHeading = ({
  eyebrow,
  title,
  titleHighlight,
  description,
  align = 'center',
  badgeVariant = 'sapphire',
  badgeDot = false,
  badgeIcon,
  dark = false,
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div className={clsx('max-w-3xl mb-12 lg:mb-16', isCenter && 'mx-auto text-center', className)}>
      {eyebrow && (
        <div className={clsx('mb-3.5', isCenter ? 'flex justify-center' : 'flex justify-start')}>
          <Badge variant={dark ? 'dark' : badgeVariant} dot={badgeDot} icon={badgeIcon} size="md">
            {eyebrow}
          </Badge>
        </div>
      )}
      
      <h2 className={clsx(
        'text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]',
        dark ? 'text-white' : 'text-navy-900 font-display'
      )}>
        {title}{' '}
        {titleHighlight && (
          <span className={dark ? 'text-accent-sky' : 'text-gradient'}>
            {titleHighlight}
          </span>
        )}
      </h2>

      {description && (
        <p className={clsx(
          'mt-4 text-base sm:text-lg leading-relaxed',
          dark ? 'text-slate-300' : 'text-slate-600',
          isCenter && 'max-w-2xl mx-auto'
        )}>
          {description}
        </p>
      )}
    </div>
  );
};
