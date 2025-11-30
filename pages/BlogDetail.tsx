/**
 * Blog Detail Page Component
 * 
 * Renders the full content of a selected blog post.
 * Features:
 * - Header with author and date metadata.
 * - Featured image.
 * - Full text content.
 * - Social sharing section.
 */

import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, getLang } = useLanguage();
  
  const post = BLOG_POSTS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">{t('blogDetail.notFound')}</h2>
        <Link to="/blog" className="text-brand-red hover:underline">{t('blogDetail.back')}</Link>
      </div>
    );
  }

  return (
    <div className="py-12 bg-white min-h-screen">
      <article className="container mx-auto px-4 md:px-6 max-w-4xl">
        <button 
          onClick={() => navigate(-1)} 
          className="group flex items-center gap-3 bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-full font-semibold transition-all mb-8"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
          <span className="text-base">{t('blogDetail.back')}</span>
        </button>

        <div className="mb-8">
          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4 inline-block">
            {t('blogDetail.guide')}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">{getLang(post, 'title')}</h1>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 border-b border-gray-100 pb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                <User size={16} />
              </div>
              <span className="font-medium text-gray-900">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{getLang(post, 'date')}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">
          <img src={post.image} alt={getLang(post, 'title')} className="w-full h-auto object-cover max-h-[500px]" />
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p className="font-bold text-xl text-gray-900 mb-6">{getLang(post, 'summary')}</p>
          
          <p className="mb-6">{getLang(post, 'content')}</p>
          
          <div className="bg-brand-red/5 border-l-4 border-brand-red p-6 my-8 rounded-r-lg">
             <p className="italic text-gray-800 font-medium">"Travel is the only thing you buy that makes you richer."</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
           <div className="flex justify-between items-center">
              <p className="font-bold text-gray-900">{t('blogDetail.share')}</p>
              <button className="flex items-center gap-2 text-gray-500 hover:text-brand-red">
                <Share2 size={20} /> <span className="hidden sm:inline">{t('blogDetail.shareBtn')}</span>
              </button>
           </div>
        </div>
      </article>
    </div>
  );
};

export default BlogDetail;