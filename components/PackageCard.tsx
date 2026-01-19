/**
 * PackageCard.tsx - Travel Package Summary Card
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { TravelPackage } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface PackageCardProps {
  pkg: TravelPackage;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg }) => {
  const { t, getLang } = useLanguage();

  return (
    <Link 
      to={`/destinations/${pkg.id}`}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col block h-full"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={getLang(pkg, 'title')} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-gray-900">
          {pkg.category}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-red transition-colors">
          {getLang(pkg, 'title')}
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Calendar size={16} />
            <span>{getLang(pkg, 'duration')}</span>
          </div>
        </div>
        
        <p className="text-gray-600 mb-6 line-clamp-3 flex-grow text-sm md:text-base">
          {getLang(pkg, 'shortDescription')}
        </p>
        
        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-gray-100">
          <div 
            className="w-full text-center bg-brand-red group-hover:bg-brand-hover text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            {t('feat.viewDetails')}
            <ArrowRight size={18} />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PackageCard;