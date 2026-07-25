import React, { useState } from 'react';
import { FLEET_UNITS } from '../data/mockData';
import { FleetUnit } from '../types';
import { Users, Zap, Clock, Shield, ArrowRight, CheckCircle2, ChevronRight, Calculator, Sparkles, X } from 'lucide-react';

interface FleetSectionProps {
  onSelectUnitForBooking: (unitTitle: string) => void;
  onOpenBranding: () => void;
}

export const FleetSection: React.FC<FleetSectionProps> = ({
  onSelectUnitForBooking,
  onOpenBranding,
}) => {
  const [selectedSpecUnit, setSelectedSpecUnit] = useState<FleetUnit | null>(null);
  const [guestCountFilter, setGuestCountFilter] = useState<number>(150);

  // Auto recommend fleet based on guest count
  const recommendedUnitId =
    guestCountFilter < 80
      ? 'corporate-mini'
      : guestCountFilter <= 150
      ? 'vitality-cart'
      : guestCountFilter <= 220
      ? 'sprint-peddler'
      : 'grand-kiosk';

  return (
    <div className="bg-stone-50 min-h-screen pb-16">
      
      {/* Fleet Hero Header matching Screenshot 3 */}
      <section className="bg-stone-900 text-white py-16 lg:py-20 relative overflow-hidden border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/80 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-700/50">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
                <span>PREMIUM FLEET</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-black font-serif tracking-tight leading-tight">
                Artisan Vitality <br />
                <span className="text-[#FFD700]">on Wheels.</span>
              </h1>

              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-normal">
                From intimate garden parties to massive corporate activations, our fleet brings the live theatre of cold-pressed sugarcane extraction directly to your guests.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  id="fleet-explore-packages-btn"
                  onClick={() => {
                    const elem = document.getElementById('fleet-collection-grid');
                    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-[#0D4731] hover:bg-emerald-800 text-white font-bold text-sm px-6 py-3 rounded-xl shadow transition-all cursor-pointer"
                >
                  Explore Collection
                </button>

                <button
                  id="fleet-custom-branding-btn"
                  onClick={onOpenBranding}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm px-6 py-3 rounded-xl backdrop-blur-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#FFD700]" />
                  <span>Custom Branding</span>
                </button>
              </div>
            </div>

            {/* Right Hero Fleet Image */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-stone-700/80 bg-stone-800">
                <img
                  src={FLEET_UNITS[0].image}
                  alt="Ganna Express Fleet"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Fleet Matching Assistant / Guest Count Slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-stone-200/90 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-[#0D4731] flex items-center justify-center font-bold">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 font-serif">Interactive Fleet Matcher</h3>
              <p className="text-xs text-stone-500">Slide guest count to find the ideal juicing unit</p>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md px-2">
            <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
              <span>20 Guests</span>
              <span className="text-[#0D4731] bg-emerald-50 px-2 py-0.5 rounded text-sm font-black">
                {guestCountFilter} Guests
              </span>
              <span>500+ Guests</span>
            </div>
            <input
              type="range"
              min={20}
              max={500}
              step={10}
              value={guestCountFilter}
              onChange={(e) => setGuestCountFilter(Number(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#0D4731]"
            />
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 text-center">
            <span className="text-[10px] uppercase tracking-wider text-emerald-800 font-bold block">Best Match</span>
            <span className="text-sm font-extrabold text-[#0D4731]">
              {FLEET_UNITS.find((u) => u.id === recommendedUnitId)?.title}
            </span>
          </div>
        </div>
      </section>

      {/* Collection Grid Section matching Screenshot 3 */}
      <section id="fleet-collection-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-[#0D4731] font-serif tracking-tight">
            The Collection
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Four distinct ways to bring cold-pressed freshness to your celebration.
          </p>
        </div>

        {/* 4 Units Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FLEET_UNITS.map((unit) => {
            const isRecommended = unit.id === recommendedUnitId;
            return (
              <div
                key={unit.id}
                className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 shadow-sm hover:shadow-xl ${
                  isRecommended ? 'border-[#0D4731] ring-2 ring-[#0D4731]/20' : 'border-stone-200'
                }`}
              >
                {/* Image & Badge */}
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img
                    src={unit.image}
                    alt={unit.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  
                  {isRecommended && (
                    <div className="absolute top-4 left-4 bg-[#FFD700] text-[#0D4731] text-xs font-black px-3 py-1 rounded-full shadow-md">
                      MATCHED FOR YOUR EVENT
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full font-semibold border border-white/20">
                      👥 {unit.capacity}
                    </span>
                    <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full font-semibold border border-white/20">
                      ⚡ {unit.setupTime}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                        {unit.badge}
                      </span>
                      <h3 className="text-2xl font-bold text-stone-900 font-serif mt-2">
                        {unit.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-stone-600 leading-relaxed">
                    {unit.description}
                  </p>

                  <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100 space-y-2 text-xs">
                    <span className="font-bold text-stone-800 block">Unit Highlights:</span>
                    <div className="grid grid-cols-2 gap-2 text-stone-600">
                      {unit.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onSelectUnitForBooking(unit.title)}
                      className="flex-1 bg-[#0D4731] hover:bg-emerald-900 text-white font-bold text-sm py-3 rounded-xl shadow transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Book {unit.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setSelectedSpecUnit(unit)}
                      className="bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs px-4 py-3 rounded-xl transition-all cursor-pointer"
                    >
                      View Specs
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* Tech Spec Modal */}
      {selectedSpecUnit && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative border border-stone-200 space-y-5">
            <button
              onClick={() => setSelectedSpecUnit(null)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 p-2"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0D4731] flex items-center justify-center font-bold">
                ⚡
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif text-stone-900">
                  {selectedSpecUnit.title} Specifications
                </h3>
                <p className="text-xs text-stone-500">{selectedSpecUnit.capacity}</p>
              </div>
            </div>

            <div className="space-y-3 bg-stone-50 p-4 rounded-2xl text-xs text-stone-700">
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="font-semibold text-stone-500">Footprint Dimensions:</span>
                <span className="font-bold text-stone-900">{selectedSpecUnit.specs.dimensions}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="font-semibold text-stone-500">Power Requirement:</span>
                <span className="font-bold text-stone-900">{selectedSpecUnit.specs.power}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="font-semibold text-stone-500">Juicing Capacity Rate:</span>
                <span className="font-bold text-stone-900">{selectedSpecUnit.specs.throughput}</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="font-semibold text-stone-500">Extraction Method:</span>
                <span className="font-bold text-stone-900">{selectedSpecUnit.specs.extractionType}</span>
              </div>
            </div>

            <p className="text-xs text-stone-500 italic">
              * Includes full sanitary stainless steel drip collection, power extension cables, and waste stalk bins.
            </p>

            <div className="pt-2">
              <button
                onClick={() => {
                  const title = selectedSpecUnit.title;
                  setSelectedSpecUnit(null);
                  onSelectUnitForBooking(title);
                }}
                className="w-full bg-[#FFD700] text-[#0D4731] font-extrabold text-sm py-3.5 rounded-xl shadow hover:bg-[#FACC15] transition-all"
              >
                Request Booking with {selectedSpecUnit.title}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
