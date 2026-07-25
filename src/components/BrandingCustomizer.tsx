import React, { useState } from 'react';
import { BrandCustomizerState } from '../types';
import { Sparkles, CheckCircle2, Layers, Type, Palette, Coffee, Download, ArrowRight } from 'lucide-react';

interface BrandingCustomizerProps {
  onApplyBrandingToQuote: (branding: BrandCustomizerState) => void;
}

export const BrandingCustomizer: React.FC<BrandingCustomizerProps> = ({ onApplyBrandingToQuote }) => {
  const [branding, setBranding] = useState<BrandCustomizerState>({
    brandName: 'TechCorp Summit 2026',
    slogan: 'Cold-Pressed Energy for Innovators',
    cupColor: '#0D4731',
    logoStyle: 'minimal',
    menuBlend1: 'TechCorp Spark Refresher',
    menuBlend2: 'Algorithm Lime Twist',
    wrapStyle: 'full-wrap'
  });

  const [applied, setApplied] = useState(false);

  const colors = [
    { name: 'Forest Green', hex: '#0D4731' },
    { name: 'Gold Luxe', hex: '#D97706' },
    { name: 'Ocean Navy', hex: '#1E3A8A' },
    { name: 'Sunset Crimson', hex: '#991B1B' },
    { name: 'Minimal Charcoal', hex: '#1C1917' }
  ];

  const handleApply = () => {
    setApplied(true);
    onApplyBrandingToQuote(branding);
    setTimeout(() => setApplied(false), 3000);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-stone-100 to-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching Screenshot 3 */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-[#0D4731] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE BRAND CUSTOMIZER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D4731] font-serif tracking-tight">
            Your Brand, Our Vitality.
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Transform our fleet into a powerful touchpoint for your corporate identity or wedding theme. See a live preview below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Controls Panel Left */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200/90 space-y-6">
            <h3 className="text-xl font-bold font-serif text-stone-900 border-b border-stone-100 pb-3 flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#0D4731]" />
              <span>Customize Event Branding</span>
            </h3>

            {/* Brand / Event Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-700 block uppercase tracking-wider">
                Company / Event Name
              </label>
              <input
                type="text"
                value={branding.brandName}
                onChange={(e) => setBranding({ ...branding, brandName: e.target.value })}
                placeholder="e.g. TechCorp or Priya & Rahul"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
              />
            </div>

            {/* Event Tagline */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-700 block uppercase tracking-wider">
                Event Tagline / Subtitle
              </label>
              <input
                type="text"
                value={branding.slogan}
                onChange={(e) => setBranding({ ...branding, slogan: e.target.value })}
                placeholder="e.g. Fresh Vitality For All Guests"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
              />
            </div>

            {/* Color Palette Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-700 block uppercase tracking-wider">
                Branded Cup Sleeve Accent Color
              </label>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setBranding({ ...branding, cupColor: c.hex })}
                    className={`w-9 h-9 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                      branding.cupColor === c.hex ? 'scale-110 border-stone-900 shadow-md ring-2 ring-stone-400' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {branding.cupColor === c.hex && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Menu Blend Names */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700 block">
                  Custom Blend Name 1
                </label>
                <input
                  type="text"
                  value={branding.menuBlend1}
                  onChange={(e) => setBranding({ ...branding, menuBlend1: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700 block">
                  Custom Blend Name 2
                </label>
                <input
                  type="text"
                  value={branding.menuBlend2}
                  onChange={(e) => setBranding({ ...branding, menuBlend2: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs font-medium"
                />
              </div>
            </div>

            {/* Submit Action */}
            <button
              onClick={handleApply}
              className="w-full bg-[#0D4731] hover:bg-emerald-900 text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {applied ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#FFD700]" />
                  <span>Branding Saved To Event Quote!</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-[#FFD700]" />
                  <span>Attach Branding Specs to My Event Quote</span>
                </>
              )}
            </button>

          </div>

          {/* Live Preview Panel Right */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-stone-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative border-2 border-stone-800 overflow-hidden space-y-6">
              
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <span className="text-xs font-bold tracking-widest text-[#FFD700] uppercase">
                  LIVE 3D MOCKUP PREVIEW
                </span>
                <span className="bg-emerald-900/80 text-emerald-300 text-[10px] px-2.5 py-0.5 rounded-full font-extrabold uppercase">
                  High Impact
                </span>
              </div>

              {/* Cup Sleeve Mockup Visualization */}
              <div className="bg-gradient-to-br from-stone-800 to-stone-900 rounded-2xl p-6 border border-stone-700 flex flex-col items-center justify-center text-center space-y-4">
                
                <div className="text-xs text-stone-400 uppercase tracking-widest font-semibold">
                  Custom Biodegradable Sugarcane Cup Sleeve
                </div>

                {/* Cup Graphic */}
                <div className="relative w-36 h-48 bg-stone-100 rounded-b-3xl rounded-t-lg shadow-2xl overflow-hidden border-2 border-stone-300 flex flex-col justify-between p-2">
                  
                  {/* Chilled liquid top */}
                  <div className="w-full h-8 bg-amber-200/90 rounded-t-md flex items-center justify-center text-[9px] text-amber-900 font-black">
                    FRESH ICED CANE
                  </div>

                  {/* Custom Cup Sleeve Band */}
                  <div
                    className="w-full py-3 px-2 text-white shadow-lg transition-colors duration-300 flex flex-col items-center justify-center"
                    style={{ backgroundColor: branding.cupColor }}
                  >
                    <div className="text-[11px] font-black tracking-tight leading-none uppercase text-center font-serif">
                      {branding.brandName || 'YOUR BRAND HERE'}
                    </div>
                    <div className="text-[8px] opacity-80 mt-0.5 font-medium">
                      {branding.slogan || 'Fresh Cold-Pressed'}
                    </div>
                  </div>

                  {/* Cup Bottom */}
                  <div className="text-[8px] text-stone-400 text-center font-mono pb-1">
                    100% Compostable
                  </div>
                </div>

                <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 pt-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>100% Custom Printed Sleeve Included in Package</span>
                </div>
              </div>

              {/* Custom Menu Board Mockup */}
              <div className="bg-stone-800/90 rounded-2xl p-4 border border-stone-700 space-y-2">
                <div className="text-xs font-bold text-stone-300 flex items-center gap-2">
                  <Type className="w-4 h-4 text-[#FFD700]" />
                  <span>Live Menu Board Naming Preview:</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-700">
                    <span className="text-[#FFD700] font-bold block">{branding.menuBlend1}</span>
                    <span className="text-[10px] text-stone-400">Key Lime + Mint + Sugarcane</span>
                  </div>
                  <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-700">
                    <span className="text-[#FFD700] font-bold block">{branding.menuBlend2}</span>
                    <span className="text-[10px] text-stone-400">Organic Ginger + Himalayan Salt</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
