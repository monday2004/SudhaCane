import React, { useState } from 'react';
import { ArrowRight, Sparkles, Heart, Building2, Cake, Users } from 'lucide-react';
import { heroImg, juicingImg, fleetImg, miniImg } from '../data/mockData';

interface OccasionsProps {
  onExplorePackages: () => void;
  onSelectOccasion: (type: string) => void;
}

export const Occasions: React.FC<OccasionsProps> = ({ onExplorePackages, onSelectOccasion }) => {
  const occasions = [
    {
      id: 'weddings',
      title: 'Weddings',
      tagline: 'Traditional Luxury & Fresh Hospitality',
      description: 'Premium serving stations that add a touch of traditional luxury and live entertainment to your special day.',
      image: heroImg,
      icon: Heart,
      popularVehicles: ['The Grand Kiosk', 'Vitality Cart'],
      blends: ['Citrus Cane Twist', 'Classic Pure Cane']
    },
    {
      id: 'corporate',
      title: 'Corporate',
      tagline: 'Team Wellness & Custom Brand Wraps',
      description: 'Revitalize your team with healthy, cold-pressed energy during retreats, wellness days, and office parties.',
      image: miniImg,
      icon: Building2,
      popularVehicles: ['Corporate Mini', 'Sprint Peddler'],
      blends: ['Ginger Spike Vitality', 'Aloe Cane Hydrator']
    },
    {
      id: 'birthdays',
      title: 'Birthdays',
      tagline: 'Fun, Healthy & All-Ages Crowd Pleaser',
      description: 'A fun and healthy alternative to soda that guests of all ages will absolutely love watching live.',
      image: juicingImg,
      icon: Cake,
      popularVehicles: ['Vitality Cart', 'Sprint Peddler'],
      blends: ['Tropical Passion Cane', 'Classic Pure Cane']
    },
    {
      id: 'festivals',
      title: 'Festivals',
      tagline: 'High Volume & Rapid Extraction',
      description: 'High-volume service capabilities to keep large crowds refreshed throughout the event without long lines.',
      image: fleetImg,
      icon: Users,
      popularVehicles: ['The Grand Kiosk', 'Sprint Peddler'],
      blends: ['Spiced Pepper Cooler', 'Citrus Cane Twist']
    }
  ];

  return (
    <section className="py-16 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D4731] font-serif tracking-tight">
              Tailored For Your Occasion
            </h2>
            <p className="text-stone-600 text-base sm:text-lg mt-2 max-w-xl">
              From intimate gatherings to massive festivals, our mobile setup fits perfectly into any environment.
            </p>
          </div>

          <button
            id="explore-packages-top-btn"
            onClick={onExplorePackages}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0D4731] hover:text-emerald-700 transition-colors group cursor-pointer"
          >
            <span>Explore Packages</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {occasions.map((occ) => {
            const Icon = occ.icon;
            return (
              <div
                key={occ.id}
                onClick={() => onSelectOccasion(occ.title)}
                className="group bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <img
                      src={occ.image}
                      alt={occ.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white flex items-center gap-2 font-bold text-lg font-serif">
                      <div className="p-1.5 rounded-lg bg-[#FFD700] text-[#0D4731]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span>{occ.title}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-1">
                      {occ.tagline}
                    </p>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {occ.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-stone-100 mt-2">
                  <div className="flex items-center justify-between text-xs text-stone-500 font-medium pt-3">
                    <span>Popular vehicle:</span>
                    <span className="font-bold text-[#0D4731]">{occ.popularVehicles[0]}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
