/**
 * Hero.tsx - The Hero Banner
 * 
 * This is the first thing users see on the Homepage.
 * It uses a large background image with overlay text to grab attention.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  // Smooth scroll handler for the "About Us" button
  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
      
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80" 
          alt="Hero Background Nature" 
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay Gradient: Makes text readable on top of image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
      </div>
      
      {/* Content Layer (Text & Buttons) */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
          {t('hero.title')} <br />
          <span className="text-brand-red">{t('hero.subtitle')}</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 font-light">
          {t('hero.desc')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Main CTA Button - Links to Destinations Page */}
          <Link 
            to="/destinations" 
            className="bg-brand-red hover:bg-brand-hover text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg hover:shadow-red-900/50 flex items-center justify-center gap-2"
          >
            {t('hero.cta')}
            <ArrowRight size={20} />
          </Link>
          
          {/* Secondary Button - Scrolls down to About Section */}
          <a 
            href="#about" 
            onClick={scrollToAbout}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg text-lg font-semibold transition-all flex items-center justify-center cursor-pointer"
          >
            {t('hero.about')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;