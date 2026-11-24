"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Tag,
  Clock,
  Volume2,
  VolumeX,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAttributionParams } from "@/lib/tracking";

interface VenueHubItem {
  id: string;
  name: string;
  location: string;
  badge: string;
  tagline: string;
  image: string;
  flyer: string;
  promoCode: string;
  directUrl: string;
  lpUrl: string;
  standardPrice: string;
  discount25: string;
  discount30: string;
  perks: string[];
}

const VENUES: VenueHubItem[] = [
  {
    id: "canggu",
    name: "Lay Day Canggu",
    location: "Batu Bolong, Canggu, Bali",
    badge: "The OG Sanctuary",
    tagline: "4 swimming pools, legendary pool parties, swim-up bar & daily surf trips in Batu Bolong.",
    image: "/lay_day_canggu/swimming_pools.jpeg",
    flyer: "/black-friday/canggu/flyer-30.jpg",
    promoCode: "BLACKFRIDAY26- LDC",
    directUrl: "https://hotels.cloudbeds.com/reservation/idPO4I#promo=BLACKFRIDAY26- LDC",
    lpUrl: "/black-friday-canggu",
    standardPrice: "IDR 160,000",
    discount25: "IDR 120,000",
    discount30: "IDR 112,000",
    perks: ["4 Swimming Pools", "Swim-Up Bar", "Rooftop Cafe", "Daily Surf Trips"],
  },
  {
    id: "gilit",
    name: "Lay Day Gili T",
    location: "Gili Trawangan Island, Lombok",
    badge: "Island Paradise",
    tagline: "Tropical lagoon pool, thatch-roof beach bar, turtle snorkeling & lively island nights.",
    image: "/layday_gilit/hero_gilit_oficial.jpeg",
    flyer: "/black-friday/gilit/flyer-30.jpg",
    promoCode: "BLACKFRIDAY26- LDGT",
    directUrl: "https://hotels.cloudbeds.com/reservation/4fbPDV#promo=BLACKFRIDAY26- LDGT",
    lpUrl: "/black-friday-gilit",
    standardPrice: "IDR 160,000",
    discount25: "IDR 120,000",
    discount30: "IDR 112,000",
    perks: ["Central Lagoon Pool", "Turtle Snorkeling", "Island Beach Bar", "Bicycle Hire"],
  },
  {
    id: "r-and-r",
    name: "Rhythm & Rumble",
    location: "Echo Beach, Canggu, Bali",
    badge: "Fitness & Recovery",
    tagline: "Boutique capsule hostel, full boxing ring, sauna recovery lab & surf near Echo Beach.",
    image: "/lay_day_home/party,surf and relaxation.jpeg",
    flyer: "/black-friday/r-and-r/flyer-30.jpg",
    promoCode: "BLACKFRIDAY26- R&R",
    directUrl: "https://hotels.cloudbeds.com/reservation/vjFih8#promo=BLACKFRIDAY26- R&R",
    lpUrl: "/black-friday-r-and-r",
    standardPrice: "IDR 240,000",
    discount25: "IDR 180,000",
    discount30: "IDR 168,000",
    perks: ["Boxing Ring & Gym", "Thermal Sauna", "Acoustic Capsule Pods", "Echo Beach Surf"],
  },
  {
    id: "uluwatu",
    name: "Lay Day Uluwatu",
    location: "Padang Padang, Uluwatu, Bali",
    badge: "Cliffside Sanctuary",
    tagline: "Industrial luxury, tropical pool sessions, Padang Padang surf breaks & clifftop rituals.",
    image: "/lay_day_uluwatu/place 2.jpeg",
    flyer: "/black-friday/uluwatu/flyer-30.jpg",
    promoCode: "BLACKFRIDAY26- LDU",
    directUrl: "https://booking.sentec.io/hotel/GURP7CNNHEEJAP?lang=en-US&cur=IDR",
    lpUrl: "/black-friday-uluwatu",
    standardPrice: "IDR 170,000",
    discount25: "IDR 127,500",
    discount30: "IDR 119,000",
    perks: ["Swimming Pool & Bar", "Padang Padang Surf", "Capsule Beds", "Nightly Events"],
  },
];

export function BlackFridayHubClient() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    phase: "SPECIAL WEEK IN",
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const nov23 = new Date(2026, 10, 23, 0, 0, 0).getTime();
      const nov27 = new Date(2026, 10, 27, 0, 0, 0).getTime();
      const nov30 = new Date(2026, 10, 30, 23, 59, 59).getTime();

      let target = nov23;
      let phaseName = "SPECIAL WEEK STARTS IN";

      if (now >= nov23 && now < nov27) {
        target = nov27;
        phaseName = "BLACK FRIDAY 30% DROP IN";
      } else if (now >= nov27 && now < nov30) {
        target = nov30;
        phaseName = "BLACK FRIDAY ENDS IN";
      } else if (now >= nov30) {
        target = nov30;
        phaseName = "PROMO EXPIRED";
      }

      const diff = Math.max(0, target - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, phase: phaseName });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleDirectBooking = (venue: VenueHubItem) => {
    if (typeof window === "undefined") return;

    localStorage.setItem("booking_origin", venue.id);
    sessionStorage.setItem("booking_origin", venue.id);

    // Meta Deduplication ID
    const eventId = `bf-hub-ic-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const fbp = document.cookie.match(/(^| )_fbp=([^;]+)/)?.[2] || null;
    const fbc = document.cookie.match(/(^| )_fbc=([^;]+)/)?.[2] || null;

    if ((window as any).fbq) {
      (window as any).fbq("track", "InitiateCheckout", {
        content_name: `${venue.name} Black Friday`,
        currency: "IDR",
        promo: venue.promoCode,
      }, { eventID: eventId });
    }

    const capiOrigin =
      venue.id === "gilit"
        ? "black-friday-gilit"
        : venue.id === "canggu"
        ? "black-friday-canggu"
        : venue.id === "uluwatu"
        ? "black-friday-uluwatu"
        : "black-friday-r-and-r";

    try {
      fetch("/api/meta-capi/initiate-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId,
          eventSourceUrl: window.location.href,
          fbp,
          fbc,
          contentName: `${venue.name} - Black Friday Direct Booking`,
          origin: capiOrigin,
          currency: "IDR",
          value: 0,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch (e) {
      console.warn("[Tracking] Hub CAPI dispatch failed", e);
    }

    if ((window as any).gtag) {
      (window as any).gtag("event", "begin_checkout", {
        currency: "IDR",
        promo_code: venue.promoCode,
        items: [{ item_name: venue.name }],
      });
    }

    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      event: "begin_checkout",
      venue: venue.id,
      promo: venue.promoCode,
      ecommerce: {
        currency: "IDR",
        items: [{ item_name: venue.name }],
      },
    });

    try {
      const [basePart, hashPart] = venue.directUrl.split("#");
      const url = new URL(basePart);
      const attribution = getAttributionParams();
      Object.entries(attribution).forEach(([key, val]) => {
        if (val) url.searchParams.set(key, val);
      });
      url.searchParams.set("currency", "idr");
      url.searchParams.set("promo", venue.promoCode);
      const finalUrl = hashPart ? `${url.toString()}#${hashPart}` : url.toString();
      window.open(finalUrl, "_blank");
    } catch {
      window.open(venue.directUrl, "_blank");
    }
  };

  const toggleVideoPlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleAudio = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="min-h-screen bg-[#EBE7E0] text-[#004A61] font-sans selection:bg-[#000000] selection:text-white relative overflow-x-hidden">
      
      {/* Top Black Friday Bar */}
      <aside aria-label="Black Friday banner" className="sticky top-0 z-50 bg-[#000000] text-white py-2 px-3 text-center border-b border-black/20 shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 text-[10px] md:text-xs font-heading tracking-widest uppercase font-bold flex-wrap">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-white text-black px-2 py-0.5 font-black">
              <Tag className="w-3 h-3 text-[#CC3441]" />
              BLACK FRIDAY SALE
            </span>
            <span className="hidden sm:inline">• 4 BALI &amp; GILI T VENUES • 25% OFF DIRECT SALE •</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] md:text-xs text-white/90 ml-auto">
            <Clock className="w-3 h-3 text-[#CC3441]" />
            <span>25% OFF SALE ACTIVE:</span>
            <strong className="text-white">
              {String(timeLeft.days).padStart(2, "0")}d : {String(timeLeft.hours).padStart(2, "0")}h : {String(timeLeft.minutes).padStart(2, "0")}m : {String(timeLeft.seconds).padStart(2, "0")}s
            </strong>
          </div>
        </div>
      </aside>

      {/* Hero */}
      <section className="relative min-h-[70vh] md:min-h-[75vh] w-full overflow-hidden flex items-center justify-center text-center px-4 py-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="/lay_day_canggu/beach 2.jpeg"
            alt="Bali Black Friday"
            fill
            priority
            className="object-cover brightness-[0.7] saturate-[0.85]"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/75 z-10" />

        <div className="relative z-20 max-w-4xl mx-auto space-y-4">
          <span className="text-white font-bold tracking-[4px] uppercase text-[10px] md:text-xs block drop-shadow-md">
            DIRECT BOOKING BLACK FRIDAY SALE
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-heading text-white tracking-widest uppercase leading-none drop-shadow-2xl">
            BLACK <span className="text-[#CC3441]">FRIDAY</span>
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
            <span className="bg-[#CC3441] text-white px-4 py-1.5 font-heading text-sm md:text-base font-black tracking-widest uppercase shadow-md border border-white/20">
              BLACK FRIDAY SALE: 25% OFF
            </span>
          </div>

          {/* User Requested Copy */}
          <div className="max-w-2xl mx-auto my-3 px-2 space-y-2">
            <h2 className="text-white font-heading text-xl sm:text-2xl md:text-3xl tracking-widest uppercase drop-shadow-md text-[#F0ECDF]">
              THIS IS YOUR SIGN TO FINALLY BOOK THAT BALI TRIP!
            </h2>
            <p className="text-white/95 text-sm md:text-base font-medium leading-relaxed drop-shadow">
              The island is calling, and there&apos;s no better time to make it happen. Book your stay at Lay Day and enjoy an exclusive Black Friday deal.
            </p>
            <p className="text-[#F0ECDF] bg-black/60 backdrop-blur-md px-4 py-1.5 font-bold tracking-wider text-xs md:text-sm uppercase inline-block border-l-4 border-[#CC3441]">
              Click the link below!
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 space-y-16 md:space-y-24">

        {/* Video Reel Spotlight */}
        <section className="bg-white p-6 md:p-10 border-[4px] md:border-[8px] border-white shadow-xl">
          <div className="text-center mb-8">
            <span className="text-[#CC3441] text-[10px] font-bold tracking-[3px] uppercase block mb-1">
              Official Campaign Asset
            </span>
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#004A61]">
              CAMPAIGN <span className="text-[#CC3441]">VIDEO REEL</span>
            </h2>
          </div>

          <div className="flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[9/16] bg-black border-[4px] border-black shadow-2xl overflow-hidden group">
              <video
                ref={videoRef}
                src="/black-friday/canggu/promo-video.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover cursor-pointer"
                onClick={toggleVideoPlay}
              />

              <div className="absolute top-3 left-3 bg-black/70 text-white text-[9px] font-mono uppercase px-2 py-0.5 tracking-wider border border-white/20">
                PROMO REEL
              </div>

              <button
                onClick={toggleAudio}
                className="absolute top-3 right-3 bg-black/80 hover:bg-[#CC3441] text-white p-2 rounded-full transition-colors border border-white/30 cursor-pointer shadow-lg"
                title={isMuted ? "Click to unmute" : "Click to mute"}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-300" />}
              </button>

              {isMuted && (
                <div
                  onClick={toggleAudio}
                  className="absolute top-14 left-1/2 -translate-x-1/2 bg-black/85 hover:bg-[#CC3441] text-white text-[10px] font-heading font-black uppercase tracking-wider px-3 py-1 rounded-full border border-white/30 cursor-pointer shadow-lg animate-bounce whitespace-nowrap"
                >
                  TAP TO UNMUTE SOUND 🔊
                </div>
              )}

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                <button
                  onClick={toggleVideoPlay}
                  className="bg-white/20 hover:bg-white/30 px-2 py-1 text-[10px] font-mono uppercase backdrop-blur-md cursor-pointer"
                >
                  {isPlaying ? "PAUSE" : "PLAY"}
                </button>
                <span className="text-[10px] font-mono uppercase text-white/80">
                  ALL VENUES INCLUDED
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Venue Cards */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-5xl font-heading tracking-widest uppercase text-[#004A61]">
              SELECT YOUR <span className="text-[#CC3441]">VENUE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VENUES.map((venue) => (
              <div
                key={venue.id}
                className="bg-white flex flex-col shadow-xl border-[4px] border-white relative overflow-hidden group"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={venue.image}
                    alt={venue.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#CC3441] text-white px-2.5 py-0.5 font-heading text-[10px] font-black uppercase tracking-wider">
                    {venue.badge}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-[11px] font-mono text-[#004A61]/70">
                      <MapPin className="w-3 h-3 text-[#CC3441]" />
                      <span>{venue.location}</span>
                    </div>
                    <h3 className="text-xl font-heading tracking-widest text-[#004A61] uppercase leading-tight">
                      {venue.name}
                    </h3>
                    <p className="text-xs text-[#004A61]/80 leading-relaxed line-clamp-2">
                      {venue.tagline}
                    </p>
                  </div>

                  {/* Pricing info - 25% OFF ONLY */}
                  <div className="pt-3 border-t border-[#004A61]/10 space-y-2">
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="opacity-50">Standard:</span>
                      <span className="line-through opacity-50">{venue.standardPrice}</span>
                    </div>
                    <div className="flex justify-between items-baseline pt-1 border-t border-zinc-100">
                      <span className="text-xs bg-red-50 text-[#CC3441] px-1.5 py-0.5 font-black uppercase border border-red-200">
                        SAVE 25% DIRECT:
                      </span>
                      <span className="text-xl font-heading font-black text-[#CC3441]">
                        {venue.discount25}
                      </span>
                    </div>

                    {/* Promo Code Box */}
                    <div className="flex items-center justify-between bg-[#EBE7E0] p-2 border border-[#004A61]/10">
                      <span className="text-[10px] font-mono text-[#004A61] font-bold">
                        CODE: {venue.promoCode}
                      </span>
                      <button
                        onClick={() => handleCopy(venue.promoCode)}
                        className="text-[10px] bg-black text-white hover:bg-[#CC3441] px-2 py-0.5 uppercase font-bold tracking-wider cursor-pointer transition-colors"
                      >
                        {copiedCode === venue.promoCode ? "COPIED" : "COPY"}
                      </button>
                    </div>

                    {/* Actions */}
                    <div className="space-y-2 pt-2">
                      <Button
                        onClick={() => handleDirectBooking(venue)}
                        className="w-full bg-[#CC3441] text-white hover:bg-black rounded-none h-11 font-bold uppercase tracking-[2px] text-xs transition-colors cursor-pointer"
                      >
                        BOOK 25% OFF DIRECT
                      </Button>
                      <Link
                        href={venue.lpUrl}
                        className="block text-center w-full py-2 border border-[#004A61] text-[#004A61] hover:bg-[#004A61] hover:text-white font-heading font-bold uppercase text-xs tracking-wider transition-colors"
                      >
                        VIEW LANDING PAGE &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Footer */}
      <footer className="border-t border-[#004A61]/10 bg-[#EBE7E0] py-8 text-xs text-[#004A61]/60 text-center">
        <p>&copy; 2026 Lay Day Hostels &amp; Rhythm &amp; Rumble. All rights reserved.</p>
      </footer>

    </div>
  );
}
