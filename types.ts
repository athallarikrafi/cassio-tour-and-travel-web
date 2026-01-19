/**
 * types.ts - Data Definitions
 */

// Represents a single day in a trip itinerary
export interface ItineraryDay {
  day: number;
  title: string;
  title_id?: string;
  description: string;
  description_id?: string; 
}

// Represents a full travel package
export interface TravelPackage {
  id: string;
  title: string;
  title_id?: string;
  duration: string;
  duration_id?: string;
  
  category: 'Dubai' | 'Turki' | 'Mesir' | 'Umroh' | 'Umroh Plus' | 'Eropa' | 'Asia';
  
  image: string;
  gallery?: string[];
  
  shortDescription: string;
  shortDescription_id?: string;
  fullDescription: string;
  fullDescription_id?: string;
  
  itinerary: ItineraryDay[];
  
  included: string[];
  included_id?: string[];
  notes: string[];
  notes_id?: string[];
}

export interface GalleryItem {
  id: string;
  image: string;
  caption: string;
  caption_id?: string;
  location: string;
  location_id?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  title_id?: string;
  summary: string;
  summary_id?: string;
  content: string;
  content_id?: string;
  date: string;
  date_id?: string;
  image: string;
  author: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  role_id?: string;
  text: string;
  text_id?: string;
  stars: number;
}