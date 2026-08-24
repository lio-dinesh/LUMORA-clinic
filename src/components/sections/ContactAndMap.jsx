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
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 bg-slate-100 relative min-h-[420px] lg:min-h-[480px] flex flex-col justify-between group">
            {/* Real Interactive Google Maps Embed */}
            <iframe
              title="Lumora Health & Wellness Clinic Location Map"
              src={clinicData.contact.mapEmbedUrl}
              className="absolute inset-0 w-full h-full border-0 z-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Top Map Action Bar */}
            <div className="relative z-10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2.5 pointer-events-none">
              <div className="px-3.5 py-1.5 rounded-xl bg-navy-900/90 text-white backdrop-blur-md text-xs font-semibold flex items-center gap-2 border border-white/10 shadow-lg pointer-events-auto">
                <MapPin className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                <span>Dr. V.P.R. Nagar, Tambaram, Chennai</span>
              </div>

              <a
                href={clinicData.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-white text-navy-900 hover:bg-slate-100 text-xs font-bold transition-all flex items-center gap-1.5 shadow-lg border border-slate-200/80 pointer-events-auto hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-600 shrink-0" />
              </a>
            </div>

            {/* Bottom Amenities Pill */}
            <div className="relative z-10 p-4 sm:p-5 flex flex-wrap items-center gap-2.5 pointer-events-none">
              <span className="px-3 py-1.5 rounded-xl bg-navy-900/90 backdrop-blur-md text-slate-100 text-xs font-medium border border-white/10 shadow-lg flex items-center gap-1.5 pointer-events-auto">
                <Car className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Complimentary Valet Parking</span>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-navy-900/90 backdrop-blur-md text-slate-100 text-xs font-medium border border-white/10 shadow-lg pointer-events-auto">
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
