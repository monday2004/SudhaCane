import React, { useState } from 'react';
import { FLEET_UNITS } from '../data/mockData';
import { Calculator, CheckCircle2, ArrowRight, Printer, Sparkles, DollarSign, Users, Clock } from 'lucide-react';

interface QuoteCalculatorProps {
  onProceedBookingWithQuote: (quoteDetails: any) => void;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({
  onProceedBookingWithQuote,
}) => {
  const [guests, setGuests] = useState<number>(120);
  const [hours, setHours] = useState<number>(3);
  const [vehicleId, setVehicleId] = useState<string>('grand-kiosk');
  const [customSleeves, setCustomSleeves] = useState<boolean>(true);
  const [customWrap, setCustomWrap] = useState<boolean>(false);
  const [extraStaff, setExtraStaff] = useState<boolean>(false);

  // Price calculations
  let ratePerGuest = 5.50;
  if (guests < 60) ratePerGuest = 7.50;
  else if (guests < 150) ratePerGuest = 6.00;
  else if (guests >= 300) ratePerGuest = 4.80;

  let baseVehicleFee = 150;
  if (vehicleId === 'grand-kiosk') baseVehicleFee = 300;
  else if (vehicleId === 'vitality-cart') baseVehicleFee = 200;
  else if (vehicleId === 'sprint-peddler') baseVehicleFee = 180;
  else if (vehicleId === 'corporate-mini') baseVehicleFee = 150;

  const juicingBaseCost = Math.round(guests * ratePerGuest);
  const extraHoursFee = (hours - 2) * 90;
  const sleevesFee = customSleeves ? 75 : 0;
  const wrapFee = customWrap ? 180 : 0;
  const staffFee = extraStaff ? 100 : 0;

  const totalEstimate = juicingBaseCost + baseVehicleFee + Math.max(0, extraHoursFee) + sleevesFee + wrapFee + staffFee;

  const handleProceed = () => {
    const selectedVehicleTitle = FLEET_UNITS.find((u) => u.id === vehicleId)?.title || 'The Grand Kiosk';
    onProceedBookingWithQuote({
      guests,
      hours,
      vehicleTitle: selectedVehicleTitle,
      totalEstimate,
      customSleeves,
      customWrap
    });
  };

  return (
    <section className="py-16 bg-stone-100/90 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4731] text-[#FFD700] text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>INSTANT QUOTE ESTIMATOR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D4731] font-serif tracking-tight">
            Calculate Your Event Cost
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Transparent pricing with zero hidden fees. Customize your event details below for an instant itemized estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Left */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200/90 space-y-6">
            
            {/* Guest Count Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-bold text-stone-900">
                <span className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#0D4731]" />
                  <span>Expected Guest Count</span>
                </span>
                <span className="text-[#0D4731] bg-emerald-50 px-3 py-1 rounded-lg text-base font-black">
                  {guests} Guests
                </span>
              </div>
              <input
                type="range"
                min={25}
                max={600}
                step={5}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-2.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#0D4731]"
              />
              <div className="flex justify-between text-[11px] text-stone-400 font-medium">
                <span>Intimate (25)</span>
                <span>Medium (250)</span>
                <span>Mega Gala (600+)</span>
              </div>
            </div>

            {/* Service Duration */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-bold text-stone-900">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0D4731]" />
                  <span>Live Juicing Service Duration</span>
                </span>
                <span className="text-[#0D4731] bg-emerald-50 px-3 py-1 rounded-lg text-base font-black">
                  {hours} Service Hours
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                step={1}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full h-2.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#0D4731]"
              />
            </div>

            {/* Fleet Unit Choice */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                Select Mobile Fleet Vehicle
              </label>
              <div className="grid grid-cols-2 gap-3">
                {FLEET_UNITS.map((unit) => (
                  <button
                    key={unit.id}
                    onClick={() => setVehicleId(unit.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      vehicleId === unit.id
                        ? 'border-[#0D4731] bg-emerald-50/80 text-[#0D4731] font-bold ring-2 ring-[#0D4731]/20'
                        : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                    }`}
                  >
                    <span className="text-xs font-bold block">{unit.title}</span>
                    <span className="text-[10px] text-stone-500 font-normal">{unit.capacity}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Add-Ons */}
            <div className="space-y-3 pt-2 border-t border-stone-100">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                Optional Custom Branding & Add-Ons
              </label>

              <label className="flex items-center justify-between p-3.5 bg-stone-50 rounded-xl border border-stone-200 cursor-pointer">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={customSleeves}
                    onChange={(e) => setCustomSleeves(e.target.checked)}
                    className="w-4 h-4 text-[#0D4731] rounded focus:ring-[#0D4731]"
                  />
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">Custom Branded Cup Sleeves</span>
                    <span className="text-[10px] text-stone-500">Logo & initials printed on all cups</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-[#0D4731]">+$75</span>
              </label>

              <label className="flex items-center justify-between p-3.5 bg-stone-50 rounded-xl border border-stone-200 cursor-pointer">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={customWrap}
                    onChange={(e) => setCustomWrap(e.target.checked)}
                    className="w-4 h-4 text-[#0D4731] rounded focus:ring-[#0D4731]"
                  />
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">Full Fleet Vinyl Branding Wrap</span>
                    <span className="text-[10px] text-stone-500">Complete corporate logo wrapping</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-[#0D4731]">+$180</span>
              </label>

              <label className="flex items-center justify-between p-3.5 bg-stone-50 rounded-xl border border-stone-200 cursor-pointer">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={extraStaff}
                    onChange={(e) => setExtraStaff(e.target.checked)}
                    className="w-4 h-4 text-[#0D4731] rounded focus:ring-[#0D4731]"
                  />
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">Dedicated VIP Server</span>
                    <span className="text-[10px] text-stone-500">Tray-passed fresh juice service to tables</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-[#0D4731]">+$100</span>
              </label>
            </div>

          </div>

          {/* Itemized Estimate Breakdown Right */}
          <div className="lg:col-span-5 bg-[#0D4731] text-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div className="border-b border-emerald-800/80 pb-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#FFD700] block">
                ESTIMATED EVENT TOTAL
              </span>
              <div className="text-4xl sm:text-5xl font-black font-serif text-[#FFD700] mt-1">
                ${totalEstimate}
              </div>
              <p className="text-xs text-emerald-200 mt-1">
                Approx. ${ (totalEstimate / guests).toFixed(2) } per guest
              </p>
            </div>

            {/* Itemized list */}
            <div className="space-y-3 text-xs text-emerald-100">
              <div className="flex justify-between border-b border-emerald-800/60 pb-2">
                <span>Live Juicing ({guests} guests @ ${ratePerGuest}/ea):</span>
                <span className="font-bold text-white">${juicingBaseCost}</span>
              </div>
              <div className="flex justify-between border-b border-emerald-800/60 pb-2">
                <span>Vehicle Fleet Logistics Fee:</span>
                <span className="font-bold text-white">${baseVehicleFee}</span>
              </div>
              {hours > 2 && (
                <div className="flex justify-between border-b border-emerald-800/60 pb-2">
                  <span>Extended Hours ({hours - 2} hrs @ $90/hr):</span>
                  <span className="font-bold text-white">${extraHoursFee}</span>
                </div>
              )}
              {customSleeves && (
                <div className="flex justify-between border-b border-emerald-800/60 pb-2">
                  <span>Custom Cup Sleeves Print:</span>
                  <span className="font-bold text-white">$75</span>
                </div>
              )}
              {customWrap && (
                <div className="flex justify-between border-b border-emerald-800/60 pb-2">
                  <span>Vinyl Wrap Branding:</span>
                  <span className="font-bold text-white">$180</span>
                </div>
              )}
              {extraStaff && (
                <div className="flex justify-between border-b border-emerald-800/60 pb-2">
                  <span>Dedicated VIP Table Server:</span>
                  <span className="font-bold text-white">$100</span>
                </div>
              )}
            </div>

            <div className="bg-emerald-900/80 p-4 rounded-2xl border border-emerald-700/80 text-xs space-y-1">
              <span className="font-bold text-[#FFD700] block">Included with Every Package:</span>
              <p className="text-emerald-100 text-[11px]">
                Unlimited fresh sugarcane stalks, ice chilling, key lime & mint garnishes, 100% compostable cups, and trained uniform juicers.
              </p>
            </div>

            <button
              onClick={handleProceed}
              className="w-full bg-[#FFD700] hover:bg-[#FACC15] text-[#0D4731] font-extrabold text-sm py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Apply Quote & Lock My Date</span>
              <ArrowRight className="w-5 h-5" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
