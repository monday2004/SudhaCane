export type NavPage = 'home' | 'fleet' | 'gallery' | 'service-areas' | 'menu-blends' | 'calculator' | 'booking';

export interface FleetUnit {
  id: string;
  title: string;
  badge: string;
  capacity: string;
  setupTime: string;
  emissions: string;
  description: string;
  features: string[];
  image: string;
  idealFor: string;
  specs: {
    dimensions: string;
    power: string;
    throughput: string;
    extractionType: string;
  };
}

export interface JuiceBlend {
  id: string;
  name: string;
  tagline: string;
  description: string;
  ingredients: string[];
  calories: string;
  sweetnessLevel: number; // 1 to 5
  citrusLevel: number;    // 1 to 5
  isPopular?: boolean;
  accentColor: string;
  image?: string;
}

export interface EventPackage {
  id: string;
  title: string;
  badge?: string;
  guestRange: string;
  pricePerGuest: string;
  setupFee: string;
  features: string[];
  vehicleOption: string;
  idealFor: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'weddings' | 'corporate' | 'birthdays' | 'festivals' | 'live-juicing';
  image: string;
  caption: string;
  location: string;
  guestCount?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  eventType: string;
  rating: number;
}

export interface BookingFormData {
  name: string;
  phone: string;
  date: string;
  location: string;
  eventType: string;
  guestCount: number;
  notes: string;
  selectedBlends: string[];
  fleetPreference: string;
  customBrandingRequested: boolean;
}

export interface BrandCustomizerState {
  brandName: string;
  slogan: string;
  cupColor: string; // e.g. '#0D4731' or '#D97706' or '#1E3A8A'
  logoStyle: 'minimal' | 'bold' | 'gold' | 'nature';
  menuBlend1: string;
  menuBlend2: string;
  wrapStyle: 'full-wrap' | 'front-logo' | 'eco-kraft';
}

export interface ConciergeMessage {
  id: string;
  sender: 'user' | 'concierge';
  text: string;
  timestamp: string;
}
