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
 * @param {boolean} glow - enable low glowing light animation effect
 * @param {function} onClick - click handler for smooth scrolling
 */
export const Logo = ({
  variant = 'light',
  size = 'md',
  className = '',
  imgClassName = '',
  withLink = false,
  glow = true,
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

  const logoContent = (
    <div className="relative inline-flex items-center">
      {/* Low Glowing Light Ambient Effect behind the logo icon */}
      {glow && (
        <div
          className={`absolute left-0.5 sm:left-1.5 top-1/2 -translate-y-1/2 w-9 sm:w-12 h-9 sm:h-12 rounded-full pointer-events-none animate-logo-glow ${
            variant === 'dark'
              ? 'bg-gradient-to-tr from-brand-400/30 via-sky-300/35 to-emerald-300/25 blur-lg'
              : 'bg-gradient-to-tr from-sky-400/40 via-brand-500/35 to-teal-300/30 blur-lg'
          }`}
          aria-hidden="true"
        />
      )}

      {/* Main Logo Image with subtle breathing light aura */}
      <img
        src={src}
        alt={alt}
        className={`w-auto object-contain transition-all duration-300 select-none relative z-10 ${
          glow ? 'animate-logo-image-glow' : ''
        } ${sizeClasses} ${imgClassName}`}
        loading="eager"
        decoding="async"
        {...props}
      />
    </div>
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
          {logoContent}
        </div>
      </a>
    );
  }

  return (
    <div className={`inline-flex items-center ${className}`}>
      {logoContent}
    </div>
  );
};

export default Logo;
