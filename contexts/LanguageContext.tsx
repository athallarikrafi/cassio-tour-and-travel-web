/**
 * LanguageContext.tsx - Global State for Language
 */

import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'en' | 'id';

interface Translations {
  [key: string]: {
    en: string;
    id: string;
  };
}

const uiTranslations: Translations = {
  'nav.home': { en: 'Home', id: 'Beranda' },
  'nav.destinations': { en: 'Destinations', id: 'Destinasi' },
  'nav.gallery': { en: 'Gallery', id: 'Galeri' },
  'nav.blog': { en: 'Blog', id: 'Blog' },
  'nav.contact': { en: 'Contact Us', id: 'Hubungi Kami' },
  'nav.contactWa': { en: 'Contact via WhatsApp', id: 'Hubungi via WhatsApp' },
  'nav.chatWa': { en: 'Chat WA', id: 'Chat WA' },
  'nav.quickLinks': { en: 'Quick Links', id: 'Tautan Cepat' },

  'hero.title': { en: 'Explore the World,', id: 'Jelajahi Dunia,' },
  'hero.subtitle': { en: 'Discover Meaning.', id: 'Temukan Makna.' },
  'hero.desc': { en: 'Cassiopeia Tour & Travel is your travel companion specialist with premium service.', id: 'Cassiopeia Tour & Travel adalah spesialis teman perjalanan Anda dengan pelayanan premium.' },
  'hero.cta': { en: 'View Packages', id: 'Lihat Paket' },
  'hero.about': { en: 'About Us', id: 'Tentang Kami' },

  'about.trusted': { en: 'Trusted by 1000+ Travelers', id: 'Terpercaya oleh 1000+ Wisatawan' },
  'about.why': { en: 'Why Choose Us', id: 'Kenapa Memilih Kami' },
  'about.title': { en: 'Professional & Trustworthy Travel Partner', id: 'Mitra Perjalanan Profesional & Terpercaya' },
  'about.desc': { en: 'Cassiopeia Tour & Travel is here to provide enjoyable and reassuring experiences.', id: 'Cassiopeia Tour & Travel hadir untuk memberikan pengalaman perjalanan yang menyenangkan dan menenangkan.' },
  'about.point1': { en: 'Official & Guaranteed Legality', id: 'Legalitas Resmi & Terjamin' },
  'about.point2': { en: 'Fun & Experienced Tour Guides', id: 'Tour Guide Asik & Berpengalaman' },
  'about.point3': { en: 'Best Hotel Facilities', id: 'Fasilitas Hotel Terbaik' },
  'about.point4': { en: 'Transparent Services', id: 'Layanan Transparan' },

  'feat.popular': { en: 'Popular Destinations', id: 'Destinasi Populer' },
  'feat.title': { en: 'Favorite Package Choices', id: 'Pilihan Paket Favorit' },
  'feat.viewAll': { en: 'View All', id: 'Lihat Semua' },
  'feat.viewDetails': { en: 'View Details', id: 'Lihat Detail' },

  'gallery.title': { en: 'Travel Gallery', id: 'Galeri Perjalanan' },
  'gallery.subtitle': { en: 'Moments', id: 'Momen' },
  'gallery.viewFull': { en: 'View Full Gallery', id: 'Lihat Galeri Lengkap' },

  'testi.title': { en: 'Cassio Buds Say', id: 'Kata Teman Cassio' },
  'testi.desc': { en: 'Real experiences from thousands of pilgrims.', id: 'Pengalaman nyata dari ribuan jamaah.' },

  'blog.latest': { en: 'Latest Articles', id: 'Artikel Terbaru' },
  'blog.readMore': { en: 'Read More Blogs', id: 'Baca Blog Lainnya' },
  'blog.readMoreBtn': { en: 'Read More', id: 'Baca Selengkapnya' },

  'cta.title': { en: 'Ready for a journey?', id: 'Siap untuk perjalanan?' },
  'cta.desc': { en: 'Consult your plans with us now.', id: 'Konsultasikan rencana Anda sekarang juga.' },
  'cta.btn': { en: 'Contact Us', id: 'Hubungi Kami' },

  'footer.desc': { en: 'Your trusted travel partner for Umrah and vacation.', id: 'Mitra perjalanan terpercaya Anda untuk Umroh dan liburan.' },
  'footer.rights': { en: 'All rights reserved.', id: 'Hak cipta dilindungi.' },

  'dest.title': { en: 'Travel Package Options', id: 'Pilihan Paket Perjalanan' },
  'dest.desc': { en: 'Find your dream travel destinations.', id: 'Temukan destinasi wisata impian Anda.' },
  'dest.notFound': { en: 'No packages found', id: 'Tidak ada paket ditemukan' },

  'detail.back': { en: 'Back', id: 'Kembali' },
  'detail.backToDest': { en: 'Back to Destinations', id: 'Kembali ke Destinasi' },
  'detail.notFound': { en: 'Package not found', id: 'Paket tidak ditemukan' },
  'detail.descTitle': { en: 'Package Description', id: 'Deskripsi Paket' },
  'detail.itinTitle': { en: 'Itinerary', id: 'Itinerary' },
  'detail.inclTitle': { en: 'Included Facilities', id: 'Fasilitas Termasuk' },
  'detail.notesTitle': { en: 'Important Notes', id: 'Catatan Penting' },
  'detail.bookNow': { en: 'Book Now', id: 'Pesan Sekarang' },
  'detail.moreInfo': { en: 'More Info', id: 'Info Lebih Lanjut' },
  'detail.help': { en: 'Need help?', id: 'Butuh bantuan?' },
  'detail.contact': { en: 'Contact us on WhatsApp.', id: 'Hubungi kami di WhatsApp.' },

  'gal.pageTitle': { en: 'Travel Gallery', id: 'Galeri Perjalanan' },
  'gal.pageDesc': { en: 'A collection of spiritual moments.', id: 'Koleksi momen spiritual.' },

  'blogPage.title': { en: 'Articles & News', id: 'Artikel & Berita' },
  'blogPage.desc': { en: 'Travel tips and interesting information.', id: 'Tips perjalanan dan informasi menarik.' },

  'blogDetail.notFound': { en: 'Article not found', id: 'Artikel tidak ditemukan' },
  'blogDetail.back': { en: 'Back to Blog', id: 'Kembali ke Blog' },
  'blogDetail.guide': { en: 'Travel Guide', id: 'Panduan Wisata' },
  'blogDetail.share': { en: 'Share this article:', id: 'Bagikan artikel ini:' },
  'blogDetail.shareBtn': { en: 'Share', id: 'Bagikan' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  getLang: (obj: any, key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    if (!uiTranslations[key]) return key;
    return uiTranslations[key][language];
  };

  const getLang = (obj: any, key: string) => {
    if (!obj) return '';
    if (language === 'id') {
      const idKey = `${key}_id`;
      return obj[idKey] || obj[key];
    }
    return obj[key];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};