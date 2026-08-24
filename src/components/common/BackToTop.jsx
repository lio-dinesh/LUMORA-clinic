import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastState = false;

    const handleScroll = () => {
      const isPastThreshold = window.scrollY > 400;
      if (isPastThreshold !== lastState) {
        lastState = isPastThreshold;
        setVisible(isPastThreshold);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 left-6 z-40 p-3 rounded-full glass-card hover:bg-white text-navy-900 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 group cursor-pointer will-change-transform"
    >
      <ArrowUp className="w-5 h-5 text-navy-900 group-hover:-translate-y-0.5 transition-transform" />
    </button>
  );
};

export default BackToTop;
