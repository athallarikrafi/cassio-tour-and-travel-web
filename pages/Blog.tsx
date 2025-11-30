
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { Calendar, User } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Blog: React.FC = () => {
  const { t, getLang } = useLanguage();

  return (
    <div className="py-12 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t('blogPage.title')}</h1>
          <p className="text-gray-600 text-lg">{t('blogPage.desc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border border-gray-100">
              <Link to={`/blog/${post.id}`} className="h-56 overflow-hidden block">
                <img 
                  src={post.image} 
                  alt={getLang(post, 'title')} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{getLang(post, 'date')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{post.author}</span>
                  </div>
                </div>
                <Link to={`/blog/${post.id}`} className="block mb-3">
                   <h2 className="text-xl font-bold text-gray-900 hover:text-brand-red transition-colors line-clamp-2">{getLang(post, 'title')}</h2>
                </Link>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">{getLang(post, 'summary')}</p>
                <Link to={`/blog/${post.id}`} className="text-brand-red font-semibold text-sm hover:underline mt-auto inline-block">
                  {t('blog.readMoreBtn')}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
