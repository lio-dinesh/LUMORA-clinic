import React from 'react';
import { Award, Clock, Cpu, HeartHandshake, CheckCircle2, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import { clinicData } from '../../data/clinicData';

export const WhyChooseUs = ({ onOpenBooking }) => {
  const iconMap = {
    Award,
    Clock,
    Cpu,
    HeartHandshake
  };

  return (
    <section className="py-20 lg:py-28 bg-navy-950 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <SectionHeading
          eyebrow="Why Choose Arvena Medical"
          title="Engineered for Clinical Precision &"
          titleHighlight="Patient Serenity"
          description="We dismantled the traditional stressful hospital experience and rebuilt it from the ground up to honor your time, comfort, and clinical outcomes."
          align="center"
          dark={true}
          badgeVariant="dark"
        />

        {/* 4 Editorial Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinicData.whyChooseUs.map((pillar, idx) => {
            const IconComp = iconMap[pillar.icon] || Shield;

            return (
              <div
                key={idx}
                className="rounded-3xl p-7 bg-navy-900/70 border border-white/10 hover:border-brand-400/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-xl"
              >
                <div>
                  {/* Top Icon & Metric Pill */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-brand-500/20 border border-brand-400/30 text-brand-400 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">
                      {pillar.metric}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white font-display mb-3 group-hover:text-brand-300 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-semibold text-brand-400 group-hover:text-brand-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Standard of Practice</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Clinical Promise Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white font-display">
                Looking for a private consultation or second opinion?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Our clinical concierge is available to assist you with specialty matching and insurance verification.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenBooking}
            className="whitespace-nowrap px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-md hover:shadow-brand-500/30 transition-all cursor-pointer flex items-center gap-2"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
