import React from 'react';
import { ShieldCheck, Award, HeartHandshake, CheckCircle2, Users, Building, Cpu, ArrowLeft } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { clinicData } from '../../data/clinicData';

export const AboutView = ({ onBack, onOpenBooking }) => {
  return (
    <div className="pt-32 pb-24 bg-surface-canvas min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-brand-600 hover:text-brand-700 mb-8 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Main Overview</span>
        </button>

        {/* Hero Header */}
        <SectionHeading
          eyebrow="Our Story & Philosophy"
          title="Pioneering Human-Centered"
          titleHighlight="Health & Wellness"
          description="Lumora Health & Wellness Clinic was established with a singular vision: to create an outpatient clinical sanctuary where medical excellence meets uncompromised compassion and respect for patient dignity."
          align="left"
        />

        {/* Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
              alt="Lumora Health & Wellness Clinic Interior Reception"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-5 text-slate-600 text-sm sm:text-base leading-relaxed">
            <h3 className="text-2xl font-bold text-navy-900 font-display">
              A Departure from Traditional Clinical Stress
            </h3>
            <p>
              Too often, modern medical visits are characterized by crowded waiting rooms, rushed 7-minute physician interactions, and fragmented diagnostic delays. We believe that true healing begins in an environment designed for peace and unhurried clinical rigor.
            </p>
            <p>
              At Lumora Health & Wellness Clinic, every consultation is allotted sufficient time for comprehensive diagnostic history-taking, physical examination, and shared medical decision-making.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className="text-2xl font-extrabold text-brand-600 font-display block">15 Min</span>
                <span className="text-xs text-slate-500 font-medium">Guaranteed On-Time Start</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className="text-2xl font-extrabold text-brand-600 font-display block">30+ Min</span>
                <span className="text-xs text-slate-500 font-medium">Average Doctor Consultation Time</span>
              </div>
            </div>
          </div>
        </div>

        {/* Accreditations & Quality Standards */}
        <div className="rounded-3xl p-8 sm:p-12 bg-white border border-slate-200/90 shadow-lg mb-16">
          <div className="max-w-3xl mb-8">
            <Badge variant="emerald" dot={true} size="sm" className="mb-2">
              Clinical Quality Governance
            </Badge>
            <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 font-display">
              International Healthcare Standards
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Our clinical protocols and diagnostic equipment undergo rigorous third-party auditing to guarantee maximum patient safety, infection control, and diagnostic precision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clinicData.accreditations.map((acc, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <ShieldCheck className="w-8 h-8 text-brand-600 mb-3" />
                <h4 className="text-base font-bold text-navy-900 font-display mb-1">{acc.name}</h4>
                <p className="text-xs text-slate-500">{acc.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            variant="primary"
            size="lg"
            onClick={onOpenBooking}
          >
            Schedule a Consultation
          </Button>
        </div>

      </div>
    </div>
  );
};
