/**
 * Home.tsx - Landing Page
 * 
 * This page aggregates multiple smaller components (Hero, About, Gallery, etc.)
 * to form the main landing page of the website.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PACKAGES, GALLERY_ITEMS, BLOG_POSTS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

// Import Modular Components
import Hero from '../components/Hero';
import About from '../components/About';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import PackageCard from '../components/PackageCard';
import BlogCard from '../components/BlogCard';
import GalleryGrid from '../components/GalleryGrid';
import SectionHeader from '../components/SectionHeader';

const Home: React.FC = () => {
  const { t } = useLanguage();
  
  // Data Slicing: We don't want to show ALL items on the home page.
  // We limit the number of items for a "preview" feel.
  const featuredPackages = PACKAGES.slice(0, 6); // Show top 6 packages
  const galleryPreview = GALLERY_ITEMS.slice(0, 4); // Show top 4 photos
  const blogPreview = BLOG_POSTS.slice(0, 3); // Show top 3 blog posts

  return (
    <div className="flex flex-col gap-20 pb-20">
      
      {/* 1. Hero Banner */}
      <Hero />

      {/* 2. About Section */}
      <About />

      {/* 3. Featured Destinations (Packages) */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            subtitle={t('feat.popular')} 
            title={t('feat.title')}
            linkTo="/destinations"
            linkText={t('feat.viewAll')}
          />

          {/* Grid Layout for Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
          
          {/* Mobile-only "View All" button */}
          <div className="mt-8 text-center md:hidden">
            <Link to="/destinations" className="inline-flex items-center gap-2 text-brand-red font-semibold">
              {t('feat.viewAll')} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Gallery Preview */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
           <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">{t('gallery.title')}</span>
           <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{t('gallery.subtitle')}</h2>
        </div>
        
        <GalleryGrid items={galleryPreview} />
        
        <div className="text-center mt-8">
           <Link to="/gallery" className="inline-block border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              {t('gallery.viewFull')}
           </Link>
        </div>
      </section>

      {/* 5. Testimonials (Marquee) */}
      <Testimonials />

      {/* 6. Blog Preview */}
      <section className="container mx-auto px-4 md:px-6">
        <SectionHeader 
          title={t('blog.latest')}
          linkTo="/blog"
          linkText={t('blog.readMore')}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPreview.map((post) => (
             <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* 7. Call To Action Footer */}
      <CTA />

    </div>
  );
};

export default Home;