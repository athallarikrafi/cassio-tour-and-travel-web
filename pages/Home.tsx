
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, Star, CheckCircle2, Phone } from 'lucide-react';
import { PACKAGES, GALLERY_ITEMS, BLOG_POSTS, CONTACT_WA, TESTIMONIALS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Home: React.FC = () => {
  const { t, getLang } = useLanguage();
  // Get first 6 items for previews (2 rows of 3)
  const featuredPackages = PACKAGES.slice(0, 6);
  const galleryPreview = GALLERY_ITEMS.slice(0, 4);
  const blogPreview = BLOG_POSTS.slice(0, 3);

  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col gap-20 pb-20">
      
      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Nature scenery background - Majestic Mountains/Lake (Reverted/Improved) */}
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Background Nature" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            {t('hero.title')} <br />
            <span className="text-brand-red">{t('hero.subtitle')}</span>
          </h1>
          {/* Body Text -> Cassiopeia Tour */}
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 font-light">
            {t('hero.desc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/destinations" 
              className="bg-brand-red hover:bg-brand-hover text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg hover:shadow-red-900/50 flex items-center justify-center gap-2"
            >
              {t('hero.cta')}
              <ArrowRight size={20} />
            </Link>
            <a 
              href="#about" 
              onClick={scrollToAbout}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg text-lg font-semibold transition-all flex items-center justify-center cursor-pointer"
            >
              {t('hero.about')}
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      {/* scroll-mt-32 ensures the section isn't cut off by the fixed header when scrolled to */}
      <section id="about" className="container mx-auto px-4 md:px-6 scroll-mt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            {/* Image showing happy customer in Turkey/Istanbul */}
            <img 
              src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" 
              alt="Happy Customer in Turkey" 
              className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center gap-2 mb-2">
                <Star className="fill-brand-red text-brand-red" size={24} />
                <Star className="fill-brand-red text-brand-red" size={24} />
                <Star className="fill-brand-red text-brand-red" size={24} />
                <Star className="fill-brand-red text-brand-red" size={24} />
                <Star className="fill-brand-red text-brand-red" size={24} />
              </div>
              <p className="text-gray-800 font-bold">{t('about.trusted')}</p>
            </div>
          </div>
          <div>
            <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">{t('about.why')}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {t('about.title')}
            </h2>
            {/* Body Text -> Cassiopeia Tour */}
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              {t('about.desc')}
            </p>
            <ul className="space-y-4 mb-8">
              {[
                t('about.point1'),
                t('about.point2'),
                t('about.point3'),
                t('about.point4')
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-red flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">{t('feat.popular')}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{t('feat.title')}</h2>
            </div>
            <Link to="/destinations" className="hidden md:flex items-center gap-2 text-brand-red font-semibold hover:text-brand-hover transition-colors">
              {t('feat.viewAll')} <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <Link 
                key={pkg.id} 
                to={`/destinations/${pkg.id}`}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col block"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={pkg.image} 
                    alt={getLang(pkg, 'title')} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-gray-900">
                    {pkg.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-red transition-colors">{getLang(pkg, 'title')}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{getLang(pkg, 'duration')}</span>
                    </div>
                  </div>
                  
                  {/* CTA and Price Section */}
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        {/* Maintain layout size even if empty */}
                        <p className="text-xs text-gray-500 mb-1">{pkg.price ? t('feat.startsFrom') : <span className="invisible">Starts from</span>}</p>
                        <p className={`text-xl font-bold ${pkg.price ? 'text-brand-red' : 'text-transparent select-none'}`}>
                           {pkg.price || "Placeholder"}
                        </p>
                      </div>
                    </div>
                    <div 
                      className="w-full text-center bg-brand-red group-hover:bg-brand-hover text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      {t('feat.viewDetails')}
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/destinations" className="inline-flex items-center gap-2 text-brand-red font-semibold">
              {t('feat.viewAll')} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
           <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">{t('gallery.title')}</span>
           {/* Headline -> Cassio Buds (Community Name) */}
           <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{t('gallery.subtitle')}</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryPreview.map((item) => (
            <div key={item.id} className="relative aspect-square group overflow-hidden rounded-lg cursor-pointer">
               <img 
                src={item.image} 
                alt={getLang(item, 'caption')} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-center p-4">
                <p className="text-white font-medium text-sm">{getLang(item, 'caption')}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
           <Link to="/gallery" className="inline-block border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              {t('gallery.viewFull')}
           </Link>
        </div>
      </section>

      {/* Testimonials Marquee */}
      <section className="bg-brand-red text-white py-20 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center mb-12">
           {/* Headline -> Cassio Buds */}
           <h2 className="text-3xl md:text-4xl font-bold">{t('testi.title')}</h2>
           {/* Body Text -> Cassiopeia Tour */}
           <p className="text-white/80 mt-4 max-w-2xl mx-auto">{t('testi.desc')}</p>
        </div>
        
        <div className="relative w-full flex overflow-x-hidden">
          <div className="animate-marquee whitespace-nowrap flex gap-8 py-4">
            {/* Duplicate items to create seamless loop */}
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <div 
                key={`${item.id}-${idx}`} 
                className="inline-block w-[350px] md:w-[450px] bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 whitespace-normal"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star 
                      key={starIdx} 
                      size={16} 
                      className={`${starIdx < item.stars ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-400 text-gray-400'}`} 
                    />
                  ))}
                </div>
                <p className="text-lg mb-6 italic leading-relaxed min-h-[100px]">"{getLang(item, 'text')}"</p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">
                      {item.name.charAt(0)}
                   </div>
                   <div className="text-left">
                      <div className="font-bold">{item.name}</div>
                      <div className="text-sm text-white/70">{getLang(item, 'role')}</div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{t('blog.latest')}</h2>
          <Link to="/blog" className="hidden md:flex items-center gap-2 text-brand-red font-semibold">
            {t('blog.readMore')} <ArrowRight size={18} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPreview.map((post) => (
             <Link to={`/blog/${post.id}`} key={post.id} className="group">
               <div className="rounded-xl overflow-hidden h-48 mb-4">
                 <img src={post.image} alt={getLang(post, 'title')} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
               </div>
               <div className="text-sm text-gray-500 mb-2">{getLang(post, 'date')}</div>
               <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-red transition-colors line-clamp-2">{getLang(post, 'title')}</h3>
               <p className="text-gray-600 line-clamp-2">{getLang(post, 'summary')}</p>
             </Link>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-4 md:px-6 mb-10">
        <div className="bg-gray-900 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-40">
             {/* Tropical Beach Background */}
             <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80" alt="Tropical destination" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10">
            {/* Headline -> Cassio Tour */}
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t('cta.title')}</h2>
            {/* Body Text -> Cassiopeia Tour */}
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">{t('cta.desc')}</p>
            <button 
              onClick={() => window.open(`https://wa.me/${CONTACT_WA}`, '_blank')}
              className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-bold transition-colors inline-flex items-center gap-2"
            >
              <Phone size={20} />
              {t('cta.btn')}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
