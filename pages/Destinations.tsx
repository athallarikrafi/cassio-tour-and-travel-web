
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Search, ArrowRight } from 'lucide-react';
import { PACKAGES } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Destinations: React.FC = () => {
  const { t, getLang } = useLanguage();

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t('dest.title')}</h1>
          {/* Body Text -> Cassiopeia Tour */}
          <p className="text-gray-600 text-lg">{t('dest.desc')}</p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <Link 
              key={pkg.id} 
              to={`/destinations/${pkg.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full block"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={getLang(pkg, 'title')} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-brand-red text-white px-3 py-1 rounded-md text-sm font-bold">
                  {pkg.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="block mb-2">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-brand-red transition-colors">{getLang(pkg, 'title')}</h3>
                </div>
                
                <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{getLang(pkg, 'duration')}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                  {getLang(pkg, 'shortDescription')}
                </p>

                <div className="pt-4 border-t border-gray-100">
                  {/* Maintain layout size even if empty */}
                  <p className="text-xs text-gray-500 mb-1">{pkg.price ? t('feat.startsFrom') : <span className="invisible">Starts from</span>}</p>
                  <div className="flex items-center justify-between mb-4">
                    <p className={`text-2xl font-bold ${pkg.price ? 'text-brand-red' : 'text-transparent select-none'}`}>{pkg.price || "Placeholder"}</p>
                  </div>
                  <div 
                    className="w-full text-center bg-brand-red group-hover:bg-brand-hover text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    {t('feat.viewDetails')}
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {PACKAGES.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-white inline-block p-6 rounded-full mb-4 shadow-sm">
              <Search size={48} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t('dest.notFound')}</h3>
          </div>
        )}

      </div>
    </div>
  );
};

export default Destinations;
