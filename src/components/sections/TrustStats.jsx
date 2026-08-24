import React, { useState, useEffect, useRef } from 'react';
import { Users, Award, HeartPulse, Sparkles, CheckCircle2 } from 'lucide-react';
import { clinicData } from '../../data/clinicData';

/**
 * High-performance smooth Count-Up Number component
 */
const CountUpNumber = ({ targetValue, duration = 1800, decimals = 0 }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          
          const startTime = performance.now();
          const target = Number(targetValue);

          const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Quintic Out Easing (ultra smooth, starts energetic and gently glides to a stop)
            const easeOut = 1 - Math.pow(1 - progress, 4);
            const currentVal = easeOut * target;

            setDisplayValue(currentVal);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(target);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [targetValue, duration]);

  const formattedValue = decimals > 0 
    ? displayValue.toFixed(decimals)
    : Math.floor(displayValue).toLocaleString();

  return (
    <span ref={elementRef} className="tabular-nums will-change-transform">
      {formattedValue}
    </span>
  );
};

export const TrustStats = () => {
  const statIcons = [Users, Award, HeartPulse, Sparkles];

  return (
    <section className="py-12 bg-white border-y border-slate-200/60 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 divide-y-2 md:divide-y-0 md:divide-x divide-slate-100">
          {clinicData.trustStats.map((stat, idx) => {
            const IconComponent = statIcons[idx % statIcons.length];
            const hasDecimals = typeof stat.value === 'number' && stat.value % 1 !== 0;

            return (
              <div key={idx} className={`pt-4 md:pt-0 ${idx !== 0 ? 'md:pl-8' : ''} flex flex-col`}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </span>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 font-display">
                    <CountUpNumber 
                      targetValue={stat.value} 
                      decimals={hasDecimals ? 1 : 0} 
                      duration={1800 + idx * 200}
                    />
                  </span>
                  <span className="text-2xl font-bold text-brand-600">
                    {stat.suffix}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Accreditations Bar */}
        <div className="mt-10 pt-8 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs uppercase tracking-wider font-bold text-slate-400">
            Recognized Clinical Accreditations
          </span>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {clinicData.accreditations.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustStats;
