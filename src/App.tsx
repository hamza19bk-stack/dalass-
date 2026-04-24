import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Instagram, ChevronRight, Menu, X, Star, Globe } from 'lucide-react';

const LOGO_URL = "https://res.cloudinary.com/ddfazkkij/image/upload/q_auto/f_auto/v1776875652/SaveClip.App_400128930_277491788055373_687184621510267997_n_xccpwi.jpg";

const MEDIA = [
  { type: 'video', url: 'https://res.cloudinary.com/ddfazkkij/video/upload/q_auto/f_auto/v1776875654/SaveClip.App_AQOw4gSiOfMVtjJFQ2wi1KudEXLleVIouKV-Lav6r-PZb15TpFvUhrM7tpkATjbdEVkiIWm1hRMqjeSUjSKMBxOC4bqODwViuQzuHTE_iaolzv.mp4' },
  { type: 'image', url: 'https://res.cloudinary.com/ddfazkkij/image/upload/q_auto/f_auto/v1776875653/SaveClip.App_515417183_17917529103107706_49732562515290634_n_ggj8yr.webp' },
  { type: 'video', url: 'https://res.cloudinary.com/ddfazkkij/video/upload/q_auto/f_auto/v1776875654/SaveClip.App_AQO_Et0BMhHC9xa6LE9uGrUIASZm5TJYInjWGD-5lE-oP3ct_FFF2Ud0cYTqFzIKwMUqklZ2ompHq72pxIEOX6CUyf-fm5Q2xmcfAwg_fslpnj.mp4' },
  { type: 'image', url: 'https://res.cloudinary.com/ddfazkkij/image/upload/q_auto/f_auto/v1776875653/SaveClip.App_638910573_18570639625024176_5052361776678244238_n_rhuppf.webp' },
  { type: 'video', url: 'https://res.cloudinary.com/ddfazkkij/video/upload/q_auto/f_auto/v1776875653/SaveClip.App_AQON0Y1rqaaNPoBgYF1U56e1KydAFDHrtx1Rl3qWaKQ_q36RLxrq25rnye96tLDn2rhQKocEV_pz9SEXoqPthaC2DbgP9CnrwZClK04_iuuzgj.mp4' },
  { type: 'image', url: 'https://res.cloudinary.com/ddfazkkij/image/upload/q_auto/f_auto/v1776875653/SaveClip.App_649662678_17954410557086907_6953891786068139761_n_xbkb5r.jpg' },
  { type: 'video', url: 'https://res.cloudinary.com/ddfazkkij/video/upload/q_auto/f_auto/v1776875652/SaveClip.App_AQN6NB59YqNujeMclL1DutZMFZjEEqobekgZyJPaFowipSDtdAHvYU12Dhrmg-KJO9N1Q5goR1AeDY5GgeteRgPc3O5ISRPcBOK1iac_c7l8dh.mp4' },
  { type: 'image', url: 'https://res.cloudinary.com/ddfazkkij/image/upload/q_auto/f_auto/v1776875653/SaveClip.App_521525338_17918973087107706_1078461312510702105_n_mru86x.webp' },
  { type: 'image', url: 'https://res.cloudinary.com/ddfazkkij/image/upload/q_auto/f_auto/v1776875652/SaveClip.App_521136664_17919006360107706_725253013769468861_n_jewmof.webp' },
];

const REVIEWS = [
  { name: "Youssef Alaoui", stars: 5, text: "Excellent endroit ! La nourriture est fantastique et l'ambiance est très relaxante. Une des meilleures adresses à Azrou.", date: "Il y a 2 semaines" },
  { name: "Sarah M.", stars: 5, text: "Un vrai bijou ! Un mélange parfait entre plats traditionnels et touche moderne. Super service aussi.", date: "Il y a 1 mois" },
  { name: "Omar B.", stars: 4, text: "Très bon restaurant, la livraison est rapide et les plats arrivent chauds. Mention spéciale pour le café.", date: "Il y a 2 mois" },
  { name: "Leila H.", stars: 5, text: "Décor magnifique et le café est un délice. L'endroit idéal pour se poser l'après-midi ou pour un dîner.", date: "Il y a 3 mois" }
];

const TRANSLATIONS = {
  fr: {
    nav_menu: "Menu & Aperçu",
    nav_reviews: "Avis",
    nav_contact: "Contact",
    hero_location: "📍 AZROU | MAROC",
    hero_desc: "Café & Restaurant. Livraison disponible. Un lieu d'exception près de chez vous, prêt à ravir vos papilles.",
    btn_reserve: "RÉSERVER",
    marquee_text: "CAFÉ FRAIS • BONNE AMBIANCE • DÉLICIEUX REPAS • ATMOSPHÈRE CHALEUREUSE • WIFI GRATUIT • À EMPORTER • ",
    gallery_title: "Aperçu Savoureux",
    gallery_desc: "Découvrez nos spécialités, une sélection de nos meilleurs plats préparés avec passion.",
    reviews_title: "Ce que nos clients disent",
    reviews_subtitle: "Avis sur Google Maps",
    reviews_btn: "Voir tous les avis sur Google",
    contact_title1: "Rendez-nous",
    contact_title2: "visite",
    contact_desc: "Nous sommes situés au cœur d'Azrou. Venez profiter de nos espaces chaleureux pour un café ou un repas en famille.",
    contact_address_lbl: "Adresse",
    contact_phone_lbl: "Téléphone & Livraison",
    footer_copy: "Tous droits réservés."
  },
  en: {
    nav_menu: "Menu & Overview",
    nav_reviews: "Reviews",
    nav_contact: "Contact",
    hero_location: "📍 AZROU | MOROCCO",
    hero_desc: "Cafe & Restaurant. Delivery available. An exceptional place near you, ready to delight your taste buds.",
    btn_reserve: "BOOK NOW",
    marquee_text: "FRESH COFFEE • GOOD VIBES • DELICIOUS FOOD • COZY ATMOSPHERE • FREE WIFI • TAKEAWAY AVAILABLE • ",
    gallery_title: "Tasty Overview",
    gallery_desc: "Discover our specialties, a selection of our best dishes prepared with passion.",
    reviews_title: "What our customers say",
    reviews_subtitle: "Reviews on Google Maps",
    reviews_btn: "See all Google reviews",
    contact_title1: "Visit",
    contact_title2: "us",
    contact_desc: "We are located in the heart of Azrou. Come and enjoy our warm spaces for a coffee or a family meal.",
    contact_address_lbl: "Address",
    contact_phone_lbl: "Phone & Delivery",
    footer_copy: "All rights reserved."
  },
  ar: {
    nav_menu: "القائمة ونظرة عامة",
    nav_reviews: "آراء الزبناء",
    nav_contact: "اتصل بنا",
    hero_location: "📍 أزرو | المغرب",
    hero_desc: "مقهى ومطعم. خدمة التوصيل متوفرة. مكان استثنائي بالقرب منك، جاهز لإسعاد حواسك.",
    btn_reserve: "احجز الان",
    marquee_text: "قهوة طازجة • أجواء رائعة • طعام لذيذ • جو مريح • واي فاي مجاني • خدمة الوجبات الجاهزة متوفرة • ",
    gallery_title: "نظرة شهية",
    gallery_desc: "اكتشف تخصصاتنا، مجموعة من أفضل أطباقنا المحضرة بشغف.",
    reviews_title: "ماذا يقول عملاؤنا",
    reviews_subtitle: "آراء على خرائط جوجل",
    reviews_btn: "رؤية جميع المراجعات على جوجل",
    contact_title1: "تفضل",
    contact_title2: "بزيارتنا",
    contact_desc: "نحن متواجدون في قلب مدينة أزرو. تفضلوا بالاستمتاع بمساحاتنا الدافئة لتناول قهوة أو وجبة عائلية.",
    contact_address_lbl: "العنوان",
    contact_phone_lbl: "الهاتف والتوصيل",
    footer_copy: "كل الحقوق محفوظة."
  }
};

type Locale = 'fr' | 'en' | 'ar';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [locale, setLocale] = React.useState<Locale>('fr');

  const t = TRANSLATIONS[locale];
  const isArabic = locale === 'ar';

  return (
    <div 
      className="min-h-screen bg-[#050505] text-[#fdfdfd] font-sans selection:bg-[#c5a059] selection:text-white"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      {/* Navigation */}
      <nav className={`fixed w-full z-50 bg-gradient-to-b from-black/80 via-black/40 to-transparent top-0 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300 ${isArabic ? 'font-serif' : ''}`}>
        <a href="#" className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Dallas Cafe & Restaurant Logo" className="w-10 h-10 rounded-full object-cover border border-[#c5a059]/30" />
          <span className="font-serif tracking-widest uppercase text-xl font-medium" dir="ltr">Dallas</span>
        </a>
        
        <div className="hidden md:flex gap-8 items-center text-sm tracking-widest uppercase font-medium">
          <a href="#apercu" className="hover:text-[#c5a059] transition-colors">{t.nav_menu}</a>
          <a href="#avis" className="hover:text-[#c5a059] transition-colors">{t.nav_reviews}</a>
          <a href="#contact" className="hover:text-[#c5a059] transition-colors">{t.nav_contact}</a>
          
          <div className="flex items-center gap-2 border-l border-white/20 pl-6 rtl:border-r rtl:border-l-0 rtl:pr-6 rtl:pl-0">
            <Globe size={16} className="text-white/50" />
            <button onClick={() => setLocale('fr')} className={`transition-colors ${locale === 'fr' ? 'text-[#c5a059]' : 'text-white/50 hover:text-white'}`}>FR</button>
            <button onClick={() => setLocale('en')} className={`transition-colors ${locale === 'en' ? 'text-[#c5a059]' : 'text-white/50 hover:text-white'}`}>EN</button>
            <button onClick={() => setLocale('ar')} className={`transition-colors ${locale === 'ar' ? 'text-[#c5a059]' : 'text-white/50 hover:text-white'}`}>AR</button>
          </div>
        </div>

        <button 
          onClick={() => setIsMenuOpen(true)}
          className="md:hidden text-white"
        >
          <Menu />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-0 z-50 bg-[#121212] flex flex-col items-center justify-center pt-20 ${isArabic ? 'font-serif' : ''}`}
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className={`absolute top-6 ${isArabic ? 'left-6' : 'right-6'} text-white`}
            >
              <X size={32} />
            </button>
            
            <div className="flex flex-col gap-8 text-center text-2xl font-serif tracking-widest uppercase mb-12">
              <a href="#apercu" onClick={() => setIsMenuOpen(false)} className="hover:text-[#c5a059] transition-colors">{t.nav_menu}</a>
              <a href="#avis" onClick={() => setIsMenuOpen(false)} className="hover:text-[#c5a059] transition-colors">{t.nav_reviews}</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="hover:text-[#c5a059] transition-colors">{t.nav_contact}</a>
            </div>

            <div className="flex items-center gap-6 mt-8 p-4 bg-white/5 rounded-full">
              <button onClick={() => { setLocale('fr'); setIsMenuOpen(false); }} className={`transition-colors font-medium tracking-widest ${locale === 'fr' ? 'text-[#c5a059]' : 'text-white/50 hover:text-white'}`}>FR</button>
              <button onClick={() => { setLocale('en'); setIsMenuOpen(false); }} className={`transition-colors font-medium tracking-widest ${locale === 'en' ? 'text-[#c5a059]' : 'text-white/50 hover:text-white'}`}>EN</button>
              <button onClick={() => { setLocale('ar'); setIsMenuOpen(false); }} className={`transition-colors font-medium tracking-widest ${locale === 'ar' ? 'text-[#c5a059]' : 'text-white/50 hover:text-white'}`}>AR</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#050505] z-10"></div>
          <img 
            src="https://res.cloudinary.com/ddfazkkij/image/upload/q_auto/f_auto/v1776876568/SaveClip.App_629222600_18398094910195451_7498656460989114181_n_feldzu.jpg" 
            alt="Dallas Cafe Hero" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 text-center px-4 flex flex-col items-center mt-20 md:mt-0 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className={`flex flex-col items-center justify-center mt-12 md:mt-24 ${isArabic ? 'font-serif' : ''}`}
          >
            <div className="mb-6 md:mb-10">
              <span className="border border-white/20 bg-black/10 backdrop-blur-md px-6 md:px-8 py-2 md:py-3 rounded-full text-white/90 text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.5em] font-medium uppercase inline-flex items-center shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                {t.hero_location}
              </span>
            </div>
            
            <h1 
              className="font-serif text-7xl md:text-[11rem] leading-[0.85] mb-6 md:mb-8 tracking-tighter text-[#fcfcfc]" 
              dir="ltr"
              style={{ textShadow: "0 8px 40px rgba(0,0,0,0.9)" }}
            >
              Dallas
            </h1>

            <p 
              className={`max-w-[90%] md:max-w-3xl mx-auto text-center text-lg md:text-[1.75rem] text-[#fcfcfc] ${isArabic ? 'leading-[2]' : 'italic leading-[1.6]'}`}
              style={{ textShadow: "0 4px 30px rgba(0,0,0,0.9)" }}
            >
              {t.hero_desc}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 mb-16 md:mb-0"
          >
            <a href="#contact" className={`group inline-flex items-center gap-2 bg-[#c5a059] border border-[#c5a059] px-8 py-3.5 md:px-10 md:py-4 rounded-full hover:bg-transparent hover:text-[#c5a059] text-black transition-all duration-500 tracking-[0.15em] font-semibold text-sm ${isArabic ? 'font-serif text-base' : 'uppercase'}`}>
               {t.btn_reserve}
               {isArabic ? <ChevronRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" /> : <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </a>
          </motion.div>
        </div>

        {/* Marquee Scroller */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden bg-gradient-to-r from-[#c5a059] via-[#eaddbd] to-[#c5a059] py-4 md:py-6 z-20 shadow-[0_-10px_40px_rgba(197,160,89,0.2)]" dir="ltr">
          <div className="animate-marquee text-[#050505] text-sm md:text-xl tracking-[0.2em] md:tracking-[0.3em] font-black uppercase">
             {[...Array(5)].map((_, i) => (
                <span key={i} className="whitespace-nowrap px-4 drop-shadow-sm">
                  {t.marquee_text}
                </span>
             ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="apercu" className={`py-24 px-6 md:px-12 max-w-[1600px] mx-auto ${isArabic ? 'font-serif' : ''}`}>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl font-light">{t.gallery_title}</h2>
            <p className="text-white/60 mt-4 md:text-lg max-w-xl">{t.gallery_desc}</p>
          </div>
          <div className="hidden md:block w-32 h-[1px] bg-[#c5a059]/50 mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-[400px]">
          {MEDIA.map((item, i) => (
             <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden group rounded-2xl ${i === 0 || i === 4 ? 'lg:col-span-2' : ''}`}
            >
              {item.type === 'video' ? (
                 <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                >
                  <source src={item.url} type="video/mp4" />
                </video>
              ) : (
                <img 
                  src={item.url} 
                  alt="Food presentation" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              )}
              {/* Overlay for aesthetic */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
             </motion.div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section id="avis" className={`py-24 px-6 md:px-12 bg-[#101010] ${isArabic ? 'font-serif' : ''}`}>
         <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="font-serif text-4xl md:text-6xl font-light mb-4">{t.reviews_title}</h2>
            <p className="text-[#c5a059] tracking-[0.15em] uppercase text-sm mb-4">{t.reviews_subtitle}</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#181818] p-8 rounded-2xl border border-white/5 hover:border-[#c5a059]/30 transition-colors"
                dir="ltr"
              >
                <div className="flex gap-1 text-[#c5a059] mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={16} fill={idx < review.stars ? "currentColor" : "none"} className={idx < review.stars ? "" : "text-white/20"} />
                  ))}
                </div>
                <p className="text-white/80 mb-6 italic text-sm md:text-base leading-relaxed">"{review.text}"</p>
                <div className="mt-auto text-left">
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-xs text-white/40 mt-1">{review.date}</p>
                </div>
              </motion.div>
            ))}
         </div>
         <div className="text-center mt-12">
            <a href="https://maps.app.goo.gl/xbQ2dD7dcVGbcJT29" target="_blank" rel="noopener noreferrer" className="text-[#c5a059] hover:text-white underline underline-offset-4 text-sm tracking-widest uppercase transition-colors">
              {t.reviews_btn}
            </a>
         </div>
      </section>

      {/* Content & Footer Area */}
      <section id="contact" className={`py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10 mt-12 grid grid-cols-1 lg:grid-cols-2 gap-16 ${isArabic ? 'font-serif' : ''}`}>
        <div>
          <h2 className={`font-serif text-5xl md:text-7xl font-light mb-8 ${isArabic ? 'leading-tight' : ''}`}>
            {t.contact_title1} <br/>
            <span className={`text-white/50 ${isArabic ? 'not-italic' : 'italic'}`}>{t.contact_title2}</span>
          </h2>
          <p className="text-lg text-white/70 max-w-md mb-12">
            {t.contact_desc}
          </p>
          
          <div className="space-y-6">
            <a href="https://maps.app.goo.gl/xbQ2dD7dcVGbcJT29" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#c5a059] group-hover:text-[#c5a059] transition-colors shrink-0">
                <MapPin size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs tracking-widest text-[#c5a059] uppercase mb-1">{t.contact_address_lbl}</p>
                <p className="text-white/90" dir="ltr">{t.contact_address_val}</p>
              </div>
            </a>
            
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#c5a059] group-hover:text-[#c5a059] transition-colors shrink-0">
                <Phone size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs tracking-widest text-[#c5a059] uppercase mb-1">{t.contact_phone_lbl}</p>
                <p className="text-white/90" dir="ltr">0809893170 <span className="text-white/30 mx-2">|</span> 0609924909</p>
              </div>
            </div>

            <a href="https://www.instagram.com/cafe_restaurant_dallas/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#c5a059] group-hover:text-[#c5a059] transition-colors shrink-0">
                <Instagram size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs tracking-widest text-[#c5a059] uppercase mb-1">Instagram</p>
                <p className="text-white/90" dir="ltr">@cafe_restaurant_dallas</p>
              </div>
            </a>
          </div>
        </div>

        {/* Map Placeholder or simple visual */}
        <div className="relative h-[400px] lg:h-full w-full rounded-3xl overflow-hidden grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700 border border-white/10">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13264.407987212456!2d-5.228945699999999!3d33.4357285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda1c13d87508a85%3A0xe67db50dc1ec3b25!2sDallas%20-%20Caf%C3%A9%20%26%20Restaurant!5e0!3m2!1sen!2sus!4v1714000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Dallas Cafe Restaurant Location"
            className="absolute inset-0"
          ></iframe>
        </div>
      </section>

      <footer className="py-8 text-center text-white/30 text-sm border-t border-white/10" dir="ltr">
        <p>© {new Date().getFullYear()} Dallas Café & Restaurant. {t.footer_copy}</p>
      </footer>
    </div>
  );
}
