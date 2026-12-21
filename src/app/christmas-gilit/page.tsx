import { Metadata } from "next";
import { ChristmasVenueLanding } from "@/components/christmas/ChristmasVenueLanding";

export const metadata: Metadata = {
  title: "Christmas in Gili T | Stay 3 Nights, Get 30% Off — Lay Day Gili T",
  description:
    "Limited Christmas offer at Lay Day Gili T: Stay 3 nights and get 30% off! Valid for check-ins Dec 22nd, 23rd & 24th. Plus Christmas Dinner, Secret Santa, Music Bingo, Pool Party & BBQ. Book direct now.",
  openGraph: {
    title: "Christmas in Gili T | Stay 3 Nights, Get 30% Off",
    description:
      "Limited offer! Stay 3 nights and get 30% off at Lay Day Gili T (check-ins Dec 22nd, 23rd & 24th). Code CHRISTMAS2026 auto-applied.",
    images: [
      {
        url: "/christmas-2026/gilit-offer-igf.jpg",
        width: 1080,
        height: 1350,
        alt: "Christmas in Gili T — Stay 3 Nights, Get 30% Off at Lay Day Gili T",
      },
    ],
  },
};

export default function Page() {
  return <ChristmasVenueLanding venueId="gilit" />;
}
