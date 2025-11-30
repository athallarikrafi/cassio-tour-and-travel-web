/**
 * Language Context
 * 
 * Provides global state management for application language (English/Indonesian).
 * Contains a dictionary of UI translations and helper functions to retrieve localized strings.
 * 
 * Exports:
 * - LanguageProvider: Wraps the app to provide context.
 * - useLanguage: Hook to access language state and translation helpers.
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
  // Navigation
  'nav.home': { en: 'Home', id: 'Beranda' },
  'nav.destinations': { en: 'Destinations', id: 'Destinasi' },
  'nav.gallery': { en: 'Gallery', id: 'Galeri' },
  'nav.blog': { en: 'Blog', id: 'Blog' },
  'nav.contact': { en: 'Contact Us', id: 'Hubungi Kami' },
  'nav.contactWa': { en: 'Contact via WhatsApp', id: 'Hubungi via WhatsApp' },
  'nav.chatWa': { en: 'Chat WA', id: 'Chat WA' },
  'nav.quickLinks': { en: 'Quick Links', id: 'Tautan Cepat' },

  // Home Hero
  'hero.title': { en: 'Explore the World,', id: 'Jelajahi Dunia,' },
  'hero.subtitle': { en: 'Discover Meaning.', id: 'Temukan Makna.' },
  'hero.desc': { en: 'Cassiopeia Tour & Travel is your travel companion specialist with premium service and best prices.', id: 'Cassiopeia Tour & Travel adalah spesialis teman perjalanan Anda dengan pelayanan premium dan harga terbaik.' },
  'hero.cta': { en: 'View Packages', id: 'Lihat Paket' },
  'hero.about': { en: 'About Us', id: 'Tentang Kami' },

  // About
  'about.trusted': { en: 'Trusted by 1000+ Travelers & Cassio Buds', id: 'Terpercaya oleh 1000+ Wisatawan & Teman Cassio' },
  'about.why': { en: 'Why Choose Us', id: 'Kenapa Memilih Kami' },
  'about.title': { en: 'Professional & Trustworthy Travel Partner', id: 'Mitra Perjalanan Profesional & Terpercaya' },
  'about.desc': { en: 'Cassiopeia Tour & Travel is here to provide travel experiences that are not only enjoyable but also reassuring. Especially for Umrah pilgrimage journeys, we ensure guidance in accordance with Sunnah and comfortable facilities.', id: 'Cassiopeia Tour & Travel hadir untuk memberikan pengalaman perjalanan yang tidak hanya menyenangkan tetapi juga menenangkan. Khususnya untuk perjalanan ibadah Umroh, kami memastikan bimbingan sesuai Sunnah dan fasilitas yang nyaman.' },
  'about.point1': { en: 'Official & Guaranteed Legality', id: 'Legalitas Resmi & Terjamin' },
  'about.point2': { en: 'Fun & Experienced Tour Guides', id: 'Tour Guide Asik & Berpengalaman' },
  'about.point3': { en: 'Best Hotel Facilities', id: 'Fasilitas Hotel Terbaik' },
  'about.point4': { en: 'Transparent Prices No Hidden Fees', id: 'Harga Transparan Tanpa Biaya Tersembunyi' },

  // Home Features
  'feat.popular': { en: 'Popular Destinations', id: 'Destinasi Populer' },
  'feat.title': { en: 'Favorite Package Choices', id: 'Pilihan Paket Favorit' },
  'feat.viewAll': { en: 'View All', id: 'Lihat Semua' },
  'feat.viewDetails': { en: 'View Details', id: 'Lihat Detail' },
  'feat.startsFrom': { en: 'Starts from', id: 'Mulai dari' },

  // Home Gallery
  'gallery.title': { en: 'Travel Gallery', id: 'Galeri Perjalanan' },
  'gallery.subtitle': { en: 'Cassio Buds Moments', id: 'Momen Teman Cassio' },
  'gallery.viewFull': { en: 'View Full Gallery', id: 'Lihat Galeri Lengkap' },

  // Testimonials
  'testi.title': { en: 'Cassio Buds Say', id: 'Kata Teman Cassio' },
  'testi.desc': { en: 'Real experiences from thousands of pilgrims and travelers who have entrusted their journeys with Cassiopeia Tour & Travel.', id: 'Pengalaman nyata dari ribuan jamaah dan wisatawan yang telah mempercayakan perjalanan mereka bersama Cassiopeia Tour & Travel.' },

  // Blog
  'blog.latest': { en: 'Latest Articles', id: 'Artikel Terbaru' },
  'blog.readMore': { en: 'Read More Blogs', id: 'Baca Blog Lainnya' },
  'blog.readMoreBtn': { en: 'Read More', id: 'Baca Selengkapnya' },

  // CTA
  'cta.title': { en: 'Ready for a journey with Cassio Tour & Travel?', id: 'Siap untuk perjalanan bersama Cassio Tour & Travel?' },
  'cta.desc': { en: 'Consult your Umrah or vacation travel plans with the Cassiopeia Tour & Travel Team now.', id: 'Konsultasikan rencana perjalanan Umroh atau liburan Anda bersama Tim Cassiopeia Tour & Travel sekarang juga.' },
  'cta.btn': { en: 'Contact Us via WhatsApp', id: 'Hubungi Kami via WhatsApp' },

  // Footer
  'footer.desc': { en: 'Cassiopeia Tour & Travel is your trusted travel partner for Umrah, Turkey, Dubai, and Egypt. We prioritize the comfort and satisfaction of our pilgrims and tourists.', id: 'Cassiopeia Tour & Travel adalah mitra perjalanan terpercaya Anda untuk Umroh, Turki, Dubai, dan Mesir. Kami mengutamakan kenyamanan dan kepuasan jamaah dan wisatawan kami.' },
  'footer.rights': { en: 'All rights reserved.', id: 'Hak cipta dilindungi.' },

  // Destinations Page
  'dest.title': { en: 'Travel Package Options', id: 'Pilihan Paket Perjalanan' },
  'dest.desc': { en: 'Find the best Umrah packages and your dream travel destinations with Cassiopeia Tour & Travel.', id: 'Temukan paket Umroh terbaik dan destinasi wisata impian Anda bersama Cassiopeia Tour & Travel.' },
  'dest.notFound': { en: 'No packages found', id: 'Tidak ada paket ditemukan' },

  // Destination Detail
  'detail.back': { en: 'Back', id: 'Kembali' },
  'detail.backToDest': { en: 'Back to Destinations', id: 'Kembali ke Destinasi' },
  'detail.notFound': { en: 'Package not found', id: 'Paket tidak ditemukan' },
  'detail.descTitle': { en: 'Package Description', id: 'Deskripsi Paket' },
  'detail.itinTitle': { en: 'Itinerary', id: 'Itinerary' },
  'detail.inclTitle': { en: 'Included Facilities', id: 'Fasilitas Termasuk' },
  'detail.notesTitle': { en: 'Important Notes', id: 'Catatan Penting' },
  'detail.perPerson': { en: 'per person', id: 'per orang' },
  'detail.bookNow': { en: 'Book Now', id: 'Pesan Sekarang' },
  'detail.moreInfo': { en: 'More Info', id: 'Info Lebih Lanjut' },
  'detail.help': { en: 'Need help?', id: 'Butuh bantuan?' },
  'detail.contact': { en: 'Contact us on WhatsApp for fast response.', id: 'Hubungi kami di WhatsApp untuk respon cepat.' },

  // Gallery Page
  'gal.pageTitle': { en: 'Travel Gallery', id: 'Galeri Perjalanan' },
  'gal.pageDesc': { en: 'A collection of beautiful and spiritual moments from our pilgrims and tourists\' previous journeys.', id: 'Koleksi momen indah dan spiritual dari perjalanan jamaah dan wisatawan kami sebelumnya.' },

  // Blog Page
  'blogPage.title': { en: 'Articles & News', id: 'Artikel & Berita' },
  'blogPage.desc': { en: 'Travel tips, worship guides, and interesting information about travel destinations.', id: 'Tips perjalanan, panduan ibadah, dan informasi menarik seputar destinasi wisata.' },

  // Blog Detail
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

  // Translate static UI string
  const t = (key: string): string => {
    if (!uiTranslations[key]) return key;
    return uiTranslations[key][language];
  };

  // Get localized content from dynamic objects (handles _id properties)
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