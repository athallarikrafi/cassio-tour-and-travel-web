
/**
 * BlogDetail.tsx - Single Article Page
 * 
 * Fetches a specific blog post based on the URL ID and displays
 * the full content formatted as an article.
 */

import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const BlogDetail: React.FC = () => {
  /**
   * =========================================================================
   * EXPLANATION: "Get ID from URL"
   * =========================================================================
   * You asked: "What URL? I don't see one."
   * 
   * The "URL" is the address bar in your web browser (e.g., Chrome).
   * 
   * 1. In 'App.tsx', we created a rule: path="/blog/:id"
   *    The colon ":" tells React that this part is a VARIABLE, not just text.
   * 
   * 2. When a user clicks a card on the Blog page, the browser address changes to:
   *    .../blog/tips-umroh-pertama
   *    
   * 3. The `useParams()` function below acts like a scanner. 
   *    It looks at the browser address bar, finds the text in the ":id" position
   *    (which is "tips-umroh-pertama"), and saves it into the `id` variable below.
   * 
   * So, we aren't writing the URL here. We are *reading* it from the browser.
   * =========================================================================
   */
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();
  const { t, getLang } = useLanguage();
  
  // Now that we have the ID (e.g., "tips-umroh-pertama"), 
  // we look through our "database" (BLOG_POSTS array) to find the matching article.
  const post = BLOG_POSTS.find(p => p.id === id);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Handle Invalid ID
  // If the user types a random URL like ".../blog/blablabla", 'post' will be undefined.
  // We show an error message instead of crashing.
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
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="group flex items-center gap-3 bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-full font-semibold transition-all mb-8"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
          <span className="text-base">{t('blogDetail.back')}</span>
        </button>

        {/* Header Section */}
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

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">
          <img src={post.image} alt={getLang(post, 'title')} className="w-full h-auto object-cover max-h-[500px]" />
        </div>

        {/* Article Body */}
        {/* 'prose' class comes from Tailwind Typography (if installed), otherwise basic styling applies */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p className="font-bold text-xl text-gray-900 mb-6">{getLang(post, 'summary')}</p>
          
          <p className="mb-6">{getLang(post, 'content')}</p>
          
          <div className="bg-brand-red/5 border-l-4 border-brand-red p-6 my-8 rounded-r-lg">
             <p className="italic text-gray-800 font-medium">"Travel is the only thing you buy that makes you richer."</p>
          </div>
        </div>

        {/* Share Section Footer */}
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
