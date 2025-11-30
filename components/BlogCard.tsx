
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';
import { BlogPost } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  const { t, getLang } = useLanguage();

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border border-gray-100">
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
           <h2 className="text-xl font-bold text-gray-900 hover:text-brand-red transition-colors line-clamp-2">
             {getLang(post, 'title')}
           </h2>
        </Link>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">
          {getLang(post, 'summary')}
        </p>
        <Link to={`/blog/${post.id}`} className="text-brand-red font-semibold text-sm hover:underline mt-auto inline-block">
          {t('blog.readMoreBtn')}
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
