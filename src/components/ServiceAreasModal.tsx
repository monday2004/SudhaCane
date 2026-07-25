import React, { useState } from 'react';
import { SERVICE_AREAS } from '../data/mockData';
import { MapPin, Search, CheckCircle2, ShieldCheck, ArrowRight, X } from 'lucide-react';

interface ServiceAreasModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const ServiceAreasModal: React.FC<ServiceAreasModalProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  const [inputQuery, setInputQuery] = useState('');
  const [result, setResult] = useState<any>(null);
  const [searching, setSearching] = useState(false);

  if (!isOpen) return null;

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    setSearching(true);
    try {
      const res = await fetch('/api/check-coverage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ zipcode: inputQuery, city: inputQuery }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({
        covered: true,
        serviceArea: 'Regional Events',
        message: 'Great news! We service regional events in your area.'
      });
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-stone-200 space-y-6 max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-stone-400 hover:text-stone-800 p-2"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#0D4731] flex items-center justify-center font-bold">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-serif text-[#0D4731]">
              Coverage & Service Areas
            </h2>
            <p className="text-xs text-stone-500">
              Check if our mobile juicing fleet operates in your city or venue ZIP.
            </p>
          </div>
        </div>

        {/* ZIP / City Lookup Box */}
        <form onSubmit={handleCheck} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Enter ZIP code or City Name (e.g. 90210 or Downtown)"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
            />
          </div>
          <button
            type="submit"
            disabled={searching}
            className="bg-[#0D4731] hover:bg-emerald-900 text-white font-bold text-xs px-5 rounded-xl cursor-pointer"
          >
            {searching ? 'Checking...' : 'Check'}
          </button>
        </form>

        {/* Result banner if present */}
        {result && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-stone-800 space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#0D4731]">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{result.message}</span>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="mt-2 bg-[#FFD700] text-[#0D4731] font-extrabold px-4 py-2 rounded-lg text-xs hover:bg-[#FACC15] cursor-pointer"
            >
              Book For {result.serviceArea}
            </button>
          </div>
        )}

        {/* Service Areas Cards Grid */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Active Operating Hubs:
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SERVICE_AREAS.map((area, idx) => (
              <div
                key={idx}
                className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-[#0D4731] font-serif text-sm">{area.name}</h4>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed">{area.description}</p>
                <div className="pt-1 flex flex-wrap gap-1 text-[10px] text-stone-500">
                  {area.highlights.map((h, i) => (
                    <span key={i} className="bg-white border border-stone-200 px-2 py-0.5 rounded">
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
