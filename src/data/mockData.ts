import { FleetUnit, JuiceBlend, EventPackage, GalleryItem, Testimonial } from '../types';

import heroImg from '../assets/images/hero_sugarcane_catering_1784975715587.jpg';
import fleetImg from '../assets/images/fleet_mobile_vans_1784975730788.jpg';
import juicingImg from '../assets/images/live_juicing_extraction_1784975743631.jpg';
import miniImg from '../assets/images/corporate_mini_station_1784975758635.jpg';

export { heroImg, fleetImg, juicingImg, miniImg };

export const FLEET_UNITS: FleetUnit[] = [
  {
    id: 'grand-kiosk',
    title: 'The Grand Kiosk',
    badge: 'LUXURY & HIGH VOLUME',
    capacity: '200+ Guests',
    setupTime: '25-Min Setup',
    emissions: 'Dual Heavy Extractor',
    description: 'Bespoke timber & brass dual-extraction kiosk designed for grand wedding receptions, gala dinners, and large corporate summits.',
    features: [
      '200+ Guests Capacity',
      'Live Dual-Extraction',
      'Integrated LED Warm Lighting',
      'High-Speed Chilling Unit',
      'Custom Overhead Banner'
    ],
    image: heroImg,
    idealFor: 'Weddings, Corporate Summits, Festivals & Galas',
    specs: {
      dimensions: '8ft x 6ft x 7.5ft',
      power: 'Standard 110V (15A) or Silent Generator',
      throughput: '180 Cups / Hour',
      extractionType: 'Dual Stainless Steel Roller Crushing'
    }
  },
  {
    id: 'vitality-cart',
    title: 'Vitality Cart',
    badge: 'BOUTIQUE & RUSTIC',
    capacity: '50 - 180 Guests',
    setupTime: '20-Min Setup',
    emissions: 'Ice-Cold Service',
    description: 'Rustic wooden mobile cart that brings intimate charm to outdoor lawn parties, garden weddings, and boutique anniversary celebrations.',
    features: [
      'Ice-Cold Live Extraction',
      'Compact Lawn-Friendly Wheels',
      'Organic Bamboo Accessories',
      'Custom Chalkboard Menu',
      'Zero Direct Emissions'
    ],
    image: juicingImg,
    idealFor: 'Garden Weddings, Intimate Birthdays, Lawn Parties',
    specs: {
      dimensions: '6ft x 4ft x 6ft',
      power: 'Standard 110V Outlet',
      throughput: '120 Cups / Hour',
      extractionType: 'Precision Quiet Extractor'
    }
  },
  {
    id: 'sprint-peddler',
    title: 'Sprint Peddler',
    badge: 'AGILE & ENERGETIC',
    capacity: '50 - 150 Guests',
    setupTime: '15-Min Setup',
    emissions: 'Mobile Pop-Up Unit',
    description: 'Nimble electric juice peddler vehicle engineered for street pop-ups, product activations, and fast outdoor brand marketing events.',
    features: [
      '15-Min Ultra Setup',
      'Mobile Electric Vehicle',
      'Full Body Wrap Surface',
      'Built-in Sound System',
      'High Mobility'
    ],
    image: fleetImg,
    idealFor: 'Product Launches, Brand Pop-Ups, Street Events',
    specs: {
      dimensions: '7ft x 3.5ft x 5.5ft',
      power: 'Built-in Lithium Battery + 110V Backup',
      throughput: '100 Cups / Hour',
      extractionType: 'Compact High-Torque Crusher'
    }
  },
  {
    id: 'corporate-mini',
    title: 'Corporate Mini',
    badge: 'INDOOR OPTIMIZED',
    capacity: '20 - 100 Guests',
    setupTime: '10-Min Setup',
    emissions: 'Zero Emissions',
    description: 'Sleek, whisper-quiet indoor juicing station designed for corporate office pantries, conference breakout rooms, and indoor trade show booths.',
    features: [
      'Indoor Hallway Friendly',
      'Zero Emissions & Ultra Quiet',
      'Clean Spill-Proof Drip System',
      'Countertop Compact Footprint',
      'Modern Stainless Steel Finish'
    ],
    image: miniImg,
    idealFor: 'Office Wellness Days, Conferences, Board Meetings',
    specs: {
      dimensions: '4ft x 2.5ft x 4ft',
      power: 'Standard 110V Wall Plug',
      throughput: '80 Cups / Hour',
      extractionType: 'Enclosed Hygienic Roller System'
    }
  }
];

export const JUICE_BLENDS: JuiceBlend[] = [
  {
    id: 'classic-pure',
    name: 'Classic Pure Cane',
    tagline: '100% Unrefined Artisanal Vitality',
    description: 'Fresh raw sugarcane crushed straight into your cup. Naturally sweet, packed with electrolytes, minerals, and plant vitality.',
    ingredients: ['Raw Sugarcane Stalks'],
    calories: '110 kcal',
    sweetnessLevel: 5,
    citrusLevel: 1,
    isPopular: true,
    accentColor: '#15803D'
  },
  {
    id: 'citrus-twist',
    name: 'Citrus Cane Twist',
    tagline: 'Zesty Lime & Fresh Garden Mint',
    description: 'Our most requested wedding blend! Cold-pressed sugarcane balanced with crushed Key Lime juice and hand-torn organic mint leaves.',
    ingredients: ['Sugarcane', 'Fresh Key Lime', 'Garden Mint', 'Crushed Ice'],
    calories: '105 kcal',
    sweetnessLevel: 4,
    citrusLevel: 4,
    isPopular: true,
    accentColor: '#65A30D'
  },
  {
    id: 'ginger-spike',
    name: 'Ginger Spike Vitality',
    tagline: 'Organic Ginger & Himalayan Pink Salt',
    description: 'A invigorated kick of cold-pressed organic ginger juice, pink salt, and cane juice. Perfect for corporate wellness and energizing crowds.',
    ingredients: ['Sugarcane', 'Organic Ginger Root', 'Himalayan Pink Salt', 'Lemon'],
    calories: '115 kcal',
    sweetnessLevel: 3,
    citrusLevel: 3,
    isPopular: true,
    accentColor: '#D97706'
  },
  {
    id: 'spiced-cooler',
    name: 'Spiced Pepper Cooler',
    tagline: 'Roasted Cumin & Chaat Masala',
    description: 'A traditional Indian street-style refresher infused with roasted cumin, black salt, and a pinch of chat spice for savory zest.',
    ingredients: ['Sugarcane', 'Roasted Cumin', 'Chaat Masala', 'Black Salt', 'Lime'],
    calories: '108 kcal',
    sweetnessLevel: 3,
    citrusLevel: 4,
    accentColor: '#B45309'
  },
  {
    id: 'tropical-passion',
    name: 'Tropical Passion Cane',
    tagline: 'Exotic Passionfruit & Lime Infusion',
    description: 'Real passion fruit seed pulp blended with chilled raw sugarcane juice for a vibrant, fragrant tropical party hit.',
    ingredients: ['Sugarcane', 'Fresh Passion Fruit Pulp', 'Lime Juice'],
    calories: '120 kcal',
    sweetnessLevel: 4,
    citrusLevel: 4,
    accentColor: '#EA580C'
  },
  {
    id: 'aloe-detox',
    name: 'Aloe Cane Hydrator',
    tagline: 'Fresh Aloe Vera & Crisp Cucumber',
    description: 'Ultra-hydrating blend featuring fresh aloe vera gel, cucumber ribbons, and light sugarcane juice. Refreshment redefined.',
    ingredients: ['Sugarcane', 'Organic Aloe Gel', 'Crisp Cucumber', 'Lime'],
    calories: '95 kcal',
    sweetnessLevel: 2,
    citrusLevel: 2,
    accentColor: '#047857'
  }
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'intimate',
    title: 'Boutique Celebration',
    badge: 'Popular for Birthdays & Lawn Parties',
    guestRange: 'Up to 75 Guests',
    pricePerGuest: '$6.50',
    setupFee: '$150',
    vehicleOption: 'Vitality Cart or Sprint Peddler',
    idealFor: 'Intimate birthdays, baby showers, garden anniversaries',
    features: [
      '2 Hours of Unlimited Live Juicing',
      'Choose Any 3 Signature Blends',
      '1 Professional Juicing Specialist',
      'Eco-Friendly Biodegradable Sugarcane Cups',
      'Standard Setup & Breakdown Included'
    ]
  },
  {
    id: 'wedding-luxe',
    title: 'Grand Wedding Luxe',
    badge: 'MOST POPULAR',
    guestRange: '75 - 250 Guests',
    pricePerGuest: '$5.50',
    setupFee: '$200',
    vehicleOption: 'The Grand Kiosk or Vitality Cart',
    idealFor: 'Wedding receptions, sangeets, cocktail hours',
    features: [
      '3 Hours of Unlimited Live Juicing',
      'All 6 Signature Blends Included',
      '2 Uniformed Juicing Specialists',
      'Custom Branded Cup Sleeves with Bride & Groom Initials',
      'Bespoke Chalkboard / Framed Wooden Menu',
      'Ice-Cold Chilling & Garnishes Bar'
    ]
  },
  {
    id: 'corporate-wellness',
    title: 'Corporate Vitality Summit',
    badge: 'Tailored for Offices & Tech Corridors',
    guestRange: '100 - 500+ Guests',
    pricePerGuest: '$4.80',
    setupFee: '$250',
    vehicleOption: 'Corporate Mini or The Grand Kiosk',
    idealFor: 'Company anniversaries, wellness days, product launches',
    features: [
      '4 Hours Flexible Live Juicing Service',
      'Custom Full Vinyl Fleet Wrap or Desk Branding',
      '3 Uniformed Juicing Specialists',
      'Custom Cup Sleeves with Company Logo',
      'Custom Menu Blend Naming (e.g., "TechCorp Refresher")',
      'Itemized CO2 Impact & Health Report'
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Grand Kiosk at Evening Garden Wedding',
    category: 'weddings',
    image: heroImg,
    caption: 'Fairy lights illuminating our timber Grand Kiosk as guests queued for fresh Citrus Cane Twist.',
    location: 'Napa Valley Estate, CA',
    guestCount: '220 Guests'
  },
  {
    id: 'gal-2',
    title: 'Live Cold-Press Sugarcane Extraction',
    category: 'live-juicing',
    image: juicingImg,
    caption: 'Fresh organic sugarcane stalks pressed live in front of party guests.',
    location: 'Coastal District Lawn',
    guestCount: '150 Guests'
  },
  {
    id: 'gal-3',
    title: 'Ganna Express Fleet at Sunset',
    category: 'festivals',
    image: fleetImg,
    caption: 'Mobile fleet parked ready for a summer music festival crowd.',
    location: 'Downtown Arts Plaza',
    guestCount: '500+ Guests'
  },
  {
    id: 'gal-4',
    title: 'Corporate Wellness Day Setup',
    category: 'corporate',
    image: miniImg,
    caption: 'Corporate Mini station delivering zero-emissions refreshers inside TechCorp headquarters.',
    location: 'Silicon Valley Campus',
    guestCount: '350 Employees'
  },
  {
    id: 'gal-5',
    title: 'Custom Cup Sleeves & Fresh Lime Juice',
    category: 'weddings',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    caption: 'Chilled sugarcane juice garnished with mint and custom monogrammed sleeves.',
    location: 'Malibu Ocean Terrace',
    guestCount: '180 Guests'
  },
  {
    id: 'gal-6',
    title: 'Festive Birthday Party Bar',
    category: 'birthdays',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=80',
    caption: 'Vitality Cart keeping guests cool with Ginger Spike and Tropical Passion blends.',
    location: 'Suburban Estate Lawn',
    guestCount: '85 Guests'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'The perfect addition to our corporate wellness day. Refreshing, hygienic, and perfectly branded. Our employees loved watching the live juicing process!',
    author: 'Anish Kapadia',
    role: 'HR Director',
    company: 'TechCorp',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    eventType: 'Corporate Wellness Summit',
    rating: 5
  },
  {
    id: 'test-2',
    quote: 'Ganna Express was the highlight of our wedding reception! The Citrus Cane Twist with fresh mint was an absolute hit with all our guests. The Grand Kiosk looked stunning under the fairy lights.',
    author: 'Priya & Rahul Sharma',
    role: 'Bride & Groom',
    company: 'Napa Valley Wedding',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    eventType: 'Wedding Reception',
    rating: 5
  },
  {
    id: 'test-3',
    quote: 'Extremely professional team! Setup took less than 20 minutes, the sugarcane juicer machine was spotlessly clean, and the custom cup sleeves with our company logo made for amazing photos.',
    author: 'Marcus Vance',
    role: 'VP of Operations',
    company: 'Apex Media Group',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    eventType: 'Product Launch Pop-Up',
    rating: 5
  }
];

export const SERVICE_AREAS = [
  {
    name: 'Metro Downtown',
    description: 'High-density urban venues, hotel banquet halls, rooftop lounges & convention centers.',
    status: 'Active Daily Service',
    highlights: ['15-min response guarantee', 'Indoor & Outdoor permitted', 'Zero transport surcharge']
  },
  {
    name: 'Coastal Districts',
    description: 'Beachside clubs, luxury oceanfront estates, yacht harbors, and resort lawn receptions.',
    status: 'Active Daily Service',
    highlights: ['Rust-resistant marine setup', 'Ice replenishment trucks', 'Sunset slot priority']
  },
  {
    name: 'Tech Corridors',
    description: 'Corporate headquarters, innovation parks, startup campuses, and developer conferences.',
    status: 'Active Daily Service',
    highlights: ['CO2 sustainability logs', 'Custom brand wraps', 'Indoor whisper-quiet units']
  },
  {
    name: 'Suburban Estates',
    description: 'Private residential lawns, winery estates, golf clubs, and country house celebrations.',
    status: 'Active Daily Service',
    highlights: ['Turf-safe lightweight wheels', 'Quiet soundscape', 'Self-powered option']
  },
  {
    name: 'Regional Events (200+ guests)',
    description: 'Multi-day music festivals, state fairs, cultural celebrations, and sports tournaments.',
    status: 'Scheduled Freight Fleet',
    highlights: ['Dual-extraction kiosks', 'Dedicated power generators', 'High volume 500+ cups/hr']
  }
];
