/**
 * constants.ts - The "Database"
 */

import { BlogPost, GalleryItem, TravelPackage, Testimonial } from "./types";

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
    category: "Umroh",
    image: "https://images.unsplash.com/photo-1713239060784-e6ed820a0715?q=80&w=765&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1713239060784-e6ed820a0715?q=80&w=765&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1170&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531872659392-50d4f13df65d?q=80&w=800&auto=format&fit=crop"
    ],
    shortDescription: "Solemn worship with 4-star hotel facilities near Masjidil Haram.",
    shortDescription_id: "Ibadah khusyuk dengan fasilitas hotel bintang 4 dekat Masjidil Haram.",
    fullDescription: "Enjoy a comfortable spiritual journey with our Regular Umrah package.",
    fullDescription_id: "Nikmati perjalanan spiritual yang nyaman dengan paket Umroh Reguler kami.",
    itinerary: [
      { day: 1, title: "Departure", title_id: "Keberangkatan", description: "Gather at airport.", description_id: "Berkumpul di Bandara." },
      { day: 9, title: "Arrival", title_id: "Tiba", description: "Arrive safely.", description_id: "Tiba dengan selamat." }
    ],
    included: ["Flight Tickets", "Umrah Visa", "4-Star Hotel"],
    included_id: ["Tiket Pesawat", "Visa Umroh", "Hotel Bintang 4"],
    notes: ["Passport must be valid"],
    notes_id: ["Paspor wajib berlaku"]
  },
  {
    id: "turki-tulip-10d",
    title: "Best of Turkey: Istanbul & Cappadocia",
    title_id: "Best of Turkey: Istanbul & Cappadocia",
    duration: "10 Days 9 Nights",
    duration_id: "10 Hari 9 Malam",
    category: "Turki",
    image: "https://images.unsplash.com/photo-1669111957493-5decbb7418d8?q=80&w=687&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1669111957493-5decbb7418d8?q=80&w=687&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1683874350903-8151d987fef4?q=80&w=1170&auto=format&fit=crop"
    ],
    shortDescription: "Explore historical Istanbul and Cappadocia.",
    shortDescription_id: "Jelajahi keindahan sejarah Istanbul dan Cappadocia.",
    fullDescription: "A complete tour package visiting two continents.",
    fullDescription_id: "Paket wisata lengkap mengunjungi dua benua.",
    itinerary: [],
    included: ["Flight Tickets", "Hotel", "Guide"],
    included_id: ["Tiket Pesawat", "Hotel", "Guide"],
    notes: [],
    notes_id: []
  },
  {
    id: "dubai-luxury-5d",
    title: "Dubai Luxury Escape",
    title_id: "Dubai Luxury Escape",
    duration: "5 Days 4 Nights",
    duration_id: "5 Hari 4 Malam",
    category: "Dubai",
    image: "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?q=80&w=735&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?q=80&w=735&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=687&auto=format&fit=crop"
    ],
    shortDescription: "Luxury vacation and Desert Safari.",
    shortDescription_id: "Liburan mewah dan Safari Gurun.",
    fullDescription: "Experience the luxury of Dubai.",
    fullDescription_id: "Rasakan kemewahan Dubai.",
    itinerary: [],
    included: ["Hotel", "Breakfast", "Safari"],
    included_id: ["Hotel", "Sarapan", "Safari"],
    notes: [],
    notes_id: []
  },
  {
    id: "umroh-plus-turki-12d",
    title: "Umrah Plus Turkey 12 Days",
    title_id: "Umroh Plus Turki 12 Hari",
    duration: "12 Days 11 Nights",
    duration_id: "12 Hari 11 Malam",
    category: "Umroh Plus",
    image: "https://images.unsplash.com/photo-1604655983671-9d03650f604c?q=80&w=1074&auto=format&fit=crop",
    shortDescription: "Umrah worship followed by Turkey tour.",
    shortDescription_id: "Ibadah Umroh dilanjutkan wisata Turki.",
    fullDescription: "Perfect combination of spiritual and history.",
    fullDescription_id: "Kombinasi sempurna spiritual dan sejarah.",
    itinerary: [],
    included: ["Turkish Airlines", "Visa", "Hotel"],
    included_id: ["Tiket Pesawat", "Visa", "Hotel"],
    notes: [],
    notes_id: []
  },
  {
    id: "cairo-alexandria-7d",
    title: "Vacation to Egypt & Cairo",
    title_id: "Liburan ke Mesir & Kairo",
    duration: "7 Days 6 Nights",
    duration_id: "7 Hari 6 Malam",
    category: "Mesir",
    image: "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?q=80&w=1170&auto=format&fit=crop",
    shortDescription: "Pyramids and Alexandria.",
    shortDescription_id: "Piramida dan Alexandria.",
    fullDescription: "Trace history of oldest civilization.",
    fullDescription_id: "Menelusuri sejarah peradaban tertua.",
    itinerary: [],
    included: ["Flight", "Hotel", "Nile Cruise"],
    included_id: ["Tiket", "Hotel", "Nile Cruise"],
    notes: [],
    notes_id: []
  },
  {
    id: "umroh-plus-dubai-12d",
    title: "Umrah Plus Dubai 12 Days",
    title_id: "Umroh Plus Dubai 12 Hari",
    duration: "12 Days 11 Nights",
    duration_id: "12 Hari 11 Malam",
    category: "Umroh Plus",
    image: "https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=687&auto=format&fit=crop",
    shortDescription: "Umrah followed by luxury Dubai.",
    shortDescription_id: "Umroh dilanjutkan kemewahan Dubai.",
    fullDescription: "Blend of spiritual and modern luxury.",
    fullDescription_id: "Perpaduan spiritual dan kemewahan modern.",
    itinerary: [],
    included: ["Flight", "Visa", "Hotel"],
    included_id: ["Tiket", "Visa", "Hotel"],
    notes: [],
    notes_id: []
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "g1", image: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1170", caption: "Masjid Nabawi", caption_id: "Masjid Nabawi", location: "Madinah", location_id: "Madinah" },
  { id: "g2", image: "https://images.unsplash.com/photo-1683874350903-8151d987fef4?q=80&w=1170", caption: "Istanbul", caption_id: "Istanbul", location: "Turkey", location_id: "Turki" },
  { id: "g3", image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=687", caption: "Dubai", caption_id: "Dubai", location: "Dubai", location_id: "Dubai" },
  { id: "g4", image: "https://images.unsplash.com/photo-1525604529863-915380184a43?q=80&w=1170", caption: "Pyramids", caption_id: "Piramida", location: "Egypt", location_id: "Mesir" }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "tips-umroh-pertama",
    title: "5 Tips for First-Time Umrah",
    title_id: "5 Tips Persiapan Umroh Pertama",
    summary: "Prepare physically and mentally.",
    summary_id: "Persiapkan fisik dan mental.",
    content: "Full content...",
    content_id: "Isi lengkap...",
    date: "May 10, 2024",
    date_id: "10 Mei 2024",
    image: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1170",
    author: "Admin Cassio"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "H. Ahmad Fauzi",
    role: "Umrah Pilgrim 2023",
    role_id: "Jamaah Umroh 2023",
    text: "Service was satisfying.",
    text_id: "Pelayanan memuaskan.",
    stars: 5
  }
];