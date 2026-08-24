import React, { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { WhatsAppFloating } from './components/common/WhatsAppFloating';
import { BackToTop } from './components/common/BackToTop';

// Section components
import { Hero } from './components/sections/Hero';
import { TrustStats } from './components/sections/TrustStats';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { DoctorsSection } from './components/sections/DoctorsSection';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { FacilitiesGallery } from './components/sections/FacilitiesGallery';
import { AppointmentSteps } from './components/sections/AppointmentSteps';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FAQSection } from './components/sections/FAQSection';
import { AppointmentSection } from './components/sections/AppointmentSection';
import { ContactAndMap } from './components/sections/ContactAndMap';

// Modals
import { DoctorModal } from './components/modals/DoctorModal';
import { ServiceModal } from './components/modals/ServiceModal';
import { Lightbox } from './components/common/Lightbox';
import { BookingConfirmationModal } from './components/modals/BookingConfirmationModal';

// Dedicated Sub-Views
import { AboutView } from './components/views/AboutView';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'about'
  
  // Modals state
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [lightboxFacility, setLightboxFacility] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Preselection for appointment section
  const [preselectedDoctor, setPreselectedDoctor] = useState(null);
  const [preselectedService, setPreselectedService] = useState(null);

  // Scroll to booking form
  const scrollToBooking = (doctor = null, service = null) => {
    if (doctor) setPreselectedDoctor(doctor);
    if (service) setPreselectedService(service);

    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSpecialists = () => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById('specialists');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('specialists');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-navy-900 font-sans selection:bg-brand-500 selection:text-white">
      {/* Sticky Glass Navbar */}
      <Navbar
        currentView={currentView}
        onViewChange={setCurrentView}
        onOpenBooking={() => scrollToBooking()}
      />

      {/* Main Content Render */}
      <main className="flex-1">
        {currentView === 'home' ? (
          <>
            {/* 1. Hero Section */}
            <Hero
              onOpenBooking={() => scrollToBooking()}
              onExploreSpecialists={scrollToSpecialists}
            />

            {/* 2. Trust Indicators & Statistics */}
            <TrustStats />

            {/* 3. About Section */}
            <AboutSection
              onLearnMore={() => setCurrentView('about')}
              onOpenBooking={() => scrollToBooking()}
            />

            {/* 4. Clinical Services */}
            <ServicesSection
              onSelectService={(serv) => setSelectedService(serv)}
              onBookService={(serv) => scrollToBooking(null, serv)}
            />

            {/* 5. Medical Specialists */}
            <DoctorsSection
              onSelectDoctor={(doc) => setSelectedDoctor(doc)}
              onBookDoctor={(doc) => scrollToBooking(doc, null)}
            />

            {/* 6. Why Choose Us */}
            <WhyChooseUs
              onOpenBooking={() => scrollToBooking()}
            />

            {/* 7. Facilities Gallery */}
            <FacilitiesGallery
              onOpenLightbox={(facility) => setLightboxFacility(facility)}
            />

            {/* 8. How Consultations Work */}
            <AppointmentSteps
              onOpenBooking={() => scrollToBooking()}
            />

            {/* 9. Patient Testimonials */}
            <TestimonialsSection />

            {/* 10. FAQ Accordion */}
            <FAQSection />

            {/* 11. High-Conversion Appointment Engine */}
            <AppointmentSection
              preselectedDoctor={preselectedDoctor}
              preselectedService={preselectedService}
              onBookingSuccess={(summary) => setConfirmedBooking(summary)}
            />

            {/* 12. Contact & Location Maps */}
            <ContactAndMap />
          </>
        ) : currentView === 'about' ? (
          <AboutView
            onBack={() => setCurrentView('home')}
            onOpenBooking={() => scrollToBooking()}
          />
        ) : null}
      </main>

      {/* Editorial Footer */}
      <Footer onOpenBooking={() => scrollToBooking()} />

      {/* Floating Helpers */}
      <WhatsAppFloating />
      <BackToTop />

      {/* Dynamic Modals */}
      {/* 1. Doctor Profile Modal */}
      <DoctorModal
        doctor={selectedDoctor}
        isOpen={!!selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        onBookDoctor={(doc) => scrollToBooking(doc, null)}
      />

      {/* 2. Service Details Modal */}
      <ServiceModal
        service={selectedService}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serv) => scrollToBooking(null, serv)}
        onSelectDoctor={(doc) => {
          setSelectedService(null);
          setSelectedDoctor(doc);
        }}
      />

      {/* 3. Facility Lightbox */}
      <Lightbox
        item={lightboxFacility}
        isOpen={!!lightboxFacility}
        onClose={() => setLightboxFacility(null)}
      />

      {/* 4. Booking Confirmation Modal */}
      <BookingConfirmationModal
        booking={confirmedBooking}
        isOpen={!!confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
      />
    </div>
  );
}
