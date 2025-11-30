
import React from 'react';
import { GALLERY_ITEMS } from '../constants';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Gallery: React.FC = () => {
  const { t, getLang } = useLanguage();

  return (
    <div className="py-12 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t('gal.pageTitle')}</h1>
          <p className="text-gray-600 text-lg">{t('gal.pageDesc')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer shadow-md hover:shadow-xl transition-all">
              <img 
                src={item.image} 
                alt={getLang(item, 'caption')} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium text-lg mb-1">{getLang(item, 'caption')}</p>
                  <div className="flex items-center gap-1 text-brand-red font-bold text-sm">
                    <MapPin size={14} />
                    <span>{getLang(item, 'location')}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
