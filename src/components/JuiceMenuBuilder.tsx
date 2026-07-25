import React, { useState } from 'react';
import { JUICE_BLENDS } from '../data/mockData';
import { JuiceBlend } from '../types';
import { Sparkles, Check, Plus, Droplets, Flame, FlameKindling, Info, GlassWater, Heart } from 'lucide-react';

interface JuiceMenuBuilderProps {
  onSelectedBlendsChange: (selectedBlends: string[]) => void;
  onOpenBooking: () => void;
}

export const JuiceMenuBuilder: React.FC<JuiceMenuBuilderProps> = ({
  onSelectedBlendsChange,
  onOpenBooking,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'classic-pure',
    'citrus-twist',
    'ginger-spike'
  ]);

  const [activeBlendDetail, setActiveBlendDetail] = useState<JuiceBlend | null>(JUICE_BLENDS[1]);

  const toggleSelect = (id: string, name: string) => {
    let updated: string[];
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 1) return; // Keep at least one
      updated = selectedIds.filter((i) => i !== id);
    } else {
      updated = [...selectedIds, id];
    }
    setSelectedIds(updated);

    const selectedNames = JUICE_BLENDS.filter((b) => updated.includes(b.id)).map((b) => b.name);
    onSelectedBlendsChange(selectedNames);
  };

  return (
    <section className="py-16 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-[#0D4731] text-xs font-bold uppercase tracking-wider">
            <GlassWater className="w-3.5 h-3.5 text-emerald-700" />
            <span>COLD-PRESSED BLEND MENU</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D4731] font-serif tracking-tight">
            Artisanal Sugarcane Blends
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Select the signature cold-pressed recipes you want served live at your event.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Blend Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {JUICE_BLENDS.map((blend) => {
              const isSelected = selectedIds.includes(blend.id);
              return (
                <div
                  key={blend.id}
                  onClick={() => setActiveBlendDetail(blend)}
                  className={`bg-stone-50 rounded-3xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#0D4731] bg-emerald-50/60 shadow-md ring-2 ring-[#0D4731]/20'
                      : 'border-stone-200 hover:border-emerald-300 hover:bg-stone-100'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        {blend.isPopular && (
                          <span className="text-[10px] font-black uppercase tracking-wider bg-[#FFD700] text-[#0D4731] px-2 py-0.5 rounded-full mb-1 inline-block">
                            POPULAR
                          </span>
                        )}
                        <h3 className="text-xl font-bold font-serif text-stone-900">
                          {blend.name}
                        </h3>
                        <p className="text-xs font-medium text-emerald-800">
                          {blend.tagline}
                        </p>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSelect(blend.id, blend.name);
                        }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-[#0D4731] text-[#FFD700]'
                            : 'bg-stone-200 text-stone-600 hover:bg-stone-300'
                        }`}
                      >
                        {isSelected ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      </button>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                      {blend.description}
                    </p>

                    {/* Flavor meters */}
                    <div className="mt-4 pt-3 border-t border-stone-200/80 grid grid-cols-2 gap-2 text-[11px] text-stone-600">
                      <div>
                        <span className="font-semibold block text-stone-500">Sweetness</span>
                        <div className="flex gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <div
                              key={s}
                              className={`h-1.5 flex-1 rounded-full ${
                                s <= blend.sweetnessLevel ? 'bg-amber-500' : 'bg-stone-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-semibold block text-stone-500">Zest / Citrus</span>
                        <div className="flex gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((c) => (
                            <div
                              key={c}
                              className={`h-1.5 flex-1 rounded-full ${
                                c <= blend.citrusLevel ? 'bg-lime-500' : 'bg-stone-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Selected Event Menu Sidebar */}
          <div className="lg:col-span-4 bg-[#0D4731] text-white rounded-3xl p-6 sm:p-8 shadow-xl sticky top-24 space-y-6">
            
            <div className="flex items-center justify-between border-b border-emerald-800/80 pb-4">
              <h3 className="text-xl font-bold font-serif text-white">
                Your Event Menu
              </h3>
              <span className="bg-[#FFD700] text-[#0D4731] text-xs font-black px-2.5 py-1 rounded-full">
                {selectedIds.length} Selected
              </span>
            </div>

            <p className="text-xs text-emerald-100/90 leading-relaxed">
              These recipes will be crushed and prepared live by our juicing crew during your service hours.
            </p>

            <div className="space-y-2.5">
              {selectedIds.map((id) => {
                const b = JUICE_BLENDS.find((blend) => blend.id === id);
                if (!b) return null;
                return (
                  <div
                    key={id}
                    className="bg-emerald-900/60 border border-emerald-700/80 rounded-xl p-3 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-white block">{b.name}</span>
                      <span className="text-[10px] text-emerald-200">{b.ingredients.join(' • ')}</span>
                    </div>

                    <button
                      onClick={() => toggleSelect(b.id, b.name)}
                      className="text-emerald-300 hover:text-white text-xs font-bold ml-2 p-1"
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-emerald-800/80">
              <button
                onClick={onOpenBooking}
                className="w-full bg-[#FFD700] hover:bg-[#FACC15] text-[#0D4731] font-extrabold text-sm py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
              >
                Include Selected Blends in Booking
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
