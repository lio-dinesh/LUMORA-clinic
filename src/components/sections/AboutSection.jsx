import React from 'react';
import { ShieldCheck, HeartPulse, Stethoscope, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export const AboutSection = ({ onLearnMore, onOpenBooking }) => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-surface-canvas relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Layered Editorial Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Large Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern doctor consultation room at Lumora Health & Wellness Clinic"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
              </div>

              {/* Overlapping Secondary Card: Clinical Director Note */}
              <div className="sm:absolute -bottom-8 -right-6 mt-6 sm:mt-0 max-w-sm rounded-2xl glass-panel p-5 shadow-glass border-white/80">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border-2 border-brand-500 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80"
                      alt="Dr. David Ross"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs italic text-slate-700 leading-snug">
                      "We designed Lumora to replace clinical anxiety with warmth, world-class precision, and uninterrupted physician attention."
                    </p>
                    <div className="mt-2 text-[11px] font-bold text-navy-900">
                      Dr. David Ross, MD, FACP
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium">
                      Medical Director & Co-Founder
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Editorial Text & Values */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About Our Clinic"
              title="Modern Medicine."
              titleHighlight="Human Care."
              description="Founded on the principle that exceptional healthcare requires both cutting-edge clinical science and unhurried human connection. Lumora Health & Wellness Clinic provides seamless, integrated outpatient care across 8 vital disciplines."
              align="left"
              className="mb-6"
            />

            {/* 3 Core Value Pillars */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/70 border border-slate-200/60 shadow-subtle">
                <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-navy-900 font-display">
                    Integrated Multi-Specialty Synergy
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Our cardiologists, neurologists, dermatologists, and surgeons collaborate under one roof so your diagnostics and treatment plans are fully synchronized.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/70 border border-slate-200/60 shadow-subtle">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-navy-900 font-display">
                    In-House Diagnostic Accuracy
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Same-day 3T MRI, high-resolution ultrasound, and CAP-certified automated pathology minimize anxiety and expedite clinical decisions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/70 border border-slate-200/60 shadow-subtle">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-navy-900 font-display">
                    Punctual, Respectful Patient Scheduling
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Our strict zero-crowd protocol ensures appointments start within 15 minutes of your arrival with dedicated concierge assistance.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4">
              <Button
                variant="primary"
                size="md"
                onClick={onOpenBooking}
              >
                Schedule a Visit
              </Button>
              <Button
                variant="ghost"
                size="md"
                icon={ArrowRight}
                onClick={onLearnMore}
              >
                Explore Clinic Story
              </Button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
