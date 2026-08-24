import React from 'react';
import { Modal } from '../common/Modal';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { CheckCircle2, Cpu, Activity, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';
import { doctorsData } from '../../data/doctorsData';

export const ServiceModal = ({ service, isOpen, onClose, onBookService, onSelectDoctor }) => {
  if (!service) return null;

  const linkedDoctor = doctorsData.find((d) => d.id === service.specialistId);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={service.name}
      subtitle={service.tagline}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6">
        {/* Banner image */}
        <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden shadow-sm">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <Badge variant="glass" size="sm" className="mb-1">
              Department Overview
            </Badge>
            <div className="text-sm font-semibold">{service.name}</div>
          </div>
        </div>

        {/* Detailed overview */}
        <div>
          <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
            Clinical Overview
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Diagnostic Technology */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400">
              Department Diagnostic Suite
            </h4>
            <span className="text-xs font-bold text-navy-900 block mt-0.5">
              {service.diagnosticTech}
            </span>
          </div>
        </div>

        {/* Key Procedures & Treated conditions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
              Procedures & Interventions
            </h4>
            <ul className="space-y-1.5 text-xs text-navy-900 font-medium">
              {service.keyProcedures.map((proc, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                  <span>{proc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
              Conditions Treated
            </h4>
            <ul className="space-y-1.5 text-xs text-navy-900 font-medium">
              {service.conditionsTreated.map((cond, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Linked Lead Specialist */}
        {linkedDoctor && (
          <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={linkedDoctor.image}
                alt={linkedDoctor.name}
                className="w-12 h-12 rounded-xl object-cover border border-brand-400"
              />
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">
                  Lead Department Specialist
                </span>
                <span className="text-sm font-bold text-navy-900 block">
                  {linkedDoctor.name}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onSelectDoctor(linkedDoctor);
              }}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1 cursor-pointer"
            >
              <span>Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* CTA */}
        <div className="pt-2 flex items-center justify-end gap-3">
          <Button
            variant="outline"
            size="md"
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={Calendar}
            onClick={() => {
              onClose();
              onBookService(service);
            }}
          >
            Book in {service.shortName}
          </Button>
        </div>

      </div>
    </Modal>
  );
};
