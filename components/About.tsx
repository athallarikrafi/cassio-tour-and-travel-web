/**
 * About.tsx - About Section
 * 
 * Displays company information using a 2-column grid layout:
 * Left: Image with a "Trusted" floating badge.
 * Right: Text description and feature list.
 */

import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    // 'id="about"' is used by the Hero button to scroll to this section
    <section id="about" className="container mx-auto px-4 md:px-6 scroll-mt-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Image */}
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" 
            alt="Happy Customer in Turkey" 
            className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
          />
          {/* Floating 'Trusted' Badge */}
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
            <div className="flex items-center gap-2 mb-2">
              {/* Rendering 5 stars manually */}
              <Star className="fill-brand-red text-brand-red" size={24} />
              <Star className="fill-brand-red text-brand-red" size={24} />
              <Star className="fill-brand-red text-brand-red" size={24} />
              <Star className="fill-brand-red text-brand-red" size={24} />
              <Star className="fill-brand-red text-brand-red" size={24} />
            </div>
            <p className="text-gray-800 font-bold">{t('about.trusted')}</p>
          </div>
        </div>

        {/* Right Column: Content */}
        <div>
          <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">{t('about.why')}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            {t('about.title')}
          </h2>
          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
            {t('about.desc')}
          </p>
          
          {/* List of Selling Points */}
          <ul className="space-y-4 mb-8">
            {[
              t('about.point1'),
              t('about.point2'),
              t('about.point3'),
              t('about.point4')
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <CheckCircle2 className="text-brand-red flex-shrink-0" size={20} />
                <span className="text-gray-700 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;