import React, { useState } from 'react';
import { NavPage, BrandCustomizerState } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Occasions } from './components/Occasions';
import { FleetSection } from './components/FleetSection';
import { BrandingCustomizer } from './components/BrandingCustomizer';
import { JuiceMenuBuilder } from './components/JuiceMenuBuilder';
import { QuoteCalculator } from './components/QuoteCalculator';
import { EventGallery } from './components/EventGallery';
import { Testimonials } from './components/Testimonials';
import { BookingForm } from './components/BookingForm';
import { ServiceAreasModal } from './components/ServiceAreasModal';
import { WhatsAppChatModal } from './components/WhatsAppChatModal';
import { Footer } from './components/Footer';

export function App() {
  const [activePage, setActivePage] = useState<NavPage>('home');
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState<boolean>(false);
  const [isCoverageOpen, setIsCoverageOpen] = useState<boolean>(false);

  // Booking form customization state
  const [guestCount, setGuestCount] = useState<number>(120);
  const [vehicleTitle, setVehicleTitle] = useState<string>('The Grand Kiosk');
  const [selectedBlends, setSelectedBlends] = useState<string[]>([
    'Classic Pure Cane',
    'Citrus Cane Twist',
    'Ginger Spike Vitality'
  ]);
  const [activeBranding, setActiveBranding] = useState<BrandCustomizerState | null>(null);

  const scrollToBooking = () => {
    const elem = document.getElementById('event-booking-form-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActivePage('home');
      setTimeout(() => {
        document.getElementById('event-booking-form-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleSelectUnitForBooking = (title: string) => {
    setVehicleTitle(title);
    scrollToBooking();
  };

  const handleProceedBookingWithQuote = (quoteDetails: any) => {
    setGuestCount(quoteDetails.guests);
    setVehicleTitle(quoteDetails.vehicleTitle);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 flex flex-col selection:bg-[#FFD700] selection:text-[#0D4731]">
      
      {/* Top Header Navigation */}
      <Header
        activePage={activePage}
        onNavigate={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenBooking={scrollToBooking}
        onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
      />

      {/* Main Page Views */}
      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <Hero
              onCheckAvailability={scrollToBooking}
              onExplorePackages={() => {
                setActivePage('fleet');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <HowItWorks onBookNow={scrollToBooking} />

            <Occasions
              onExplorePackages={() => {
                setActivePage('fleet');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectOccasion={(type) => {
                scrollToBooking();
              }}
            />

            <JuiceMenuBuilder
              onSelectedBlendsChange={(blends) => setSelectedBlends(blends)}
              onOpenBooking={scrollToBooking}
            />

            <BrandingCustomizer
              onApplyBrandingToQuote={(branding) => {
                setActiveBranding(branding);
                scrollToBooking();
              }}
            />

            <QuoteCalculator
              onProceedBookingWithQuote={handleProceedBookingWithQuote}
            />

            <EventGallery />

            <Testimonials />

            <BookingForm
              initialGuestCount={guestCount}
              initialVehicle={vehicleTitle}
              initialBlends={selectedBlends}
              onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
            />
          </>
        )}

        {activePage === 'fleet' && (
          <>
            <FleetSection
              onSelectUnitForBooking={handleSelectUnitForBooking}
              onOpenBranding={() => {
                setActivePage('home');
                setTimeout(() => {
                  const elem = document.querySelector('section:has(input[value*="TechCorp"])');
                  elem?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            />

            <BookingForm
              initialGuestCount={guestCount}
              initialVehicle={vehicleTitle}
              initialBlends={selectedBlends}
              onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
            />
          </>
        )}

        {activePage === 'gallery' && (
          <>
            <EventGallery />
            <Testimonials />
            <BookingForm
              initialGuestCount={guestCount}
              initialVehicle={vehicleTitle}
              initialBlends={selectedBlends}
              onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
            />
          </>
        )}

        {activePage === 'service-areas' && (
          <div className="py-12">
            <div className="max-w-4xl mx-auto px-4">
              <button
                onClick={() => setIsCoverageOpen(true)}
                className="w-full bg-[#0D4731] text-[#FFD700] font-black text-lg p-6 rounded-3xl shadow-xl hover:bg-emerald-900 transition-all flex items-center justify-between"
              >
                <span>Click here to launch Interactive ZIP / City Lookup</span>
                <span>Check Coverage →</span>
              </button>
            </div>
            <BookingForm
              initialGuestCount={guestCount}
              initialVehicle={vehicleTitle}
              initialBlends={selectedBlends}
              onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
            />
          </div>
        )}

        {activePage === 'menu-blends' && (
          <>
            <JuiceMenuBuilder
              onSelectedBlendsChange={(blends) => setSelectedBlends(blends)}
              onOpenBooking={scrollToBooking}
            />
            <BookingForm
              initialGuestCount={guestCount}
              initialVehicle={vehicleTitle}
              initialBlends={selectedBlends}
              onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
            />
          </>
        )}

        {activePage === 'calculator' && (
          <>
            <QuoteCalculator
              onProceedBookingWithQuote={handleProceedBookingWithQuote}
            />
            <BookingForm
              initialGuestCount={guestCount}
              initialVehicle={vehicleTitle}
              initialBlends={selectedBlends}
              onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenBooking={scrollToBooking}
        onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
        onOpenCoverage={() => setIsCoverageOpen(true)}
      />

      {/* Modals & Drawers */}
      <ServiceAreasModal
        isOpen={isCoverageOpen}
        onClose={() => setIsCoverageOpen(false)}
        onOpenBooking={scrollToBooking}
      />

      <WhatsAppChatModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        onOpenBooking={scrollToBooking}
      />

    </div>
  );
}

export default App;
