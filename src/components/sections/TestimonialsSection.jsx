import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import { testimonialsData } from '../../data/testimonialsData';

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  // Auto slide every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const activeItem = testimonialsData[currentIndex];

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          eyebrow="Patient Perspectives"
          title="Exceptional Experiences."
          titleHighlight="Real Stories."
          description="Read verified feedback from patients and families who trust Arvena Medical for their routine, specialized, and preventive health needs."
          align="center"
        />

        {/* Testimonial Showcase Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-b from-slate-50 to-white shadow-xl border border-slate-200/90">
            {/* Top quote icon & stars */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-1">
                {[...Array(activeItem.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-500" />
                ))}
                <span className="ml-2 text-xs font-bold text-navy-900">5.0 / 5.0</span>
              </div>

              <Badge variant="emerald" dot={true} size="sm">
                Verified Patient Review
              </Badge>
            </div>

            {/* Quote Body */}
            <p className="text-lg sm:text-2xl text-navy-900 font-medium leading-relaxed italic mb-8 font-display">
              "{activeItem.quote}"
            </p>

            {/* Author Profile and Treatment */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-slate-200/70">
              <div className="flex items-center gap-4">
                <img
                  src={activeItem.avatar}
                  alt={activeItem.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-brand-500 shadow-sm"
                />
                <div>
                  <h4 className="text-base font-bold text-navy-900 font-display">
                    {activeItem.name}
                  </h4>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">
                    {activeItem.category} · {activeItem.treatment}
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={prevTestimonial}
                  aria-label="Previous Review"
                  className="p-2.5 rounded-full border border-slate-200 hover:bg-slate-100 hover:text-navy-900 text-slate-600 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  aria-label="Next Review"
                  className="p-2.5 rounded-full border border-slate-200 hover:bg-slate-100 hover:text-navy-900 text-slate-600 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center items-center gap-2 mt-8">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-brand-600' : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
