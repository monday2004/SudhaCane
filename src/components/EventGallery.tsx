import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { Image, X, MapPin, Users, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';

export const EventGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Events' },
    { id: 'weddings', label: 'Weddings' },
    { id: 'corporate', label: 'Corporate' },
    { id: 'festivals', label: 'Festivals' },
    { id: 'live-juicing', label: 'Live Extraction' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section className="py-16 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header matching Screenshot 2 */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D4731] font-serif tracking-tight">
            Our Event Gallery
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Memorable moments from across the city.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#0D4731] text-[#FFD700] shadow-md'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photo Grid matching Screenshot 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative rounded-3xl overflow-hidden bg-stone-100 h-72 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#FFD700] bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm inline-block">
                  {item.category}
                </span>
                <h3 className="text-base font-bold font-serif leading-tight">
                  {item.title}
                </h3>
                <div className="flex items-center gap-3 text-[11px] text-stone-300">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-400" />
                    {item.location}
                  </span>
                  {item.guestCount && (
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-emerald-400" />
                      {item.guestCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="relative max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-800 text-white">
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 text-stone-400 hover:text-white z-20 p-2 bg-black/50 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 items-center">
              <div className="md:col-span-8 bg-black h-80 sm:h-96">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-4 p-6 space-y-4">
                <span className="text-xs font-bold text-[#FFD700] uppercase tracking-wider">
                  {lightboxItem.category}
                </span>
                <h3 className="text-2xl font-bold font-serif leading-tight">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {lightboxItem.caption}
                </p>

                <div className="pt-2 text-xs text-stone-400 space-y-1">
                  <div>📍 Location: {lightboxItem.location}</div>
                  {lightboxItem.guestCount && <div>👥 Attendance: {lightboxItem.guestCount}</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
