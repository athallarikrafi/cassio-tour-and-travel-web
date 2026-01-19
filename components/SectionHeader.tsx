/**
 * SectionHeader.tsx - Reusable Header
 * 
 * Instead of writing <h2>...</h2> every time we need a section title on the Home page,
 * we use this component. It ensures consistent styling for titles and "View All" links.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  subtitle?: string; // Optional small text above title
  title: string;     // Main big title
  linkTo?: string;   // Optional URL for "View All"
  linkText?: string; // Text for the link
  center?: boolean;  // Should text be centered?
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
      
      {/* Conditionally render link only if both linkTo and linkText are provided */}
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