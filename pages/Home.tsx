/**
 * Home Page Component
 * 
 * The main landing page of the application. 
 * It aggregates various sections including:
 * - Hero banner
 * - About Us
 * - Featured Destinations (Top packages)
 * - Gallery Preview
 * - Testimonials
 * - Blog Preview
 * - Call to Action (CTA)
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
  
  // Data Slices for previews
  const featuredPackages = PACKAGES.slice(0, 6);
  const galleryPreview = GALLERY_ITEMS.slice(0, 4);
  const blogPreview = BLOG_POSTS.slice(0, 3);

  return (
    <div className="flex flex-col gap-20 pb-20">
      
      <Hero />

      <About />

      {/* Featured Destinations */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            subtitle={t('feat.popular')} 
            title={t('feat.title')}
            linkTo="/destinations"
            linkText={t('feat.viewAll')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/destinations" className="inline-flex items-center gap-2 text-brand-red font-semibold">
              {t('feat.viewAll')} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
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

      <Testimonials />

      {/* Blog Preview */}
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

      <CTA />

    </div>
  );
};

export default Home;