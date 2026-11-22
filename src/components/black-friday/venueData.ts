import { LucideIcon } from "lucide-react";
import {
  Waves, Utensils, Wifi, Map as MapIcon, Plane, Luggage, Users, Cigarette,
  Beer, DoorClosed, Bed, Wind, Plug, Lock, Lightbulb, PartyPopper, Bath,
  Dumbbell, Flame, Coffee, Umbrella, Languages, LockKeyhole
} from "lucide-react";

export interface FlyerData {
  title: string;
  subtitle: string;
  discount: string;
  dates: string;
  image: string;
}

export interface RoomData {
  image: string;
  title: string;
  originalPrice: string;
  discount25Price: string;
  discount30Price: string;
  savings25: string;
  savings30: string;
  details: string;
}

export interface DestinationData {
  image: string;
  title: string;
  type: string;
  description: string;
}

export interface FacilityItem {
  icon: LucideIcon;
  label: string;
}

export interface MasonryItem {
  src: string;
  size: "small" | "medium" | "large";
  title: string;
}

export interface VenueConfig {
  id: "canggu" | "gilit" | "r-and-r" | "uluwatu";
  name: string;
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroSubtitle: string;
  destinationUrl: string;
  promoCode: string;
  videoSrc: string;
  fallbackVideoSrc?: string;
  heroImage: string;
  ribbon: string[];
  storyImages: string[];
  storyTitle: string;
  storyAccent: string;
  storyText: string;
  flyers: FlyerData[];
  facilities: FacilityItem[];
  rooms: RoomData[];
  destinations: DestinationData[];
  facilitiesGallery: string[];
  masonry: MasonryItem[];
  mapEmbedUrl: string;
  mapTitle: string;
}

export const CANGGU_CONFIG: VenueConfig = {
  id: "canggu",
  name: "Lay Day Canggu",
  eyebrow: "BLACK FRIDAY DIRECT SALE • CANGGU",
  heroTitle: "LAY DAY",
  heroAccent: "CANGGU",
  heroSubtitle: "Born from a love of surf and social chaos. Epicenter of the Batu Bolong tribe.",
  destinationUrl: "https://hotels.cloudbeds.com/reservation/idPO4I#promo=BLACKFRIDAY26- LDC",
  promoCode: "BLACKFRIDAY26- LDC",
  videoSrc: "/black-friday/canggu/promo-video.mp4",
  fallbackVideoSrc: "/black_friday_ld_canggu/NO%20PROMO%20CODE.MP4",
  heroImage: "/lay_day_canggu/beach 2.jpeg",
  ribbon: [
    "/lay_day_canggu/bar 1.jpeg",
    "/lay_day_canggu/bar 2.jpeg",
    "/lay_day_canggu/bar 4.jpeg",
    "/lay_day_canggu/bar 5.jpeg",
    "/lay_day_canggu/bar 6.jpeg",
    "/lay_day_canggu/bar 7.jpeg",
    "/lay_day_canggu/meals 1.jpeg",
    "/lay_day_canggu/swimming_pools.jpeg",
    "/lay_day_canggu/beach 2.jpeg",
  ],
  storyImages: [
    "/lay_day_canggu/bar 1.jpeg",
    "/lay_day_canggu/swimming_pools.jpeg",
    "/lay_day_canggu/bar 6.jpeg",
    "/lay_day_canggu/rooftop_cafe.jpeg",
  ],
  storyTitle: "WHERE THE STORY",
  storyAccent: "BEGAN",
  storyText:
    "Welcome to Lay Day, your ultimate Bali retreat! Nestled in the heart of Canggu, we offer 16 dorms and private rooms for the perfect night's rest. But that's just the beginning. Get ready to experience our legendary bar, multiple swimming pools, and a rooftop cafe. This Black Friday, unlock our steepest direct booking discounts of the year with up to 30% off.",
  flyers: [
    {
      title: "Special Week Kickoff",
      subtitle: "Valid for bookings Nov 23 - Nov 26. Instant 25% off direct bookings.",
      discount: "25% OFF",
      dates: "23.11 – 26.11",
      image: "/black-friday/canggu/flyer-25.jpg",
    },
    {
      title: "Black Friday Mega Drop",
      subtitle: "The ultimate 24-hour rate drop on Nov 27. Exclusive 30% direct booking discount.",
      discount: "30% OFF",
      dates: "27.11 ONLY",
      image: "/black-friday/canggu/flyer-30.jpg",
    },
  ],
  facilities: [
    { icon: Utensils, label: "Restaurant" },
    { icon: Waves, label: "Swimming Pool" },
    { icon: Wifi, label: "Wifi Area" },
    { icon: MapIcon, label: "Outdoor Activity" },
    { icon: Plane, label: "Airport Transfer" },
    { icon: Luggage, label: "Luggage Storage" },
    { icon: Users, label: "Tours & Activities" },
    { icon: Wifi, label: "Free WiFi" },
    { icon: Cigarette, label: "Smoking Area" },
    { icon: Beer, label: "Bar" },
    { icon: DoorClosed, label: "Private Rooms" },
    { icon: Bed, label: "Shared Dorm Rooms" },
    { icon: Wind, label: "Air Conditioning" },
    { icon: Plug, label: "Personal International Power Sockets" },
    { icon: Lock, label: "Individual Lockers" },
    { icon: Lightbulb, label: "Bed Lights" },
    { icon: PartyPopper, label: "Nightly Events" },
    { icon: Bath, label: "Towels" },
  ],
  rooms: [
    {
      image: "/lay_day_canggu/room160k.jpeg",
      title: "STANDARD 6-BED MIXED DORM",
      originalPrice: "IDR 160,000",
      discount25Price: "IDR 120,000",
      discount30Price: "IDR 112,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
    },
    {
      image: "/lay_day_canggu/room180k.jpeg",
      title: "STANDARD 6-FEMALE BED DORM",
      originalPrice: "IDR 180,000",
      discount25Price: "IDR 135,000",
      discount30Price: "IDR 126,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
    },
    {
      image: "/lay_day_canggu/room200k.jpeg",
      title: "DELUXE 6-BED MIXED DORM",
      originalPrice: "IDR 200,000",
      discount25Price: "IDR 150,000",
      discount30Price: "IDR 140,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
    },
    {
      image: "/lay_day_canggu/room220k.jpeg",
      title: "DELUXE 4-BED MIXED DORM",
      originalPrice: "IDR 220,000",
      discount25Price: "IDR 165,000",
      discount30Price: "IDR 154,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
    },
    {
      image: "/lay_day_canggu/room650k.png",
      title: "PRIVATE STANDARD QUEEN ROOM",
      originalPrice: "IDR 650,000",
      discount25Price: "IDR 487,500",
      discount30Price: "IDR 455,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | Queen Bed | Ensuite Bathroom",
    },
    {
      image: "/lay_day_canggu/room700k.png",
      title: "PRIVATE SUPERIOR QUEEN BUNGALOW",
      originalPrice: "IDR 700,000",
      discount25Price: "IDR 525,000",
      discount30Price: "IDR 490,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | Queen Bed | Ensuite Bathroom | Private Balcony",
    },
    {
      image: "/lay_day_canggu/room750k.png",
      title: "PRIVATE SUPERIOR KING BUNGALOW",
      originalPrice: "IDR 750,000",
      discount25Price: "IDR 562,500",
      discount30Price: "IDR 525,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | King Sized Bed | Ensuite Bathroom | Private Balcony",
    },
    {
      image: "/lay_day_canggu/room800k.png",
      title: "PRIVATE DELUXE KING BUNGALOW",
      originalPrice: "IDR 800,000",
      discount25Price: "IDR 600,000",
      discount30Price: "IDR 560,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | King Sized Bed | Ensuite Bathroom | Private Balcony",
    },
  ],
  destinations: [
    { image: "/lay_day_canggu/Sunsets at Echo Beach.jpeg", title: "Sunsets at Echo Beach", type: "beach", description: "One of Canggu's vibrant beaches, where the surf is great and sunsets are just something else!" },
    { image: "/lay_day_canggu/Surf Lessons at Batu Bolong Beach Beach.jpeg", title: "Surf Lessons at Batu Bolong", type: "beach", description: "Another one of Canggu's most popular beaches boasts several surf schools and sunsets." },
    { image: "/lay_day_canggu/Tanah Lot Temple.jpeg", title: "Tanah Lot Temple", type: "temple", description: "One of Bali's most renowned traditional balinese temples on a small rocky island overlooking the ocean." },
    { image: "/lay_day_canggu/Vault Night Club.jpeg", title: "Vault Night Club", type: "activities", description: "One of the locations Lay Day visits with their pubcrawl — Bali's biggest underground nightclub." },
    { image: "/lay_day_canggu/Metto Mondays at Luigi's.jpeg", title: "Metto Mondays at Luigi's", type: "activities", description: "One of the locations Lay Day visits with their pubcrawl — the must-go destination for the Monday party." },
    { image: "/lay_day_canggu/Nirvana Gym.jpeg", title: "Nirvana Gym", type: "activities", description: "A brand-new concept of Health, Wellness, Networking and Co-working — A Social Club, focusing on improving Lives." },
    { image: "/lay_day_canggu/La Brisa Sunday Market.jpeg", title: "La Brisa Sunday Market", type: "activities", description: "La Brisa Sunday Market EVERY SUNDAY 10:00 am - 4:00 pm at Echo Beach, Canggu." },
    { image: "/lay_day_canggu/Love Anchor.jpeg", title: "Love Anchor", type: "activities", description: "Love Anchor markets are open daily with 50+ vendors selling everything from homewares, clothing, jewelry to handmade decor." },
  ],
  facilitiesGallery: [
    "/lay_day_canggu/swimming_pools.jpeg",
    "/lay_day_canggu/bar 1.jpeg",
    "/lay_day_canggu/rooftop_cafe.jpeg",
    "/lay_day_canggu/bar 6.jpeg",
    "/lay_day_canggu/meals 1.jpeg",
  ],
  masonry: [
    { src: "/lay_day_canggu/room700k.png", size: "large", title: "THE VILLA" },
    { src: "/lay_day_canggu/swimming_pools.jpeg", size: "small", title: "POOL SESSIONS" },
    { src: "/lay_day_canggu/meals 1.jpeg", size: "small", title: "ISLAND FLAVORS" },
    { src: "/lay_day_canggu/bar 7.jpeg", size: "medium", title: "SOCIAL BAR" },
    { src: "/lay_day_canggu/rooftop_cafe.jpeg", size: "small", title: "ROOFTOP CAFE" },
  ],
  mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=115.1200%2C-8.6550%2C115.1600%2C-8.6300&layer=mapnik&marker=-8.6425%2C115.1399",
  mapTitle: "Canggu Map",
};

export const GILIT_CONFIG: VenueConfig = {
  id: "gilit",
  name: "Lay Day Gili T",
  eyebrow: "BLACK FRIDAY DIRECT SALE • GILI TRAWANGAN",
  heroTitle: "LAY DAY",
  heroAccent: "GILI T",
  heroSubtitle: "Leave mainland chaos behind. Experience the tropical oasis of Gili Trawangan with unmissable island vibes.",
  destinationUrl: "https://hotels.cloudbeds.com/reservation/4fbPDV#promo=BLACKFRIDAY26- LDGT",
  promoCode: "BLACKFRIDAY26- LDGT",
  videoSrc: "/black-friday/gilit/promo-video.mp4",
  fallbackVideoSrc: "/black_friday_ld_gilit/NO%20PROMO%20CODE.MP4",
  heroImage: "/layday_gilit/hero_gilit_oficial.jpeg",
  ribbon: [
    "/layday_gilit/hero_gilit_oficial.jpeg",
    "/layday_gilit/layday_gilit_picture 1.jpg",
    "/layday_gilit/layday_gilit_picture 2.jpg",
    "/layday_gilit/layday_gilit_picture 3.jpg",
    "/layday_gilit/layday_gilit_picture 4.jpg",
    "/layday_gilit/layday_gilit_picture 5.jpg",
    "/lay_day_gilit/Turtle_Point_Snorkelling.jpeg",
    "/lay_day_gilit/Trawangan_Night_Market.jpeg",
    "/lay_day_gilit/sauna.jpeg",
  ],
  storyImages: [
    "/layday_gilit/hero_gilit_oficial.jpeg",
    "/layday_gilit/layday_gilit_picture 2.jpg",
    "/layday_gilit/layday_gilit_picture 3.jpg",
    "/layday_gilit/layday_gilit_picture 5.jpg",
  ],
  storyTitle: "THE UNFILTERED",
  storyAccent: "GILI LIFE",
  storyText:
    "Welcome to the island that never sleeps! Our Gili Trawangan sanctuary features a massive central pool, thatch-roof beach bar, and unforgettable social island energy. Experience crystal-clear water adventures, turtle snorkeling, and lively island nights with up to 30% direct booking savings.",
  flyers: [
    {
      title: "Special Week Kickoff",
      subtitle: "Valid for bookings Nov 23 - Nov 26. Save 25% on all island dorms & private bungalows.",
      discount: "25% OFF",
      dates: "23.11 – 26.11",
      image: "/black-friday/gilit/flyer-25.jpg",
    },
    {
      title: "Black Friday Finale Drop",
      subtitle: "Nov 27 peak discount drop. Save 30% direct booking on Gili Trawangan.",
      discount: "30% OFF",
      dates: "27.11 ONLY",
      image: "/black-friday/gilit/flyer-30.jpg",
    },
  ],
  facilities: [
    { icon: Utensils, label: "Restaurant" },
    { icon: Coffee, label: "Coffee Shop" },
    { icon: Waves, label: "Swimming Pool" },
    { icon: Wifi, label: "Wifi Area" },
    { icon: Dumbbell, label: "Gym/Fitness Center" },
    { icon: MapIcon, label: "Outdoor Activity" },
    { icon: Umbrella, label: "Beachfront" },
    { icon: Languages, label: "Multilingual Staff" },
    { icon: Luggage, label: "Luggage Storage" },
    { icon: MapIcon, label: "Tours & Activities" },
    { icon: Wifi, label: "Free WiFi" },
    { icon: Beer, label: "Bar" },
    { icon: DoorClosed, label: "Private Rooms" },
    { icon: Bed, label: "Shared Dorm Rooms" },
    { icon: Wind, label: "Air Conditioning" },
    { icon: Plug, label: "Personal International Power Sockets" },
    { icon: Lock, label: "Individual Lockers" },
    { icon: Lightbulb, label: "Bed Lights" },
    { icon: PartyPopper, label: "Nightly Events" },
    { icon: Bath, label: "Towels" },
    { icon: Beer, label: "Poolside Bar" },
    { icon: LockKeyhole, label: "Padlock Rental" },
  ],
  rooms: [
    {
      image: "/layday_gilit/room_160k.jpeg",
      title: "STANDARD 6-BED MIXED DORM",
      originalPrice: "IDR 160,000",
      discount25Price: "IDR 120,000",
      discount30Price: "IDR 112,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
    },
    {
      image: "/layday_gilit/female room 170k.jpeg",
      title: "STANDARD FEMALE SANCTUARY DORM",
      originalPrice: "IDR 170,000",
      discount25Price: "IDR 127,500",
      discount30Price: "IDR 119,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
    },
    {
      image: "/layday_gilit/room_200k.jpeg",
      title: "DELUXE 4-BED MIXED DORM",
      originalPrice: "IDR 200,000",
      discount25Price: "IDR 150,000",
      discount30Price: "IDR 140,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
    },
    {
      image: "/layday_gilit/room_800k.jpeg",
      title: "PRIVATE ISLAND BUNGALOW",
      originalPrice: "IDR 800,000",
      discount25Price: "IDR 600,000",
      discount30Price: "IDR 560,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | Queen Bed | Ensuite Bathroom | Terrace",
    },
    {
      image: "/layday_gilit/room_900k.jpeg",
      title: "PREMIUM PRIVATE SUITE",
      originalPrice: "IDR 900,000",
      discount25Price: "IDR 675,000",
      discount30Price: "IDR 630,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | King Bed | Ensuite Bathroom | Garden Views",
    },
  ],
  destinations: [
    { image: "/lay_day_gilit/Trawangan_Night_Market.jpeg", title: "Trawangan Night Market", type: "attraction", description: "Famous bustling island market offering fresh grilled fish, satay, and local island cuisine." },
    { image: "/lay_day_gilit/Malibu_Island_Padel.jpeg", title: "Malibu Island Padel", type: "activities", description: "Island padel courts and beachside tournaments in a vibrant community setting." },
    { image: "/lay_day_gilit/Bongkas_Surf_Spot.jpeg", title: "Bongkas Surf Spot", type: "activities", description: "Gili Trawangan's southern reef break for fast right-hand waves." },
    { image: "/lay_day_gilit/Turtle_Point_Snorkelling.jpeg", title: "Turtle Point Snorkelling", type: "beach", description: "Crystal-clear turquoise waters teeming with friendly green sea turtles just off the beach." },
    { image: "/lay_day_gilit/Horse_Riding.jpeg", title: "Horse Riding", type: "activities", description: "Sunset horse rides along the white sand beaches of Gili Trawangan." },
    { image: "/lay_day_gilit/Gili_Meno_Island.jpeg", title: "Gili Meno Island", type: "monument", description: "Quiet sister island famous for underwater statues and tranquil coral reefs." },
  ],
  facilitiesGallery: [
    "/layday_gilit/hero_gilit_oficial.jpeg",
    "/layday_gilit/layday_gilit_picture 2.jpg",
    "/layday_gilit/layday_gilit_picture 3.jpg",
    "/layday_gilit/layday_gilit_picture 4.jpg",
    "/layday_gilit/layday_gilit_picture 5.jpg",
  ],
  masonry: [
    { src: "/layday_gilit/hero_gilit_oficial.jpeg", size: "large", title: "THE LAGOON POOL" },
    { src: "/layday_gilit/layday_gilit_picture 2.jpg", size: "small", title: "ISLAND BAR" },
    { src: "/lay_day_gilit/Turtle_Point_Snorkelling.jpeg", size: "small", title: "TURTLE REEF" },
    { src: "/layday_gilit/layday_gilit_picture 3.jpg", size: "medium", title: "TROPICAL GROUNDS" },
    { src: "/layday_gilit/room_800k.jpeg", size: "small", title: "ISLAND BUNGALOW" },
  ],
  mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=116.0200%2C-8.3650%2C116.0550%2C-8.3400&layer=mapnik&marker=-8.3508%2C116.0383",
  mapTitle: "Gili Trawangan Map",
};

export const RR_CONFIG: VenueConfig = {
  id: "r-and-r",
  name: "Rhythm & Rumble",
  eyebrow: "BLACK FRIDAY DIRECT SALE • ECHO BEACH CANGGU",
  heroTitle: "RHYTHM &",
  heroAccent: "RUMBLE",
  heroSubtitle: "High-performance fitness, boxing, sauna recovery & luxury capsule comfort steps from Echo Beach.",
  destinationUrl: "https://hotels.cloudbeds.com/reservation/vjFih8#promo=BLACKFRIDAY26- R&R",
  promoCode: "BLACKFRIDAY26- R&R",
  videoSrc: "/black-friday/r-and-r/promo-video.mp4",
  fallbackVideoSrc: "/black_friday_R%26R/NO%20PROMO%20CODE.MP4",
  heroImage: "/lay_day_home/party,surf and relaxation.jpeg",
  ribbon: [
    "/lay_day_home/party,surf and relaxation.jpeg",
    "/lay_day_canggu/bar 4.jpeg",
    "/lay_day_canggu/bar 5.jpeg",
    "/lay_day_canggu/beach 2.jpeg",
    "/lay_day_canggu/meals 1.jpeg",
    "/lay_day_canggu/room750k.png",
    "/lay_day_canggu/Sunsets at Echo Beach.jpeg",
    "/lay_day_canggu/bar 2.jpeg",
    "/lay_day_canggu/swimming_pools.jpeg",
  ],
  storyImages: [
    "/lay_day_home/party,surf and relaxation.jpeg",
    "/lay_day_canggu/bar 4.jpeg",
    "/lay_day_canggu/bar 5.jpeg",
    "/lay_day_canggu/beach 2.jpeg",
  ],
  storyTitle: "ACTIVE SURF &",
  storyAccent: "RECOVERY",
  storyText:
    "Rhythm & Rumble redefines modern Canggu living. Located near Echo Beach, R&R blends high-performance boxing, strength conditioning, thermal saunas, and ice plunges with luxury acoustic sleeping pods. Train hard, surf legendary waves, and recharge with up to 30% direct booking savings.",
  flyers: [
    {
      title: "Special Week Kickoff",
      subtitle: "Valid for bookings Nov 23 - Nov 26. 25% off high-end capsules, recovery labs & private suites.",
      discount: "25% OFF",
      dates: "23.11 – 26.11",
      image: "/black-friday/r-and-r/flyer-25.jpg",
    },
    {
      title: "Black Friday Grand Drop",
      subtitle: "Nov 27 ultimate drop. 30% off direct bookings at Rhythm & Rumble Canggu.",
      discount: "30% OFF",
      dates: "27.11 ONLY",
      image: "/black-friday/r-and-r/flyer-30.jpg",
    },
  ],
  facilities: [
    { icon: Dumbbell, label: "Boxing Ring & Gym" },
    { icon: Flame, label: "Thermal Sauna" },
    { icon: Waves, label: "Sun Terrace Pool" },
    { icon: Wifi, label: "High-Speed WiFi" },
    { icon: Coffee, label: "Nutrition Cafe" },
    { icon: Beer, label: "Social Bar" },
    { icon: Bed, label: "Capsule Pods" },
    { icon: DoorClosed, label: "Private Suites" },
    { icon: Wind, label: "Air Conditioning" },
    { icon: Plug, label: "USB-C & Universal Sockets" },
    { icon: Lock, label: "Smart Digital Lockers" },
    { icon: Lightbulb, label: "Dimmable Ambient Light" },
    { icon: PartyPopper, label: "Community Events" },
    { icon: Bath, label: "Ensuite Showers" },
  ],
  rooms: [
    {
      image: "/lay_day_canggu/room180k.jpeg",
      title: "LUXURY WELLNESS CAPSULE POD",
      originalPrice: "IDR 240,000",
      discount25Price: "IDR 180,000",
      discount30Price: "IDR 168,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Pod | Acoustic Privacy | Ensuite",
    },
    {
      image: "/lay_day_canggu/room200k.jpeg",
      title: "PREMIUM 4-POD SHARED SUITE",
      originalPrice: "IDR 280,000",
      discount25Price: "IDR 210,000",
      discount30Price: "IDR 196,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Pod | Semi-Private | Ensuite",
    },
    {
      image: "/lay_day_canggu/room220k.jpeg",
      title: "FEMALE ONLY WELLNESS POD",
      originalPrice: "IDR 290,000",
      discount25Price: "IDR 217,500",
      discount30Price: "IDR 203,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Female Only | Lighted Vanity | Ensuite",
    },
    {
      image: "/lay_day_canggu/room750k.png",
      title: "PRIVATE DELUXE FITNESS SUITE",
      originalPrice: "IDR 850,000",
      discount25Price: "IDR 637,500",
      discount30Price: "IDR 595,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | King Bed | Ensuite Bath | Free Gym & Sauna Access",
    },
    {
      image: "/lay_day_canggu/room800k.png",
      title: "EXECUTIVE POOLSIDE SUITE",
      originalPrice: "IDR 1,050,000",
      discount25Price: "IDR 787,500",
      discount30Price: "IDR 735,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | Direct Pool Access | King Bed | VIP Recovery Perks",
    },
  ],
  destinations: [
    { image: "/lay_day_canggu/Sunsets at Echo Beach.jpeg", title: "Echo Beach Surf Break", type: "beach", description: "Iconic Canggu surf spot famous for lefts, rights, and beach clubs right on the sand." },
    { image: "/lay_day_canggu/La Brisa Sunday Market.jpeg", title: "La Brisa Beach Club", type: "activities", description: "World-renowned bohemian beach club built from reclaimed fishing boats." },
    { image: "/lay_day_canggu/beach 2.jpeg", title: "Pererenan Beach", type: "beach", description: "Black sand beach offering uncrowded morning waves and relaxed beach cafes." },
    { image: "/lay_day_canggu/Vault Night Club.jpeg", title: "Deus Ex Machina", type: "activities", description: "Canggu staple featuring custom motorcycles, surfboards, restaurant, and live music." },
    { image: "/lay_day_canggu/Metto Mondays at Luigi's.jpeg", title: "Luigi's Hot Pizza", type: "activities", description: "Famous Canggu venue known for pizza and electrifying Monday night parties." },
    { image: "/lay_day_canggu/Love Anchor.jpeg", title: "Love Anchor Market", type: "activities", description: "Bustling Canggu bazaar open 7 days a week with fashion and handmade artisan goods." },
  ],
  facilitiesGallery: [
    "/lay_day_home/party,surf and relaxation.jpeg",
    "/lay_day_canggu/bar 4.jpeg",
    "/lay_day_canggu/bar 5.jpeg",
    "/lay_day_canggu/room750k.png",
    "/lay_day_canggu/meals 1.jpeg",
  ],
  masonry: [
    { src: "/lay_day_home/party,surf and relaxation.jpeg", size: "large", title: "SUN TERRACE & POOL" },
    { src: "/lay_day_canggu/bar 4.jpeg", size: "small", title: "SOCIAL LOUNGE" },
    { src: "/lay_day_canggu/beach 2.jpeg", size: "small", title: "ECHO BEACH SURF" },
    { src: "/lay_day_canggu/room750k.png", size: "medium", title: "PRIVATE SUITES" },
    { src: "/lay_day_canggu/meals 1.jpeg", size: "small", title: "NUTRITION CAFE" },
  ],
  mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=115.1150%2C-8.6600%2C115.1450%2C-8.6400&layer=mapnik&marker=-8.6530%2C115.1270",
  mapTitle: "Echo Beach Canggu Map",
};

export const ULUWATU_CONFIG: VenueConfig = {
  id: "uluwatu",
  name: "Lay Day Uluwatu",
  eyebrow: "BLACK FRIDAY DIRECT SALE • ULUWATU",
  heroTitle: "LAY DAY",
  heroAccent: "ULUWATU",
  heroSubtitle: "Industrial luxury meets the raw cliffside energy of the Bukit Peninsula. Island vibes, pool sessions, and legendary social rituals.",
  destinationUrl: "https://booking.sentec.io/hotel/GURP7CNNHEEJAP?lang=en-US&cur=IDR",
  promoCode: "BLACKFRIDAY26- LDU",
  videoSrc: "/black-friday/uluwatu/promo-video.mp4",
  fallbackVideoSrc: "/black_friday_uluwatu/NO%20PROMO%20CODE.MP4",
  heroImage: "/lay_day_uluwatu/place 2.jpeg",
  ribbon: [
    "/lay_day_uluwatu/uluwatu_1.jpg",
    "/lay_day_uluwatu/new_01.jpg",
    "/lay_day_uluwatu/uluwatu_2.jpg",
    "/lay_day_uluwatu/new_02.JPG",
    "/lay_day_uluwatu/uluwatu_3.jpg",
    "/lay_day_uluwatu/uluwatu_4.jpg",
    "/lay_day_uluwatu/surf 1.jpeg",
    "/lay_day_uluwatu/uluwatu_5.jpg",
    "/lay_day_uluwatu/party 1.jpeg",
    "/lay_day_uluwatu/new_04.jpg",
    "/lay_day_uluwatu/party 2.jpeg",
  ],
  storyImages: [
    "/lay_day_uluwatu/place 2.jpeg",
    "/lay_day_uluwatu/new_01.jpg",
    "/lay_day_uluwatu/bar.jpeg",
    "/lay_day_uluwatu/bowl.jpeg",
  ],
  storyTitle: "BUKIT CLIFFS",
  storyAccent: "ISLAND SANCTUARY",
  storyText: "Perched on the limestone cliffs of Uluwatu, Lay Day Uluwatu is where tropical luxury meets Bali's best surf breaks. Spend your mornings catching world-class swells at Padang Padang and Bingin, afternoons lounging around our iconic pool, and evenings with sunset cocktails, beer pong tournaments, and the warmest community on the Bukit.",
  flyers: [
    {
      title: "EARLY ACCESS DROP",
      subtitle: "23.11 — 26.11 • LIMITED INVENTORY",
      discount: "25% OFF",
      dates: "November 23 — 26",
      image: "/black-friday/uluwatu/flyer-25.jpg",
    },
    {
      title: "BLACK FRIDAY PEAK DROP",
      subtitle: "27.11 ONWARDS • BIGGEST DISCOUNT",
      discount: "30% OFF",
      dates: "Starts November 27",
      image: "/black-friday/uluwatu/flyer-30.jpg",
    },
  ],
  facilities: [
    { icon: Waves, label: "Swimming Pool" },
    { icon: Utensils, label: "Restaurant & Bar" },
    { icon: Bed, label: "Capsule Pods" },
    { icon: Wind, label: "Air Conditioning" },
    { icon: Wifi, label: "High-Speed WiFi" },
    { icon: Plug, label: "International Sockets" },
    { icon: Lock, label: "Individual Lockers" },
    { icon: PartyPopper, label: "Nightly Events" },
    { icon: Beer, label: "Beer Pong Tables" },
    { icon: Bath, label: "Fresh Towels" },
    { icon: Users, label: "Surf & Tour Desks" },
    { icon: Lightbulb, label: "Reading Lights" },
  ],
  rooms: [
    {
      image: "/lay_day_uluwatu/room170k.jpg",
      title: "STANDARD 8 BED MIXED DORM",
      originalPrice: "IDR 170,000",
      discount25Price: "IDR 127,500",
      discount30Price: "IDR 119,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Single Capsule Bed | Pool View | AC & Power Pod",
    },
    {
      image: "/lay_day_uluwatu/room190k.jpeg",
      title: "STANDARD 8 BED FEMALE DORM",
      originalPrice: "IDR 190,000",
      discount25Price: "IDR 142,500",
      discount30Price: "IDR 133,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Female-Only Sanctuary | Pool View | Premium Privacy",
    },
    {
      image: "/lay_day_uluwatu/room250k.jpeg",
      title: "DELUXE 6 BED MIXED DORM",
      originalPrice: "IDR 250,000",
      discount25Price: "IDR 187,500",
      discount30Price: "IDR 175,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Extra Spacious 6-Bed | Pool View | Luxury Mattresses",
    },
    {
      image: "/lay_day_uluwatu/room290k.png",
      title: "STANDARD 4 BED MIXED DORM",
      originalPrice: "IDR 290,000",
      discount25Price: "IDR 217,500",
      discount30Price: "IDR 203,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 1 | Intimate 4-Bed Layout | Ensuite Access | Poolside",
    },
    {
      image: "/lay_day_uluwatu/room2mill.jpeg",
      title: "PRIVATE DOUBLE ROOM W/ ENSUITE",
      originalPrice: "IDR 2,000,000",
      discount25Price: "IDR 1,500,000",
      discount30Price: "IDR 1,400,000",
      savings25: "SAVE 25%",
      savings30: "SAVE 30%",
      details: "Sleeps 2 | Queen Bed | Private Ensuite Bathroom | Pool View",
    },
  ],
  destinations: [
    { image: "/lay_day_uluwatu/Surf Lessons in Padang Padang Beach.jpeg", title: "Padang Padang Beach", type: "beach", description: "World-class surf haven and golden sandy bay made famous by 'Eat, Pray, Love'." },
    { image: "/lay_day_uluwatu/Bingin Beach.jpeg", title: "Bingin Beach", type: "beach", description: "Stunning cliffside beach with crystal blue waters, surf breaks, and Italian-Amalfi vibes." },
    { image: "/lay_day_uluwatu/Sunset at Uluwatu Beach.jpeg", title: "Uluwatu Sunset Beach", type: "beach", description: "Iconic surf spot under the cliffs. Catch legendary swells and the best sunsets in Bali." },
    { image: "/lay_day_uluwatu/Uluwatu Temple.jpeg", title: "Uluwatu Clifftop Temple", type: "temple", description: "Ancient sea temple perched 70 meters above crashing waves on limestone cliffs." },
    { image: "/lay_day_uluwatu/Kecak Fire Dance.jpeg", title: "Kecak Fire Dance", type: "culture", description: "Dramatic sunset choral dance performance in an amphitheater above the ocean." },
    { image: "/lay_day_uluwatu/Savaya Beach Club.jpeg", title: "Savaya Beach Club", type: "nightlife", description: "World-famous luxury day club 100 meters above the Indian Ocean with global DJs." },
  ],
  facilitiesGallery: [
    "/lay_day_uluwatu/place 2.jpeg",
    "/lay_day_uluwatu/new_01.jpg",
    "/lay_day_uluwatu/bar.jpeg",
    "/lay_day_uluwatu/bowl.jpeg",
    "/lay_day_uluwatu/surf 1.jpeg",
  ],
  masonry: [
    { src: "/lay_day_uluwatu/room2mill.jpeg", size: "large", title: "THE VILLA SUITES" },
    { src: "/lay_day_uluwatu/place 2.jpeg", size: "small", title: "POOL SESSIONS" },
    { src: "/lay_day_uluwatu/bowl.jpeg", size: "small", title: "ISLAND FLAVORS" },
    { src: "/lay_day_uluwatu/bar 1.jpeg", size: "medium", title: "SOCIAL BAR" },
    { src: "/lay_day_uluwatu/models.jpeg", size: "small", title: "THE SHOP" },
  ],
  mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=115.0900%2C-8.8250%2C115.1300%2C-8.7900&layer=mapnik&marker=-8.8105%2C115.1100",
  mapTitle: "Lay Day Uluwatu Map",
};
