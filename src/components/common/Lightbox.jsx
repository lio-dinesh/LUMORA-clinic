import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';
import { Badge } from './Badge';

export const Lightbox = ({
  isOpen,
  onClose,
  item
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/85 backdrop-blur-md"
          />

          {/* Lightbox content container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-white/20"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-navy-900/70 text-white hover:bg-navy-900 transition-colors backdrop-blur-md cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Banner */}
            <div className="relative h-72 sm:h-96 md:h-[420px] w-full bg-slate-900">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-black/20" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <Badge variant="cyan" size="sm" className="mb-2">
                  {item.category}
                </Badge>
                <h3 className="text-2xl sm:text-3xl font-bold font-display">{item.name}</h3>
              </div>
            </div>

            {/* Details */}
            <div className="p-6 sm:p-8 bg-white">
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                {item.description}
              </p>

              {item.features && (
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-3">
                    Zone Capabilities & Standards
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {item.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-navy-900 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
