import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { CheckCircle2, Calendar, Clock, MapPin, Phone, MessageCircle, Download, Check } from 'lucide-react';
import { clinicData } from '../../data/clinicData';

export const BookingConfirmationModal = ({ booking, isOpen, onClose }) => {
  if (!booking) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title=""
      subtitle=""
      maxWidth="max-w-xl"
    >
      <div className="text-center py-2">
        {/* Animated Checkmark Circle */}
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 animate-bounce">
          <Check className="w-8 h-8 stroke-[3]" />
        </div>

        <Badge variant="emerald" size="md" className="mb-2">
          Request Received Successfully
        </Badge>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 font-display">
          We've Scheduled Your Consultation
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-md mx-auto">
          Thank you, <strong className="text-navy-900 font-bold">{booking.fullName}</strong>. Our medical concierge is reserving your slot and preparing your arrival.
        </p>

        {/* Confirmation Summary Card */}
        <div className="mt-6 p-5 rounded-2xl bg-slate-50 border border-slate-200/90 text-left space-y-3.5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
                Confirmation ID
              </span>
              <span className="text-sm font-extrabold text-brand-600 font-mono">
                {booking.confirmationId}
              </span>
            </div>
            <Badge variant="sapphire" size="sm">
              Priority Outpatient
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block">Specialist</span>
              <span className="font-bold text-navy-900">{booking.doctorName}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Department</span>
              <span className="font-bold text-navy-900">{booking.specialtyName}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Preferred Date</span>
              <span className="font-bold text-navy-900">{booking.preferredDate}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Window</span>
              <span className="font-bold text-navy-900">{booking.timeSlot}</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="flex items-center gap-1.5 font-medium text-navy-900">
              <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
              <span>{clinicData.contact.address}, {clinicData.contact.cityStateZip}</span>
            </div>
            <div className="text-[11px] text-slate-500">
              * Complimentary valet parking is available at Main Entrance Gate 2.
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={onClose}
            className="w-full justify-center"
          >
            Done & Return to Site
          </Button>

          <a
            href={`https://wa.me/${clinicData.contact.whatsapp.replace(/[^0-9]/g, '').length === 10 ? `91${clinicData.contact.whatsapp.replace(/[^0-9]/g, '')}` : clinicData.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello Lumora Health & Wellness Clinic, I just booked appointment ${booking.confirmationId}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Notify Concierge via WhatsApp</span>
          </a>
        </div>

      </div>
    </Modal>
  );
};
