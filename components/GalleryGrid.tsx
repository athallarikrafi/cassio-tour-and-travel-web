/**
 * GalleryGrid.tsx - Responsive Image Grid
 * 
 * Used on Home Page (small preview) and Gallery Page (full grid).
 * It features a hover effect where text overlays appear on top of the image.
 */

import React from 'react';
import { MapPin } from 'lucide-react';
import { GalleryItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface GalleryGridProps {
  items: GalleryItem[];
}

const GalleryGrid: React.FC<GalleryGridProps> = ({ items }) => {
  const { getLang } = useLanguage();

  return (
    // Dynamic Grid Layout:
    // Mobile: 1 col, Tablet: 2 cols, Desktop: 3 or 4 cols depending on item count.
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${items.length <= 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-4 md:gap-6`}>
      {items.map((item) => (
        <div key={item.id} className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer shadow-md hover:shadow-xl transition-all">
          
          <img 
            src={item.image} 
            alt={getLang(item, 'caption')} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* 
            Overlay Container
            Default: opacity-0 (invisible)
            Hover: opacity-100 (visible)
            Background: Gradient for text readability
          */}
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
  );
};

export default GalleryGrid;