import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, ExternalLink, ShieldCheck, Car } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { clinicData } from '../../data/clinicData';

export const ContactAndMap = () => {
  return (
    <section className="py-20 lg:py-28 bg-surface-canvas relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          eyebrow="Location & Accessibility"
          title="Visit Lumora Health & Wellness in"
          titleHighlight="Tambaram, Chennai"
          description="Centrally located with private valet parking, direct patient drop-off, and seamless transit connections."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Map Interface */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 bg-slate-900 relative min-h-[380px] lg:min-h-[440px] flex flex-col justify-between">
            {/* Visual Map Representation */}
            <div className="absolute inset-0 bg-slate-950">
              {/* Stylized Architectural Map Canvas */}
              <div 
                className="w-full h-full opacity-60 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" />
            </div>

            {/* Top Map Action Bar */}
            <div className="relative z-10 p-6 flex items-center justify-between">
              <div className="px-3.5 py-1.5 rounded-xl bg-navy-900/90 text-white backdrop-blur-md text-xs font-semibold flex items-center gap-2 border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-brand-400" />
                <span>Dr. V.P.R. Nagar, Tambaram, Chennai</span>
              </div>

              <a
                href={clinicData.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-white text-navy-900 hover:bg-slate-100 text-xs font-bold transition-all flex items-center gap-1.5 shadow-md"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-600" />
              </a>
            </div>

            {/* Center Animated Location Pin */}
            <div className="relative z-10 self-center flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-brand-400 opacity-60"></span>
                <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-2xl border-2 border-white">
                  <MapPin className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-3 px-4 py-1.5 rounded-full bg-navy-900/90 backdrop-blur-md text-white text-xs font-bold border border-white/20 shadow-lg">
                Lumora Health & Wellness Plaza
              </div>
            </div>

            {/* Bottom Amenities Pill */}
            <div className="relative z-10 p-6 flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-lg bg-navy-900/80 backdrop-blur-md text-slate-200 text-xs font-medium border border-white/10 flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-emerald-400" />
                <span>Complimentary Valet Parking</span>
              </span>
              <span className="px-3 py-1 rounded-lg bg-navy-900/80 backdrop-blur-md text-slate-200 text-xs font-medium border border-white/10">
                Wheelchair Accessible Entrance
              </span>
            </div>
          </div>

          {/* Right Column: Location & Transport Details */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-white shadow-xl border border-slate-200/90 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-navy-900 font-display">
                  Location & Arrival Information
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Everything you need for a frictionless, peaceful arrival.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-navy-900 block font-semibold">Address</strong>
                    <span className="text-slate-600 text-xs sm:text-sm">
                      {clinicData.contact.address}<br />
                      {clinicData.contact.cityStateZip}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-navy-900 block font-semibold">Outpatient Hours</strong>
                    <div className="text-xs sm:text-sm text-slate-600 space-y-0.5 mt-0.5">
                      <div>Mon – Fri: 8:00 AM – 8:00 PM</div>
                      <div>Sat: 8:30 AM – 5:00 PM</div>
                      <div>Sun: 9:00 AM – 2:00 PM (Urgent Care)</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Car className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-navy-900 block font-semibold">Parking & Transit</strong>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Enter through Main Gate for complimentary valet service. Conveniently accessible from Tambaram with dedicated patient parking.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center gap-3">
              <a
                href={clinicData.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs text-center transition-colors flex items-center justify-center gap-2"
              >
                <Navigation className="w-3.5 h-3.5 text-brand-400" />
                <span>Get Turn-by-Turn Directions</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
