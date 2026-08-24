import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Star, Quote, ShieldCheck, Play, Pause, ChevronLeft, ChevronRight, CheckCircle, Sparkles, Heart } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Badge } from '../common/Badge';
import { testimonialsData } from '../../data/testimonialsData';

export const TestimonialsSection = () => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeReview, setActiveReview] = useState(null);

  // Animation and physics state stored in refs for 60fps smooth loop
  const scrollPosRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftStartRef = useRef(0);
  const isHoveredRef = useRef(false);
  const baseSpeedRef = useRef(0.75); // Slow & steady base speed (right to left)
  const currentSpeedRef = useRef(0.75);
  const targetSpeedRef = useRef(0.75);
  const mouseInfluenceRef = useRef(0);
  const rafIdRef = useRef(null);

  // Triple data list to guarantee seamless 100% gapless infinite loop
  const loopedReviews = [...testimonialsData, ...testimonialsData, ...testimonialsData];

  // Animation frame loop
  const animate = useCallback(() => {
    const track = trackRef.current;
    if (track) {
      if (!isDraggingRef.current && !isPaused) {
        // Calculate dynamic target speed
        // If hovered, slow down slightly or steer with mouse movement
        if (isHoveredRef.current) {
          targetSpeedRef.current = baseSpeedRef.current * 0.4 + mouseInfluenceRef.current;
        } else {
          targetSpeedRef.current = baseSpeedRef.current;
        }

        // Smoothly interpolate current speed towards target speed (inertia dampening)
        currentSpeedRef.current += (targetSpeedRef.current - currentSpeedRef.current) * 0.08;

        // Advance scroll position from right to left (increasing scrollLeft)
        scrollPosRef.current += currentSpeedRef.current;

        // Wrap around seamlessly at 1/3 of the total scroll width (one full set length)
        const singleSetWidth = track.scrollWidth / 3;
        if (singleSetWidth > 0) {
          if (scrollPosRef.current >= singleSetWidth * 2) {
            scrollPosRef.current -= singleSetWidth;
          } else if (scrollPosRef.current <= 0) {
            scrollPosRef.current += singleSetWidth;
          }
        }

        track.scrollLeft = scrollPosRef.current;
      }
    }
    rafIdRef.current = requestAnimationFrame(animate);
  }, [isPaused]);

  useEffect(() => {
    // Initial sync
    if (trackRef.current) {
      const singleSetWidth = trackRef.current.scrollWidth / 3;
      scrollPosRef.current = singleSetWidth * 0.5;
      trackRef.current.scrollLeft = scrollPosRef.current;
    }

    rafIdRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [animate]);

  // Handle Mouse Move: Cursor dynamically steers & moves the stream
  const handleMouseMove = (e) => {
    if (!containerRef.current || isDraggingRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Normalized position from -1 (left edge) to +1 (right edge)
    const relativeX = (e.clientX - rect.left) / rect.width;
    const normalized = (relativeX - 0.5) * 2; // -1 to 1

    // Moving cursor towards the left or right subtly steers scroll speed
    // Right side increases forward right-to-left speed, Left side slows/reverses
    mouseInfluenceRef.current = normalized * 1.4;
  };

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    mouseInfluenceRef.current = 0;
    targetSpeedRef.current = baseSpeedRef.current;
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
    }
  };

  // Mouse Drag / Touch Drag Support
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeftStartRef.current = trackRef.current.scrollLeft;
    scrollPosRef.current = trackRef.current.scrollLeft;
  };

  const handleMouseUp = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      if (trackRef.current) {
        scrollPosRef.current = trackRef.current.scrollLeft;
      }
    }
  };

  const handleDragMove = (e) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.5; // Drag sensitivity
    const newPos = scrollLeftStartRef.current - walk;
    trackRef.current.scrollLeft = newPos;
    scrollPosRef.current = newPos;
  };

  // Touch Support for Mobile / Tablets
  const handleTouchStart = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].pageX - trackRef.current.offsetLeft;
    scrollLeftStartRef.current = trackRef.current.scrollLeft;
    scrollPosRef.current = trackRef.current.scrollLeft;
  };

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const x = e.touches[0].pageX - trackRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    const newPos = scrollLeftStartRef.current - walk;
    trackRef.current.scrollLeft = newPos;
    scrollPosRef.current = newPos;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    if (trackRef.current) {
      scrollPosRef.current = trackRef.current.scrollLeft;
    }
  };

  // Manual Nudge Controls
  const nudge = (direction) => {
    if (!trackRef.current) return;
    const delta = direction === 'left' ? -380 : 380;
    scrollPosRef.current += delta;
    trackRef.current.scrollTo({
      left: scrollPosRef.current,
      behavior: 'smooth'
    });
  };

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-slate-50/70 relative overflow-hidden select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-1/3 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/3 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        {/* Header */}
        <SectionHeading
          eyebrow="Patient Perspectives"
          title="Exceptional Experiences."
          titleHighlight="Real Stories."
          description="Read verified feedback from patients and families who trust Lumora Health & Wellness Clinic for their routine, specialized, and preventive health needs."
          align="center"
        />

        {/* Aggregate Trust Score Banner */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mt-6 pt-4 text-xs sm:text-sm text-slate-600">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-navy-900">4.98 / 5.0</span>
            <span className="text-slate-400">· 1,420+ Verified Reviews</span>
          </div>

          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-emerald-700 font-medium">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>98.8% Patient Recommendation Rate</span>
          </div>

          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-brand-700 font-medium">
            <Sparkles className="w-4 h-4 text-brand-500" />
            <span>Top Rated Clinic 2026</span>
          </div>
        </div>
      </div>

      {/* Interactive Infinite Stream Track Container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full overflow-hidden group cursor-grab active:cursor-grabbing py-4"
      >
        {/* Left & Right Smooth Edge Fade Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent z-20 pointer-events-none" />

        {/* Scrollable Flex Track */}
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleDragMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="flex gap-6 overflow-x-hidden scrollbar-none will-change-transform py-2 px-6"
          style={{ scrollBehavior: isDraggingRef.current ? 'auto' : 'auto' }}
        >
          {loopedReviews.map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className="flex-shrink-0 w-[320px] sm:w-[380px] md:w-[420px] rounded-3xl p-7 bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-md hover:shadow-xl hover:border-brand-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Bar: Stars + Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="ml-1.5 text-xs font-bold text-navy-900">5.0</span>
                  </div>

                  <Badge variant="emerald" dot={true} size="sm">
                    Verified Patient
                  </Badge>
                </div>

                {/* Quote Text */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-6 font-display line-clamp-4">
                  "{review.quote}"
                </p>
              </div>

              {/* Bottom Patient Profile */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-brand-500 shadow-sm"
                      loading="lazy"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                      <CheckCircle className="w-2.5 h-2.5 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-navy-900 font-display leading-tight">
                      {review.name}
                    </h4>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {review.category} · {review.date}
                    </div>
                  </div>
                </div>

                <div className="text-[10px] uppercase font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full shrink-0">
                  {review.treatment.split(' ')[0]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Controls & Direction Hint */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
          <span>Move cursor across cards or drag to control speed · Auto-scrolling right to left</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => nudge('left')}
            aria-label="Scroll reviews left"
            className="p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors shadow-sm cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? "Resume auto scroll" : "Pause auto scroll"}
            className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors shadow-sm flex items-center gap-1.5 font-medium cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-600" /> : <Pause className="w-3.5 h-3.5 text-amber-600" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            onClick={() => nudge('right')}
            aria-label="Scroll reviews right"
            className="p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors shadow-sm cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
