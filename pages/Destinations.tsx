/**
 * Destinations.tsx - All Packages Page
 * 
 * Displays the full catalog of travel packages.
 * Unlike Home.tsx which only shows 6, this page maps through ALL items in PACKAGES.
 */

import React from 'react';
import { Search } from 'lucide-react';
import { PACKAGES } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import PackageCard from '../components/PackageCard';

const Destinations: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t('dest.title')}</h1>
          <p className="text-gray-600 text-lg">{t('dest.desc')}</p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {/* Empty State: Shown only if PACKAGES array is empty */}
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