"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ChevronDown,
  Camera,
  Waves,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  Maximize2,
  Tag,
  Copy,
  Check,
  Utensils,
  Coffee,
  Wifi,
  Dumbbell,
  Map as MapIcon,
  Umbrella,
  Languages,
  Luggage,
  Beer,
  DoorClosed,
  Bed,
  Wind,
  Plug,
  Lock,
  Lightbulb,
  PartyPopper,
  Bath,
  LockKeyhole,
  Music,
  Users,
  ShieldCheck,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAttributionParams } from "@/lib/tracking";

const NYE_BOOKING_URL = "https://hotels.cloudbeds.com/reservation/4fbPDV#promo=NYE2026";
const PROMO_CODE = "NYE2026";
const POSTER_IMAGE = "/gilit-dec26-promo/LDGT-NYE IGF.png";

const RIBBON_IMAGES = [
  "/layday_gilit/hero_gilit_oficial.jpeg",
  "/layday_gilit/layday_gilit_picture 2.jpg",
  "/layday_gilit/layday_gilit_picture 3.jpg",
  "/layday_gilit/layday_gilit_picture 4.jpg",
  "/layday_gilit/layday_gilit_picture 5.jpg",
  "/lay_day_gilit/outdoor space.jpeg",
  "/lay_day_gilit/party.jpeg",
  "/lay_day_gilit/sauna.jpeg",
];

const STORY_IMAGES = [
  "/lay_day_gilit/party.jpeg",
  "/layday_gilit/layday_gilit_picture 2.jpg",
  "/layday_gilit/layday_gilit_picture 3.jpg",
  "/layday_gilit/layday_gilit_picture 5.jpg",
];

const FEATURES = [
  { icon: PartyPopper, title: "NYE ISLAND ENERGY", text: "Beachfront countdown & pool vibes." },
  { icon: Users, title: "GLOBAL SOCIAL HUB", text: "Meet travelers from everywhere." },
  { icon: ShieldCheck, title: "CLEAN & SAFE", text: "Boutique island hospitality." },
];

const FACILITIES = [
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
];

const ROOMS = [
  {
    image: "/layday_gilit/room_160k.jpeg",
    title: "STANDARD 1 BED MIXED DORM",
    originalPrice: "IDR 160,000",
    price: "IDR 112,000",
    details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
  },
  {
    image: "/layday_gilit/room_200k.jpeg",
    title: "STANDARD 2 BED MIXED DORM",
    originalPrice: "IDR 200,000",
    price: "IDR 140,000",
    details: "Sleeps 1 | Single Bed | Ensuite Bathroom",
  },
  {
    image: "/layday_gilit/room_800k.jpeg",
    title: "PRIVATE ROOM",
    originalPrice: "IDR 800,000",
    price: "IDR 560,000",
    details: "Sleeps 2 | Double Bed | Ensuite Bathroom",
  },
  {
    image: "/layday_gilit/room_900k.jpeg",
    title: "PREMIUM PRIVATE ROOM",
    originalPrice: "IDR 900,000",
    price: "IDR 630,000",
    details: "Sleeps 2 | Double Bed | Ensuite Bathroom",
  },
];

const DESTINATIONS = [
  {
    image: "/lay_day_gilit/Trawangan_Night_Market.jpeg",
    title: "Trawangan Night Market",
    type: "attraction",
    description: "Fresh grilled seafood, local skewers, and buzzing tropical street food right by the harbor.",
  },
  {
    image: "/lay_day_gilit/Malibu_Island_Padel.jpeg",
    title: "Malibu Island Padel",
    type: "activities",
    description: "Island padel courts and social matches just a quick bike ride away from Lay Day.",
  },
  {
    image: "/lay_day_gilit/Bongkas_Surf_Spot.jpeg",
    title: "Bongkas Surf Spot",
    type: "activities",
    description: "Gili Trawangan's famous reef break with crystal-clear turquoise water.",
  },
  {
    image: "/lay_day_gilit/Turtle_Point_Snorkelling.jpeg",
    title: "Turtle Point Snorkelling",
    type: "beach",
    description: "Swim alongside wild sea turtles right off the white-sand shore of Gili T.",
  },
  {
    image: "/lay_day_gilit/Horse_Riding.jpeg",
    title: "Horse Riding",
    type: "activities",
    description: "Sunset beach rides along the car-free coastline of Gili Trawangan.",
  },
  {
    image: "/lay_day_gilit/Gili_Meno_Island.jpeg",
    title: "Gili Meno Island",
    type: "monument",
    description: "Take a short boat hop to the famous underwater statues and untouched beaches of Gili Meno.",
  },
];

const FACILITIES_GALLERY = [
  "/layday_gilit/hero_gilit_oficial.jpeg",
  "/layday_gilit/layday_gilit_picture 2.jpg",
  "/lay_day_gilit/party.jpeg",
  "/layday_gilit/layday_gilit_picture 3.jpg",
  "/layday_gilit/layday_gilit_picture 4.jpg",
  "/layday_gilit/layday_gilit_picture 5.jpg",
];

const MASONRY_GALLERY = [
  { src: "/layday_gilit/layday_gilit_picture 2.jpg", size: "large" as const, title: "POOL PARADISE" },
  { src: "/layday_gilit/layday_gilit_picture 3.jpg", size: "small" as const, title: "ISLAND SOCIAL" },
  { src: "/layday_gilit/layday_gilit_picture 4.jpg", size: "small" as const, title: "COMFORTABLE STAYS" },
  { src: "/layday_gilit/layday_gilit_picture 5.jpg", size: "medium" as const, title: "THE TRIBE SCENES" },
  { src: "/lay_day_gilit/party.jpeg", size: "small" as const, title: "NYE NIGHTS" },
];

export function NyeGiliTClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentStoryImg, setCurrentStoryImg] = useState(0);
  const [currentFacilityImg, setCurrentFacilityImg] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(PROMO_CODE).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  // Direct booking handler using the NYE2026 Cloudbeds link and the same Gili T tracking/pixel setup as the normal direct booking LP
  const handleBooking = (roomTitle?: string) => {
    if (typeof window === "undefined") return;

    localStorage.setItem("booking_origin", "gilit");
    sessionStorage.setItem("booking_origin", "gilit");

    const eventId = `nye-ic-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const fbp = document.cookie.match(/(^| )_fbp=([^;]+)/)?.[2] || null;
    const fbc = document.cookie.match(/(^| )_fbc=([^;]+)/)?.[2] || null;

    // 1. Meta Pixel InitiateCheckout (Gili T direct booking pixel, deduplicated with CAPI)
    if ((window as any).fbq) {
      (window as any).fbq(
        "track",
        "InitiateCheckout",
        {
          content_name: roomTitle
            ? `Lay Day Gili T - NYE 30% Off (${roomTitle})`
            : "Lay Day Gili T - NYE 2026 30% Off Direct Booking",
          currency: "IDR",
          promo: PROMO_CODE,
        },
        { eventID: eventId }
      );
    }

    // 2. Meta Conversions API (Server CAPI using standard gilit direct booking dataset)
    try {
      fetch("/api/meta-capi/initiate-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId,
          eventSourceUrl: window.location.href,
          fbp,
          fbc,
          contentName: `Lay Day Gili T - ${roomTitle || "NYE 2026 30% Off Direct Booking"}`,
          origin: "gilit",
          currency: "IDR",
          value: 0,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Non-blocking
    }

    // 3. Google Analytics begin_checkout
    if ((window as any).gtag) {
      (window as any).gtag("event", "begin_checkout", {
        currency: "IDR",
        promo_code: PROMO_CODE,
        items: [{ item_name: `Lay Day Gili T - ${roomTitle || "NYE 2026"}` }],
      });
    }

    // 4. GTM dataLayer
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      event: "begin_checkout",
      venue: "gilit",
      campaign: "nye-2026",
      promo: PROMO_CODE,
      discount: "30%",
      ecommerce: {
        currency: "IDR",
        items: [{ item_name: `Lay Day Gili T - ${roomTitle || "NYE 2026"}` }],
      },
    });

    // 5. Open Cloudbeds NYE2026 promo booking URL with attribution params preserved before hash
    try {
      const [basePart, hashPart] = NYE_BOOKING_URL.split("#");
      const url = new URL(basePart);
      const attribution = getAttributionParams();
      Object.entries(attribution).forEach(([key, val]) => {
        if (val) url.searchParams.set(key, val);
      });
      const finalUrl = hashPart ? `${url.toString()}#${hashPart}` : url.toString();
      window.open(finalUrl, "_blank");
    } catch {
      window.open(NYE_BOOKING_URL, "_blank");
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStoryImg((prev) => (prev + 1) % STORY_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
  });

  const ribbonX = useTransform(scrollYProgress, [0, 1], [0, -2500]);

  const scrollCarousel = (dir: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 700;
      carouselRef.current.scrollBy({
        left: dir === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollFacility = (dir: "left" | "right") => {
    setCurrentFacilityImg((prev) =>
      dir === "right"
        ? (prev + 1) % FACILITIES_GALLERY.length
        : (prev - 1 + FACILITIES_GALLERY.length) % FACILITIES_GALLERY.length
    );
  };

  return (
    <div
      ref={containerRef}
      className="bg-[#FAF4F6] text-[#170B10] font-sans selection:bg-[#FBC6D6] selection:text-[#0E080A] relative overflow-x-hidden"
    >
      {/* Sticky Top Promo Bar */}
      <aside
        aria-label="New Year Gili T promotion banner"
        className="sticky top-0 z-50 bg-[#0E080A] text-white py-2.5 px-3 text-center border-b-2 border-[#FBC6D6]/60 shadow-md"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 text-[10px] md:text-xs font-heading tracking-widest uppercase font-bold">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 bg-[#FBC6D6] text-[#0E080A] px-2.5 py-0.5 font-black shrink-0 shadow-sm">
              <Tag className="w-3 h-3 text-[#0E080A]" />
              30% OFF • LIMITED OFFER!
            </span>
            <span className="hidden sm:inline text-[#FBC6D6] truncate">
              • STAY 3 NIGHTS • CHECK-INS DEC 29, 30 &amp; 31 • CODE {PROMO_CODE}
            </span>
          </div>

          <button
            onClick={() => handleBooking()}
            className="bg-[#FBC6D6] text-[#0E080A] hover:bg-white transition-colors px-3.5 py-1 font-black tracking-wider cursor-pointer shrink-0 shadow-sm"
          >
            BOOK NOW &rarr;
          </button>
        </div>
      </aside>

      {/* 1. Hero Section — Built Around LDGT-NYE IGF.png */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0E080A] via-[#1C0D13] to-[#0B0608] border-b-4 border-[#FBC6D6]">
        {/* Ambient nightlife flash-pink glows echoing the poster */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 16% 20%, rgba(251,198,214,0.28), transparent 45%), radial-gradient(circle at 84% 25%, rgba(201,59,107,0.38), transparent 46%), radial-gradient(circle at 65% 85%, rgba(251,198,214,0.22), transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.12] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(251,198,214,0.9) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "52px 52px, 78px 78px",
            backgroundPosition: "0 0, 26px 26px",
          }}
        />

        <div className="relative z-20 max-w-6xl mx-auto px-4 pt-5 pb-10 md:pt-12 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
          >
            {/* Official NYE Offer Poster (Uncropped 4:5 Feed Artwork) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                onClick={() => setLightboxImage(POSTER_IMAGE)}
                className="relative w-full max-w-[430px] aspect-[4/5] border-[5px] md:border-[6px] border-[#FBC6D6] ring-1 ring-white/25 shadow-[0_24px_70px_rgba(0,0,0,0.65)] overflow-hidden cursor-pointer group bg-[#0E080A]"
              >
                <Image
                  src={POSTER_IMAGE}
                  alt="New Year, Same Bad Decisions — Lay Day Gili T: Stay 3 Nights, Get 30% Off. Check-ins Dec 29th, 30th & 31st."
                  fill
                  priority
                  className="object-cover group-hover:scale-[1.015] transition-transform duration-700"
                  sizes="(max-width: 1023px) 95vw, 430px"
                />
                <div className="absolute bottom-3 right-3 bg-[#0E080A]/90 text-[#FBC6D6] border border-[#FBC6D6]/50 px-2.5 py-1 text-[10px] font-mono uppercase flex items-center gap-1.5 backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" /> VIEW FULL OFFER
                </div>
              </div>
            </div>

            {/* Immediate Direct Booking CTA + Promo Code + Perforated Ticket Offer Summary */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="hidden lg:inline-flex items-center gap-2 text-[#FBC6D6] font-heading font-bold tracking-[3px] uppercase text-xs mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                NEW YEAR, SAME BAD DECISIONS • LAY DAY GILI T
              </span>

              <h1 className="sr-only">
                New Year, Same Bad Decisions — Lay Day Gili T: Stay 3 Nights, Get 30% Off. Check-ins Dec 29th, 30th &amp; 31st.
              </h1>

              {/* Primary CTA + Promo Code directly below poster on mobile and top-of-column on desktop */}
              <div className="w-full max-w-[430px] lg:max-w-xl flex flex-col items-center lg:items-start gap-3 mb-6">
                <Button
                  onClick={() => handleBooking()}
                  className="w-full sm:w-auto sm:min-w-[300px] bg-[#FBC6D6] text-[#0E080A] hover:bg-white hover:text-[#0E080A] rounded-none h-14 px-10 md:px-14 font-heading font-black uppercase tracking-[3px] text-sm md:text-base transition-all duration-300 shadow-[0_14px_38px_rgba(251,198,214,0.3)] border-2 border-[#FBC6D6] cursor-pointer"
                >
                  BOOK NOW — 30% OFF
                </Button>

                <div className="w-full flex flex-wrap items-center justify-center lg:justify-start gap-2.5 bg-[#160B0F]/90 backdrop-blur-sm border border-[#FBC6D6]/45 px-4 py-2.5 shadow-lg">
                  <div className="flex items-center gap-2 text-xs text-white/95">
                    <Tag className="w-3.5 h-3.5 text-[#FBC6D6] shrink-0" />
                    <span className="uppercase tracking-wider font-semibold">Promo Code:</span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 bg-[#FBC6D6] text-[#0E080A] hover:bg-white transition-colors px-2.5 py-1 font-mono font-black tracking-widest text-xs cursor-pointer"
                      title="Copy promo code"
                    >
                      {PROMO_CODE}
                      {copiedCode ? (
                        <Check className="w-3.5 h-3.5 text-[#0E080A]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#0E080A]/80" />
                      )}
                    </button>
                  </div>
                  <span className="text-[11px] text-[#FBC6D6] font-medium">
                    {copiedCode ? "Code copied!" : "Auto-applied on booking"}
                  </span>
                </div>
              </div>

              {/* Ticket-Style Offer Card matching the poster's blush-pink stamp */}
              <div className="w-full max-w-[430px] lg:max-w-xl bg-[#FBC6D6] text-[#0E080A] p-5 md:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.45)] mb-6 relative border-2 border-dashed border-[#0E080A]/30">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 mb-2">
                  <span className="font-heading text-xl sm:text-2xl md:text-3xl font-bold tracking-wider uppercase">
                    STAY <span className="underline decoration-2 underline-offset-4">3 NIGHTS</span>
                  </span>
                  <span className="bg-[#0E080A] text-[#FBC6D6] px-3.5 py-1 font-heading text-xl sm:text-2xl md:text-3xl font-black tracking-wider uppercase shadow-md">
                    GET 30% OFF
                  </span>
                </div>

                <p className="font-heading font-extrabold tracking-[2px] uppercase text-xs md:text-sm text-[#0E080A]/85 mt-2">
                  *CHECK-INS: DEC 29TH, 30TH &amp; 31ST
                </p>
              </div>

              <div className="max-w-xl text-white/90 font-medium tracking-wide text-sm md:text-base leading-relaxed space-y-2.5">
                <p className="font-bold text-base md:text-lg text-[#FBC6D6]">
                  New Year, same bad decisions — ring in 2027 on Gili T.
                </p>
                <p>
                  Lock in 3 nights at Lay Day Gili T for NYE week and get 30% off all dorms and private rooms. Pool sessions by day, island chaos by night, and the best social tribe on Gili Trawangan.
                </p>
              </div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="opacity-70 mt-6 lg:self-center"
              >
                <ChevronDown className="w-5 h-5 text-[#FBC6D6]" strokeWidth={1.75} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Parallax Photo Ribbon */}
      <div className="py-4 md:py-6 overflow-hidden bg-[#0E080A]/5 border-b border-[#0E080A]/10">
        <motion.div style={{ x: ribbonX }} className="flex gap-4 md:gap-6 whitespace-nowrap">
          {[...RIBBON_IMAGES, ...RIBBON_IMAGES].map((img, i) => (
            <div
              key={i}
              className="relative w-[240px] md:w-[400px] aspect-video flex-shrink-0 grayscale-[0.15] hover:grayscale-0 transition-all duration-700 overflow-hidden border-2 border-white shadow-sm"
            >
              <Image
                src={img}
                alt="Lay Day Gili T vibe"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 30vw"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-16">
        {/* 3. Intro Story + NYE Offer Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 bg-[#0E080A] border border-[#FBC6D6]/60 rounded-full text-[#FBC6D6] shadow-sm">
              <Waves className="w-3.5 h-3.5 text-[#FBC6D6]" />
              <span className="text-[10px] font-bold tracking-[2px] uppercase">
                Limited Offer • Stay 3 Nights, Get 30% Off
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-heading tracking-widest leading-tight uppercase text-[#170B10]">
              THE <span className="text-[#C93B6B]">UNFILTERED</span> GILI NYE
            </h2>

            <p className="text-sm md:text-base leading-relaxed font-medium text-[#170B10]/80 max-w-lg">
              Welcome to the island that never sleeps — especially for New Year&apos;s Eve. Stay 3 nights at Lay Day Gili T and enjoy 30% off every dorm bed and private room. Dive into our huge central pool, beachfront bar, nightly events, and island-wide NYE celebrations.
            </p>

            {/* NYE Promo Conditions Box */}
            <div className="bg-[#0E080A] text-white p-5 md:p-6 border-[4px] border-white ring-1 ring-[#FBC6D6]/60 shadow-xl space-y-3">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-heading tracking-[2px] uppercase text-[#FBC6D6] font-black">
                  <Calendar className="w-4 h-4 text-[#FBC6D6]" />
                  NYE PROMO DETAILS
                </span>
                <span className="bg-[#FBC6D6] text-[#0E080A] text-[10px] font-heading font-black px-2.5 py-0.5 tracking-wider uppercase">
                  CODE: {PROMO_CODE}
                </span>
              </div>
              <p className="text-xs md:text-sm text-white/90 leading-relaxed">
                Book a <strong className="text-[#FBC6D6]">3-night stay</strong> checking in on{" "}
                <strong className="text-[#FBC6D6]">Dec 29th, 30th, or 31st</strong> to unlock{" "}
                <strong className="text-[#FBC6D6]">30% off</strong> all dorms and private rooms. Promo code{" "}
                <span className="font-mono font-bold text-[#FBC6D6]">{PROMO_CODE}</span> is automatically applied when you book through this page.
              </p>
            </div>

            {/* 3 Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              {FEATURES.map((f, i) => (
                <div key={i} className="flex flex-col items-center text-center bg-white/80 p-3 border border-[#0E080A]/10 shadow-xs">
                  <f.icon className="w-5 h-5 text-[#C93B6B] mb-1.5" />
                  <h4 className="text-[9px] md:text-[10px] font-bold tracking-widest uppercase text-[#170B10]">
                    {f.title}
                  </h4>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[4/5] relative border-[4px] md:border-[8px] border-white shadow-xl overflow-hidden bg-[#0E080A]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStoryImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <Image
                  src={STORY_IMAGES[currentStoryImg]}
                  alt="Lay Day Gili T NYE Vibes"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-3 left-3 bg-[#0E080A] text-[#FBC6D6] border border-[#FBC6D6]/50 px-3 py-1 font-heading text-[10px] tracking-widest uppercase font-black shadow-md">
              NYE AT LAY DAY GILI T
            </div>
          </motion.div>
        </div>

        {/* 4. Accommodation Options Carousel with 30% OFF Pricing */}
        <section className="mb-16 md:mb-24 relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#0E080A] text-[#FBC6D6] border border-[#FBC6D6]/60 text-[10px] font-heading tracking-widest uppercase font-black mb-2 shadow-sm">
              <span>30% OFF DIRECT BOOKING • CODE: {PROMO_CODE}</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#170B10]">
              ACCOMMODATION <span className="text-[#C93B6B]">OPTIONS</span>
            </h2>
            <p className="text-xs md:text-sm text-[#170B10]/70 max-w-md mx-auto mt-2">
              Stay 3 nights (check-ins Dec 29th, 30th &amp; 31st) and enjoy 30% off all dorms &amp; private rooms.
            </p>
          </div>

          <div className="relative">
            <div
              ref={carouselRef}
              className="flex overflow-x-auto gap-6 md:gap-10 pb-10 snap-x snap-mandatory no-scrollbar scroll-smooth"
            >
              {ROOMS.map((room, i) => (
                <div
                  key={i}
                  className="snap-center shrink-0 w-[85vw] md:w-[800px] bg-white flex flex-col md:flex-row shadow-xl border-[4px] md:border-[8px] border-white ring-1 ring-[#0E080A]/10 relative overflow-hidden"
                >
                  <div className="absolute top-3 left-3 z-20 bg-[#0E080A] text-[#FBC6D6] border border-[#FBC6D6]/60 px-3 py-1 font-heading text-[10px] tracking-widest uppercase font-black shadow-md">
                    SAVE 30% • NYE OFFER
                  </div>

                  <div className="relative w-full md:w-1/2 h-[280px] md:h-[450px]">
                    <Image
                      src={room.image}
                      alt={room.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 85vw, 400px"
                    />
                  </div>

                  <div className="p-7 md:p-12 flex flex-col justify-center w-full md:w-1/2">
                    <h3 className="text-xl md:text-2xl font-heading tracking-widest text-[#170B10] mb-2 uppercase">
                      {room.title}
                    </h3>

                    <div className="mb-5">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs md:text-sm line-through text-[#170B10]/40 font-bold">
                          {room.originalPrice}
                        </span>
                        <span className="text-[11px] text-[#C93B6B] font-black uppercase tracking-wider bg-[#FBC6D6]/35 px-2 py-0.5 border border-[#C93B6B]/25">
                          -30% OFF
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="font-heading font-black text-2xl md:text-3xl text-[#C93B6B]">
                          {room.price}
                        </span>
                        <span className="text-xs text-[#170B10]/60 font-medium">/ night</span>
                      </div>
                      <span className="text-[10px] text-[#170B10]/60 block mt-1">
                        *Valid for 3-night check-ins Dec 29th, 30th &amp; 31st
                      </span>
                    </div>

                    <p className="text-sm opacity-75 font-medium mb-8">{room.details}</p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                      <Button
                        onClick={() => handleBooking(room.title)}
                        className="bg-[#0E080A] text-[#FBC6D6] hover:bg-[#C93B6B] hover:text-white rounded-none h-12 px-8 font-bold uppercase text-xs tracking-widest transition-colors w-full sm:w-auto cursor-pointer"
                      >
                        BOOK WITH 30% OFF
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Arrows */}
            <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -left-16 -right-16 justify-between pointer-events-none">
              <button
                onClick={() => scrollCarousel("left")}
                className="pointer-events-auto text-[#C93B6B] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                aria-label="Previous room"
              >
                <ChevronLeft className="w-12 h-12" strokeWidth={1} />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="pointer-events-auto text-[#C93B6B] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                aria-label="Next room"
              >
                <ChevronRight className="w-12 h-12" strokeWidth={1} />
              </button>
            </div>
          </div>
        </section>

        {/* 5. Facilities + Amenities */}
        <section className="mb-16 md:mb-24 py-12 md:py-16 border-y border-[#170B10]/10">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#170B10]">
              FACILITIES + <span className="text-[#C93B6B]">AMENITIES</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-10 md:gap-x-12 md:gap-y-12">
            {FACILITIES.map((fac, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center w-[80px] md:w-[100px] group"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:-translate-y-2 group-hover:bg-[#0E080A] transition-all duration-300 border border-[#FBC6D6]/70">
                  <fac.icon className="w-6 h-6 md:w-8 md:h-8 text-[#170B10] group-hover:text-[#FBC6D6] stroke-[1.5] transition-colors" />
                </div>
                <span className="text-[10px] md:text-xs font-medium leading-tight opacity-85">
                  {fac.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Our Destinations + Map */}
        <section className="mb-16 md:mb-24">
          <div className="mb-10">
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#170B10]">
              OUR <span className="text-[#C93B6B]">DESTINATIONS</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-lg font-medium opacity-80 mb-4 border-b border-[#170B10]/15 pb-4">
                Nearby Places
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {DESTINATIONS.map((dest, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 group cursor-pointer"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <div className="w-24 h-24 relative flex-shrink-0 overflow-hidden border-2 border-white shadow-sm">
                      <Image
                        src={dest.image}
                        alt={dest.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="96px"
                      />
                    </div>
                    <div>
                      <h4 className="font-heading tracking-wider uppercase text-base md:text-lg leading-tight text-[#170B10] group-hover:text-[#C93B6B] transition-colors mb-1">
                        {dest.title}
                      </h4>
                      <span className="text-xs text-[#C93B6B] lowercase font-bold tracking-widest">
                        {dest.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-6">
                <Button
                  onClick={() => setIsModalOpen(true)}
                  variant="outline"
                  className="border-[#0E080A] text-[#0E080A] rounded-none px-8 py-4 h-auto font-bold uppercase tracking-widest text-xs hover:bg-[#0E080A] hover:text-[#FBC6D6] transition-colors cursor-pointer"
                >
                  SEE MORE
                </Button>
              </div>
            </div>

            <div className="relative min-h-[400px] w-full border-[4px] md:border-[8px] border-white ring-1 ring-[#0E080A]/10 shadow-lg overflow-hidden bg-[#0E080A]/10">
              <div className="absolute top-0 left-0 w-full h-[calc(100%+32px)]">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=116.0200%2C-8.3650%2C116.0550%2C-8.3400&layer=mapnik&marker=-8.3508%2C116.0383"
                  title="Lay Day Gili T Map"
                  style={{
                    border: "none",
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>
              <div className="absolute bottom-0 right-0 bg-white/85 backdrop-blur-sm px-2 py-0.5 text-[10px] text-[#170B10] z-10 pointer-events-none">
                Leaflet | &copy; OpenStreetMap contributors
              </div>
            </div>
          </div>
        </section>

        {/* 7. See The Vibe (Carousel + Video) */}
        <section className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#170B10]">
              SEE THE <span className="text-[#C93B6B]">VIBE</span>
            </h2>
          </div>

          <div className="relative mb-14">
            <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden border-[4px] md:border-[8px] border-white shadow-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFacilityImg}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={FACILITIES_GALLERY[currentFacilityImg]}
                    alt="Lay Day Gili T facility"
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute left-0 top-0 w-[12%] h-full z-10 overflow-hidden opacity-60">
                <Image
                  src={
                    FACILITIES_GALLERY[
                      (currentFacilityImg - 1 + FACILITIES_GALLERY.length) %
                        FACILITIES_GALLERY.length
                    ]
                  }
                  alt="prev"
                  fill
                  className="object-cover"
                  sizes="15vw"
                />
              </div>
              <div className="absolute right-0 top-0 w-[12%] h-full z-10 overflow-hidden opacity-60">
                <Image
                  src={
                    FACILITIES_GALLERY[(currentFacilityImg + 1) % FACILITIES_GALLERY.length]
                  }
                  alt="next"
                  fill
                  className="object-cover"
                  sizes="15vw"
                />
              </div>
            </div>

            <div className="flex justify-center items-center gap-8 mt-6">
              <button
                onClick={() => scrollFacility("left")}
                className="w-10 h-10 rounded-full border-2 border-[#0E080A] text-[#0E080A] flex items-center justify-center hover:bg-[#0E080A] hover:text-[#FBC6D6] transition-colors cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {FACILITIES_GALLERY.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentFacilityImg(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === currentFacilityImg ? "bg-[#C93B6B] w-6" : "bg-[#170B10]/25 w-2"
                    }`}
                    aria-label={`View photo ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => scrollFacility("right")}
                className="w-10 h-10 rounded-full border-2 border-[#0E080A] text-[#0E080A] flex items-center justify-center hover:bg-[#0E080A] hover:text-[#FBC6D6] transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Vertical Reel Preview */}
          <div className="flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 text-[#C93B6B] text-[10px] font-bold tracking-[3px] uppercase mb-3">
              <Music className="w-3.5 h-3.5" /> WATCH GILI T IN ACTION
            </span>
            <div className="w-full max-w-[280px] aspect-[9/16] border-[4px] border-white shadow-xl relative overflow-hidden bg-[#0E080A]">
              <AnimatePresence mode="wait">
                {!isVideoPlaying ? (
                  <motion.div
                    key="thumbnail"
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 cursor-pointer z-10"
                    onClick={() => setIsVideoPlaying(true)}
                  >
                    <Image
                      src="/layday_gilit/layday_gilit_picture 5.jpg"
                      alt="Lay Day Gili T Vibe"
                      fill
                      className="object-cover"
                      sizes="280px"
                    />
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-[#FBC6D6] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-[#0E080A] border-b-[8px] border-b-transparent ml-1" />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/6fdKjRXdurw?autoplay=1&mute=0&loop=1&playlist=6fdKjRXdurw&controls=1&rel=0&modestbranding=1&playsinline=1"
                    title="Lay Day Gili T Vibe Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0"
                  />
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 8. The Unfiltered Gallery (Masonry) */}
        <section className="mb-14 md:mb-20">
          <div className="text-center mb-8">
            <Camera className="w-5 h-5 text-[#C93B6B] mx-auto mb-4" />
            <h2 className="text-xl md:text-4xl font-heading tracking-widest uppercase text-[#170B10]">
              THE <span className="text-[#C93B6B]">UNFILTERED</span> GALLERY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
            {MASONRY_GALLERY.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative overflow-hidden group border-[3px] border-white shadow-sm ${
                  item.size === "large"
                    ? "md:col-span-8 md:row-span-2 aspect-[16/10]"
                    : item.size === "medium"
                    ? "md:col-span-6 aspect-square"
                    : "md:col-span-4 aspect-[4/5]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 35vw"
                />
                <div className="absolute inset-0 bg-[#0E080A]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4 text-center">
                  <h4 className="text-[#FBC6D6] font-heading text-lg tracking-widest">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 9. Final NYE CTA */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative py-16 md:py-24 flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-[#0E080A] via-[#241018] to-[#0B0608] border-[6px] border-white ring-2 ring-[#FBC6D6]/70 shadow-2xl"
        >
          <div className="absolute inset-0 z-0">
            <Image
              src={POSTER_IMAGE}
              alt="New Year Same Bad Decisions Gili T"
              fill
              className="object-cover opacity-20 mix-blend-luminosity"
              sizes="100vw"
            />
          </div>
          <div className="relative z-10 px-4 max-w-2xl mx-auto space-y-5 flex flex-col items-center">
            <span className="bg-[#FBC6D6] text-[#0E080A] px-4 py-1 font-heading text-xs font-black tracking-[3px] uppercase shadow-lg">
              LIMITED OFFER! • CHECK-INS DEC 29, 30 &amp; 31
            </span>
            <h2 className="text-3xl md:text-6xl font-heading text-white tracking-[4px] md:tracking-[8px] uppercase leading-tight">
              STAY 3 NIGHTS,{" "}
              <span className="text-[#FBC6D6] block sm:inline">GET 30% OFF</span>
            </h2>
            <p className="text-white/85 text-sm md:text-base font-medium max-w-md">
              New Year, same bad decisions at Lay Day Gili T. Valid for 3-night stays checking in Dec 29th, 30th &amp; 31st — code{" "}
              <span className="font-mono font-bold text-[#FBC6D6]">{PROMO_CODE}</span> auto-applied.
            </p>
            <Button
              onClick={() => handleBooking()}
              className="bg-[#FBC6D6] text-[#0E080A] hover:bg-white border-2 border-[#FBC6D6] rounded-none h-13 px-12 font-heading font-black uppercase tracking-[4px] text-xs transition-all duration-300 shadow-2xl cursor-pointer"
            >
              CLAIM 30% OFF • BOOK NOW
            </Button>
          </div>
        </motion.section>
      </div>

      {/* Destinations Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF4F6] w-full max-w-4xl max-h-full overflow-y-auto shadow-2xl flex flex-col border-2 border-[#FBC6D6]"
            >
              <div className="sticky top-0 bg-[#FAF4F6] z-10 p-6 flex justify-between items-center border-b border-[#170B10]/15">
                <h2 className="text-xl font-heading tracking-widest uppercase text-[#170B10]">
                  MORE PLACES TO VISIT IN GILI T
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-[#170B10] hover:text-[#C93B6B] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
              <div className="p-6 md:p-10 space-y-10">
                {DESTINATIONS.map((dest, i) => (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                  >
                    <div className="w-full sm:w-[280px] aspect-[16/10] relative flex-shrink-0">
                      <Image
                        src={dest.image}
                        alt={dest.title}
                        fill
                        className="object-cover shadow-sm border-2 border-white"
                        sizes="280px"
                      />
                    </div>
                    <div>
                      <span className="text-[#C93B6B] lowercase font-bold tracking-widest text-[10px] mb-2 block">
                        {dest.type}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-heading tracking-widest text-[#170B10] uppercase leading-tight mb-3">
                        {dest.title}
                      </h3>
                      <p className="text-sm opacity-75 font-medium">{dest.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Poster Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 bg-white/15 hover:bg-[#FBC6D6] hover:text-[#0E080A] text-white p-2 rounded-full transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-5xl max-h-[90vh] w-full h-[85vh]">
            <Image
              src={lightboxImage}
              alt="New Year, Same Bad Decisions — Lay Day Gili T Promo Poster"
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </div>
  );
}
