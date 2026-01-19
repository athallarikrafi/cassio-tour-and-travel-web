/**
 * Blog.tsx - All Articles Page
 * 
 * Displays a grid of all available blog posts.
 */

import React from 'react';
import { BLOG_POSTS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import BlogCard from '../components/BlogCard';

const Blog: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="py-12 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t('blogPage.title')}</h1>
          <p className="text-gray-600 text-lg">{t('blogPage.desc')}</p>
        </div>

        {/* Responsive Grid for Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;