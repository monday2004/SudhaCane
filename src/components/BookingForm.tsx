import React, { useState } from 'react';
import { BookingFormData } from '../types';
import { Phone, MessageSquare, CheckCircle2, Calendar, MapPin, Users, Send, ArrowRight, ShieldCheck } from 'lucide-react';

interface BookingFormProps {
  initialGuestCount?: number;
  initialVehicle?: string;
  initialBlends?: string[];
  initialCostEstimate?: number;
  onOpenWhatsApp: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialGuestCount = 100,
  initialVehicle = 'The Grand Kiosk',
  initialBlends = ['Classic Pure Cane', 'Citrus Cane Twist'],
  initialCostEstimate,
  onOpenWhatsApp,
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    date: '',
    location: '',
    eventType: 'Wedding',
    guestCount: initialGuestCount,
    notes: '',
    selectedBlends: initialBlends,
    fleetPreference: initialVehicle,
    customBrandingRequested: false
  });

  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.date) {
      setErrorMsg('Please enter your Name, Phone/WhatsApp number, and Event Date.');
      return;
    }

    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setConfirmation(data);
      } else {
        setErrorMsg(data.error || 'Failed to submit booking request.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again or contact us via WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="event-booking-form-section" className="py-12 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-column layout matching Screenshot 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Event Booking Form Card matching Screenshot 1 */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-stone-200/90 space-y-6">
            
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D4731] font-serif tracking-tight">
                Event Booking Form
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                Fill out your details below to lock in your live juicing fleet date.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700 block">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
                  />
                </div>

                {/* Phone / WhatsApp */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700 block">Phone/WhatsApp</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Event Date */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700 block">Event Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
                  />
                </div>

                {/* Location */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700 block">Location</label>
                  <input
                    type="text"
                    placeholder="City or Venue Name"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Event Type dropdown matching Screenshot 1 */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700 block">Event Type</label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
                  >
                    <option value="Wedding">Wedding Reception / Sangeet</option>
                    <option value="Corporate">Corporate Summit / Office Day</option>
                    <option value="Birthday">Birthday / Family Party</option>
                    <option value="Festival">Festival / Public Activation</option>
                    <option value="Other">Private Celebration</option>
                  </select>
                </div>

                {/* Guest Count */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700 block">Guest Count</label>
                  <input
                    type="number"
                    placeholder="Expected number of guests"
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
                  />
                </div>
              </div>

              {/* Notes matching Screenshot 1 */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-700 block">Notes</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about any specific juice blends or service requirements..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4731]"
                />
              </div>

              {/* Submit Button matching Screenshot 1 */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0D4731] hover:bg-emerald-900 text-white font-extrabold text-sm py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span>Holding Date & Generating Confirmation...</span>
                  ) : (
                    <>
                      <span>Request Booking</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

          {/* Right Column: Direct Connect & Service Areas Cards matching Screenshot 1 */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Connect Card */}
            <div className="bg-stone-100 rounded-3xl p-6 border border-stone-200/90 space-y-4">
              <h3 className="text-lg font-bold font-serif text-[#0D4731]">
                Direct Connect
              </h3>

              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0D4731] flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-500 uppercase font-bold block">Call Us</span>
                    <a href="tel:+12344266239" className="text-sm font-extrabold text-stone-900 hover:text-[#0D4731]">
                      +1 (234) GANNA-EX
                    </a>
                  </div>
                </div>

                <div
                  onClick={onOpenWhatsApp}
                  className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs cursor-pointer hover:border-emerald-500 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-500 uppercase font-bold block">WhatsApp Support</span>
                    <span className="text-sm font-extrabold text-emerald-700 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Fast Reply Active
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas Card matching Screenshot 1 */}
            <div className="bg-[#0D4731] text-white rounded-3xl p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-bold font-serif text-white">
                Service Areas
              </h3>

              <div className="space-y-2 text-xs font-semibold text-emerald-100">
                {[
                  'Metro Downtown',
                  'Coastal Districts',
                  'Tech Corridors',
                  'Suburban Estates',
                  'Regional Events (200+ guests)'
                ].map((area, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Confirmation Modal */}
      {confirmation && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-stone-200 space-y-6 text-center">
            
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#0D4731] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>

            <div>
              <span className="text-xs font-black uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                ID: {confirmation.bookingId}
              </span>
              <h3 className="text-2xl font-bold font-serif text-stone-900 mt-2">
                Event Date Held!
              </h3>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                {confirmation.message}
              </p>
            </div>

            <div className="bg-stone-50 rounded-2xl p-4 text-left text-xs text-stone-700 space-y-2 border border-stone-200">
              <div className="flex justify-between border-b border-stone-200 pb-1.5">
                <span className="text-stone-500 font-medium">Estimated Total:</span>
                <span className="font-extrabold text-[#0D4731] text-sm">${confirmation.estimatedCost}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-1.5">
                <span className="text-stone-500 font-medium">Reserved Date:</span>
                <span className="font-bold text-stone-900">{confirmation.details.date}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-1.5">
                <span className="text-stone-500 font-medium">Venue Location:</span>
                <span className="font-bold text-stone-900">{confirmation.details.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500 font-medium">Status:</span>
                <span className="font-bold text-emerald-700">{confirmation.status}</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={onOpenWhatsApp}
                className="w-full bg-[#0D4731] text-[#FFD700] font-extrabold text-sm py-3.5 rounded-xl shadow hover:bg-emerald-900 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm Instantly via WhatsApp</span>
              </button>

              <button
                onClick={() => setConfirmation(null)}
                className="w-full bg-stone-100 text-stone-700 font-bold text-xs py-2.5 rounded-xl hover:bg-stone-200 transition-colors cursor-pointer"
              >
                Close & Return to Page
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
