import React from 'react';
import { Modal } from '../common/Modal';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Star, Clock, GraduationCap, Award, CheckCircle2, Calendar, Languages } from 'lucide-react';

export const DoctorModal = ({ doctor, isOpen, onClose, onBookDoctor }) => {
  if (!doctor) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={doctor.name}
      subtitle={doctor.title}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6">
        {/* Top Profile Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 border-b border-slate-100">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border-2 border-brand-500 shadow-md">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <Badge variant="sapphire" size="sm">
                {doctor.specialty}
              </Badge>
              <Badge variant="neutral" size="sm">
                {doctor.experience} Clinical Practice
              </Badge>
            </div>

            <div className="text-xs font-semibold text-slate-500">
              {doctor.qualification}
            </div>

            {/* Rating and Languages */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-600 pt-1">
              <span className="flex items-center gap-1 font-bold text-navy-900">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>{doctor.rating} ({doctor.reviewsCount} verified patient reviews)</span>
              </span>
              <span className="flex items-center gap-1">
                <Languages className="w-3.5 h-3.5 text-brand-600" />
                <span>{doctor.languages.join(', ')}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Biography */}
        <div>
          <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
            Physician Biography
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            {doctor.bio}
          </p>
        </div>

        {/* Education & Fellowships */}
        <div>
          <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2 flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-brand-600" />
            <span>Education & Fellowships</span>
          </h4>
          <ul className="space-y-1.5 text-xs text-navy-900 font-medium">
            {doctor.education.map((edu, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{edu}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Clinical Expertise */}
        <div>
          <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
            Clinical Focus & Procedures
          </h4>
          <div className="flex flex-wrap gap-2">
            {doctor.expertise.map((exp, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700"
              >
                {exp}
              </span>
            ))}
          </div>
        </div>

        {/* Schedule & Direct Booking */}
        <div className="p-4 rounded-2xl bg-brand-50/60 border border-brand-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-brand-800 block">
              Consultation Schedule
            </span>
            <div className="text-xs font-bold text-navy-900 flex items-center gap-1.5 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-brand-600" />
              <span>{doctor.schedule}</span>
            </div>
          </div>

          <Button
            variant="primary"
            size="md"
            icon={Calendar}
            onClick={() => {
              onClose();
              onBookDoctor(doctor);
            }}
          >
            Book with {doctor.name.split(' ')[0]} {doctor.name.split(' ')[1]}
          </Button>
        </div>

      </div>
    </Modal>
  );
};
