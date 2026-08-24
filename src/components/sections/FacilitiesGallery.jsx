import React, { useState } from 'react';
import { Maximize2, CheckCircle2, Sparkles } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Badge } from '../common/Badge';
import { facilitiesData } from '../../data/facilitiesData';

export const FacilitiesGallery = ({ onOpenLightbox }) => {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Consultation', 'Diagnostics', 'Treatment', 'Lounge'];

  const filteredFacilities = facilitiesData.filter((item) => {
    if (activeTab === 'All') return true;
    return item.category === activeTab;
  });

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          eyebrow="World-Class Environment"
          title="State-of-the-Art"
          titleHighlight="Clinical Facilities"
          description="Designed to clinical hospital standards yet engineered with hospitality warmth. Experience ultra-clean, serene spaces equipped with leading diagnostic and therapeutic technologies."
          align="center"
        />

        {/* Category Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === cat
                  ? 'bg-navy-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-900'
              }`}
            >
              {cat} Spaces
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredFacilities.map((facility) => (
            <div
              key={facility.id}
              onClick={() => onOpenLightbox(facility)}
              className="group relative rounded-3xl overflow-hidden shadow-card border border-slate-200/80 bg-white hover:border-brand-400 hover:shadow-glass-hover transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
                <img
                  src={facility.image}
                  alt={facility.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant="glass" size="sm">
                    {facility.category}
                  </Badge>
                </div>

                {/* Expand icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-navy-950/60 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg font-bold font-display leading-tight">
                    {facility.name}
                  </h3>
                </div>
              </div>

              {/* Description Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {facility.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                  {facility.features.slice(0, 2).map((feat, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/60"
                    >
                      <CheckCircle2 className="w-3 h-3 text-brand-500" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
