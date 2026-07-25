import React from 'react';
import { Calendar, ShieldCheck, Truck, Sparkles, Award, Droplets, CheckCircle } from 'lucide-react';
import { heroImg } from '../data/mockData';

interface HeroProps {
  onCheckAvailability: () => void;
  onExplorePackages: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCheckAvailability, onExplorePackages }) => {
  const pillars = [
    { icon: Droplets, title: '100% Fresh', desc: 'Crushed raw on-site' },
    { icon: ShieldCheck, title: 'Hygienic Process', desc: 'Food-grade stainless units' },
    { icon: Truck, title: 'Multiple Vehicles', desc: '4 versatile fleet setups' },
    { icon: Sparkles, title: 'Custom Branding', desc: 'Custom wraps & cup sleeves' },
    { icon: Award, title: 'Reliable Service', desc: 'Zero hassle, full team' },
  ];

  return (
    <section className="relative bg-stone-50 overflow-hidden pt-6 pb-12 lg:pt-10 lg:pb-16 border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Card Container */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl bg-stone-900 border border-stone-800 text-white min-h-[520px] lg:min-h-[580px] flex items-center">
          
          {/* Background Image with Gradient Overlay */}
          <img
            src={heroImg}
            alt="Fresh Sugarcane Juice Made Live At Your Event"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-85 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent lg:w-3/4" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

          {/* Hero Text Content */}
          <div className="relative z-10 max-w-2xl px-6 py-12 sm:px-12 sm:py-16 space-y-6">
            
            {/* Live Experience Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD700] text-[#0D4731] text-xs font-black uppercase tracking-wider shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#0D4731] animate-ping" />
              <span>LIVE EXPERIENCE</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-white leading-tight tracking-tight drop-shadow-md">
              Fresh Sugarcane Juice, Made Live At Your Event
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-stone-200 font-normal leading-relaxed drop-shadow">
              Bring the artisanal craft of cold-pressed cane juice to your celebration. Pure, raw, and revitalizing -- served straight from our premium mobile fleet.
            </p>

            {/* Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                id="hero-check-availability-btn"
                onClick={onCheckAvailability}
                className="flex items-center gap-2 bg-[#FFD700] hover:bg-[#FACC15] text-[#0D4731] font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all transform active:scale-95 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Check Availability</span>
              </button>

              <button
                id="hero-view-packages-btn"
                onClick={onExplorePackages}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full border border-white/30 backdrop-blur-md transition-all cursor-pointer"
              >
                <span>View Packages</span>
              </button>
            </div>

            {/* Trust badge */}
            <div className="pt-2 flex items-center gap-4 text-xs text-stone-300 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> 100% Raw & Organic
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Fully Permitted & Insured
              </span>
            </div>
          </div>
        </div>

        {/* Value Pillars Bar matching Screenshot 2 */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#0D4731] flex items-center justify-center mb-3 group-hover:bg-[#0D4731] group-hover:text-[#FFD700] transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">{p.title}</h3>
                <p className="text-xs text-stone-500 mt-0.5">{p.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
