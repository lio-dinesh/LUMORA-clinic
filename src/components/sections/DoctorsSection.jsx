import React, { useState } from 'react';
import { Star, Calendar, Clock, Award, ChevronRight, User, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { doctorsData } from '../../data/doctorsData';

export const DoctorsSection = ({ onSelectDoctor, onBookDoctor }) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const specialties = [
    { id: 'all', label: 'All Faculty' },
    { id: 'cardiology', label: 'Cardiology' },
    { id: 'orthopedics', label: 'Orthopedics' },
    { id: 'dermatology', label: 'Dermatology' },
    { id: 'neurology', label: 'Neurology' },
    { id: 'pediatrics', label: 'Pediatrics' },
    { id: 'womens-health', label: "Women's Health" },
    { id: 'internal-medicine', label: 'Executive Health' },
  ];

  const filteredDoctors = doctorsData.filter((doc) => {
    if (selectedSpecialty === 'all') return true;
    return doc.department === selectedSpecialty;
  });

  return (
    <section id="specialists" className="py-20 lg:py-28 bg-surface-canvas relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          eyebrow="Distinguished Medical Faculty"
          title="Consult Leading Specialists."
          titleHighlight="World-Class Care."
          description="Our physicians are board-certified leaders with fellowship credentials from premier academic institutions, committed to thoughtful, thorough patient consultations."
          align="center"
        />

        {/* Specialty Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {specialties.map((spec) => (
            <button
              key={spec.id}
              onClick={() => setSelectedSpecialty(spec.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedSpecialty === spec.id
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:border-slate-300 hover:text-navy-900'
              }`}
            >
              {spec.label}
            </button>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {filteredDoctors.map((doctor) => (
            <GlassCard
              key={doctor.id}
              className="p-5 flex flex-col justify-between group overflow-hidden bg-white border-slate-200/90 hover:border-brand-400"
            >
              <div>
                {/* Doctor Portrait with Hover Zoom & Floating Experience Badge */}
                <div className="relative rounded-2xl overflow-hidden mb-4 aspect-[4/5] bg-slate-100">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Experience Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-lg bg-navy-950/80 backdrop-blur-md text-[11px] font-bold text-white shadow-sm">
                      {doctor.experience}
                    </span>
                  </div>

                  {/* Rating Pill */}
                  <div className="absolute top-3 right-3">
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-[11px] font-bold text-navy-900 shadow-sm">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                      <span>{doctor.rating}</span>
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-1">
                  <Badge variant="sapphire" size="sm">
                    {doctor.specialty}
                  </Badge>

                  <h3 className="text-lg font-bold text-navy-900 font-display pt-1 group-hover:text-brand-600 transition-colors">
                    {doctor.name}
                  </h3>

                  <p className="text-xs text-slate-500 font-medium line-clamp-1">
                    {doctor.qualification}
                  </p>
                </div>

                {/* Schedule preview */}
                <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                  <span className="truncate">{doctor.schedule}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectDoctor(doctor)}
                  className="flex-1 py-2 text-xs font-semibold text-slate-700 hover:text-navy-900 bg-slate-100/80 hover:bg-slate-200 rounded-xl transition-colors text-center cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  onClick={() => onBookDoctor(doctor)}
                  className="flex-1 py-2 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-xs hover:shadow-brand-500/20 transition-all text-center cursor-pointer"
                >
                  Book Visit
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
};
