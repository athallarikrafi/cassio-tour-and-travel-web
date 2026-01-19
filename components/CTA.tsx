/**
 * CTA.tsx - Call To Action Component
 * 
 * A final prompt displayed at the bottom of pages.
 * It uses a background image with a dark overlay to ensure text readability.
 * Clicking the button opens WhatsApp.
 */

import React from 'react';
import { Phone } from 'lucide-react';
import { CONTACT_WA } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const CTA: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section className="container mx-auto px-4 md:px-6 mb-10">
      <div className="bg-gray-900 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
        
        {/* Background Image Layer */}
        <div className="absolute inset-0 opacity-40">
           <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80" alt="Tropical destination" className="w-full h-full object-cover" />
        </div>
        
        {/* Dark Overlay for contrast */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content Layer */}
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t('cta.title')}</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">{t('cta.desc')}</p>
          
          <button 
            onClick={() => window.open(`https://wa.me/${CONTACT_WA}`, '_blank')}
            className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-bold transition-colors inline-flex items-center gap-2"
          >
            <Phone size={20} />
            {t('cta.btn')}
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;