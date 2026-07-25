import React, { useState } from 'react';
import { CalendarCheck, Truck, GlassWater, ArrowRight, CheckCircle2 } from 'lucide-react';
import { juicingImg, fleetImg, heroImg } from '../data/mockData';

interface HowItWorksProps {
  onBookNow: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onBookNow }) => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      num: 1,
      title: 'Book Your Date',
      subtitle: 'Secure your spot online or via WhatsApp. We handle the logistics and scheduling.',
      detail: 'Specify your event date, estimated guest count, and location. Our booking algorithm holds your date immediately while our team confirms power and setup logistics.',
      icon: CalendarCheck,
      image: heroImg,
      actionText: 'Reserve Your Date'
    },
    {
      num: 2,
      title: 'Vehicle Arrives',
      subtitle: 'Our branded fleet arrives at your venue fully equipped and ready to serve.',
      detail: 'Our uniformed juicing crew arrives 30-45 minutes prior to guest service. We carry our own chilled sugarcane inventory, ice, eco-friendly cups, and sanitary prep tables.',
      icon: Truck,
      image: fleetImg,
      actionText: 'View Fleet Options'
    },
    {
      num: 3,
      title: 'Fresh Juice Served',
      subtitle: 'Watch as we press fresh sugarcane live for your guests to enjoy.',
      detail: 'Raw sugarcane stalks are crushed live right in front of your attendees, infused with lemon, lime, ginger, or mint upon request. A memorable live theatre experience!',
      icon: GlassWater,
      image: juicingImg,
      actionText: 'Custom Menu Options'
    }
  ];

  return (
    <section id="how-it-works-section" className="py-16 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D4731] font-serif tracking-tight">
            How It Works
          </h2>
          <p className="text-stone-600 text-base sm:text-lg mt-3">
            Three simple steps to bring artisanal juice to your doorstep.
          </p>
        </div>

        {/* 3 Steps Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            const isSelected = activeStep === step.num;
            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(step.num)}
                className={`cursor-pointer rounded-3xl p-6 transition-all duration-300 border ${
                  isSelected
                    ? 'bg-emerald-50/80 border-[#0D4731] shadow-lg ring-2 ring-[#0D4731]/20 transform -translate-y-1'
                    : 'bg-stone-50/60 border-stone-200 hover:border-emerald-300 hover:bg-stone-50'
                }`}
              >
                {/* Image Card Thumbnail */}
                <div className="relative h-48 rounded-2xl overflow-hidden mb-5 shadow-sm">
                  <img
                    src={step.image}
                    alt={step.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#0D4731] text-[#FFD700] font-black text-sm flex items-center justify-center shadow-md">
                    {step.num}
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-white border border-stone-200 text-[#0D4731]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 font-serif">
                    {step.title}
                  </h3>
                </div>

                <p className="text-sm text-stone-600 font-normal leading-relaxed">
                  {step.subtitle}
                </p>

                {/* Expanded Detail Box */}
                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-emerald-200/80 text-xs text-stone-700 bg-white p-3 rounded-xl space-y-2 animate-in fade-in duration-200">
                    <p className="font-medium">{step.detail}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookNow();
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D4731] hover:underline pt-1 cursor-pointer"
                    >
                      <span>{step.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
