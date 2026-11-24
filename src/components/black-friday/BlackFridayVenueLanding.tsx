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
  Volume2,
  VolumeX,
  Maximize2,
  Tag,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAttributionParams } from "@/lib/tracking";
import { CANGGU_CONFIG, GILIT_CONFIG, RR_CONFIG, ULUWATU_CONFIG, VenueConfig } from "./venueData";

const VENUES: Record<"canggu" | "gilit" | "r-and-r" | "uluwatu", VenueConfig> = {
  canggu: CANGGU_CONFIG,
  gilit: GILIT_CONFIG,
  "r-and-r": RR_CONFIG,
  uluwatu: ULUWATU_CONFIG,
};

export function BlackFridayVenueLanding({ venueId }: { venueId: "canggu" | "gilit" | "r-and-r" | "uluwatu" }) {
  const venue = VENUES[venueId];
  const containerRef = useRef(null);
  const [currentStoryImg, setCurrentStoryImg] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentFacilityImg, setCurrentFacilityImg] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Video Reel Controls
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Promo Code Copy
  const [copied, setCopied] = useState(false);

  // Real-time Countdown
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    phase: "SPECIAL WEEK IN",
  });

  const handleBooking = (roomTitle?: string) => {
    if (typeof window === "undefined") return;

    localStorage.setItem("booking_origin", venue.id);
    sessionStorage.setItem("booking_origin", venue.id);

    // Meta Event Deduplication ID
    const eventId = `bf-ic-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const fbp = document.cookie.match(/(^| )_fbp=([^;]+)/)?.[2] || null;
    const fbc = document.cookie.match(/(^| )_fbc=([^;]+)/)?.[2] || null;

    // 1. Meta Pixel InitiateCheckout (Browser)
    if ((window as any).fbq) {
      (window as any).fbq("track", "InitiateCheckout", {
        content_name: `${venue.name} - Black Friday Direct Booking`,
        currency: "IDR",
        promo: venue.promoCode,
      }, { eventID: eventId });
    }

    // 2. Meta Conversions API (Server CAPI)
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
          contentName: `${venue.name} - ${roomTitle || "Black Friday Direct Booking"}`,
          origin: capiOrigin,
          currency: "IDR",
          value: 0,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch (e) {
      console.warn("[Tracking] CAPI InitiateCheckout dispatch failed", e);
    }

    // 3. Google Analytics begin_checkout
    if ((window as any).gtag) {
      (window as any).gtag("event", "begin_checkout", {
        currency: "IDR",
        promo_code: venue.promoCode,
        items: [{ item_name: `${venue.name} - ${roomTitle || "Black Friday Promo"}` }],
      });
    }

    // 4. GTM dataLayer
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      event: "begin_checkout",
      venue: venue.id,
      promo: venue.promoCode,
      discount: "30%",
      ecommerce: {
        currency: "IDR",
        items: [{ item_name: `${venue.name} - Black Friday` }],
      },
    });

    try {
      const [basePart, hashPart] = venue.destinationUrl.split("#");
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
      window.open(venue.destinationUrl, "_blank");
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(venue.promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStoryImg((prev) => (prev + 1) % venue.storyImages.length);
    }, 4500);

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
    const cdInterval = setInterval(updateCountdown, 1000);

    return () => {
      clearInterval(timer);
      clearInterval(cdInterval);
    };
  }, [venue.storyImages.length]);

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -40]);
  const ribbonX = useTransform(scrollYProgress, [0, 1], [0, -2500]);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (dir: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 700;
      carouselRef.current.scrollBy({ left: dir === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  const scrollFacility = (dir: "left" | "right") => {
    const newIdx =
      dir === "right"
        ? (currentFacilityImg + 1) % venue.facilitiesGallery.length
        : (currentFacilityImg - 1 + venue.facilitiesGallery.length) % venue.facilitiesGallery.length;
    setCurrentFacilityImg(newIdx);
  };

  const displayDestinations = venue.destinations.slice(0, 6);

  return (
    <div ref={containerRef} className="bg-[#EBE7E0] text-[#004A61] font-sans selection:bg-[#000000] selection:text-white relative overflow-x-hidden">
      
      {/* Sticky Black Friday Top Bar */}
      <aside
        aria-label="Black Friday banner"
        className="sticky top-0 z-50 bg-[#000000] text-white py-2 px-3 text-center border-b border-black/20 shadow-md"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 text-[10px] md:text-xs font-heading tracking-widest uppercase font-bold flex-wrap">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-white text-black px-2 py-0.5 font-black">
              <Tag className="w-3 h-3 text-[#CC3441]" />
              BLACK FRIDAY SALE
            </span>
            <span className="hidden sm:inline">• EXCLUSIVE BLACK FRIDAY DEAL: 25% OFF DIRECT BOOKING •</span>
          </div>

          <div className="flex items-center gap-3 ml-auto font-mono text-[10px] md:text-xs">
            <div className="hidden md:flex items-center gap-1 text-white/80">
              <Clock className="w-3 h-3 text-[#CC3441]" />
              <span>SPECIAL 25% OFF ENDS IN:</span>
              <strong className="text-white">
                {String(timeLeft.days).padStart(2, "0")}d : {String(timeLeft.hours).padStart(2, "0")}h : {String(timeLeft.minutes).padStart(2, "0")}m : {String(timeLeft.seconds).padStart(2, "0")}s
              </strong>
            </div>

            <button
              onClick={() => handleBooking()}
              className="bg-[#CC3441] text-white hover:bg-white hover:text-black transition-colors px-3 py-1 font-bold tracking-wider cursor-pointer shadow-sm"
            >
              BOOK DIRECT 25% OFF &rarr;
            </button>
          </div>
        </div>
      </aside>

      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <Image
            src={venue.heroImage}
            alt={venue.name}
            fill
            priority
            className="object-cover scale-105 brightness-[0.70] saturate-[0.9]"
            sizes="100vw"
          />
        </motion.div>

        {/* Brand Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80 z-10" />

        <div className="relative z-20 w-full flex flex-col items-center justify-center text-center px-4 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto flex flex-col items-center"
          >
            {/* Eyebrow */}
            <span className="text-white font-bold tracking-[4px] uppercase text-[10px] md:text-xs mb-3 block drop-shadow-lg">
              {venue.eyebrow}
            </span>

            {/* Title */}
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-heading text-white tracking-widest leading-none mb-3 drop-shadow-2xl">
              {venue.heroTitle} <span className="text-[#CC3441]">{venue.heroAccent}</span>
            </h1>

            {/* Black Friday Offer Tag - 25% OFF ONLY */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
              <span className="bg-[#CC3441] text-white px-4 py-1.5 font-heading text-sm md:text-base font-black tracking-widest uppercase shadow-xl border border-white/20">
                BLACK FRIDAY SALE: 25% OFF
              </span>
            </div>

            {/* User Requested Promo Copy - Centralized for Mobile */}
            <div className="w-full max-w-xl mx-auto my-2 px-3 text-center flex flex-col items-center">
              <h2 className="text-white font-heading text-xl sm:text-2xl md:text-3xl tracking-widest uppercase leading-tight drop-shadow-lg text-[#F0ECDF] text-center mb-3">
                THIS IS YOUR SIGN TO FINALLY BOOK THAT BALI TRIP!
              </h2>

              <div className="w-full max-w-md mx-auto bg-black/70 backdrop-blur-md px-4 py-3 border border-white/20 text-center shadow-xl">
                <p className="text-[#F0ECDF] font-bold tracking-wider text-xs sm:text-sm uppercase text-center leading-relaxed">
                  {venue.id === "uluwatu"
                    ? "Click the link below, enter the promo code and your Black Friday discount will be automatically applied!"
                    : "Click the link below!"}
                </p>
              </div>
            </div>

            {/* Promo Code Box - Centralized */}
            <div className="w-full max-w-sm mx-auto flex items-center justify-center gap-2 bg-black/70 backdrop-blur-md px-4 py-2.5 border border-white/20 my-5 shadow-xl text-center">
              <span className="text-white/80 text-[11px] sm:text-xs font-mono tracking-wider">PROMO CODE:</span>
              <code className="text-white font-mono font-black text-sm tracking-widest">
                {venue.promoCode}
              </code>
              <button
                onClick={handleCopyCode}
                className="ml-1 text-[10px] bg-white text-black hover:bg-[#CC3441] hover:text-white px-2.5 py-1 uppercase font-bold tracking-wider transition-colors cursor-pointer"
              >
                {copied ? "COPIED!" : "COPY"}
              </button>
            </div>

            {/* CTA Button - Full Centralized Width on Mobile */}
            <div className="w-full flex flex-col items-center justify-center text-center">
              <Button
                onClick={() => handleBooking()}
                className="w-full max-w-sm mx-auto bg-[#CC3441] text-white hover:bg-white hover:text-black rounded-none h-14 px-6 sm:px-10 font-bold uppercase tracking-[2px] sm:tracking-[3px] text-xs transition-all duration-300 shadow-2xl border border-white/20 cursor-pointer flex items-center justify-center text-center"
              >
                CLAIM 25% BLACK FRIDAY DISCOUNT
              </Button>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="opacity-40 mt-5"
              >
                <ChevronDown className="w-5 h-5 text-white" strokeWidth={1.5} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Ribbon */}
      <div className="py-4 md:py-6 overflow-hidden bg-white/5 border-b border-[#004A61]/10">
        <motion.div style={{ x: ribbonX }} className="flex gap-4 md:gap-6 whitespace-nowrap">
          {[...venue.ribbon, ...venue.ribbon].map((img, i) => (
            <div
              key={i}
              className="relative w-[240px] md:w-[400px] aspect-video flex-shrink-0 grayscale-[0.25] hover:grayscale-0 transition-all duration-700 overflow-hidden border-2 border-white shadow-sm"
            >
              <Image src={img} alt="Vibe" fill className="object-cover" sizes="(max-width: 768px) 50vw, 30vw" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main Content Body */}
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-16">

        {/* 3. PROMINENT BLACK FRIDAY VIDEO REEL & CAMPAIGN SPOTLIGHT (USER REQUIREMENT) */}
        <section className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <span className="text-[#CC3441] text-[10px] font-bold tracking-[3px] uppercase block mb-1">
              Official Campaign Reel &amp; Flyers
            </span>
            <h2 className="text-2xl md:text-5xl font-heading tracking-widest uppercase text-[#004A61]">
              BLACK FRIDAY <span className="text-[#CC3441]">SPOTLIGHT</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 md:p-10 border-[4px] md:border-[8px] border-white shadow-2xl">
            
            {/* Left: Video Player */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px] aspect-[9/16] bg-black border-[4px] border-black shadow-xl overflow-hidden group">
                <video
                  ref={videoRef}
                  src={venue.videoSrc}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={toggleVideoPlay}
                >
                  {venue.fallbackVideoSrc && (
                    <source src={venue.fallbackVideoSrc} type="video/mp4" />
                  )}
                </video>

                {/* Video Overlays */}
                <div className="absolute top-3 left-3 bg-black/70 text-white text-[9px] font-mono uppercase px-2 py-0.5 tracking-wider border border-white/20">
                  BLACK FRIDAY REEL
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

                  <button
                    onClick={() => handleBooking()}
                    className="bg-[#CC3441] text-white px-3 py-1 text-[10px] font-heading font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    BOOK THIS VIBE
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Campaign Details & Flyers */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-[#CC3441] text-xs font-bold tracking-widest uppercase">
                  DIRECT SALE CONDITIONS
                </span>
                <h3 className="text-2xl md:text-3xl font-heading tracking-widest uppercase text-[#004A61]">
                  THE OFFICIAL BLACK FRIDAY 25% DISCOUNT
                </h3>
                <p className="text-sm leading-relaxed text-[#004A61]/80">
                  Book directly on our official reservation engine and take advantage of our exclusive 25% discount. No third-party OTA commissions.
                </p>
              </div>

              {/* Flyer Display */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {venue.flyers.map((fl, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#EBE7E0] border-2 border-white shadow-md space-y-3 cursor-pointer group"
                    onClick={() => setLightboxImage(fl.image)}
                  >
                    <div className="relative aspect-[9/12] w-full overflow-hidden border border-white">
                      <Image
                        src={fl.image}
                        alt={fl.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute bottom-2 right-2 bg-black text-white px-2 py-0.5 text-[9px] font-mono uppercase flex items-center gap-1">
                        <Maximize2 className="w-2.5 h-2.5" /> ENLARGE
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-[#CC3441]">{fl.dates}</span>
                        <span className="bg-[#CC3441] text-white px-2 py-0.5 text-[10px] font-heading font-black">{fl.discount}</span>
                      </div>
                      <h4 className="font-heading font-bold uppercase text-sm text-[#004A61] mt-1">{fl.title}</h4>
                      <p className="text-[11px] text-[#004A61]/70 mt-1 leading-snug">{fl.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Action Box */}
              <div className="p-4 bg-black text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[10px] font-mono text-white/70 uppercase">PROMO CODE APPLIED AT CHECKOUT:</span>
                  <div className="font-mono text-base font-black text-white tracking-widest">{venue.promoCode}</div>
                </div>
                <Button
                  onClick={() => handleBooking()}
                  className="bg-[#CC3441] hover:bg-white hover:text-black text-white rounded-none h-12 px-8 font-bold uppercase tracking-[2px] text-xs transition-colors w-full sm:w-auto cursor-pointer"
                >
                  RESERVE WITH 25% OFF
                </Button>
              </div>

            </div>

          </div>
        </section>

        {/* 4. Intro Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-3 px-3 py-1 border border-[#000000]/20 rounded-full">
              <Waves className="w-3.5 h-3.5 text-[#CC3441]" />
              <span className="text-[10px] font-bold tracking-[2px] uppercase">Black Friday Special</span>
            </div>
            <h2 className="text-2xl md:text-5xl font-heading tracking-widest leading-tight uppercase">
              {venue.storyTitle} <span className="text-[#CC3441]">{venue.storyAccent}</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed font-medium opacity-80 max-w-lg">
              {venue.storyText}
            </p>

            {/* Promo Callout Box */}
            <div className="bg-white border-l-4 border-[#CC3441] p-4 text-xs md:text-sm font-medium text-[#004A61] space-y-1 shadow-sm">
              <p className="font-bold uppercase tracking-wider text-[#CC3441]">
                THIS IS YOUR SIGN TO FINALLY BOOK THAT BALI TRIP!
              </p>
              <p>
                Enjoy an exclusive <strong>25% Black Friday discount</strong> automatically applied when you book direct.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[4/5] relative border-[4px] md:border-[8px] border-white shadow-xl overflow-hidden group"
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
                  src={venue.storyImages[currentStoryImg]}
                  alt="Story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-3 left-3 bg-[#000000] text-white px-3 py-1 font-heading text-[10px] tracking-widest uppercase font-bold shadow-md">
              {venue.name.toUpperCase()}
            </div>
          </motion.div>
        </div>

        {/* 5. Our Destinations Section */}
        <section className="mb-16 md:mb-24">
          <div className="mb-10">
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase">
              OUR <span className="text-[#CC3441]">DESTINATIONS</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-lg font-medium opacity-80 mb-4 border-b border-[#004A61]/10 pb-4">
                Nearby Places
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {displayDestinations.map((dest, i) => (
                  <div key={i} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-24 h-24 relative flex-shrink-0 overflow-hidden border-2 border-white shadow-sm">
                      <Image
                        src={dest.image}
                        alt={dest.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <h4 className="font-heading tracking-wider uppercase text-base md:text-lg leading-tight text-[#004A61] group-hover:text-[#CC3441] transition-colors mb-1">
                        {dest.title}
                      </h4>
                      <span className="text-xs text-[#CC3441] lowercase font-bold tracking-widest">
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
                  className="border-[#CC3441] text-[#CC3441] rounded-none px-8 py-4 h-auto font-bold uppercase tracking-widest text-xs hover:bg-[#CC3441] hover:text-white transition-colors cursor-pointer"
                >
                  SEE MORE
                </Button>
              </div>
            </div>

            <div className="relative min-h-[400px] w-full border-[4px] md:border-[8px] border-white shadow-lg overflow-hidden bg-[#A3CAE1]/20">
              <div className="absolute top-0 left-0 w-full h-[calc(100%+32px)]">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src={venue.mapEmbedUrl}
                  style={{ border: "none", position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  title={venue.mapTitle}
                />
              </div>
              <div className="absolute bottom-0 right-0 bg-white/80 backdrop-blur-sm px-2 py-0.5 text-[10px] text-[#004A61] z-10 pointer-events-none">
                Leaflet | © OpenStreetMap contributors
              </div>
            </div>
          </div>
        </section>

        {/* 6. Facilities + Amenities Section */}
        <section className="mb-16 md:mb-24 py-12 md:py-16 border-y border-[#004A61]/10">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase">
              FACILITIES + <span className="text-[#CC3441]">AMENITIES</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-10 md:gap-x-12 md:gap-y-12">
            {venue.facilities.map((fac, i) => (
              <div key={i} className="flex flex-col items-center text-center w-[80px] md:w-[100px] group">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:-translate-y-2 transition-transform duration-300">
                  <fac.icon className="w-6 h-6 md:w-8 md:h-8 text-[#004A61] stroke-[1.5]" />
                </div>
                <span className="text-[10px] md:text-xs font-medium leading-tight opacity-80">
                  {fac.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Accommodation Options Section with BLACK FRIDAY SAVINGS */}
        <section className="mb-16 md:mb-24 relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-[10px] font-heading tracking-widest uppercase font-bold mb-2">
              <span>BLACK FRIDAY DIRECT 25% DISCOUNT SAVINGS</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase">
              ACCOMMODATION <span className="text-[#CC3441]">OPTIONS</span>
            </h2>
            <p className="text-xs md:text-sm opacity-70 max-w-md mx-auto mt-2">
              Compare standard rates against our exclusive 25% Black Friday direct booking prices.
            </p>
          </div>

          <div className="relative">
            <div
              ref={carouselRef}
              className="flex overflow-x-auto gap-6 md:gap-10 pb-10 snap-x snap-mandatory no-scrollbar scroll-smooth"
            >
              {venue.rooms.map((room, i) => (
                <div
                  key={i}
                  className="snap-center shrink-0 w-[85vw] md:w-[800px] bg-white flex flex-col md:flex-row shadow-xl border-[4px] md:border-[8px] border-white relative overflow-hidden"
                >
                  {/* Corner Badge */}
                  <div className="absolute top-3 left-3 z-20 bg-[#CC3441] text-white px-3 py-1 font-heading text-[10px] tracking-widest uppercase font-black shadow-md border border-white">
                    SAVE 25% NOW
                  </div>

                  <div className="relative w-full md:w-1/2 h-[300px] md:h-[450px]">
                    <Image src={room.image} alt={room.title} fill className="object-cover" />
                  </div>

                  <div className="p-8 md:p-12 flex flex-col justify-center w-full md:w-1/2">
                    <h3 className="text-xl md:text-2xl font-heading tracking-widest text-[#004A61] mb-2 uppercase">
                      {room.title}
                    </h3>

                    {/* Price Comparison - 25% OFF ONLY */}
                    <div className="mb-4 space-y-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs line-through opacity-40 font-bold">{room.originalPrice}</span>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase">Standard Rate</span>
                      </div>

                      <div className="flex items-baseline gap-2 pt-1 border-t border-zinc-100">
                        <span className="font-heading font-black text-2xl md:text-3xl text-[#CC3441]">
                          {room.discount25Price}
                        </span>
                        <span className="text-xs bg-red-50 text-[#CC3441] px-2 py-0.5 font-black uppercase border border-red-200">
                          {room.savings25} DIRECT
                        </span>
                      </div>
                    </div>

                    <p className="text-sm opacity-70 font-medium mb-8">{room.details}</p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                      <Button
                        onClick={() => handleBooking(room.title)}
                        className="bg-[#CC3441] text-white hover:bg-black rounded-none h-12 px-8 font-bold uppercase text-xs tracking-widest transition-colors w-full sm:w-auto shadow-md cursor-pointer"
                      >
                        BOOK WITH 25% OFF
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
                className="pointer-events-auto text-[#004A61] opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <ChevronLeft className="w-12 h-12" strokeWidth={1} />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="pointer-events-auto text-[#004A61] opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <ChevronRight className="w-12 h-12" strokeWidth={1} />
              </button>
            </div>
          </div>
        </section>

        {/* 8. Facilities Photo Gallery ("See The Vibe") */}
        <section className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-heading tracking-widest uppercase">
              SEE THE <span className="text-[#CC3441]">VIBE</span>
            </h2>
          </div>
          <div className="relative">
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
                    src={venue.facilitiesGallery[currentFacilityImg]}
                    alt="Facility"
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Side preview strips */}
              <div className="absolute left-0 top-0 w-[12%] h-full z-10 overflow-hidden opacity-60">
                <Image
                  src={
                    venue.facilitiesGallery[
                      (currentFacilityImg - 1 + venue.facilitiesGallery.length) % venue.facilitiesGallery.length
                    ]
                  }
                  alt="prev"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute right-0 top-0 w-[12%] h-full z-10 overflow-hidden opacity-60">
                <Image
                  src={
                    venue.facilitiesGallery[(currentFacilityImg + 1) % venue.facilitiesGallery.length]
                  }
                  alt="next"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center gap-8 mt-6">
              <button
                onClick={() => scrollFacility("left")}
                className="w-10 h-10 rounded-full border-2 border-[#004A61] text-[#004A61] flex items-center justify-center hover:bg-[#CC3441] hover:border-[#CC3441] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {venue.facilitiesGallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentFacilityImg(i)}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      i === currentFacilityImg ? "bg-[#CC3441] w-6" : "bg-[#004A61]/30"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => scrollFacility("right")}
                className="w-10 h-10 rounded-full border-2 border-[#004A61] text-[#004A61] flex items-center justify-center hover:bg-[#CC3441] hover:border-[#CC3441] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* 9. The Unfiltered Gallery */}
        <section className="mb-12 md:mb-20">
          <div className="text-center mb-8">
            <Camera className="w-5 h-5 text-[#CC3441] mx-auto mb-4" />
            <h2 className="text-xl md:text-4xl font-heading tracking-widest uppercase">
              THE <span className="text-[#CC3441]">UNFILTERED</span> GALLERY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
            {venue.masonry.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative overflow-hidden group ${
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
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4 text-center">
                  <h4 className="text-white font-heading text-lg tracking-widest">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 10. Live The Vibe Final CTA */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative h-[40vh] md:h-[50vh] flex items-center justify-center text-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Image
              src={venue.heroImage}
              alt="Vibe"
              fill
              className="object-cover grayscale brightness-40"
              sizes="100vw"
            />
          </div>
          <div className="relative z-10 px-4 space-y-4">
            <h2 className="text-3xl md:text-6xl font-heading text-white tracking-[6px] md:tracking-[12px] uppercase leading-none">
              LIVE THE <span className="text-[#CC3441]">VIBE</span>
            </h2>
            <Button
              onClick={() => handleBooking()}
              className="bg-[#CC3441] text-white hover:bg-white hover:text-black rounded-none h-12 px-12 font-bold uppercase tracking-[4px] text-[10px] transition-all duration-300 cursor-pointer shadow-xl"
            >
              BOOK DIRECT NOW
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#EBE7E0] w-full max-w-4xl max-h-full overflow-y-auto shadow-2xl flex flex-col"
            >
              <div className="sticky top-0 bg-[#EBE7E0] z-10 p-6 flex justify-between items-center border-b border-[#004A61]/10">
                <h2 className="text-xl font-heading tracking-widest uppercase text-[#004A61]">
                  MORE PLACES TO VISIT
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-[#004A61] hover:text-[#CC3441] transition-colors cursor-pointer"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
              <div className="p-6 md:p-10 space-y-10">
                {venue.destinations.map((dest, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                    <div className="w-full sm:w-[280px] aspect-[16/10] relative flex-shrink-0">
                      <Image
                        src={dest.image}
                        alt={dest.title}
                        fill
                        className="object-cover shadow-sm border-2 border-white"
                      />
                    </div>
                    <div>
                      <span className="text-[#CC3441] lowercase font-bold tracking-widest text-[10px] mb-2 block">
                        {dest.type}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-heading tracking-widest text-[#004A61] uppercase leading-tight mb-3">
                        {dest.title}
                      </h3>
                      <p className="text-sm opacity-70 font-medium">{dest.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 bg-white/10 hover:bg-[#CC3441] text-white p-2 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-2xl max-h-[90vh] w-full h-[85vh]">
            <Image
              src={lightboxImage}
              alt="Enlarged Flyer"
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
