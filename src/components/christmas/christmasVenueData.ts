import { LucideIcon } from "lucide-react";
import {
  Waves, Utensils, Wifi, Map as MapIcon, Plane, Luggage, Users, Cigarette,
  Beer, DoorClosed, Bed, Wind, Plug, Lock, Lightbulb, PartyPopper, Bath,
  Coffee, Dumbbell, Umbrella, Languages, LockKeyhole, Car, ShoppingBag, LifeBuoy,
} from "lucide-react";

export type ChristmasVenueId = "canggu" | "gilit" | "uluwatu";

export interface ScheduleDay {
  date: string;
  label: string;
  time: string;
  items: string[];
}

export interface RoomData {
  image: string;
  title: string;
  price: string;
  originalPrice?: string;
  discountLabel?: string;
  priceNote?: string;
  details: string;
}

export interface ChristmasPromoOffer {
  bookingUrl: string;
  promoCode: string;
  badge: string;
  headlineTop: string;
  headlineHighlight: string;
  subHeadline: string;
  checkInNote: string;
  shortCheckInNote: string;
  offerImageFeed: string;
  offerImageStory: string;
  topBarText: string;
  ctaLabel: string;
  roomCtaLabel: string;
  conditionsTitle: string;
  conditionsText: string;
  finalCtaSubtext: string;
}

export interface DestinationData {
  image: string;
  title: string;
  type: string;
  description?: string;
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

export interface ChristmasVenueConfig {
  id: ChristmasVenueId;
  name: string;
  shortName: string;
  eyebrow: string;
  heroSubtitle: string;
  bannerDesktop: string;
  bannerMobile: string;
  sharedPoster: string;
  heroBackdrop: string;
  finalCtaImage: string;
  schedule: ScheduleDay[];
  ribbon: string[];
  storyImages: string[];
  storyBadge: string;
  storyTitle: string;
  storyAccent: string;
  storyText: string;
  facilities: FacilityItem[];
  rooms: RoomData[];
  destinations: DestinationData[];
  facilitiesGallery: string[];
  masonry: MasonryItem[];
  mapEmbedUrl: string;
  mapTitle: string;
  ctaLabel: string;
  finalCtaTitle: string;
  finalCtaAccent: string;
  promoOffer?: ChristmasPromoOffer;
}

export const CHRISTMAS_VENUES: Record<ChristmasVenueId, ChristmasVenueConfig> = {
  canggu: {
    id: "canggu",
    name: "Lay Day Canggu",
    shortName: "CANGGU",
    eyebrow: "LAY DAY CANGGU PRESENTS • 24.12 – 25.12",
    heroSubtitle: "Born from a love of surf and social chaos. Celebrate Christmas with the Lay Day family in the heart of Batu Bolong.",
    bannerDesktop: "/christmas-2026/canggu-banner-tv.png",
    bannerMobile: "/christmas-2026/canggu-flyer-igf.png",
    sharedPoster: "/christmas-2026/shared-igf.png",
    heroBackdrop: "/lay_day_canggu/beach 2.jpeg",
    finalCtaImage: "/lay_day_canggu/bar 6.jpeg",
    schedule: [
      {
        date: "24.12",
        label: "Christmas Eve",
        time: "FROM 6 PM",
        items: ["Christmas Dinner", "Secret Santa", "Music Bingo"],
      },
      {
        date: "25.12",
        label: "Christmas Day",
        time: "FROM 12 PM",
        items: ["Pool Party", "BBQ", "Beer Pong & Games"],
      },
    ],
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
    storyBadge: "Christmas • Surf & Party",
    storyTitle: "WHERE THE",
    storyAccent: "STORY BEGAN",
    storyText:
      "Welcome to Lay Day, your ultimate Bali retreat! Nestled in the heart of Canggu, we offer 16 dorms and private rooms for the perfect night's rest. This Christmas, experience our legendary bar, multiple swimming pools, rooftop cafe, Christmas Eve Dinner, Secret Santa, Music Bingo, and our iconic Christmas Day Pool Party & BBQ.",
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
        price: "Starts from IDR 160,000",
        details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
      },
      {
        image: "/lay_day_canggu/room180k.jpeg",
        title: "STANDARD 6-FEMALE BED DORM",
        price: "Starts from IDR 180,000",
        details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
      },
      {
        image: "/lay_day_canggu/room200k.jpeg",
        title: "DELUXE 6-BED MIXED DORM",
        price: "Starts from IDR 200,000",
        details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
      },
      {
        image: "/lay_day_canggu/room220k.jpeg",
        title: "DELUXE 4-BED MIXED DORM",
        price: "Starts from IDR 220,000",
        details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
      },
      {
        image: "/lay_day_canggu/room650k.png",
        title: "PRIVATE STANDARD QUEEN ROOM",
        price: "Starts from IDR 650,000",
        details: "Sleeps 2 | Queen Bed | Ensuite Bathroom",
      },
      {
        image: "/lay_day_canggu/room700k.png",
        title: "PRIVATE SUPERIOR QUEEN BUNGALOW",
        price: "Starts from IDR 700,000",
        details: "Sleeps 2 | Queen Bed | Ensuite Bathroom | Private Balcony",
      },
      {
        image: "/lay_day_canggu/room750k.png",
        title: "PRIVATE SUPERIOR KING BUNGALOW",
        price: "Starts from IDR 750,000",
        details: "Sleeps 2 | King Sized Bed | Ensuite Bathroom | Private Balcony",
      },
      {
        image: "/lay_day_canggu/room800k.png",
        title: "PRIVATE DELUXE KING BUNGALOW",
        price: "Starts from IDR 800,000",
        details: "Sleeps 2 | King Sized Bed | Ensuite Bathroom | Private Balcony",
      },
    ],
    destinations: [
      { image: "/lay_day_canggu/Sunsets at Echo Beach.jpeg", title: "Sunsets at Echo Beach", type: "beach", description: "One of Canggu's vibrant beaches, where the surf is great and sunsets are just something else!" },
      { image: "/lay_day_canggu/Surf Lessons at Batu Bolong Beach Beach.jpeg", title: "Surf Lessons at Batu Bolong", type: "beach", description: "Another one of Canggu's most popular beaches boasts several surf schools and sunsets." },
      { image: "/lay_day_canggu/Tanah Lot Temple.jpeg", title: "Tanah Lot Temple", type: "temple", description: "One of Bali's most renowned traditional Balinese temples on a small rocky island overlooking the ocean." },
      { image: "/lay_day_canggu/Vault Night Club.jpeg", title: "Vault Night Club", type: "activities", description: "One of the locations Lay Day visits with their pubcrawl — Bali's biggest underground nightclub." },
      { image: "/lay_day_canggu/Metto Mondays at Luigi's.jpeg", title: "Metto Mondays at Luigi's", type: "activities", description: "One of the locations Lay Day visits with their pubcrawl — the must-go destination for the Monday party." },
      { image: "/lay_day_canggu/Nirvana Gym.jpeg", title: "Nirvana Gym", type: "activities", description: "A brand-new concept of Health, Wellness, Networking and Co-working — A Social Club, focusing on improving lives." },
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
    mapTitle: "Lay Day Canggu Map",
    ctaLabel: "BOOK YOUR CHRISTMAS STAY",
    finalCtaTitle: "CELEBRATE CHRISTMAS",
    finalCtaAccent: "IN CANGGU",
  },

  gilit: {
    id: "gilit",
    name: "Lay Day Gili T",
    shortName: "GILI T.",
    eyebrow: "LAY DAY GILI T. • CHRISTMAS ROOM PROMO",
    heroSubtitle: "Stay 3 nights on Gili Trawangan and get 30% off your Christmas stay. Valid for check-ins Dec 22nd, 23rd & 24th.",
    bannerDesktop: "/christmas-2026/gilit-banner-tv.png",
    bannerMobile: "/christmas-2026/gilit-flyer-igf.png",
    sharedPoster: "/christmas-2026/shared-igf.png",
    heroBackdrop: "/layday_gilit/hero_gilit_oficial.jpeg",
    finalCtaImage: "/layday_gilit/layday_gilit_picture 5.jpg",
    promoOffer: {
      bookingUrl: "https://hotels.cloudbeds.com/reservation/4fbPDV#promo=CHRISTMAS2026",
      promoCode: "CHRISTMAS2026",
      badge: "LIMITED OFFER!",
      headlineTop: "CHRISTMAS IN",
      headlineHighlight: "GILI T",
      subHeadline: "STAY 3 NIGHTS • GET 30% OFF",
      checkInNote: "*Check-ins: Dec 22nd, 23rd & 24th",
      shortCheckInNote: "Check-ins Dec 22, 23 & 24",
      offerImageFeed: "/christmas-2026/gilit-offer-igf.jpg",
      offerImageStory: "/christmas-2026/gilit-offer-igs.jpg",
      topBarText: "STAY 3 NIGHTS, GET 30% OFF • CHECK-INS DEC 22, 23 & 24",
      ctaLabel: "CLAIM 30% OFF • BOOK NOW",
      roomCtaLabel: "BOOK WITH 30% OFF",
      conditionsTitle: "Christmas Room Offer Conditions",
      conditionsText:
        "Stay 3 nights to unlock 30% off all dorms and private rooms. Valid for check-ins on Dec 22nd, 23rd & 24th. Promo code CHRISTMAS2026 is automatically applied when you book through this page.",
      finalCtaSubtext:
        "Valid for 3-night stays checking in Dec 22nd, 23rd & 24th. Code CHRISTMAS2026 is automatically applied when you book direct.",
    },
    schedule: [
      {
        date: "24.12",
        label: "Christmas Eve",
        time: "FROM 6 PM",
        items: ["Christmas Dinner", "Secret Santa", "Music Bingo"],
      },
      {
        date: "25.12",
        label: "Christmas Day",
        time: "FROM 1 PM",
        items: ["Pool Party", "BBQ", "Beer Pong & Games"],
      },
    ],
    ribbon: [
      "/layday_gilit/hero_gilit_oficial.jpeg",
      "/layday_gilit/layday_gilit_picture 2.jpg",
      "/layday_gilit/layday_gilit_picture 3.jpg",
      "/layday_gilit/layday_gilit_picture 4.jpg",
      "/layday_gilit/layday_gilit_picture 5.jpg",
      "/lay_day_gilit/outdoor space.jpeg",
      "/lay_day_gilit/party.jpeg",
      "/lay_day_gilit/sauna.jpeg",
    ],
    storyImages: [
      "/layday_gilit/layday_gilit_picture 2.jpg",
      "/layday_gilit/layday_gilit_picture 3.jpg",
      "/layday_gilit/layday_gilit_picture 5.jpg",
      "/lay_day_gilit/outdoor space.jpeg",
    ],
    storyBadge: "Limited Offer • Stay 3 Nights, Get 30% Off",
    storyTitle: "THE UNFILTERED",
    storyAccent: "GILI LIFE",
    storyText:
      "Welcome to the island that never sleeps — this Christmas, stay 3 nights at our Gili Trawangan sanctuary and enjoy 30% off all dorms and private rooms (check-ins Dec 22nd, 23rd & 24th). Dive into our massive central pool, tropical beach bar, and two full days of Lay Day Christmas celebrations: Christmas Dinner, Secret Santa, Music Bingo, Pool Party, BBQ, and Beer Pong under the palms.",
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
      { icon: Umbrella, label: "Private Beachfront" },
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
      { icon: Bed, label: "Capsule Beds" },
      { icon: Beer, label: "Poolside Bar" },
      { icon: Beer, label: "Beer Pong Tables" },
      { icon: Waves, label: "Pool Toys" },
      { icon: LockKeyhole, label: "Padlock Rental" },
      { icon: Waves, label: "Surf Lesson" },
    ],
    rooms: [
      {
        image: "/layday_gilit/room_160k.jpeg",
        title: "STANDARD 1 BED MIXED DORM",
        originalPrice: "IDR 160,000",
        price: "IDR 112,000",
        discountLabel: "SAVE 30%",
        priceNote: "*Valid for 3-night check-ins Dec 22nd, 23rd & 24th",
        details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
      },
      {
        image: "/layday_gilit/room_200k.jpeg",
        title: "STANDARD 2 BED MIXED DORM",
        originalPrice: "IDR 200,000",
        price: "IDR 140,000",
        discountLabel: "SAVE 30%",
        priceNote: "*Valid for 3-night check-ins Dec 22nd, 23rd & 24th",
        details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
      },
      {
        image: "/layday_gilit/room_800k.jpeg",
        title: "PRIVATE ROOM",
        originalPrice: "IDR 800,000",
        price: "IDR 560,000",
        discountLabel: "SAVE 30%",
        priceNote: "*Valid for 3-night check-ins Dec 22nd, 23rd & 24th",
        details: "Sleeps 2 | Double Bed | Ensuite Bathroom",
      },
      {
        image: "/layday_gilit/room_900k.jpeg",
        title: "PREMIUM PRIVATE ROOM",
        originalPrice: "IDR 900,000",
        price: "IDR 630,000",
        discountLabel: "SAVE 30%",
        priceNote: "*Valid for 3-night check-ins Dec 22nd, 23rd & 24th",
        details: "Sleeps 2 | Double Bed | Ensuite Bathroom",
      },
    ],
    destinations: [
      { image: "/lay_day_gilit/Trawangan_Night_Market.jpeg", title: "Trawangan Night Market", type: "attraction", description: "Fresh grilled seafood, local skewers, and buzzing tropical street food right by the harbor." },
      { image: "/lay_day_gilit/Malibu_Island_Padel.jpeg", title: "Malibu Island Padel", type: "activities", description: "Island padel courts and social matches just a quick bike ride away from Lay Day." },
      { image: "/lay_day_gilit/Bongkas_Surf_Spot.jpeg", title: "Bongkas Surf Spot", type: "activities", description: "Gili Trawangan's famous reef break with crystal-clear turquoise water." },
      { image: "/lay_day_gilit/Turtle_Point_Snorkelling.jpeg", title: "Turtle Point Snorkelling", type: "beach", description: "Swim alongside wild sea turtles right off the white-sand shore of Gili T." },
      { image: "/lay_day_gilit/Horse_Riding.jpeg", title: "Horse Riding", type: "activities", description: "Sunset beach rides along the car-free coastline of Gili Trawangan." },
      { image: "/lay_day_gilit/Gili_Meno_Island.jpeg", title: "Gili Meno Island", type: "monument", description: "Take a short boat hop to the famous underwater statues and untouched beaches of Gili Meno." },
    ],
    facilitiesGallery: [
      "/layday_gilit/hero_gilit_oficial.jpeg",
      "/layday_gilit/layday_gilit_picture 2.jpg",
      "/layday_gilit/layday_gilit_picture 3.jpg",
      "/layday_gilit/layday_gilit_picture 4.jpg",
      "/layday_gilit/layday_gilit_picture 5.jpg",
    ],
    masonry: [
      { src: "/layday_gilit/layday_gilit_picture 2.jpg", size: "large", title: "POOL PARADISE" },
      { src: "/layday_gilit/layday_gilit_picture 3.jpg", size: "small", title: "ISLAND SOCIAL" },
      { src: "/layday_gilit/layday_gilit_picture 4.jpg", size: "small", title: "COMFORTABLE STAYS" },
      { src: "/layday_gilit/layday_gilit_picture 5.jpg", size: "medium", title: "THE TRIBE SCENES" },
      { src: "/lay_day_gilit/party.jpeg", size: "small", title: "ISLAND NIGHTS" },
    ],
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=116.0200%2C-8.3650%2C116.0550%2C-8.3400&layer=mapnik&marker=-8.3508%2C116.0383",
    mapTitle: "Lay Day Gili T Map",
    ctaLabel: "CLAIM 30% OFF • BOOK NOW",
    finalCtaTitle: "STAY 3 NIGHTS,",
    finalCtaAccent: "GET 30% OFF",
  },

  uluwatu: {
    id: "uluwatu",
    name: "Lay Day Uluwatu",
    shortName: "ULUWATU",
    eyebrow: "LAY DAY ULUWATU PRESENTS • 24.12 – 25.12",
    heroSubtitle: "Industrial luxury meets the raw energy of the Bukit Peninsula. Celebrate Christmas with live DJ sets, Buffet Dinner, Pool Party & BBQ.",
    bannerDesktop: "/christmas-2026/uluwatu-banner-tv.png",
    bannerMobile: "/christmas-2026/uluwatu-flyer-igf.png",
    sharedPoster: "/christmas-2026/shared-igf.png",
    heroBackdrop: "/lay_day_uluwatu/place 2.jpeg",
    finalCtaImage: "/lay_day_uluwatu/uluwatu_4.jpg",
    schedule: [
      {
        date: "24.12",
        label: "Christmas Eve",
        time: "FROM 6 PM",
        items: ["Buffet Dinner", "Secret Santa", "DJ set by Essar", "Special Games"],
      },
      {
        date: "25.12",
        label: "Christmas Day",
        time: "FROM 1 PM",
        items: ["Pool Party", "BBQ", "DJ set by Glando and Jaka", "Special Games"],
      },
    ],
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
      "/lay_day_uluwatu/place 5.jpeg",
      "/lay_day_uluwatu/new_05.jpg",
      "/lay_day_uluwatu/place 6.jpeg",
      "/lay_day_uluwatu/new_06.jpg",
    ],
    storyImages: [
      "/lay_day_uluwatu/uluwatu_1.jpg",
      "/lay_day_uluwatu/place 2.jpeg",
      "/lay_day_uluwatu/uluwatu_4.jpg",
      "/lay_day_uluwatu/bar.jpeg",
    ],
    storyBadge: "Christmas • Surf & Party",
    storyTitle: "TROPICAL",
    storyAccent: "PARADISE",
    storyText:
      "Welcome to Lay Day Uluwatu — where good vibes, salty hair, and unforgettable nights come standard. With 168 dorm beds and 5 private rooms, we're your ultimate Christmas base on the Bukit Peninsula. Join us for Buffet Dinner, Secret Santa, DJ set by Essar on Dec 24, plus our Christmas Day Pool Party, BBQ & DJ set by Glando and Jaka.",
    facilities: [
      { icon: Utensils, label: "Restaurant" },
      { icon: Waves, label: "Swimming Pool" },
      { icon: Luggage, label: "Luggage Storage" },
      { icon: Users, label: "Tours & Activities" },
      { icon: Wifi, label: "Free WiFi" },
      { icon: Cigarette, label: "Smoking Area" },
      { icon: Beer, label: "Bar" },
      { icon: DoorClosed, label: "Private Rooms" },
      { icon: Wind, label: "Air Conditioning" },
      { icon: Plug, label: "Personal International Power Sockets" },
      { icon: Lock, label: "Individual Lockers" },
      { icon: Lightbulb, label: "Bed Lights" },
      { icon: PartyPopper, label: "Nightly Events" },
      { icon: Bath, label: "Towels" },
      { icon: Bed, label: "Capsule Beds" },
      { icon: Car, label: "Underground Parking" },
      { icon: Waves, label: "Poolside Bar" },
      { icon: ShoppingBag, label: "Retail Store" },
      { icon: Beer, label: "Beer Pong Tables" },
      { icon: LifeBuoy, label: "Pool Toys" },
      { icon: Lock, label: "Padlock Rental" },
    ],
    rooms: [
      {
        image: "/lay_day_uluwatu/room190k.jpeg",
        title: "STANDARD 8 BED FEMALE DORM",
        price: "Starts from IDR 190,000",
        details: "Sleeps 1 | Single Bed | Pool View",
      },
      {
        image: "/lay_day_uluwatu/room170k.jpg",
        title: "STANDARD 8 BED MIXED DORM",
        price: "Starts from IDR 170,000",
        details: "Sleeps 1 | Single Bed | Pool View",
      },
      {
        image: "/lay_day_uluwatu/room250k.jpeg",
        title: "DELUXE 6 BED MIXED DORM",
        price: "Starts from IDR 250,000",
        details: "Sleeps 1 | Single Bed | Pool View",
      },
      {
        image: "/lay_day_uluwatu/room290k.png",
        title: "STANDARD 4 BED MIXED DORM",
        price: "Starts from IDR 290,000",
        details: "Sleeps 1 | Single Bed | Pool View",
      },
      {
        image: "/lay_day_uluwatu/room2mill.jpeg",
        title: "PRIVATE DOUBLE ROOM W/ ENSUITE BATHROOM",
        price: "Starts from IDR 2,000,000",
        details: "Sleeps 2 | Queen Bed | Ensuite Bathroom | Pool View",
      },
    ],
    destinations: [
      { image: "/lay_day_uluwatu/Surf Lessons in Padang Padang Beach.jpeg", title: "Surf Lessons in Padang Padang Beach", type: "beach", description: "A small sandy bay that once got popular because of its feature in the movie 'Eat, Pray, Love'. The beach itself has a lot of umbrellas for sunbathing and relaxing." },
      { image: "/lay_day_uluwatu/Bingin Beach.jpeg", title: "Bingin Beach", type: "beach", description: "A beautiful beach with crystal blue water and even a little Amalfi vibe to it. One of the great beaches Uluwatu has to offer." },
      { image: "/lay_day_uluwatu/Sunset at Uluwatu Beach.jpeg", title: "Sunset at Uluwatu Beach", type: "beach", description: "For the surf legends among us, this is the go-to beach. Catch some mega swells and enjoy the beautiful sunset at the end of the day!" },
      { image: "/lay_day_uluwatu/Uluwatu Temple.jpeg", title: "Uluwatu Temple", type: "temple", description: "One of Bali's most scenic temples, built on top of a 70-metre-high cliff, is Uluwatu Temple." },
      { image: "/lay_day_uluwatu/Kecak Fire Dance.jpeg", title: "Kecak Fire Dance", type: "museum", description: "The Kecak Fire Dance is an iconic dance performance in Bali happening during sunset time on a clifftop amphitheatre inside the Uluwatu Temple complex." },
      { image: "/lay_day_uluwatu/Paragliding in Nyang Nyang.jpeg", title: "Paragliding in Nyang Nyang", type: "activities", description: "Gliding above the iconic Uluwatu cliffs, surrounded by lush greenery and the endless blue of the Indian Ocean." },
      { image: "/lay_day_uluwatu/Paintball in Jimbaran.jpeg", title: "Paintball in Jimbaran", type: "activities", description: "Swap the surfboards for paintball markers! Experience the best of Uluwatu's coastal vibes by day and unleash colorful chaos on a paintball battlefield!" },
      { image: "/lay_day_uluwatu/Padel in Uluwatu.jpeg", title: "Padel in Uluwatu", type: "activities", description: "Padel Paradise in Uluwatu: Where the Game Meets the Tropics!" },
      { image: "/lay_day_uluwatu/Sea Food Restaurants in Jimbaran.jpeg", title: "Sea Food Restaurants in Jimbaran", type: "activities", description: "A gastronomic journey that combines the freshest catches with the enchanting beauty of Jimbaran's nature!" },
      { image: "/lay_day_uluwatu/Savaya Beach Club.jpeg", title: "Savaya Beach Club", type: "attraction", description: "Savaya is one of Bali's most renowned beach clubs with ongoing events, nestled 100 meters above the Indian Ocean." },
      { image: "/lay_day_uluwatu/El Kabron Beach Club.jpeg", title: "El Kabron Beach Club", type: "activities", description: "El Kabron is an iconic luxury Beach Club, Live Music Venue & Seafood Restaurant in Uluwatu known for the best sunsets in the world." },
      { image: "/lay_day_uluwatu/Hatch Sunday Market.jpeg", title: "Hatch Sunday Market", type: "activities", description: "From 11am to 6pm every Sunday, Hatch has a delicious BBQ and talented acoustic musicians." },
      { image: "/lay_day_uluwatu/Sundays Beach Club in Uluwatu.jpeg", title: "Sundays Beach Club in Uluwatu", type: "activities", description: "Sundays Beach Club is Bali's most beautiful beachfront location, offering endless enjoyment in Uluwatu." },
      { image: "/lay_day_uluwatu/Balangan Beach.jpeg", title: "Balangan Beach", type: "activities", description: "Located in the white stone hill area of Pecatu, well known for being one of the best surfing points on the Island of the Gods." },
      { image: "/lay_day_uluwatu/Dreamland Beach.jpeg", title: "Dreamland Beach", type: "activities", description: "Boasting limestone cliffs, golden sands, and turquoise waters, Dreamland Beach is a beloved spot in Uluwatu." },
      { image: "/lay_day_uluwatu/Pandawa Beach.jpeg", title: "Pandawa Beach", type: "activities", description: "A stunning beach haven for swimming, surfing, kayaking, and paragliding." },
    ],
    facilitiesGallery: [
      "/lay_day_uluwatu/place 2.jpeg",
      "/lay_day_uluwatu/new_01.jpg",
      "/lay_day_uluwatu/bar.jpeg",
      "/lay_day_uluwatu/new_02.JPG",
      "/lay_day_uluwatu/bowl.jpeg",
      "/lay_day_uluwatu/surf 1.jpeg",
      "/lay_day_uluwatu/bar 1.jpeg",
      "/lay_day_uluwatu/new_04.jpg",
      "/lay_day_uluwatu/meal 1.jpeg",
      "/lay_day_uluwatu/new_05.jpg",
      "/lay_day_uluwatu/new_06.jpg",
    ],
    masonry: [
      { src: "/lay_day_uluwatu/room2mill.jpeg", size: "large", title: "THE VILLA" },
      { src: "/lay_day_uluwatu/place 2.jpeg", size: "small", title: "POOL SESSIONS" },
      { src: "/lay_day_uluwatu/bowl.jpeg", size: "small", title: "ISLAND FLAVORS" },
      { src: "/lay_day_uluwatu/bar 1.jpeg", size: "medium", title: "SOCIAL BAR" },
      { src: "/lay_day_uluwatu/models.jpeg", size: "small", title: "THE SHOP" },
    ],
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=115.0925%2C-8.827361%2C115.1325%2C-8.802361&layer=mapnik&marker=-8.814861%2C115.112472",
    mapTitle: "Lay Day Uluwatu Map",
    ctaLabel: "BOOK YOUR CHRISTMAS STAY",
    finalCtaTitle: "CELEBRATE CHRISTMAS",
    finalCtaAccent: "IN ULUWATU",
  },
};
