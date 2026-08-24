import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, ShieldCheck, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';
import { clinicData } from '../../data/clinicData';

export const Navbar = ({ onOpenBooking, currentView, onViewChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero", view: "home" },
    { label: "About", href: "#about", view: "about" },
    { label: "Specialists", href: "#specialists", view: "specialists" },
    { label: "Services", href: "#services", view: "services" },
    { label: "Facilities", href: "#facilities", view: "facilities" },
    { label: "Reviews", href: "#reviews", view: "reviews" },
    { label: "FAQ", href: "#faq", view: "faq" },
    { label: "Contact", href: "#contact", view: "contact" },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    if (onViewChange && currentView !== 'home') {
      onViewChange('home');
      setTimeout(() => {
        const el = document.querySelector(link.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(link.href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Micro Top Bar */}
      <div className="bg-navy-950 text-slate-300 py-1.5 px-4 text-xs font-medium border-b border-white/5 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Clinic Open Today · 8:00 AM – 8:00 PM
            </span>
            <span className="text-slate-400">
              Emergency Care: <strong className="text-white font-semibold">{clinicData.contact.emergencyPhone}</strong>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">{clinicData.contact.address}</span>
            <a
              href={`tel:${clinicData.contact.phone.replace(/[^0-9]/g, '')}`}
              className="text-white hover:text-brand-300 transition-colors flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-brand-400" />
              <span>{clinicData.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <nav
        className={`transition-all duration-300 px-4 sm:px-6 lg:px-8 ${
          isScrolled
            ? 'glass-panel shadow-glass py-3.5 bg-white/85'
            : 'bg-white/60 backdrop-blur-md py-4 sm:py-5 border-b border-slate-200/50'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, { href: '#hero', view: 'home' })}
            className="flex items-center gap-3 group cursor-pointer"
          >
            {/* Custom Minimal Healthcare Symbol */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-sky-400 flex items-center justify-center shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="relative w-5 h-5 flex items-center justify-center">
                {/* Minimalist modern cross with curved leaf motif */}
                <div className="absolute w-1.5 h-4.5 bg-white rounded-full"></div>
                <div className="absolute w-4.5 h-1.5 bg-white rounded-full"></div>
                <div className="absolute w-2 h-2 rounded-full bg-sky-300 top-0.5 right-0.5 opacity-90"></div>
              </div>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-navy-900 font-display block leading-none">
                ARVENA<span className="text-brand-600 font-light ml-1">MEDICAL</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-600 block mt-1">
                Multi-Specialty Clinic
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-brand-600 rounded-lg hover:bg-slate-100/60 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${clinicData.contact.phone.replace(/[^0-9]/g, '')}`}
              className="p-2.5 text-slate-600 hover:text-brand-600 rounded-xl hover:bg-slate-100 transition-colors lg:hidden"
              aria-label="Call clinic"
            >
              <Phone className="w-5 h-5" />
            </a>
            
            <Button
              variant="primary"
              size="md"
              icon={Calendar}
              onClick={onOpenBooking}
              className="shadow-sm hover:shadow-brand-500/25"
            >
              Book Appointment
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel-dark text-white border-t border-white/10 px-6 py-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="flex items-center justify-between py-2.5 text-base font-medium text-slate-200 hover:text-white border-b border-white/5"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <Button
                variant="primary"
                size="lg"
                icon={Calendar}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full justify-center"
              >
                Book an Appointment
              </Button>

              <a
                href={`tel:${clinicData.contact.phone.replace(/[^0-9]/g, '')}`}
                className="flex items-center justify-center gap-2 py-3 text-sm font-medium text-slate-300 hover:text-white bg-white/5 rounded-xl"
              >
                <Phone className="w-4 h-4 text-brand-400" />
                <span>Call Clinic: {clinicData.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
