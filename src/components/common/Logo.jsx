import React from 'react';
import logoLight from '../../assets/logo.png';
import logoDark from '../../assets/logo-white.png';
import logoIcon from '../../assets/logo-icon.png';

/**
 * Reusable Lumora Health & Wellness Clinic Logo Component
 * 
 * @param {'light' | 'dark' | 'icon'} variant - 'light' for light backgrounds (navbar), 'dark' for dark backgrounds (footer), 'icon' for symbol only
 * @param {'sm' | 'md' | 'lg' | 'xl' | 'custom'} size - predefined height presets
 * @param {string} className - optional additional wrapper classes
 * @param {string} imgClassName - optional classes for the <img> tag
 * @param {boolean} withLink - wrap in link to #hero
 * @param {function} onClick - click handler for smooth scrolling
 */
export const Logo = ({
  variant = 'light',
  size = 'md',
  className = '',
  imgClassName = '',
  withLink = false,
  onClick,
  alt = 'Lumora Health & Wellness Clinic',
  ...props
}) => {
  // Select appropriate source asset
  let src = logoLight;
  if (variant === 'dark') {
    src = logoDark;
  } else if (variant === 'icon') {
    src = logoIcon;
  }

  // Size mapping for responsive presentation
  const sizeClasses = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-12',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24',
    custom: '',
  }[size] || 'h-10 sm:h-12';

  const imageElement = (
    <img
      src={src}
      alt={alt}
      className={`w-auto object-contain transition-transform duration-300 select-none ${sizeClasses} ${imgClassName}`}
      loading="eager"
      decoding="async"
      {...props}
    />
  );

  if (withLink) {
    return (
      <a
        href="#hero"
        onClick={onClick}
        className={`inline-flex items-center group cursor-pointer ${className}`}
        aria-label="Lumora Health & Wellness Clinic - Home"
      >
        <div className="transition-transform duration-300 group-hover:scale-[1.02]">
          {imageElement}
        </div>
      </a>
    );
  }

  return (
    <div className={`inline-flex items-center ${className}`}>
      {imageElement}
    </div>
  );
};

export default Logo;
