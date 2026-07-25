import React, { useState } from 'react';
import { NavPage } from '../types';
import { Phone, MessageSquare, Menu, X, CheckCircle2, Sparkles, Calendar } from 'lucide-react';

interface HeaderProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  onOpenBooking,
  onOpenWhatsApp,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: NavPage }[] = [
    { label: 'Our Process', page: 'home' },
    { label: 'The Fleet', page: 'fleet' },
    { label: 'Event Gallery', page: 'gallery' },
    { label: 'Service Areas', page: 'service-areas' },
    { label: 'Juice Blends', page: 'menu-blends' },
    { label: 'Instant Quote', page: 'calculator' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button
            id="header-logo-btn"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#0D4731] flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              GE
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-[#0D4731] block leading-none font-serif">
                Ganna Express
              </span>
              <span className="text-[10px] uppercase tracking-widest text-emerald-700 font-semibold mt-0.5 block">
                Cold-Pressed Vitality
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                id={`nav-item-${item.page}`}
                onClick={() => {
                  onNavigate(item.page);
                  if (item.page === 'home') {
                    // Scroll to process if needed
                    const elem = document.getElementById('how-it-works-section');
                    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                  activePage === item.page
                    ? 'text-[#0D4731] border-b-2 border-[#0D4731] pb-1'
                    : 'text-stone-600 hover:text-[#0D4731]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              id="header-whatsapp-btn"
              onClick={onOpenWhatsApp}
              className="flex items-center gap-2 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 px-3.5 py-2.5 rounded-full transition-all"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
            </button>

            <button
              id="header-check-availability-btn"
              onClick={onOpenBooking}
              className="flex items-center gap-2 bg-[#FFD700] hover:bg-[#FACC15] text-[#0D4731] text-sm font-bold px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all transform active:scale-95 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Check Availability</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-check-avail-btn"
              onClick={onOpenBooking}
              className="bg-[#FFD700] text-[#0D4731] text-xs font-bold px-3 py-1.5 rounded-full"
            >
              Book Now
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-6 space-y-3 shadow-lg animate-in slide-in-from-top duration-200">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => {
                onNavigate(item.page);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-semibold ${
                activePage === item.page
                  ? 'bg-emerald-50 text-[#0D4731]'
                  : 'text-stone-700 hover:bg-stone-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenWhatsApp();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-stone-100 text-stone-800 py-3 rounded-xl font-semibold text-sm"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Direct Support</span>
            </button>
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#FFD700] text-[#0D4731] py-3 rounded-xl font-bold text-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Check Availability & Book</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
