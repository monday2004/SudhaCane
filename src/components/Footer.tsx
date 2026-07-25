import React, { useState } from 'react';
import { NavPage } from '../types';
import { Mail, Phone, MapPin, MessageSquare, CheckCircle2, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
  onOpenCoverage: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenWhatsApp,
  onOpenCoverage,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0D4731] flex items-center justify-center text-white font-black text-xl border border-emerald-500/30">
                GE
              </div>
              <span className="text-2xl font-black font-serif text-white tracking-tight">
                Ganna Express
              </span>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              Artisanal cold-pressed sugarcane juice catering & mobile fleet. Bringing 100% natural vitality, live extraction, and bespoke event experiences to weddings, corporate summits, and celebrations.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={onOpenWhatsApp}
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-900 text-emerald-400 flex items-center justify-center transition-colors"
                title="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              <a
                href="#instagram"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-900 text-emerald-400 flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-900 text-emerald-400 flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition-colors">
                  Our Process
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('fleet')} className="hover:text-emerald-400 transition-colors">
                  The Fleet Collection
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-emerald-400 transition-colors">
                  Event Photo Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu-blends')} className="hover:text-emerald-400 transition-colors">
                  Signature Juice Menu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-emerald-400 transition-colors">
                  Instant Cost Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Service Hubs */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              Service Areas
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onOpenCoverage} className="hover:text-emerald-400 transition-colors">
                  Metro Downtown
                </button>
              </li>
              <li>
                <button onClick={onOpenCoverage} className="hover:text-emerald-400 transition-colors">
                  Coastal Districts
                </button>
              </li>
              <li>
                <button onClick={onOpenCoverage} className="hover:text-emerald-400 transition-colors">
                  Tech Corridors
                </button>
              </li>
              <li>
                <button onClick={onOpenCoverage} className="hover:text-emerald-400 transition-colors">
                  Suburban Estates
                </button>
              </li>
              <li>
                <button onClick={onOpenCoverage} className="hover:text-emerald-400 font-bold text-[#FFD700]">
                  ZIP Code Lookup →
                </button>
              </li>
            </ul>
          </div>

          {/* Vitality Club Newsletter */}
          <div className="lg:col-span-4 space-y-3 bg-stone-800/80 p-5 rounded-2xl border border-stone-700/80">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#FFD700]">
              Join the Vitality Club
            </h4>
            <p className="text-xs text-stone-400">
              Get exclusive event catering discounts, seasonal juice recipe releases, and event planning guides.
            </p>

            {subscribed ? (
              <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>You're subscribed! Welcome to the Vitality Club.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 pt-1">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-stone-900 border border-stone-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="bg-[#FFD700] hover:bg-[#FACC15] text-[#0D4731] font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <div>
            © {new Date().getFullYear()} Ganna Express Inc. All rights reserved. Cold-pressed live juicing.
          </div>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-stone-300">Terms of Service</a>
            <a href="#permits" className="hover:text-stone-300">Food Safety & Permits</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
