import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import { clinicData } from '../../data/clinicData';
import { servicesData } from '../../data/servicesData';

export const Footer = ({ onOpenBooking }) => {
  return (
    <footer className="bg-navy-950 text-slate-400 pt-16 sm:pt-20 pb-12 border-t border-slate-800 relative overflow-hidden">
      {/* Background glow subtle effect */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-slate-800/80">
          {/* Col 1 & 2: Clinic Brand & Philosophy */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-sky-400 flex items-center justify-center shadow-md">
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <div className="absolute w-1.5 h-4.5 bg-white rounded-full"></div>
                  <div className="absolute w-4.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>
              <span className="text-2xl font-bold tracking-tight text-white font-display">
                ARVENA<span className="text-brand-400 font-light ml-1">MEDICAL</span>
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              {clinicData.subheading}
            </p>

            <div className="pt-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-300 block mb-3">
                Quality & Safety Accreditations
              </span>
              <div className="flex flex-wrap gap-2">
                {clinicData.accreditations.map((acc, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-navy-900 border border-slate-800 text-xs text-slate-300"
                    title={acc.label}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{acc.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Explore Clinic
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#hero" className="hover:text-white transition-colors">Home Overview</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About the Clinic</a></li>
              <li><a href="#specialists" className="hover:text-white transition-colors">Our Specialists</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Departments & Services</a></li>
              <li><a href="#facilities" className="hover:text-white transition-colors">Diagnostic Facilities</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Patient Testimonials</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Frequently Asked Questions</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact & Directions</a></li>
            </ul>
          </div>

          {/* Col 4: Key Specialties */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Specialties
            </h4>
            <ul className="space-y-2.5 text-sm">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-brand-300 transition-colors flex items-center justify-between group">
                    <span>{service.shortName}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-brand-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Hours & Direct Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Visiting Hours
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300 mb-6">
              {clinicData.hours.map((h, idx) => (
                <div key={idx} className="border-b border-slate-800/60 pb-2">
                  <span className="font-semibold text-slate-200 block">{h.days}</span>
                  <div className="flex justify-between text-slate-400 mt-0.5">
                    <span>{h.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <span>{clinicData.contact.address}, {clinicData.contact.cityStateZip}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <a href={`tel:${clinicData.contact.phone.replace(/[^0-9]/g, '')}`} className="hover:text-white font-semibold">
                  {clinicData.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <span>{clinicData.contact.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-300">
          <div>
            © {new Date().getFullYear()} {clinicData.name}. All rights reserved. Premium healthcare excellence.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Patient Rights & Responsibilities</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>

        <div className="mt-4 text-center text-[11px] text-slate-300">
          Medical Disclaimer: The information provided on this website is for informational and scheduling purposes only and does not constitute medical advice. For acute emergencies, please dial {clinicData.contact.emergencyPhone} or visit the nearest emergency department.
        </div>
      </div>
    </footer>
  );
};
