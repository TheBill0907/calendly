import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import TimelineDeck from './components/TimelineDeck/TimelineDeck';
import Scheduling from './components/Scheduling/Scheduling';
import Features from './components/Features/Features';
import Testimonials from './components/Testimonials/Testimonials';
import Integrations from './components/Integrations/Integrations';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import BookingModal from './components/BookingModal/BookingModal';
import AuthModal from './components/AuthModal/AuthModal';

export default function App() {
  const [bookingModal, setBookingModal] = useState({ open: false, options: null });
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login', provider: null });

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigateSection = (selector) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenBooking = (options = null) => {
    setBookingModal({ open: true, options });
  };

  const handleOpenAuth = (mode = 'login', provider = null) => {
    setAuthModal({ open: true, mode, provider });
  };

  return (
    <div className="app-shell">
      <Header
        onOpenAuth={handleOpenAuth}
        onNavigateSection={handleNavigateSection}
        onOpenBooking={handleOpenBooking}
      />

      <main>
        <Hero
          onOpenAuth={handleOpenAuth}
          onOpenBooking={handleOpenBooking}
          onNavigateSection={handleNavigateSection}
        />
        <TimelineDeck onOpenBooking={handleOpenBooking} />
        <Scheduling onOpenBooking={handleOpenBooking} />
        <Features onOpenBooking={handleOpenBooking} />
        <Testimonials />
        <Integrations onOpenBooking={handleOpenBooking} />
        <CTA onOpenBooking={handleOpenBooking} />
      </main>

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenAuth={handleOpenAuth}
        onOpenBooking={handleOpenBooking}
      />

      {/* Floating Intercom-style Chat Button matching live Calendly */}
      <button
        type="button"
        aria-label="Open chat"
        onClick={() => handleOpenAuth('chat')}
        style={{
          position: 'fixed',
          right: '24px',
          bottom: '24px',
          zIndex: 90,
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          border: 'none',
          backgroundColor: '#071a31',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 10px 28px rgba(7, 26, 49, 0.28)',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 6.5C4 5.1 5.1 4 6.5 4H17.5C18.9 4 20 5.1 20 6.5V14.5C20 15.9 18.9 17 17.5 17H9L4 21V6.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M8 10.5H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      <BookingModal
        key={bookingModal.open ? JSON.stringify(bookingModal.options) : 'closed'}
        isOpen={bookingModal.open}
        initialOptions={bookingModal.options}
        onClose={() => setBookingModal({ open: false, options: null })}
      />

      <AuthModal
        modalState={authModal}
        onClose={() => setAuthModal({ open: false, mode: 'login', provider: null })}
        onSwitchMode={(mode) => setAuthModal((prev) => ({ ...prev, mode }))}
        onOpenBooking={handleOpenBooking}
      />
    </div>
  );
}
