import React from 'react';
import { Calendar, Users, Award, ShieldCheck, ArrowRight, Clock, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { GlassCard } from '../common/GlassCard';
import { clinicData } from '../../data/clinicData';

export const Hero = ({ onOpenBooking, onExploreSpecialists }) => {
  return (
    <section id="hero" className="relative pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-mesh-glow">
      {/* Subtle radial ambient background light */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Content & Conversion Engine */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2">
              <Badge variant="sapphire" dot={true} size="md">
                Premier Multi-Specialty Clinic
              </Badge>
              <span className="text-xs font-semibold text-slate-500 hidden sm:inline-block">
                · Immediate Specialist Availability
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.12] font-display">
              Healthcare That{' '}
              <span className="text-gradient">
                Puts You First.
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl font-normal">
              Experience private healthcare engineered for comfort and precision. 
              Distinguished board-certified specialists, same-day diagnostics, and an unhurried, human-centered clinical experience.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                icon={Calendar}
                onClick={onOpenBooking}
                className="shadow-lg shadow-brand-500/25"
              >
                Book an Appointment
              </Button>

              <Button
                variant="glass"
                size="lg"
                icon={ArrowRight}
                onClick={onExploreSpecialists}
              >
                Explore Specialists
              </Button>
            </div>

            {/* Key trust bullets */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-200/80">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-navy-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Zero Wait-Time Policy</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-navy-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Same-Day Diagnostics</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-navy-900 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Board-Certified Faculty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual with Layered Floating Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Medical Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=80"
                  alt="Doctor consulting a patient with care and precision at Lumora Health & Wellness Clinic"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
                
                {/* Image Overlay Bottom Pill */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl glass-panel-dark text-white text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
                    <span className="font-semibold">Consultations in session</span>
                  </div>
                  <span className="text-slate-300 text-[11px]">8 Departments Active</span>
                </div>
              </div>

              {/* Floating Stat Card 1: Experience */}
              <div className="absolute -top-6 -left-6 hidden sm:block animate-float">
                <GlassCard className="p-3.5 px-4 bg-white/90 shadow-glass border-white">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-navy-900 leading-none">20+ Years</div>
                      <div className="text-[11px] text-slate-500 font-medium mt-0.5">Clinical Excellence</div>
                    </div>
                  </div>
                </GlassCard>
              </div>

              {/* Floating Stat Card 2: Patient Satisfaction */}
              <div className="absolute -bottom-6 -right-6 hidden sm:block" style={{ animation: 'float 7s ease-in-out 1s infinite' }}>
                <GlassCard className="p-3.5 px-4 bg-white/95 shadow-glass border-white">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center font-bold">
                      <Star className="w-5 h-5 fill-amber-400" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-navy-900 leading-none">98.8%</div>
                      <div className="text-[11px] text-slate-500 font-medium mt-0.5">Patient Satisfaction</div>
                    </div>
                  </div>
                </GlassCard>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
