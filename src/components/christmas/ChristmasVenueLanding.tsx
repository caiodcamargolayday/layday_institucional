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
  Calendar,
  Maximize2,
  Tag,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildCloudbedsUrl, getAttributionParams } from "@/lib/tracking";
import { CHRISTMAS_VENUES, ChristmasVenueId } from "./christmasVenueData";

export function ChristmasVenueLanding({ venueId }: { venueId: ChristmasVenueId }) {
  const venue = CHRISTMAS_VENUES[venueId];
  const promo = venue.promoOffer;
  const containerRef = useRef(null);
  const [currentStoryImg, setCurrentStoryImg] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentFacilityImg, setCurrentFacilityImg] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    if (!promo?.promoCode) return;
    navigator.clipboard.writeText(promo.promoCode).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  // Exact same direct booking destination links + tracking as the standard direct booking LPs
  const handleBooking = (roomTitle?: string) => {
    if (typeof window === "undefined") return;

    localStorage.setItem("booking_origin", venue.id);
    sessionStorage.setItem("booking_origin", venue.id);

    const eventId = `xmas-ic-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const fbp = document.cookie.match(/(^| )_fbp=([^;]+)/)?.[2] || null;
    const fbc = document.cookie.match(/(^| )_fbc=([^;]+)/)?.[2] || null;

    // 1. Meta Pixel InitiateCheckout (Deduplicated)
    if ((window as any).fbq) {
      (window as any).fbq(
        "track",
        "InitiateCheckout",
        {
          content_name: promo
            ? `${venue.name} - Christmas 2026 30% Off Direct Booking`
            : `${venue.name} - Christmas 2026 Direct Booking`,
          currency: "IDR",
          ...(promo ? { promo: promo.promoCode } : {}),
        },
        { eventID: eventId }
      );
    }

    // 2. Meta Conversions API (Server CAPI)
    const capiOrigin = `christmas-${venue.id}`;
    try {
      fetch("/api/meta-capi/initiate-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId,
          eventSourceUrl: window.location.href,
          fbp,
          fbc,
          contentName: `${venue.name} - ${roomTitle || (promo ? "Christmas 2026 30% Off Direct Booking" : "Christmas 2026 Direct Booking")}`,
          origin: capiOrigin,
          currency: "IDR",
          value: 0,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Non-blocking
    }

    // 3. Google Ads conversion (Uluwatu matches UluwatuClient.tsx) & GA begin_checkout
    if ((window as any).gtag) {
      if (venue.id === "uluwatu") {
        const id = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID_ULUWATU;
        const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL_ULUWATU_BOOKING;
        if (id && label) {
          (window as any).gtag("event", "conversion", {
            send_to: `${id}/${label}`,
          });
        }
      }
      (window as any).gtag("event", "begin_checkout", {
        currency: "IDR",
        ...(promo ? { promo_code: promo.promoCode } : {}),
        items: [{ item_name: `${venue.name} - ${roomTitle || "Christmas 2026"}` }],
      });
    }

    // 4. GTM dataLayer
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      event: "begin_checkout",
      venue: venue.id,
      campaign: "christmas-2026",
      ...(promo ? { promo: promo.promoCode, discount: "30%" } : {}),
      ecommerce: {
        currency: "IDR",
        items: [{ item_name: `${venue.name} - Christmas 2026` }],
      },
    });

    // 5. Open destination booking URL (with venue-specific promo URL when configured)
    try {
      if (promo?.bookingUrl) {
        const [basePart, hashPart] = promo.bookingUrl.split("#");
        const url = new URL(basePart);
        const attribution = getAttributionParams();
        Object.entries(attribution).forEach(([key, val]) => {
          if (val) url.searchParams.set(key, val);
        });
        const finalUrl = hashPart ? `${url.toString()}#${hashPart}` : url.toString();
        window.open(finalUrl, "_blank");
      } else if (venue.id === "uluwatu") {
        const url = new URL("https://booking.sentec.io/hotel/GURP7CNNHEEJAP");
        const attribution = getAttributionParams();
        const keep = [
          "gclid",
          "gbraid",
          "wbraid",
          "utm_source",
          "utm_medium",
          "utm_campaign",
          "utm_term",
          "utm_content",
          "fbclid",
        ];
        keep.forEach((key) => {
          const val = attribution[key];
          if (val) url.searchParams.set(key, val);
        });
        window.open(url.toString(), "_blank");
      } else {
        const targetUrl = buildCloudbedsUrl(venue.id);
        window.open(targetUrl, "_blank");
      }
    } catch {
      if (promo?.bookingUrl) {
        window.open(promo.bookingUrl, "_blank");
      } else if (venue.id === "uluwatu") {
        window.open("https://booking.sentec.io/hotel/GURP7CNNHEEJAP", "_blank");
      } else if (venue.id === "gilit") {
        window.open("https://hotels.cloudbeds.com/en/reservation/4fbPDV?currency=idr", "_blank");
      } else {
        window.open("https://hotels.cloudbeds.com/en/reservation/idPO4I?currency=idr", "_blank");
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStoryImg((prev) => (prev + 1) % venue.storyImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [venue.storyImages.length]);

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
  });

  const ribbonX = useTransform(scrollYProgress, [0, 1], [0, -2500]);
  const carouselRef = useRef<HTMLDivElement>(null);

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
    const newIdx =
      dir === "right"
        ? (currentFacilityImg + 1) % venue.facilitiesGallery.length
        : (currentFacilityImg - 1 + venue.facilitiesGallery.length) % venue.facilitiesGallery.length;
    setCurrentFacilityImg(newIdx);
  };

  const displayDestinations = venue.destinations.slice(0, 6);

  return (
    <div
      ref={containerRef}
      className={
        promo
          ? "bg-[#FAF6EE] text-[#0F3D2E] font-sans selection:bg-[#C8102E] selection:text-white relative overflow-x-hidden"
          : "bg-[#F2EFE7] text-[#14434A] font-sans selection:bg-[#E8192C] selection:text-white relative overflow-x-hidden"
      }
    >
      {/* Sticky Christmas Top Bar */}
      <aside
        aria-label="Christmas at Lay Day banner"
        className={
          promo
            ? "sticky top-0 z-50 bg-[#0F3D2E] text-white py-2.5 px-3 text-center border-b-2 border-[#E8C468] shadow-md"
            : "sticky top-0 z-50 bg-[#14434A] text-white py-2.5 px-3 text-center border-b border-[#F9C6D3]/25 shadow-md"
        }
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 text-[10px] md:text-xs font-heading tracking-widest uppercase font-bold">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={
                promo
                  ? "inline-flex items-center gap-1 bg-[#C8102E] text-white px-2.5 py-0.5 font-black shrink-0 shadow-sm border border-[#E8C468]/50"
                  : "inline-flex items-center gap-1 bg-[#E8192C] text-white px-2.5 py-0.5 font-black shrink-0 shadow-sm"
              }
            >
              {promo ? (
                <>
                  <Tag className="w-3 h-3 text-[#F5D680]" />
                  30% OFF • {promo.badge}
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 text-[#F9C6D3]" />
                  CHRISTMAS AT LAY DAY
                </>
              )}
            </span>
            <span
              className={
                promo
                  ? "hidden sm:inline text-[#F5D680] truncate"
                  : "hidden sm:inline text-[#F9C6D3] truncate"
              }
            >
              {promo ? `• ${promo.topBarText}` : `• ${venue.shortName} • 24.12 – 25.12`}
            </span>
          </div>

          <button
            onClick={() => handleBooking()}
            className={
              promo
                ? "bg-[#F5D680] text-[#0F3D2E] hover:bg-[#C8102E] hover:text-white transition-colors px-3.5 py-1 font-black tracking-wider cursor-pointer shrink-0 shadow-sm"
                : "bg-[#F9C6D3] text-[#14434A] hover:bg-[#E8192C] hover:text-white transition-colors px-3.5 py-1 font-black tracking-wider cursor-pointer shrink-0 shadow-sm"
            }
          >
            {promo ? "CLAIM 30% OFF" : "BOOK NOW"} &rarr;
          </button>
        </div>
      </aside>

      {/* 1. Hero Section — Christmas 2026 Visual ID */}
      <section
        className={
          promo
            ? "relative w-full overflow-hidden bg-gradient-to-b from-[#0E3F2F] via-[#14533D] to-[#0A2B20] border-b-4 border-[#C8102E]"
            : "relative w-full overflow-hidden bg-gradient-to-b from-[#3B7C82] via-[#316E74] to-[#1D5258]"
        }
      >
        {/* Festive Christmas glow accents */}
        {promo ? (
          <>
            <div
              className="absolute inset-0 opacity-[0.32] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 14% 18%, rgba(200,16,46,0.65), transparent 46%), radial-gradient(circle at 86% 24%, rgba(232,196,104,0.38), transparent 45%), radial-gradient(circle at 72% 84%, rgba(200,16,46,0.5), transparent 50%)",
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.16] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px), radial-gradient(rgba(245,214,128,0.8) 1px, transparent 1px)",
                backgroundSize: "48px 48px, 72px 72px",
                backgroundPosition: "0 0, 24px 24px",
              }}
            />
          </>
        ) : (
          <div
            className="absolute inset-0 opacity-[0.14] pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, rgba(249,198,211,0.45), transparent 55%), radial-gradient(circle at 85% 75%, rgba(232,25,44,0.35), transparent 50%)",
            }}
          />
        )}

        {promo ? (
          <div className="relative z-20 max-w-6xl mx-auto px-4 pt-5 pb-10 md:pt-12 md:pb-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center"
            >
              {/* Offer Artwork Poster (Uncropped 4:5 Feed Artwork on Desktop & Mobile) */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div
                  onClick={() => setLightboxImage(promo.offerImageFeed)}
                  className="relative w-full max-w-[420px] aspect-[4/5] border-[5px] md:border-[6px] border-white ring-2 ring-[#E8C468]/75 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden cursor-pointer group bg-[#0F3D2E]"
                >
                  <Image
                    src={promo.offerImageFeed}
                    alt={`${promo.headlineTop} ${promo.headlineHighlight} — ${promo.subHeadline}`}
                    fill
                    priority
                    className="object-cover group-hover:scale-[1.015] transition-transform duration-700"
                    sizes="(max-width: 1023px) 95vw, 420px"
                  />
                  <div className="absolute bottom-3 right-3 bg-[#0F3D2E]/90 text-[#F5D680] border border-[#E8C468]/40 px-2.5 py-1 text-[10px] font-mono uppercase flex items-center gap-1.5 backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3 h-3" /> VIEW FULL OFFER
                  </div>
                </div>
              </div>

              {/* Immediate Direct Booking CTA + Promo Code, followed by Offer Details */}
              <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
                <h1 className="sr-only">
                  {promo.headlineTop} {promo.headlineHighlight} — {promo.subHeadline}
                </h1>

                {/* Primary CTA + Promo Code immediately after the image */}
                <div className="w-full max-w-[420px] lg:max-w-xl flex flex-col items-center lg:items-start gap-3 mb-6">
                  <Button
                    onClick={() => handleBooking()}
                    className="w-full sm:w-auto sm:min-w-[280px] bg-[#C8102E] text-white hover:bg-[#F5D680] hover:text-[#0F3D2E] rounded-none h-14 px-10 md:px-14 font-heading font-black uppercase tracking-[3px] text-sm md:text-base transition-all duration-300 shadow-[0_14px_35px_rgba(200,16,46,0.45)] border-2 border-[#F5D680]/80 cursor-pointer"
                  >
                    BOOK NOW
                  </Button>

                  <div className="w-full flex flex-wrap items-center justify-center lg:justify-start gap-2.5 bg-[#08241B]/80 backdrop-blur-sm border border-[#E8C468]/60 px-4 py-2.5 shadow-lg">
                    <div className="flex items-center gap-2 text-xs text-white/95">
                      <Tag className="w-3.5 h-3.5 text-[#F5D680] shrink-0" />
                      <span className="uppercase tracking-wider font-semibold">Promo Code:</span>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 bg-[#F5D680] text-[#0F3D2E] hover:bg-white transition-colors px-2.5 py-1 font-mono font-black tracking-widest text-xs cursor-pointer"
                        title="Copy promo code"
                      >
                        {promo.promoCode}
                        {copiedCode ? (
                          <Check className="w-3.5 h-3.5 text-[#0F3D2E]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-[#0F3D2E]/80" />
                        )}
                      </button>
                    </div>
                    <span className="text-[11px] text-[#F5D680] font-medium">
                      {copiedCode ? "Code copied!" : "Auto-applied on booking"}
                    </span>
                  </div>
                </div>

                {/* Offer Summary Box */}
                <div className="w-full max-w-[420px] lg:max-w-xl bg-gradient-to-br from-[#8E1022]/90 to-[#630B18]/90 backdrop-blur-sm border-2 border-[#E8C468]/75 p-5 md:p-6 shadow-2xl mb-6">
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-2">
                    <span className="text-white font-heading text-xl sm:text-2xl md:text-3xl font-black tracking-wider uppercase">
                      STAY 3 NIGHTS
                    </span>
                    <span className="bg-[#F5D680] text-[#0F3D2E] px-3.5 py-1 font-heading text-xl sm:text-2xl md:text-3xl font-black tracking-wider uppercase shadow-lg">
                      GET 30% OFF
                    </span>
                  </div>

                  <p className="text-[#F5D680] font-heading font-bold tracking-[2px] uppercase text-xs md:text-sm mt-2">
                    {promo.checkInNote}
                  </p>
                </div>

                <div className="max-w-xl text-white/95 font-medium tracking-wide text-sm md:text-base leading-relaxed space-y-2.5">
                  <p className="font-bold text-base md:text-lg text-[#F5D680]">
                    This Christmas, make Gili T your home. 🎄
                  </p>
                  <p>
                    Escape to island paradise, celebrate with the Lay Day family and enjoy two days of Christmas Dinner, Secret Santa, Music Bingo, Pool Party, BBQ &amp; Games — with 30% off your 3-night stay.
                  </p>
                </div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="opacity-70 mt-6 lg:self-center"
                >
                  <ChevronDown className="w-5 h-5 text-[#F5D680]" strokeWidth={1.75} />
                </motion.div>
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="relative z-20 max-w-6xl mx-auto px-4 pt-6 pb-10 md:pt-10 md:pb-14 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="w-full flex flex-col items-center"
            >
              {/* Eyebrow */}
              <span className="text-[#F9C6D3] font-bold tracking-[3px] md:tracking-[4px] uppercase text-[10px] md:text-xs mb-4 block drop-shadow">
                {venue.eyebrow}
              </span>

              {/* Official Venue Christmas Banner — Desktop (16:9 TV Banner) */}
              <div
                onClick={() => setLightboxImage(venue.bannerDesktop)}
                className="hidden md:block relative w-full max-w-5xl aspect-[16/9] border-[6px] border-white/95 shadow-[0_24px_60px_rgba(0,0,0,0.35)] overflow-hidden cursor-pointer group bg-[#38777D]"
              >
                <Image
                  src={venue.bannerDesktop}
                  alt={`Christmas at ${venue.name} — 24.12 & 25.12`}
                  fill
                  priority
                  className="object-cover group-hover:scale-[1.01] transition-transform duration-700"
                  sizes="(min-width: 768px) 1024px, 100vw"
                />
                <div className="absolute bottom-3 right-3 bg-[#14434A]/85 text-[#F9C6D3] px-2.5 py-1 text-[10px] font-mono uppercase flex items-center gap-1.5 backdrop-blur-sm opacity-80 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" /> VIEW FULL BANNER
                </div>
              </div>

              {/* Official Venue Christmas Banner — Mobile (4:5 IG Feed Poster, 100% Uncropped & Centered) */}
              <div
                onClick={() => setLightboxImage(venue.bannerMobile)}
                className="block md:hidden relative w-full max-w-[420px] aspect-[4/5] border-[4px] border-white/95 shadow-[0_18px_45px_rgba(0,0,0,0.35)] overflow-hidden cursor-pointer bg-[#38777D]"
              >
                <Image
                  src={venue.bannerMobile}
                  alt={`Christmas at ${venue.name} — 24.12 & 25.12`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 767px) 95vw, 420px"
                />
              </div>

              {/* Centered Christmas Headline, Description & Direct Booking CTA */}
              <div className="w-full max-w-2xl mx-auto mt-6 md:mt-8 flex flex-col items-center text-center px-2">
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading text-white tracking-widest leading-tight mb-4 drop-shadow-lg uppercase">
                  CHRISTMAS AT{" "}
                  <span className="text-[#F9C6D3] inline-block whitespace-nowrap">{venue.name}</span>
                </h1>

                <div className="max-w-xl mx-auto text-white/95 font-medium tracking-wide text-sm md:text-base leading-relaxed space-y-3 mb-7">
                  <p className="font-bold text-base md:text-lg text-[#F9C6D3]">
                    This Christmas, make Bali your home. 🎄
                  </p>
                  <p>
                    Escape to paradise, celebrate with the family you choose and enjoy two days of friends, good food, music, pool parties and Christmas fun.
                  </p>
                  <p>
                    Whether you&apos;re away from home or just looking for a different kind of Christmas, there&apos;s a place for you at Lay Day.
                  </p>
                </div>

                <div className="w-full flex flex-col items-center">
                  <Button
                    onClick={() => handleBooking()}
                    className="w-full sm:w-auto bg-[#E8192C] text-white hover:bg-[#F9C6D3] hover:text-[#14434A] rounded-none h-14 px-10 md:px-14 font-heading font-black uppercase tracking-[3px] text-xs md:text-sm transition-all duration-300 shadow-2xl border-2 border-white/25 cursor-pointer"
                  >
                    BOOK YOUR STAY NOW!
                  </Button>

                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="opacity-60 mt-6"
                  >
                    <ChevronDown className="w-5 h-5 text-[#F9C6D3]" strokeWidth={1.75} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </section>

      {/* 2. Photo Ribbon (Exact same parallax ribbon as standard direct booking LPs) */}
      <div
        className={
          promo
            ? "py-4 md:py-6 overflow-hidden bg-[#0F3D2E]/10 border-b border-[#C8102E]/20"
            : "py-4 md:py-6 overflow-hidden bg-[#266066]/10 border-b border-[#14434A]/10"
        }
      >
        <motion.div style={{ x: ribbonX }} className="flex gap-4 md:gap-6 whitespace-nowrap">
          {[...venue.ribbon, ...venue.ribbon].map((img, i) => (
            <div
              key={i}
              className="relative w-[240px] md:w-[400px] aspect-video flex-shrink-0 grayscale-[0.2] hover:grayscale-0 transition-all duration-700 overflow-hidden border-2 border-white shadow-sm"
            >
              <Image
                src={img}
                alt={`${venue.name} vibe`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 30vw"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main Content Container (Same layout & rhythm as standard direct booking LPs) */}
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-16">
        {/* 3. Intro Story + Christmas 24.12 / 25.12 Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center mb-14 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div
              className={
                promo
                  ? "inline-flex items-center gap-2.5 px-3.5 py-1 bg-[#C8102E] border border-[#E8C468]/60 rounded-full text-white shadow-sm"
                  : "inline-flex items-center gap-2.5 px-3.5 py-1 bg-[#E8192C]/10 border border-[#E8192C]/30 rounded-full text-[#E8192C]"
              }
            >
              <Waves className={promo ? "w-3.5 h-3.5 text-[#F5D680]" : "w-3.5 h-3.5"} />
              <span className="text-[10px] font-bold tracking-[2px] uppercase">
                {venue.storyBadge}
              </span>
            </div>

            <h2
              className={
                promo
                  ? "text-3xl md:text-5xl font-heading tracking-widest leading-tight uppercase text-[#0F3D2E]"
                  : "text-3xl md:text-5xl font-heading tracking-widest leading-tight uppercase text-[#14434A]"
              }
            >
              {venue.storyTitle}{" "}
              <span className={promo ? "text-[#C8102E]" : "text-[#E8192C]"}>
                {venue.storyAccent}
              </span>
            </h2>

            <p
              className={
                promo
                  ? "text-sm md:text-base leading-relaxed font-medium text-[#0F3D2E]/85 max-w-lg"
                  : "text-sm md:text-base leading-relaxed font-medium text-[#14434A]/80 max-w-lg"
              }
            >
              {venue.storyText}
            </p>

            {/* Christmas Promo Conditions Callout (when venue has an active room promo) */}
            {promo && (
              <div className="bg-[#C8102E]/10 border-l-4 border-[#C8102E] p-4 text-xs md:text-sm font-medium text-[#0F3D2E] space-y-1.5 shadow-sm">
                <p className="font-heading font-black uppercase tracking-wider text-[#C8102E] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {promo.conditionsTitle}
                </p>
                <p className="leading-relaxed">{promo.conditionsText}</p>
              </div>
            )}

            {/* Christmas Program Card */}
            <div
              className={
                promo
                  ? "bg-gradient-to-br from-[#0F3D2E] to-[#16533D] text-white p-5 md:p-6 border-[4px] border-white ring-1 ring-[#E8C468]/60 shadow-xl space-y-4"
                  : "bg-[#2F6D73] text-white p-5 md:p-6 border-[4px] border-white shadow-xl space-y-4"
              }
            >
              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <span
                  className={
                    promo
                      ? "inline-flex items-center gap-2 text-xs font-heading tracking-[2px] uppercase text-[#F5D680] font-black"
                      : "inline-flex items-center gap-2 text-xs font-heading tracking-[2px] uppercase text-[#F9C6D3] font-black"
                  }
                >
                  <Calendar
                    className={promo ? "w-4 h-4 text-[#F5D680]" : "w-4 h-4 text-[#F9C6D3]"}
                  />
                  CHRISTMAS SCHEDULE • {venue.shortName}
                </span>
                <span
                  className={
                    promo
                      ? "bg-[#C8102E] text-[#F5D680] border border-[#E8C468]/50 text-[10px] font-heading font-black px-2 py-0.5 tracking-wider uppercase"
                      : "bg-[#E8192C] text-white text-[10px] font-heading font-black px-2 py-0.5 tracking-wider uppercase"
                  }
                >
                  DEC 24 – 25
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {venue.schedule.map((day) => (
                  <div
                    key={day.date}
                    className={
                      promo
                        ? "bg-[#08261C]/70 p-3.5 border border-[#E8C468]/35 space-y-1.5"
                        : "bg-[#14434A]/50 p-3.5 border border-[#F9C6D3]/25 space-y-1.5"
                    }
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={
                          promo
                            ? "font-heading font-black text-2xl text-[#F5D680] tracking-wider"
                            : "font-heading font-black text-2xl text-[#F9C6D3] tracking-wider"
                        }
                      >
                        {day.date}
                      </span>
                      <span
                        className={
                          promo
                            ? "text-[10px] font-mono uppercase tracking-widest text-white bg-[#C8102E] px-2 py-0.5 font-bold"
                            : "text-[10px] font-mono uppercase tracking-widest text-white/85 bg-[#E8192C] px-2 py-0.5 font-bold"
                        }
                      >
                        {day.time}
                      </span>
                    </div>
                    <p
                      className={
                        promo
                          ? "text-[10px] uppercase tracking-widest text-[#F5D680]/85 font-bold"
                          : "text-[10px] uppercase tracking-widest text-[#F9C6D3]/80 font-bold"
                      }
                    >
                      {day.label}
                    </p>
                    <ul className="space-y-1 pt-1 text-xs md:text-sm text-white/95 font-medium">
                      {day.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            className={
                              promo
                                ? "w-1.5 h-1.5 rounded-full bg-[#F5D680] shrink-0"
                                : "w-1.5 h-1.5 rounded-full bg-[#F9C6D3] shrink-0"
                            }
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[4/5] relative border-[4px] md:border-[8px] border-white shadow-xl overflow-hidden"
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
                  alt={`${venue.name} story`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-3 left-3 bg-[#E8192C] text-white px-3 py-1 font-heading text-[10px] tracking-widest uppercase font-black shadow-md">
              CHRISTMAS AT {venue.name.toUpperCase()}
            </div>
          </motion.div>
        </div>

        {/* 4. Our Destinations + Map (Same structure as standard direct booking LPs) */}
        <section className="mb-16 md:mb-24">
          <div className="mb-10">
            <h2
              className={
                promo
                  ? "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#0F3D2E]"
                  : "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#14434A]"
              }
            >
              OUR{" "}
              <span className={promo ? "text-[#C8102E]" : "text-[#E8192C]"}>DESTINATIONS</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3
                className={
                  promo
                    ? "text-lg font-medium opacity-80 mb-4 border-b border-[#0F3D2E]/15 pb-4"
                    : "text-lg font-medium opacity-80 mb-4 border-b border-[#14434A]/15 pb-4"
                }
              >
                Nearby Places
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {displayDestinations.map((dest, i) => (
                  <div key={i} className="flex items-center gap-4 group cursor-pointer" onClick={() => setIsModalOpen(true)}>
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
                      <h4
                        className={
                          promo
                            ? "font-heading tracking-wider uppercase text-base md:text-lg leading-tight text-[#0F3D2E] group-hover:text-[#C8102E] transition-colors mb-1"
                            : "font-heading tracking-wider uppercase text-base md:text-lg leading-tight text-[#14434A] group-hover:text-[#E8192C] transition-colors mb-1"
                        }
                      >
                        {dest.title}
                      </h4>
                      <span
                        className={
                          promo
                            ? "text-xs text-[#C8102E] lowercase font-bold tracking-widest"
                            : "text-xs text-[#E8192C] lowercase font-bold tracking-widest"
                        }
                      >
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
                  className={
                    promo
                      ? "border-[#C8102E] text-[#C8102E] rounded-none px-8 py-4 h-auto font-bold uppercase tracking-widest text-xs hover:bg-[#C8102E] hover:text-white transition-colors cursor-pointer"
                      : "border-[#E8192C] text-[#E8192C] rounded-none px-8 py-4 h-auto font-bold uppercase tracking-widest text-xs hover:bg-[#E8192C] hover:text-white transition-colors cursor-pointer"
                  }
                >
                  SEE MORE
                </Button>
              </div>
            </div>
            <div
              className={
                promo
                  ? "relative min-h-[400px] w-full border-[4px] md:border-[8px] border-white ring-1 ring-[#E8C468]/40 shadow-lg overflow-hidden bg-[#0F3D2E]/15"
                  : "relative min-h-[400px] w-full border-[4px] md:border-[8px] border-white shadow-lg overflow-hidden bg-[#3B7C82]/20"
              }
            >
              <div className="absolute top-0 left-0 w-full h-[calc(100%+32px)]">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src={venue.mapEmbedUrl}
                  title={venue.mapTitle}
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
              <div className="absolute bottom-0 right-0 bg-white/85 backdrop-blur-sm px-2 py-0.5 text-[10px] text-[#14434A] z-10 pointer-events-none">
                Leaflet | &copy; OpenStreetMap contributors
              </div>
            </div>
          </div>
        </section>

        {/* 5. Facilities + Amenities */}
        <section
          className={
            promo
              ? "mb-16 md:mb-24 py-12 md:py-16 border-y border-[#0F3D2E]/15"
              : "mb-16 md:mb-24 py-12 md:py-16 border-y border-[#14434A]/15"
          }
        >
          <div className="text-center mb-12">
            <h2
              className={
                promo
                  ? "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#0F3D2E]"
                  : "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#14434A]"
              }
            >
              FACILITIES +{" "}
              <span className={promo ? "text-[#C8102E]" : "text-[#E8192C]"}>AMENITIES</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-10 md:gap-x-12 md:gap-y-12">
            {venue.facilities.map((fac, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center w-[80px] md:w-[100px] group"
              >
                <div
                  className={
                    promo
                      ? "w-12 h-12 md:w-16 md:h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:-translate-y-2 group-hover:bg-[#C8102E] transition-all duration-300 border border-[#E8C468]/50"
                      : "w-12 h-12 md:w-16 md:h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:-translate-y-2 group-hover:bg-[#E8192C] transition-all duration-300 border border-[#3B7C82]/15"
                  }
                >
                  <fac.icon
                    className={
                      promo
                        ? "w-6 h-6 md:w-8 md:h-8 text-[#0F3D2E] group-hover:text-white stroke-[1.5] transition-colors"
                        : "w-6 h-6 md:w-8 md:h-8 text-[#14434A] group-hover:text-white stroke-[1.5] transition-colors"
                    }
                  />
                </div>
                <span className="text-[10px] md:text-xs font-medium leading-tight opacity-85">
                  {fac.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Accommodation Options Carousel */}
        <section className="mb-16 md:mb-24 relative">
          <div className="text-center mb-12">
            <div
              className={
                promo
                  ? "inline-flex items-center gap-2 px-4 py-1 bg-[#C8102E] text-[#F5D680] border border-[#E8C468]/60 text-[10px] font-heading tracking-widest uppercase font-black mb-2 shadow-sm"
                  : "inline-flex items-center gap-2 px-3.5 py-1 bg-[#2F6D73] text-[#F9C6D3] text-[10px] font-heading tracking-widest uppercase font-bold mb-2"
              }
            >
              <span>
                {promo
                  ? `30% OFF DIRECT BOOKING • CODE: ${promo.promoCode}`
                  : "CHRISTMAS 2026 DIRECT BOOKING"}
              </span>
            </div>
            <h2
              className={
                promo
                  ? "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#0F3D2E]"
                  : "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#14434A]"
              }
            >
              ACCOMMODATION{" "}
              <span className={promo ? "text-[#C8102E]" : "text-[#E8192C]"}>OPTIONS</span>
            </h2>
            {promo && (
              <p className="text-xs md:text-sm text-[#0F3D2E]/75 max-w-md mx-auto mt-2">
                Stay 3 nights ({promo.shortCheckInNote}) and enjoy 30% off all dorms &amp; private rooms.
              </p>
            )}
          </div>

          <div className="relative">
            <div
              ref={carouselRef}
              className="flex overflow-x-auto gap-6 md:gap-10 pb-10 snap-x snap-mandatory no-scrollbar scroll-smooth"
            >
              {venue.rooms.map((room, i) => (
                <div
                  key={i}
                  className={
                    promo
                      ? "snap-center shrink-0 w-[85vw] md:w-[800px] bg-white flex flex-col md:flex-row shadow-xl border-[4px] md:border-[8px] border-white ring-1 ring-[#E8C468]/45 relative overflow-hidden"
                      : "snap-center shrink-0 w-[85vw] md:w-[800px] bg-white flex flex-col md:flex-row shadow-xl border-[4px] md:border-[8px] border-white relative overflow-hidden"
                  }
                >
                  <div
                    className={
                      promo
                        ? "absolute top-3 left-3 z-20 bg-[#C8102E] text-white border border-[#F5D680]/60 px-3 py-1 font-heading text-[10px] tracking-widest uppercase font-black shadow-md"
                        : "absolute top-3 left-3 z-20 bg-[#E8192C] text-white px-3 py-1 font-heading text-[10px] tracking-widest uppercase font-black shadow-md"
                    }
                  >
                    {room.discountLabel ? `${room.discountLabel} • CHRISTMAS OFFER` : "CHRISTMAS AT LAY DAY"}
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
                    <h3
                      className={
                        promo
                          ? "text-xl md:text-2xl font-heading tracking-widest text-[#0F3D2E] mb-2 uppercase"
                          : "text-xl md:text-2xl font-heading tracking-widest text-[#14434A] mb-2 uppercase"
                      }
                    >
                      {room.title}
                    </h3>
                    {room.originalPrice ? (
                      <div className="mb-5">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs md:text-sm line-through text-[#0F3D2E]/45 font-bold">
                            {room.originalPrice}
                          </span>
                          <span className="text-[11px] text-[#C8102E] font-black uppercase tracking-wider bg-[#C8102E]/10 px-2 py-0.5 border border-[#C8102E]/30">
                            -30% OFF
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="font-heading font-black text-2xl md:text-3xl text-[#C8102E]">
                            {room.price}
                          </span>
                          <span className="text-xs text-[#0F3D2E]/65 font-medium">/ night</span>
                        </div>
                        {room.priceNote && (
                          <span className="text-[10px] text-[#0F3D2E]/65 block mt-1">
                            {room.priceNote}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="font-bold text-[#E8192C] text-lg mb-5">{room.price}</p>
                    )}
                    <p className="text-sm opacity-75 font-medium mb-8">{room.details}</p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                      <Button
                        onClick={() => handleBooking(room.title)}
                        className={
                          promo
                            ? "bg-[#C8102E] text-white hover:bg-[#0F3D2E] hover:text-[#F5D680] rounded-none h-12 px-8 font-bold uppercase text-xs tracking-widest transition-colors w-full sm:w-auto cursor-pointer"
                            : "bg-[#E8192C] text-white hover:bg-[#14434A] rounded-none h-12 px-8 font-bold uppercase text-xs tracking-widest transition-colors w-full sm:w-auto cursor-pointer"
                        }
                      >
                        {promo ? promo.roomCtaLabel : "BOOK NOW"}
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
                className="pointer-events-auto text-[#E8192C] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                aria-label="Previous room"
              >
                <ChevronLeft className="w-12 h-12" strokeWidth={1} />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="pointer-events-auto text-[#E8192C] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                aria-label="Next room"
              >
                <ChevronRight className="w-12 h-12" strokeWidth={1} />
              </button>
            </div>
          </div>
        </section>

        {/* 7. Facilities Photo Gallery ("See The Vibe") */}
        <section className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <h2
              className={
                promo
                  ? "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#0F3D2E]"
                  : "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#14434A]"
              }
            >
              SEE THE <span className={promo ? "text-[#C8102E]" : "text-[#E8192C]"}>VIBE</span>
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
                    alt={`${venue.name} facility`}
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
                      (currentFacilityImg - 1 + venue.facilitiesGallery.length) %
                        venue.facilitiesGallery.length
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
                    venue.facilitiesGallery[
                      (currentFacilityImg + 1) % venue.facilitiesGallery.length
                    ]
                  }
                  alt="next"
                  fill
                  className="object-cover"
                  sizes="15vw"
                />
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center gap-8 mt-6">
              <button
                onClick={() => scrollFacility("left")}
                className="w-10 h-10 rounded-full border-2 border-[#E8192C] text-[#E8192C] flex items-center justify-center hover:bg-[#E8192C] hover:text-white transition-colors cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {venue.facilitiesGallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentFacilityImg(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === currentFacilityImg ? "bg-[#E8192C] w-6" : "bg-[#14434A]/30 w-2"
                    }`}
                    aria-label={`View photo ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => scrollFacility("right")}
                className="w-10 h-10 rounded-full border-2 border-[#E8192C] text-[#E8192C] flex items-center justify-center hover:bg-[#E8192C] hover:text-white transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* 8. Official Christmas Posters Showcase */}
        <section className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <span
              className={
                promo
                  ? "text-[#C8102E] text-[10px] font-bold tracking-[3px] uppercase block mb-1"
                  : "text-[#E8192C] text-[10px] font-bold tracking-[3px] uppercase block mb-1"
              }
            >
              {promo
                ? `${promo.badge} • 30% OFF + 24.12 – 25.12 EVENTS`
                : "24.12 – 25.12 • Official Campaign Artwork"}
            </span>
            <h2
              className={
                promo
                  ? "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#0F3D2E]"
                  : "text-2xl md:text-4xl font-heading tracking-widest uppercase text-[#14434A]"
              }
            >
              {promo ? (
                <>
                  CHRISTMAS IN <span className="text-[#C8102E]">GILI T</span>
                </>
              ) : (
                <>
                  CHRISTMAS AT <span className="text-[#E8192C]">LAY DAY</span>
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setLightboxImage(promo ? promo.offerImageFeed : venue.bannerMobile)}
              className={
                promo
                  ? "relative aspect-[4/5] border-[4px] md:border-[8px] border-white ring-1 ring-[#E8C468]/60 shadow-xl overflow-hidden group cursor-pointer bg-[#0F3D2E]"
                  : "relative aspect-[4/5] border-[4px] md:border-[8px] border-white shadow-xl overflow-hidden group cursor-pointer bg-[#38777D]"
              }
            >
              <Image
                src={promo ? promo.offerImageFeed : venue.bannerMobile}
                alt={
                  promo
                    ? `Christmas in Gili T — Stay 3 Nights, Get 30% Off`
                    : `Christmas at ${venue.name} Official Poster`
                }
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <div
                className={
                  promo
                    ? "absolute bottom-3 right-3 bg-[#0F3D2E]/90 text-[#F5D680] border border-[#E8C468]/40 px-2.5 py-1 text-[10px] font-mono uppercase flex items-center gap-1"
                    : "absolute bottom-3 right-3 bg-[#14434A]/85 text-[#F9C6D3] px-2.5 py-1 text-[10px] font-mono uppercase flex items-center gap-1"
                }
              >
                <Maximize2 className="w-3 h-3" /> ENLARGE
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              onClick={() => setLightboxImage(promo ? venue.bannerMobile : venue.sharedPoster)}
              className={
                promo
                  ? "relative aspect-[4/5] border-[4px] md:border-[8px] border-white ring-1 ring-[#E8C468]/60 shadow-xl overflow-hidden group cursor-pointer bg-[#0F3D2E]"
                  : "relative aspect-[4/5] border-[4px] md:border-[8px] border-white shadow-xl overflow-hidden group cursor-pointer bg-[#6BA4A6]"
              }
            >
              <Image
                src={promo ? venue.bannerMobile : venue.sharedPoster}
                alt={
                  promo
                    ? `Christmas at ${venue.name} — 24.12 & 25.12 Lineup`
                    : "Christmas at Lay Day — Canggu, Uluwatu, Gili T"
                }
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <div
                className={
                  promo
                    ? "absolute bottom-3 right-3 bg-[#0F3D2E]/90 text-[#F5D680] border border-[#E8C468]/40 px-2.5 py-1 text-[10px] font-mono uppercase flex items-center gap-1"
                    : "absolute bottom-3 right-3 bg-[#14434A]/85 text-[#F9C6D3] px-2.5 py-1 text-[10px] font-mono uppercase flex items-center gap-1"
                }
              >
                <Maximize2 className="w-3 h-3" /> ENLARGE
              </div>
            </motion.div>
          </div>
        </section>

        {/* 9. The Unfiltered Gallery (Masonry) */}
        <section className="mb-12 md:mb-20">
          <div className="text-center mb-8">
            <Camera
              className={promo ? "w-5 h-5 text-[#C8102E] mx-auto mb-4" : "w-5 h-5 text-[#E8192C] mx-auto mb-4"}
            />
            <h2
              className={
                promo
                  ? "text-xl md:text-4xl font-heading tracking-widest uppercase text-[#0F3D2E]"
                  : "text-xl md:text-4xl font-heading tracking-widest uppercase text-[#14434A]"
              }
            >
              THE{" "}
              <span className={promo ? "text-[#C8102E]" : "text-[#E8192C]"}>UNFILTERED</span>{" "}
              GALLERY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
            {venue.masonry.map((item, i) => (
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
                <div
                  className={
                    promo
                      ? "absolute inset-0 bg-[#0F3D2E]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4 text-center"
                      : "absolute inset-0 bg-[#14434A]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4 text-center"
                  }
                >
                  <h4
                    className={
                      promo
                        ? "text-[#F5D680] font-heading text-lg tracking-widest"
                        : "text-[#F9C6D3] font-heading text-lg tracking-widest"
                    }
                  >
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 10. Final Christmas CTA */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={
            promo
              ? "relative py-16 md:py-24 flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-[#8E1022] via-[#A91427] to-[#0F3D2E] border-[6px] border-white ring-2 ring-[#E8C468]/70 shadow-2xl"
              : "relative py-16 md:py-24 flex items-center justify-center text-center overflow-hidden bg-[#266066] border-[6px] border-white shadow-2xl"
          }
        >
          <div className="absolute inset-0 z-0">
            <Image
              src={venue.finalCtaImage}
              alt="Christmas Vibe"
              fill
              className="object-cover opacity-20 mix-blend-luminosity"
              sizes="100vw"
            />
          </div>
          <div className="relative z-10 px-4 max-w-2xl mx-auto space-y-5 flex flex-col items-center">
            <span
              className={
                promo
                  ? "bg-[#F5D680] text-[#0F3D2E] px-4 py-1 font-heading text-xs font-black tracking-[3px] uppercase shadow-lg"
                  : "bg-[#E8192C] text-white px-4 py-1 font-heading text-xs font-black tracking-[3px] uppercase shadow-lg"
              }
            >
              {promo
                ? `${promo.badge} • ${promo.shortCheckInNote.toUpperCase()}`
                : "24.12 – 25.12 • CHRISTMAS AT LAY DAY"}
            </span>
            <h2 className="text-3xl md:text-6xl font-heading text-white tracking-[4px] md:tracking-[8px] uppercase leading-tight">
              {venue.finalCtaTitle}{" "}
              <span
                className={
                  promo ? "text-[#F5D680] block sm:inline" : "text-[#F9C6D3] block sm:inline"
                }
              >
                {venue.finalCtaAccent}
              </span>
            </h2>
            <p className="text-white/90 text-sm md:text-base font-medium max-w-md">
              {promo
                ? promo.finalCtaSubtext
                : "Come celebrate Christmas with the Lay Day family! Book direct now to secure your bed or private room."}
            </p>
            <Button
              onClick={() => handleBooking()}
              className={
                promo
                  ? "bg-[#0F3D2E] text-[#F5D680] hover:bg-[#F5D680] hover:text-[#0F3D2E] border-2 border-[#F5D680] rounded-none h-13 px-12 font-heading font-black uppercase tracking-[4px] text-xs transition-all duration-300 shadow-2xl cursor-pointer"
                  : "bg-[#E8192C] text-white hover:bg-[#F9C6D3] hover:text-[#14434A] rounded-none h-13 px-12 font-heading font-black uppercase tracking-[4px] text-xs transition-all duration-300 shadow-2xl cursor-pointer"
              }
            >
              {promo ? promo.ctaLabel : "BOOK NOW"}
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
              className="bg-[#F2EFE7] w-full max-w-4xl max-h-full overflow-y-auto shadow-2xl flex flex-col"
            >
              <div className="sticky top-0 bg-[#F2EFE7] z-10 p-6 flex justify-between items-center border-b border-[#14434A]/15">
                <h2 className="text-xl font-heading tracking-widest uppercase text-[#14434A]">
                  MORE PLACES TO VISIT
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-[#14434A] hover:text-[#E8192C] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
              <div className="p-6 md:p-10 space-y-10">
                {venue.destinations.map((dest, i) => (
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
                      <span className="text-[#E8192C] lowercase font-bold tracking-widest text-[10px] mb-2 block">
                        {dest.type}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-heading tracking-widest text-[#14434A] uppercase leading-tight mb-3">
                        {dest.title}
                      </h3>
                      {dest.description && (
                        <p className="text-sm opacity-75 font-medium">{dest.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Banner / Poster Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 bg-white/15 hover:bg-[#E8192C] text-white p-2 rounded-full transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-5xl max-h-[90vh] w-full h-[85vh]">
            <Image
              src={lightboxImage}
              alt="Christmas at Lay Day Artwork"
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
