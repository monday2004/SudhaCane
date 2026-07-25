import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const active = TESTIMONIALS[currentIndex];

  return (
    <section className="py-16 bg-stone-100 border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonial Card matching Screenshot 2 */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-stone-200 relative overflow-hidden space-y-6">
          
          {/* Accent Gold top border line */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#FFD700]" />

          {/* Large Quote Mark */}
          <div className="text-stone-300">
            <Quote className="w-12 h-12 text-[#FFD700] opacity-80" />
          </div>

          {/* Quote Text */}
          <blockquote className="text-xl sm:text-2xl font-semibold font-serif text-stone-900 leading-relaxed italic">
            "{active.quote}"
          </blockquote>

          {/* Star Rating */}
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(active.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Author Details & Carousel Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-stone-100">
            <div className="flex items-center gap-4">
              <img
                src={active.avatar}
                alt={active.author}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border-2 border-emerald-600 shadow-sm"
              />
              <div>
                <h4 className="text-base font-bold text-stone-900">{active.author}</h4>
                <p className="text-xs text-stone-500">{active.role}, {active.company}</p>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full border border-stone-300 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full border border-stone-300 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
