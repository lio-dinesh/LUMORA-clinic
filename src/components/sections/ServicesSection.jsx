import React, { useState } from 'react';
import { 
  HeartPulse, Activity, Sparkles, Brain, Baby, ShieldCheck, Stethoscope, Flame,
  ArrowRight, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { servicesData } from '../../data/servicesData';

export const ServicesSection = ({ onSelectService, onBookService }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const iconMap = {
    HeartPulse,
    Activity,
    Sparkles,
    Brain,
    Baby,
    ShieldCheck,
    Stethoscope,
    Flame
  };

  const categories = [
    { id: 'all', label: 'All Specialties' },
    { id: 'cardio', label: 'Heart & Vascular', ids: ['cardiology'] },
    { id: 'musculo', label: 'Ortho & Rehab', ids: ['orthopedics', 'physiotherapy'] },
    { id: 'derma', label: 'Skin & Aesthetics', ids: ['dermatology'] },
    { id: 'neuro', label: 'Neurology & Brain', ids: ['neurology'] },
    { id: 'family', label: 'Family & Women', ids: ['pediatrics', 'womens-health', 'internal-medicine'] },
  ];

  const filteredServices = servicesData.filter((service) => {
    if (activeCategory === 'all') return true;
    const cat = categories.find((c) => c.id === activeCategory);
    return cat ? cat.ids.includes(service.id) : true;
  });

  return (
    <section id="services" className="py-20 lg:py-28 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          eyebrow="Clinical Departments"
          title="Comprehensive Care Across"
          titleHighlight="Every Stage of Life"
          description="From preventive screenings to advanced outpatient interventions, our specialized units deliver evidence-based clinical protocols tailored to your health."
          align="center"
        />

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-navy-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const IconComp = iconMap[service.icon] || Stethoscope;

            return (
              <GlassCard
                key={service.id}
                className="p-6 flex flex-col justify-between group border-slate-200/90 hover:border-brand-400 bg-white"
              >
                <div>
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 shadow-xs">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <Badge variant="neutral" size="sm">
                      {service.shortName}
                    </Badge>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-navy-900 font-display group-hover:text-brand-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-xs text-brand-700 font-medium mt-1">
                    {service.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>

                  {/* Procedures Pill list */}
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block mb-1">
                      Key Capabilities:
                    </span>
                    {service.keyProcedures.slice(0, 2).map((proc, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-navy-900 font-medium truncate">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                        <span className="truncate">{proc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => onSelectService(service)}
                    className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 group-hover:underline cursor-pointer"
                  >
                    <span>Full Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onBookService(service)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-50 text-navy-900 hover:bg-navy-900 hover:text-white transition-colors cursor-pointer"
                  >
                    Book
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
