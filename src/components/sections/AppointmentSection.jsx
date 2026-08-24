import React, { useState, useEffect } from 'react';
import { 
  Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, 
  ShieldCheck, AlertCircle, Sparkles, Send, MessageCircle 
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { servicesData } from '../../data/servicesData';
import { doctorsData } from '../../data/doctorsData';
import { clinicData } from '../../data/clinicData';

export const AppointmentSection = ({ preselectedDoctor, preselectedService, onBookingSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    specialty: preselectedService?.id || '',
    doctorId: preselectedDoctor?.id || '',
    preferredDate: '',
    timeSlot: 'Morning (8:30 AM – 12:00 PM)',
    symptoms: '',
    isFirstVisit: 'yes'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedDoctor) {
      setFormData((prev) => ({
        ...prev,
        doctorId: preselectedDoctor.id,
        specialty: preselectedDoctor.department
      }));
    }
  }, [preselectedDoctor]);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        specialty: preselectedService.id
      }));
    }
  }, [preselectedService]);

  // Filter available doctors when specialty is picked
  const availableDoctors = formData.specialty
    ? doctorsData.filter((d) => d.department === formData.specialty)
    : doctorsData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9+()\s-]{7,18}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.specialty) newErrors.specialty = 'Please select a specialty department';
    if (!formData.preferredDate) newErrors.preferredDate = 'Please select your preferred date';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate booking engine latency
    setTimeout(() => {
      setIsSubmitting(false);
      const selectedDoc = doctorsData.find((d) => d.id === formData.doctorId);
      const selectedServ = servicesData.find((s) => s.id === formData.specialty);

      const bookingSummary = {
        ...formData,
        doctorName: selectedDoc ? selectedDoc.name : 'First Available Specialist',
        specialtyName: selectedServ ? selectedServ.name : 'General Outpatient',
        confirmationId: `ARV-${Math.floor(100000 + Math.random() * 900000)}`
      };

      if (onBookingSuccess) {
        onBookingSuccess(bookingSummary);
      }
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Contact Info & Value Props */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              eyebrow="Request Consultation"
              title="Ready to Prioritize"
              titleHighlight="Your Health?"
              description="Schedule a private consultation with our medical faculty. Our concierge will confirm your slot, verify coverage, and prepare your visit."
              align="left"
              className="mb-0"
            />

            {/* Quick Contact Details */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Direct Concierge Line</h4>
                  <a href={`tel:${clinicData.contact.phone.replace(/[^0-9]/g, '')}`} className="text-base font-bold text-navy-900 hover:text-brand-600">
                    {clinicData.contact.phone}
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">Assistance with bookings, referrals, and queries.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">WhatsApp Helpdesk</h4>
                  <span className="text-base font-bold text-emerald-950 block">Instant Chat Response</span>
                  <p className="text-xs text-emerald-700 mt-0.5">Available during all outpatient working hours.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Clinic Schedule</h4>
                  <span className="text-sm font-semibold text-navy-900 block">Mon – Fri: 8:00 AM – 8:00 PM</span>
                  <span className="text-xs text-slate-500 block">Sat: 8:30 AM – 5:00 PM · Sun: 9:00 AM – 2:00 PM</span>
                </div>
              </div>
            </div>

            {/* Privacy note */}
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
              <ShieldCheck className="w-4 h-4 text-brand-600 shrink-0" />
              <span>HIPAA Compliant & Confidential Medical Records Protection.</span>
            </div>
          </div>

          {/* Right Column: Multi-Step Interactive Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl p-6 sm:p-10 bg-white shadow-2xl border border-slate-200/90 relative">
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-navy-900 font-display">
                    Appointment Booking Form
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    Fill in your details below for prioritized physician scheduling.
                  </p>
                </div>
                <Badge variant="sapphire" size="sm">
                  Online Booking Demo
                </Badge>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Full Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="e.g. Alexandra Miller"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-400 focus:ring-red-200 bg-red-50/20'
                          : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-red-400 focus:ring-red-200 bg-red-50/20'
                          : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="alexandra@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-200 bg-red-50/20'
                        : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Specialty and Doctor Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Specialty Department *
                    </label>
                    <select
                      name="specialty"
                      value={formData.specialty}
                      onChange={(e) => {
                        handleChange(e);
                        // Reset doctor if specialty changes
                        setFormData((prev) => ({ ...prev, specialty: e.target.value, doctorId: '' }));
                      }}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-navy-900 bg-white focus:outline-none focus:ring-2 ${
                        errors.specialty
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                      }`}
                    >
                      <option value="">Select Specialty</option>
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    {errors.specialty && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.specialty}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Specific Specialist (Optional)
                    </label>
                    <select
                      name="doctorId"
                      value={formData.doctorId}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy-900 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    >
                      <option value="">First Available Senior Consultant</option>
                      {availableDoctors.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.specialty})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Preferred Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-navy-900 bg-white focus:outline-none focus:ring-2 ${
                        errors.preferredDate
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                      }`}
                    />
                    {errors.preferredDate && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Time Preference
                    </label>
                    <select
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy-900 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    >
                      <option>Morning (8:30 AM – 12:00 PM)</option>
                      <option>Afternoon (12:30 PM – 4:30 PM)</option>
                      <option>Evening (5:00 PM – 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Symptoms / Notes */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Reason for Consultation or Symptoms (Optional)
                  </label>
                  <textarea
                    name="symptoms"
                    rows={2}
                    placeholder="Briefly describe your symptoms or specific goals for this consultation..."
                    value={formData.symptoms}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    icon={isSubmitting ? undefined : Send}
                    className="w-full justify-center shadow-lg shadow-brand-500/25"
                  >
                    {isSubmitting ? 'Processing Your Request...' : 'Request Confirmed Appointment'}
                  </Button>
                </div>

                <div className="text-center text-[11px] text-slate-400">
                  By submitting, you agree to receive appointment confirmation via SMS/Email. No payment required until check-in.
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
