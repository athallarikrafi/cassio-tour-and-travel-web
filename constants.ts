/**
 * Application Constants
 * 
 * This file serves as the database for the frontend application.
 * It contains static data for contact info, travel packages, gallery items, 
 * blog posts, and testimonials. 
 */

import { BlogPost, GalleryItem, TravelPackage, Testimonial } from "./types";

// ==========================================
// GUIDE: HOW TO USE GOOGLE DRIVE IMAGES
// ==========================================
// 1. Upload photo to Google Drive.
// 2. Right-click > Share > Change to "Anyone with the link".
// 3. Copy link: https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing
// 4. Copy the ID (part between /d/ and /view).
// 5. Use this format in the image fields below:
//    https://drive.google.com/uc?export=view&id=YOUR_FILE_ID
// ==========================================

export const CONTACT_WA = "6287777602274";
export const CONTACT_EMAIL = "info@cassiotour.com";
export const CONTACT_IG = "@cassiotour_official";

export const PACKAGES: TravelPackage[] = [
  {
    id: "umroh-reguler-9d",
    title: "Regular Umrah Package 9 Days",
    title_id: "Paket Umroh Reguler 9 Hari",
    duration: "9 Days 8 Nights",
    duration_id: "9 Hari 8 Malam",
    price: "Rp 28.500.000",
    rawPrice: 28500000,
    category: "Umroh",
    image: "https://images.unsplash.com/photo-1713239060784-e6ed820a0715?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortDescription: "Solemn worship with 4-star hotel facilities near Masjidil Haram.",
    shortDescription_id: "Ibadah khusyuk dengan fasilitas hotel bintang 4 dekat Masjidil Haram.",
    fullDescription: "Enjoy a comfortable spiritual journey with our Regular Umrah package. We prioritize your worship comfort with close hotel proximity and experienced worship guides.",
    fullDescription_id: "Nikmati perjalanan spiritual yang nyaman dengan paket Umroh Reguler kami. Kami mengutamakan kenyamanan ibadah Anda dengan jarak hotel yang dekat dan pembimbing ibadah yang berpengalaman.",
    itinerary: [
      { day: 1, title: "Departure", title_id: "Keberangkatan", description: "Gather at Soekarno Hatta Airport, briefing, and flight to Jeddah.", description_id: "Berkumpul di Bandara Soekarno Hatta, briefing, dan penerbangan ke Jeddah." },
      { day: 2, title: "Arrival in Madinah", title_id: "Tiba di Madinah", description: "Arrive in Jeddah, travel to Madinah, hotel check-in, and rest.", description_id: "Tiba di Jeddah, perjalanan ke Madinah, check-in hotel, dan istirahat." },
      { day: 3, title: "Madinah Ziyarat", title_id: "Ziarah Madinah", description: "Visit Raudhah, Tomb of the Prophet, and Baqi Cemetery.", description_id: "Mengunjungi Raudhah, Makam Rasulullah, dan Pemakaman Baqi." },
      { day: 4, title: "Outer Madinah Ziyarat", title_id: "Ziarah Luar Madinah", description: "Visit Quba Mosque, Mount Uhud, and Date Farm.", description_id: "Mengunjungi Masjid Quba, Jabal Uhud, dan Kebun Kurma." },
      { day: 5, title: "To Makkah", title_id: "Menuju Makkah", description: "Miqat at Bir Ali, travel to Makkah, and perform the first Umrah.", description_id: "Miqat di Bir Ali, perjalanan ke Makkah, dan melaksanakan Umroh pertama." },
      { day: 6, title: "Independent Worship", title_id: "Ibadah Mandiri", description: "Maximize worship at Masjidil Haram.", description_id: "Memperbanyak ibadah di Masjidil Haram." },
      { day: 7, title: "Makkah Ziyarat", title_id: "Ziarah Makkah", description: "Visit Jabal Thawr, Jabal Rahmah (Arafat), Mina, and Muzdalifah.", description_id: "Mengunjungi Jabal Tsur, Jabal Rahmah (Arafah), Mina, dan Muzdalifah." },
      { day: 8, title: "Tawaf Wada", title_id: "Tawaf Wada", description: "Farewell Tawaf and travel to Jeddah for return flight.", description_id: "Tawaf Wada dan perjalanan ke Jeddah untuk penerbangan pulang." },
      { day: 9, title: "Arrival in Jakarta", title_id: "Tiba di Jakarta", description: "Arrive safely in Indonesia. May your Umrah be accepted (Mabrur).", description_id: "Tiba dengan selamat di Indonesia. Semoga Umroh Anda mabrur." }
    ],
    included: ["Round-trip Flight Tickets", "Umrah Visa", "4-Star Hotel", "3 Meals a Day", "AC Bus Transportation", "Mutawwif (Guide)", "5L Zamzam Water"],
    included_id: ["Tiket Pesawat PP", "Visa Umroh", "Hotel Bintang 4", "Makan 3x Sehari", "Transportasi Bus AC", "Mutawwif (Guide)", "Air Zamzam 5L"],
    notes: ["Prices subject to change based on dollar exchange rate", "Passport must be valid for at least 7 months before departure"],
    notes_id: ["Harga dapat berubah mengikuti kurs dollar", "Paspor wajib berlaku minimal 7 bulan sebelum keberangkatan"]
  },
  {
    id: "turki-tulip-10d",
    title: "Best of Turkey: Istanbul & Cappadocia",
    title_id: "Best of Turkey: Istanbul & Cappadocia",
    duration: "10 Days 9 Nights",
    duration_id: "10 Hari 9 Malam",
    price: "Rp 18.900.000",
    rawPrice: 18900000,
    category: "Turki",
    image: "https://images.unsplash.com/photo-1669111957493-5decbb7418d8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortDescription: "Explore the historical beauty of Istanbul and the natural wonders of Cappadocia.",
    shortDescription_id: "Jelajahi keindahan sejarah Istanbul dan keajaiban alam Cappadocia.",
    fullDescription: "A complete tour package visiting two continents. From the magnificence of Hagia Sophia to the sensation of riding a hot air balloon in Cappadocia.",
    fullDescription_id: "Paket wisata lengkap mengunjungi dua benua. Dari kemegahan Hagia Sophia hingga sensasi naik balon udara di Cappadocia.",
    itinerary: [
      { day: 1, title: "Jakarta - Istanbul", title_id: "Jakarta - Istanbul", description: "Flight to Istanbul.", description_id: "Penerbangan menuju Istanbul." },
      { day: 2, title: "Istanbul City Tour", title_id: "Istanbul City Tour", description: "Visit Blue Mosque, Hippodrome, and Hagia Sophia.", description_id: "Mengunjungi Blue Mosque, Hippodrome, dan Hagia Sophia." },
      { day: 3, title: "Istanbul - Ankara - Cappadocia", title_id: "Istanbul - Ankara - Cappadocia", description: "Overland trip enjoying the Turkish scenery.", description_id: "Perjalanan darat menikmati pemandangan Turki." },
      { day: 4, title: "Cappadocia", title_id: "Cappadocia", description: "Optional Hot Air Balloon. Visit Goreme Open Air Museum.", description_id: "Opsional Balon Udara. Mengunjungi Goreme Open Air Museum." },
      { day: 5, title: "Cappadocia - Konya - Pamukkale", title_id: "Cappadocia - Konya - Pamukkale", description: "Visit Mevlana Museum and Cotton Castle.", description_id: "Mengunjungi Museum Mevlana dan Cotton Castle." },
      { day: 6, title: "Pamukkale - Kusadasi", title_id: "Pamukkale - Kusadasi", description: "Visit the ancient city of Ephesus.", description_id: "Mengunjungi kota kuno Ephesus." },
      { day: 7, title: "Kusadasi - Bursa", title_id: "Kusadasi - Bursa", description: "Visit Grand Mosque and Green Tomb.", description_id: "Mengunjungi Grand Mosque dan Green Tomb." },
      { day: 8, title: "Bursa - Istanbul", title_id: "Bursa - Istanbul", description: "Shopping at Grand Bazaar and Bosphorus Cruise.", description_id: "Belanja di Grand Bazaar dan Bosphorus Cruise." },
      { day: 9, title: "Departure", title_id: "Kepulangan", description: "Transfer to airport for return flight.", description_id: "Diantar ke bandara untuk penerbangan pulang." },
      { day: 10, title: "Arrival in Jakarta", title_id: "Tiba di Jakarta", description: "Arrive back in the homeland.", description_id: "Tiba kembali di tanah air." }
    ],
    included: ["Round-trip Flight Tickets", "4/5 Star Hotel", "Transportation", "Meals as per program", "Entrance Fees", "Indonesian Speaking Guide"],
    included_id: ["Tiket Pesawat PP", "Hotel Bintang 4/5", "Transportasi", "Makan sesuai program", "Tiket Masuk Wisata", "Guide Bahasa Indonesia"],
    notes: ["Full vaccination required", "Guide & Driver tips not included"],
    notes_id: ["Wajib vaksinasi lengkap", "Tips Guide & Driver tidak termasuk"]
  },
  {
    id: "dubai-luxury-5d",
    title: "Dubai Luxury Escape",
    title_id: "Dubai Luxury Escape",
    duration: "5 Days 4 Nights",
    duration_id: "5 Hari 4 Malam",
    price: "Rp 14.500.000",
    rawPrice: 14500000,
    category: "Dubai",
    image: "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortDescription: "A luxury vacation enjoying skyscrapers and Desert Safari.",
    shortDescription_id: "Liburan mewah menikmati pencakar langit dan Safari Gurun.",
    fullDescription: "Experience the luxury of Dubai from Burj Khalifa to thrilling desert adventures.",
    fullDescription_id: "Rasakan kemewahan Dubai dari Burj Khalifa hingga petualangan gurun yang mendebarkan.",
    itinerary: [
      { day: 1, title: "Arrival Dubai", title_id: "Tiba di Dubai", description: "Airport pickup and hotel check-in.", description_id: "Penjemputan bandara dan check-in hotel." },
      { day: 2, title: "Modern Dubai", title_id: "Modern Dubai", description: "Photo stop Burj Al Arab, Palm Jumeirah, and go up to Burj Khalifa.", description_id: "Foto di Burj Al Arab, Palm Jumeirah, dan naik ke Burj Khalifa." },
      { day: 3, title: "Desert Safari", title_id: "Safari Gurun", description: "Free morning, afternoon pickup by 4x4 Land Cruiser for Dune Bashing and BBQ Dinner.", description_id: "Pagi bebas, sore dijemput 4x4 Land Cruiser untuk Dune Bashing dan Makan Malam BBQ." },
      { day: 4, title: "Old Dubai & Shopping", title_id: "Old Dubai & Belanja", description: "Visit Dubai Museum, Abra Taxi, Gold Souk, and Dubai Mall.", description_id: "Mengunjungi Museum Dubai, Taksi Abra, Gold Souk, dan Dubai Mall." },
      { day: 5, title: "Departure", title_id: "Kepulangan", description: "Free time until airport transfer.", description_id: "Acara bebas hingga pengantaran ke bandara." }
    ],
    included: ["4-Star Hotel", "Breakfast", "Desert Safari BBQ Dinner", "Burj Khalifa Ticket (Non-Prime Hour)", "Private Transportation"],
    included_id: ["Hotel Bintang 4", "Sarapan", "Makan Malam BBQ Safari Gurun", "Tiket Burj Khalifa", "Transportasi Pribadi"],
    notes: ["Tourism Dirham Fee paid at hotel", "Price not valid during High Season (New Year/Eid)"],
    notes_id: ["Biaya Tourism Dirham dibayar di hotel", "Harga tidak berlaku saat High Season (Tahun Baru/Lebaran)"]
  },
  {
    id: "umroh-plus-turki-12d",
    title: "Umrah Plus Turkey 12 Days",
    title_id: "Umroh Plus Turki 12 Hari",
    duration: "12 Days 11 Nights",
    duration_id: "12 Hari 11 Malam",
    price: "Rp 36.500.000",
    rawPrice: 36500000,
    category: "Umroh Plus",
    image: "https://images.unsplash.com/photo-1604655983671-9d03650f604c?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortDescription: "Umrah worship followed by Islamic history tour in Istanbul & Bursa.",
    shortDescription_id: "Ibadah Umroh dilanjutkan wisata sejarah Islam di Istanbul & Bursa.",
    fullDescription: "The perfect combination of a spiritual journey and contemplating the history of Islamic glory in Turkey.",
    fullDescription_id: "Kombinasi sempurna perjalanan spiritual dan napak tilas sejarah kejayaan Islam di Turki.",
    itinerary: [
      { day: 1, title: "Jakarta - Istanbul", title_id: "Jakarta - Istanbul", description: "Direct flight to Istanbul.", description_id: "Penerbangan langsung ke Istanbul." },
      { day: 2, title: "Istanbul Tour", title_id: "Wisata Istanbul", description: "Visit Topkapi Palace and pray at Blue Mosque.", description_id: "Mengunjungi Topkapi Palace dan sholat di Blue Mosque." },
      { day: 3, title: "Istanbul - Madinah", title_id: "Istanbul - Madinah", description: "Flight to Madinah.", description_id: "Penerbangan ke Madinah." },
      { day: 4, title: "Madinah Ziyarat", title_id: "Ziarah Madinah", description: "Raudhah and surroundings.", description_id: "Raudhah dan sekitarnya." },
      { day: 5, title: "Outer Ziyarat", title_id: "Ziarah Luar", description: "Quba Mosque, Qiblatain.", description_id: "Masjid Quba, Qiblatain." },
      { day: 6, title: "To Makkah", title_id: "Menuju Makkah", description: "Take Miqat and perform Umrah.", description_id: "Ambil Miqat dan laksanakan Umroh." },
      { day: 7, title: "Makkah Worship", title_id: "Ibadah Makkah", description: "Increase voluntary Tawaf.", description_id: "Memperbanyak Tawaf sunnah." },
      { day: 8, title: "Makkah Ziyarat", title_id: "Ziarah Makkah", description: "Jabal Rahmah and Mina.", description_id: "Jabal Rahmah dan Mina." },
      { day: 9, title: "Tawaf Wada", title_id: "Tawaf Wada", description: "Preparation for return.", description_id: "Persiapan kepulangan." },
      { day: 10, title: "Jeddah - Jakarta", title_id: "Jeddah - Jakarta", description: "Short Jeddah city tour then to airport.", description_id: "Wisata singkat kota Jeddah lalu ke bandara." },
      { day: 11, title: "Travel", title_id: "Perjalanan", description: "On flight.", description_id: "Di dalam pesawat." },
      { day: 12, title: "Arrival in Jakarta", title_id: "Tiba di Jakarta", description: "Alhamdulillah arrived in the homeland.", description_id: "Alhamdulillah tiba di tanah air." }
    ],
    included: ["Turkish Airlines Ticket", "Umrah & Turkey Visa", "5-Star Hotel (Makkah/Madinah)", "4-Star Hotel (Turkey)"],
    included_id: ["Tiket Turkish Airlines", "Visa Umroh & Turki", "Hotel Bintang 5 (Makkah/Madinah)", "Hotel Bintang 4 (Turki)"],
    notes: ["Schedule subject to change based on flights"],
    notes_id: ["Jadwal dapat berubah menyesuaikan penerbangan"]
  },
  {
    id: "cairo-alexandria-7d",
    title: "Vacation to Egypt & Cairo",
    title_id: "Liburan ke Mesir & Kairo",
    duration: "7 Days 6 Nights",
    duration_id: "7 Hari 6 Malam",
    price: "",
    rawPrice: 0,
    category: "Mesir",
    // -------------------------------------------------------------------------
    // REPLACE THIS IMAGE WITH YOUR GOOGLE DRIVE LINK
    // Format: https://drive.google.com/uc?export=view&id=YOUR_FILE_ID
    // -------------------------------------------------------------------------
    image: "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortDescription: "See the Giza Pyramids, Sphinx, and Library of Alexandria.",
    shortDescription_id: "Melihat Piramida Giza, Sphinx, dan Perpustakaan Alexandria.",
    fullDescription: "A journey tracing the history of the world's oldest civilization. Visiting Cairo, Giza, and the coastal city of Alexandria.",
    fullDescription_id: "Perjalanan menelusuri sejarah peradaban tertua dunia. Mengunjungi Kairo, Giza, dan kota pesisir Alexandria.",
    itinerary: [
      { day: 1, title: "Jakarta - Cairo", title_id: "Jakarta - Kairo", description: "Flight to Cairo.", description_id: "Penerbangan ke Kairo." },
      { day: 2, title: "Giza Pyramids", title_id: "Piramida Giza", description: "Visit 3 Great Pyramids and Sphinx. Visit Papyrus factory.", description_id: "Mengunjungi 3 Piramida Besar dan Sphinx. Mengunjungi pabrik Papyrus." },
      { day: 3, title: "Cairo - Alexandria", title_id: "Kairo - Alexandria", description: "Travel to Alexandria, visit Qaitbay Citadel and Montazah Garden.", description_id: "Perjalanan ke Alexandria, mengunjungi Benteng Qaitbay dan Taman Montazah." },
      { day: 4, title: "Alexandria - Cairo", title_id: "Alexandria - Kairo", description: "Return to Cairo, Dinner Cruise on the Nile River.", description_id: "Kembali ke Kairo, Makan Malam Cruise di Sungai Nil." },
      { day: 5, title: "Old Cairo", title_id: "Old Cairo", description: "Visit Hanging Church, Amr bin Ash Mosque, and Egyptian Museum.", description_id: "Mengunjungi Hanging Church, Masjid Amr bin Ash, dan Museum Mesir." },
      { day: 6, title: "Khan El Khalili", title_id: "Khan El Khalili", description: "Souvenir center and oldest traditional market. Airport transfer.", description_id: "Pusat oleh-oleh dan pasar tradisional tertua. Pengantaran ke bandara." },
      { day: 7, title: "Arrival in Jakarta", title_id: "Tiba di Jakarta", description: "Arrive back in Indonesia.", description_id: "Tiba kembali di Indonesia." }
    ],
    included: ["Flight Ticket", "4-Star Hotel", "Fullboard Meals", "Entrance Fees", "Nile Cruise Dinner"],
    included_id: ["Tiket Pesawat", "Hotel Bintang 4", "Makan Fullboard", "Tiket Masuk Wisata", "Makan Malam Nile Cruise"],
    notes: ["Egypt Visa on Arrival $25 (assistance provided)"],
    notes_id: ["Visa on Arrival Mesir $25 (dibantu pengurusan)"]
  },
  {
    id: "umroh-plus-dubai-12d",
    title: "Umrah Plus Dubai 12 Days",
    title_id: "Umroh Plus Dubai 12 Hari",
    duration: "12 Days 11 Nights",
    duration_id: "12 Hari 11 Malam",
    price: "Rp 36.500.000",
    rawPrice: 36500000,
    category: "Umroh Plus",
    image: "https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shortDescription: "Perform Umrah worship followed by a luxury vacation in Dubai.",
    shortDescription_id: "Menunaikan ibadah Umroh dilanjutkan liburan mewah di Dubai.",
    fullDescription: "Experience the perfect blend of spiritual journey in the Holy Land and modern luxury in Dubai. Visit the magnificent Burj Khalifa and enjoy the thrill of Desert Safari.",
    fullDescription_id: "Rasakan perpaduan sempurna perjalanan spiritual di Tanah Suci dan kemewahan modern di Dubai. Kunjungi Burj Khalifa yang megah dan nikmati serunya Safari Gurun.",
    itinerary: [
      { day: 1, title: "Jakarta - Dubai", title_id: "Jakarta - Dubai", description: "Flight to Dubai. Arrival and hotel check-in.", description_id: "Penerbangan ke Dubai. Tiba dan check-in hotel." },
      { day: 2, title: "Dubai City Tour", title_id: "Dubai City Tour", description: "Visit Burj Khalifa, Dubai Mall, and Photo stop at Burj Al Arab.", description_id: "Mengunjungi Burj Khalifa, Dubai Mall, dan foto stop di Burj Al Arab." },
      { day: 3, title: "Desert Safari", title_id: "Safari Gurun", description: "Free morning, afternoon Desert Safari with BBQ Dinner.", description_id: "Pagi bebas, sore Safari Gurun dengan Makan Malam BBQ." },
      { day: 4, title: "Dubai - Madinah", title_id: "Dubai - Madinah", description: "Flight to Madinah. Check-in hotel and rest.", description_id: "Penerbangan ke Madinah. Check-in hotel dan istirahat." },
      { day: 5, title: "Madinah Ziyarat", title_id: "Ziarah Madinah", description: "Raudhah, Tomb of the Prophet, and Baqi Cemetery.", description_id: "Raudhah, Makam Rasulullah, dan Pemakaman Baqi." },
      { day: 6, title: "Outer Ziyarat", title_id: "Ziarah Luar", description: "Visit Quba Mosque and Date Farm.", description_id: "Mengunjungi Masjid Quba dan Kebun Kurma." },
      { day: 7, title: "To Makkah", title_id: "Menuju Makkah", description: "Miqat at Bir Ali, travel to Makkah, Perform Umrah.", description_id: "Miqat di Bir Ali, perjalanan ke Makkah, laksanakan Umroh." },
      { day: 8, title: "Makkah Ibadah", title_id: "Ibadah Makkah", description: "Focus on worship at Masjidil Haram.", description_id: "Fokus ibadah di Masjidil Haram." },
      { day: 9, title: "Makkah Ziyarat", title_id: "Ziarah Makkah", description: "Jabal Rahmah, Mina, Muzdalifah.", description_id: "Jabal Rahmah, Mina, Muzdalifah." },
      { day: 10, title: "Jeddah Tour", title_id: "Wisata Jeddah", description: "Tawaf Wada, travel to Jeddah, visit Corniche and Balad.", description_id: "Tawaf Wada, perjalanan ke Jeddah, kunjungi Corniche dan Balad." },
      { day: 11, title: "Flight to Jakarta", title_id: "Penerbangan ke Jakarta", description: "Transfer to airport for return flight.", description_id: "Pengantaran ke bandara untuk penerbangan pulang." },
      { day: 12, title: "Arrival in Jakarta", title_id: "Tiba di Jakarta", description: "Arrive back in the homeland safely.", description_id: "Tiba kembali di tanah air dengan selamat." }
    ],
    included: ["Flight Ticket (Emirates/Etihad)", "Umrah & Dubai Visa", "5-Star Hotel (Makkah/Madinah)", "4-Star Hotel (Dubai)", "Fullboard Meals"],
    included_id: ["Tiket Pesawat (Emirates/Etihad)", "Visa Umroh & Dubai", "Hotel Bintang 5 (Makkah/Madinah)", "Hotel Bintang 4 (Dubai)", "Makan Fullboard"],
    notes: ["Passport must be valid for 6 months", "Meningitis Vaccine Required"],
    notes_id: ["Paspor wajib berlaku minimal 6 bulan", "Wajib Vaksin Meningitis"]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "g1", image: "https://drive.google.com/uc?export=view&id=1jjqOmveKhBKXYXwFgPx68kBUEyKJAnzp", caption: "Beauty of Masjid Nabawi", caption_id: "Keindahan Masjid Nabawi", location: "Madinah", location_id: "Madinah" },
  { id: "g2", image: "https://images.unsplash.com/photo-1683874350903-8151d987fef4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", caption: "Istanbul Scenery", caption_id: "Pemandangan Istanbul", location: "Turkey", location_id: "Turki" },
  { id: "g3", image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", caption: "Majestic Dubai", caption_id: "Dubai yang Megah", location: "Dubai", location_id: "Dubai" },
  { id: "g4", image: "https://images.unsplash.com/photo-1525604529863-915380184a43?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", caption: "Giza Pyramids", caption_id: "Piramida Giza", location: "Egypt", location_id: "Mesir" },
  { id: "g5", image: "https://images.unsplash.com/photo-1529066516367-36973222c957?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", caption: "Dead Sea Wonder", caption_id: "Keajaiban Laut Mati", location: "Jordan", location_id: "Yordania" },
  { id: "g6", image: "https://images.unsplash.com/photo-1630158922952-a92c88afbc4c?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", caption: "Amman City", caption_id: "Kota Amman", location: "Jordan", location_id: "Yordania" },
  // ----------------------------------------------------------------------------------
  //  NEW EGYPT GALLERY ITEMS - REPLACE IMAGES WITH YOUR GOOGLE DRIVE LINKS
  // ----------------------------------------------------------------------------------
  { 
    id: "g7-egypt-1", 
    // REPLACE THIS: https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_1
    image: "https://drive.usercontent.google.com/download?id=1jjqOmveKhBKXYXwFgPx68kBUEyKJAnzp&export=view&authuser=0", 
    caption: "Egypt Trip Moment 1", 
    caption_id: "Momen Wisata Mesir 1", 
    location: "Egypt", 
    location_id: "Mesir" 
  },
  { 
    id: "g8-egypt-2", 
    // REPLACE THIS: https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_2
    image: "https://drive.google.com/uc?export=view&id=1jjqOmveKhBKXYXwFgPx68kBUEyKJAnzp", 
    caption: "Egypt Trip Moment 2", 
    caption_id: "Momen Wisata Mesir 2", 
    location: "Egypt", 
    location_id: "Mesir" 
  },
  { 
    id: "g9-egypt-3", 
    // REPLACE THIS: https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_3
    image: "https://drive.google.com/uc?export=view&id=1jjqOmveKhBKXYXwFgPx68kBUEyKJAnzp", 
    caption: "Egypt Trip Moment 3", 
    caption_id: "Momen Wisata Mesir 3", 
    location: "Egypt", 
    location_id: "Mesir" 
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "tips-umroh-pertama",
    title: "5 Tips for First-Time Umrah Preparation",
    title_id: "5 Tips Persiapan Umroh Pertama Kali",
    summary: "Prepare yourself physically and mentally before departing to the Holy Land with this complete guide.",
    summary_id: "Persiapkan diri secara fisik dan mental sebelum berangkat ke Tanah Suci dengan panduan lengkap ini.",
    content: "Full article content about Umrah preparation...",
    content_id: "Isi artikel lengkap mengenai persiapan umroh...",
    date: "May 10, 2024",
    date_id: "10 Mei 2024",
    image: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    author: "Admin Cassio"
  },
  {
    id: "waktu-terbaik-turki",
    title: "When is the Best Time to Visit Turkey?",
    title_id: "Kapan Waktu Terbaik Mengunjungi Turki?",
    summary: "Check out this seasonal guide to Turkey to maximize your vacation, whether you're looking for snow or tulips.",
    summary_id: "Simak panduan musim di Turki ini untuk memaksimalkan liburan Anda, baik mencari salju maupun tulip.",
    content: "Full article content about seasons in Turkey...",
    content_id: "Isi artikel lengkap mengenai musim di Turki...",
    date: "April 22, 2024",
    date_id: "22 April 2024",
    image: "https://images.unsplash.com/photo-1676569020424-a0646247a6c7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    author: "Admin Cassio"
  },
  {
    id: "oleh-oleh-dubai",
    title: "7 Must-Buy Souvenirs from Dubai",
    title_id: "7 Oleh-oleh Wajib Dibeli dari Dubai",
    summary: "Don't come home empty-handed, here are recommendations for authentic souvenirs from Dubai.",
    summary_id: "Jangan pulang tangan kosong, ini rekomendasi oleh-oleh otentik dari Dubai.",
    content: "Full article content about souvenirs...",
    content_id: "Isi artikel lengkap mengenai oleh-oleh...",
    date: "March 15, 2024",
    date_id: "15 Maret 2024",
    image: "https://images.unsplash.com/photo-1696880443924-5c220d9a13c2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    author: "Admin Cassio"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "H. Ahmad Fauzi",
    role: "Umrah Pilgrim 2023",
    role_id: "Jamaah Umroh 2023",
    text: "Service was very satisfying, hotel was very close to the mosque. The guide was patient and knowledgeable. Barakallah Cassiopeia Tour & Travel.",
    text_id: "Pelayanan sangat memuaskan, hotel sangat dekat masjid. Pembimbing sabar dan berilmu. Barakallah Cassiopeia Tour & Travel.",
    stars: 5
  },
  {
    id: 2,
    name: "Sarah Amelia",
    role: "Turkey Tourist 2023",
    role_id: "Turis Turki 2023",
    text: "Trip to Turkey was very memorable! Itinerary was packed but relaxed. The local guide spoke fluent Indonesian. Loved Cappadocia so much.",
    text_id: "Trip ke Turki sangat berkesan! Itinerary padat tapi santai. Guide lokal lancar bahasa Indonesia. Suka banget sama Cappadocia.",
    stars: 5
  },
  {
    id: 3,
    name: "Budi Santoso",
    role: "Dubai Tourist 2024",
    role_id: "Turis Dubai 2024",
    text: "Family vacation to Dubai was easy thanks to Cassiopeia Tour & Travel. Desert safari was a blast! The food provided suited our taste buds.",
    text_id: "Liburan keluarga ke Dubai jadi mudah berkat Cassiopeia Tour & Travel. Safari gurun seru banget! Makanan yang disediakan cocok di lidah.",
    stars: 4
  },
  {
    id: 4,
    name: "Siti Nurhaliza",
    role: "Umrah Plus Pilgrim 2024",
    role_id: "Jamaah Umroh Plus 2024",
    text: "Alhamdulillah could perform Umrah plus travel to Turkey. Everything was well managed, from visas to luggage. Recommended travel!",
    text_id: "Alhamdulillah bisa umroh plus jalan-jalan ke Turki. Semua diurus dengan baik, dari visa sampai koper. Travel recommended!",
    stars: 5
  },
  {
    id: 5,
    name: "Rahmat Hidayat",
    role: "Egypt Tourist 2023",
    role_id: "Turis Mesir 2023",
    text: "Dream of seeing Pyramids finally came true. The tour leader was fun and very helpful in explaining ancient Egyptian history.",
    text_id: "Mimpi melihat Piramida akhirnya terwujud. Tour leadernya asik dan sangat membantu menjelaskan sejarah Mesir kuno.",
    stars: 5
  },
  {
    id: 6,
    name: "Dewi Lestari",
    role: "Aqsa Pilgrim 2024",
    role_id: "Jamaah Aqsa 2024",
    text: "An extraordinary journey. Was worried about safety, but turns out Cassiopeia Tour & Travel team ensured everything was safe.",
    text_id: "Perjalanan yang luar biasa. Sempat khawatir soal keamanan, tapi ternyata tim Cassiopeia Tour & Travel menjamin semua aman.",
    stars: 5
  }
];