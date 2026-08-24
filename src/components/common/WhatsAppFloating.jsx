import React from 'react';
import { MessageCircle } from 'lucide-react';
import { clinicData } from '../../data/clinicData';

export const WhatsAppFloating = () => {
  let whatsappNumber = clinicData.contact.whatsapp.replace(/[^0-9]/g, '');
  if (whatsappNumber.length === 10) {
    whatsappNumber = `91${whatsappNumber}`;
  }
  const message = encodeURIComponent("Hello Lumora Health & Wellness Clinic Concierge, I would like to enquire about an appointment.");
  const url = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Clinic Concierge"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-emerald-600/30 hover:scale-105 transition-all duration-300 group"
    >
      <div className="relative flex items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
        <MessageCircle className="w-5 h-5 fill-white/20" />
      </div>
      <span className="text-sm font-semibold hidden md:inline-block pr-1">
        WhatsApp Desk
      </span>
    </a>
  );
};
