/**
 * Testimonials Component
 * 
 * Displays customer reviews in an infinite horizontal marquee.
 * Features a loop of testimonial cards containing star ratings, text, and customer info.
 */

import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Testimonials: React.FC = () => {
  const { t, getLang } = useLanguage();
  
  return (
    <section className="bg-brand-red text-white py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 text-center mb-12">
         <h2 className="text-3xl md:text-4xl font-bold">{t('testi.title')}</h2>
         <p className="text-white/80 mt-4 max-w-2xl mx-auto">{t('testi.desc')}</p>
      </div>
      
      <div className="relative w-full flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex gap-8 py-4">
          {/* Duplicate items to create seamless loop */}
          {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
            <div 
              key={`${item.id}-${idx}`} 
              className="inline-block w-[350px] md:w-[450px] bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 whitespace-normal"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, starIdx) => (
                  <Star 
                    key={starIdx} 
                    size={16} 
                    className={`${starIdx < item.stars ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-400 text-gray-400'}`} 
                  />
                ))}
              </div>
              <p className="text-lg mb-6 italic leading-relaxed min-h-[100px]">"{getLang(item, 'text')}"</p>
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">
                    {item.name.charAt(0)}
                 </div>
                 <div className="text-left">
                    <div className="font-bold">{item.name}</div>
                    <div className="text-sm text-white/70">{getLang(item, 'role')}</div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;