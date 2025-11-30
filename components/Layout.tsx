/**
 * Layout Component
 * 
 * This component acts as the main wrapper for the application, providing consistent structure.
 * It includes:
 * - A responsive Navigation Header with language toggle.
 * - Main content area for routing.
 * - Footer with company information and links.
 * - Floating WhatsApp button for quick contact.
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Instagram, Globe } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_IG, CONTACT_WA } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  // Handle scroll effect for navbar transparency
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset scroll and close mobile menu on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.destinations'), path: '/destinations' },
    { name: t('nav.gallery'), path: '/gallery' },
    { name: t('nav.blog'), path: '/blog' },
  ];

  const openWhatsApp = () => {
    window.open(`https://wa.me/${CONTACT_WA}`, '_blank');
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'id' : 'en');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-gray-800">
      {/* Header */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-5 border-b border-gray-100'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo - Headline uses "Cassio Tour & Travel" */}
          <Link 
            to="/" 
            onClick={handleLogoClick}
            className="text-xl md:text-3xl font-bold tracking-tighter flex items-center gap-2 cursor-pointer"
          >
            <span className="text-brand-red">Cassio</span>
            <span className="text-gray-800">Tour & Travel</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-brand-red ${
                  location.pathname === link.path ? 'text-brand-red font-bold' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-gray-600 hover:text-brand-red font-medium text-sm border border-gray-200 rounded-full px-3 py-1 transition-colors"
            >
              <Globe size={16} />
              <span className="uppercase">{language}</span>
            </button>

            <button 
              onClick={openWhatsApp}
              className="bg-brand-red hover:bg-brand-hover text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-xl"
            >
              {t('nav.contact')}
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-gray-600 hover:text-brand-red font-medium text-sm border border-gray-200 rounded-full px-3 py-1"
            >
              <Globe size={16} />
              <span className="uppercase">{language}</span>
            </button>
            <button 
              className="text-gray-800 p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-lg font-medium py-2 border-b border-gray-50 ${
                  location.pathname === link.path ? 'text-brand-red' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
             <button 
              onClick={openWhatsApp}
              className="bg-brand-red text-white w-full py-3 rounded-lg font-semibold mt-2 flex justify-center items-center gap-2"
            >
              <Phone size={18} />
              {t('nav.contactWa')}
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <Link 
                to="/" 
                onClick={handleLogoClick}
                className="text-2xl font-bold mb-4 flex items-center gap-1 hover:opacity-80 transition-opacity w-fit"
              >
                {/* Footer Logo - Headline uses "Cassio Tour & Travel" */}
                <span className="text-white">Cassio</span>
                <span className="text-brand-red">Tour & Travel</span>
              </Link>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {/* Description - Body Text uses "Cassiopeia Tour & Travel" */}
                {t('footer.desc')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6 border-l-4 border-brand-red pl-3">{t('nav.quickLinks')}</h3>
              <ul className="space-y-3">
                {navLinks.map(link => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-gray-400 hover:text-brand-red transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold mb-6 border-l-4 border-brand-red pl-3">{t('nav.contact')}</h3>
              <div className="space-y-4">
                <a 
                  href={`https://wa.me/${CONTACT_WA}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <Phone size={18} />
                  </div>
                  <span>+62 877-7760-2274 (WhatsApp)</span>
                </a>
                
                <a 
                  href={`https://instagram.com/${CONTACT_IG.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer" 
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <Instagram size={18} />
                  </div>
                  <span>{CONTACT_IG}</span>
                </a>

                <a 
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <Mail size={18} />
                  </div>
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Cassiopeia Tour & Travel. {t('footer.rights')}
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${CONTACT_WA}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl z-40 transition-transform hover:scale-110 flex items-center gap-2"
        aria-label="Chat on WhatsApp"
      >
        <Phone className="w-6 h-6" />
        <span className="hidden md:inline font-semibold">{t('nav.chatWa')}</span>
      </a>
    </div>
  );
};

export default Layout;