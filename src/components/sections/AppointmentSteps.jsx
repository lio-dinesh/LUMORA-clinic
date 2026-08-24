import React from 'react';
import { UserCheck, CalendarCheck, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';

export const AppointmentSteps = ({ onOpenBooking }) => {
  const steps = [
    {
      num: "01",
      title: "Choose Specialist",
      desc: "Select your preferred discipline or specific physician from our board-certified roster.",
      icon: UserCheck
    },
    {
      num: "02",
      title: "Select Date & Time",
      desc: "Pick an available slot that fits your schedule with zero overlapping wait times.",
      icon: CalendarCheck
    },
    {
      num: "03",
      title: "Provide Health Details",
      desc: "Share preliminary symptoms or consultation purpose so our faculty can prepare.",
      icon: FileText
    },
    {
      num: "04",
      title: "Confirmed & Prepared",
      desc: "Receive instant calendar confirmation, parking directions, and intake details.",
      icon: CheckCircle
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-surface-canvas relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          eyebrow="Seamless Experience"
          title="How Consultations Work in"
          titleHighlight="4 Simple Steps"
          description="Designed to eliminate clinical friction. Book in under 2 minutes and experience effortless, dedicated healthcare coordination."
          align="center"
        />

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const IconComp = step.icon;

            return (
              <div
                key={step.num}
                className="relative rounded-3xl p-6 sm:p-7 bg-white shadow-card border border-slate-200/80 hover:border-brand-400 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Step Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold text-slate-200 font-display group-hover:text-brand-500 transition-colors">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <IconComp className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-navy-900 font-display mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-brand-600">
                  <span>Fast & Secure</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Trigger */}
        <div className="mt-12 text-center">
          <Button
            variant="primary"
            size="lg"
            onClick={onOpenBooking}
            className="shadow-md shadow-brand-500/20"
          >
            Start Your Appointment Request
          </Button>
        </div>

      </div>
    </section>
  );
};
