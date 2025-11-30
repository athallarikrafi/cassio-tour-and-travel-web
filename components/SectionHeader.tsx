/**
 * Section Header Component
 * 
 * Reusable component for section titles on the Home page.
 * Supports a subtitle, main title, and an optional link to a full page.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  linkTo?: string;
  linkText?: string;
  center?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  subtitle, 
  title, 
  linkTo, 
  linkText,
  center = false
}) => {
  return (
    <div className={`flex flex-col md:flex-row justify-between items-end mb-12 ${center ? 'text-center md:text-center' : ''}`}>
      <div className={center ? 'mx-auto' : ''}>
        {subtitle && (
          <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">
            {subtitle}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
      </div>
      
      {linkTo && linkText && (
        <Link 
          to={linkTo} 
          className="hidden md:flex items-center gap-2 text-brand-red font-semibold hover:text-brand-hover transition-colors mt-4 md:mt-0"
        >
          {linkText} <ArrowRight size={18} />
        </Link>
      )}
    </div>
  );
};

export default SectionHeader;