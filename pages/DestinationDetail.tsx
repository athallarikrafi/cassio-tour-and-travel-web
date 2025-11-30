/**
 * Destination Detail Page Component
 * 
 * Displays detailed information for a specific travel package.
 * Features:
 * - Dynamic routing based on package ID.
 * - Detailed itinerary view.
 * - Included facilities list.
 * - Sticky sidebar for booking actions (WhatsApp integration).
 */

import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle, Info, MapPin, ArrowLeft, Phone, MessageCircle } from 'lucide-react';
import { PACKAGES, CONTACT_WA } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const DestinationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, getLang } = useLanguage();
  
  const pkg = PACKAGES.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!pkg) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">{t('detail.notFound')}</h2>
        <Link to="/destinations" className="text-brand-red hover:underline">{t('detail.backToDest')}</Link>
      </div>
    );
  }

  const handleWhatsApp = (type: 'book' | 'info') => {
    const text = type === 'book' 
      ? `Hello, I would like to book the package: ${getLang(pkg, 'title')}`
      : `Hello, I would like to ask for more info about the package: ${getLang(pkg, 'title')}`;
    window.open(`https://wa.me/${CONTACT_WA}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const itinerary = getLang(pkg, 'itinerary') || pkg.itinerary;
  const included = getLang(pkg, 'included') || pkg.included;
  const notes = getLang(pkg, 'notes') || pkg.notes;

  return (
    <div className="bg-white pb-20">
      {/* Hero Banner */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <img src={pkg.image} alt={getLang(pkg, 'title')} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-0 left-0 w-full p-4 md:p-8 container mx-auto z-10">
           <button 
             onClick={() => navigate(-1)} 
             className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 mt-4"
           >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
            <span className="text-base md:text-lg tracking-wide">{t('detail.back')}</span>
          </button>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-10 text-white container mx-auto">
          <span className="bg-brand-red px-4 py-1.5 rounded text-sm font-bold uppercase mb-4 inline-block tracking-wider shadow-lg">{pkg.category}</span>
          <h1 className="text-3xl md:text-6xl font-bold mb-4 leading-tight">{getLang(pkg, 'title')}</h1>
          <div className="flex items-center gap-6 text-sm md:text-lg font-medium text-white/90">
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-lg backdrop-blur-sm">
              <Calendar size={22} />
              {getLang(pkg, 'duration')}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Content */}
          <div className="lg:col-span-2">
            {/* Description */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('detail.descTitle')}</h2>
              <p className="text-gray-600 leading-relaxed text-lg">{getLang(pkg, 'fullDescription')}</p>
            </section>

            {/* Itinerary */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('detail.itinTitle')}</h2>
              <div className="space-y-8 border-l-2 border-gray-200 ml-3 pl-8 relative">
                {itinerary.map((day: any) => (
                  <div key={day.day} className="relative">
                    <div className="absolute -left-[41px] top-0 bg-brand-red text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                      {day.day}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{getLang(day, 'title')}</h3>
                    <p className="text-gray-600">{getLang(day, 'description')}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Included */}
            <section className="mb-10 bg-gray-50 p-6 rounded-xl border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">{t('detail.inclTitle')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {included.map((item: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle size={18} className="text-green-600 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Notes */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Info size={20} className="text-brand-red" />
                {t('detail.notesTitle')}
              </h2>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                {notes.map((note: string, idx: number) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sidebar (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
              <div className="mb-6 text-center">
                {/* Maintain size but hide text if empty */}
                <p className="text-gray-500 mb-1">{pkg.price ? t('feat.startsFrom') : <span className="invisible">Starts From</span>}</p>
                <p className={`text-4xl font-bold ${pkg.price ? 'text-brand-red' : 'text-transparent select-none'}`}>
                  {pkg.price || "Empty"}
                </p>
                <p className={`text-sm text-gray-400 mt-2 ${!pkg.price && 'invisible'}`}>{t('detail.perPerson')}</p>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => handleWhatsApp('book')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-green-900/20 flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  {t('detail.bookNow')}
                </button>
                <button 
                  onClick={() => handleWhatsApp('info')}
                  className="w-full bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  {t('detail.moreInfo')}
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                <p className="text-sm text-gray-500">{t('detail.help')}</p>
                <p className="font-medium text-gray-800">{t('detail.contact')}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;