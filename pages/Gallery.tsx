/**
 * Gallery.tsx - Full Gallery Page
 * 
 * Simple wrapper page that fetches all items from constants
 * and displays them using the reusable GalleryGrid component.
 */

import React from 'react';
import { GALLERY_ITEMS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import GalleryGrid from '../components/GalleryGrid';

const Gallery: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="py-12 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t('gal.pageTitle')}</h1>
          <p className="text-gray-600 text-lg">{t('gal.pageDesc')}</p>
        </div>

        {/* Use the reusable component we built in components/GalleryGrid.tsx */}
        <GalleryGrid items={GALLERY_ITEMS} />
      </div>
    </div>
  );
};

export default Gallery;