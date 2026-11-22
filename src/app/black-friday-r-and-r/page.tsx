import { Metadata } from "next";
import { BlackFridayVenueLanding } from "@/components/black-friday/BlackFridayVenueLanding";

export const metadata: Metadata = {
  title: "Black Friday Sale | Rhythm & Rumble Canggu (R&R) | Up to 30% Off Direct Booking",
  description:
    "Official Black Friday Direct Booking Sale for Rhythm & Rumble (R&R) Echo Beach, Canggu. 25% Off Nov 23-26, 30% Off Nov 27. Boutique capsule hostel, boxing ring, sauna recovery, and surf with promo code BLACKFRIDAY26- R&R.",
  openGraph: {
    title: "Black Friday 2026 | Rhythm & Rumble (R&R) Canggu - Save Up to 30% Direct",
    description: "Exclusive Black Friday direct booking sale for Rhythm & Rumble Canggu. Fitness, sauna, boxing, pool terrace, and surf near Echo Beach.",
    images: [
      {
        url: "/black-friday/r-and-r/flyer-30.jpg",
        width: 1620,
        height: 2880,
        alt: "Black Friday 30% Off Rhythm & Rumble Canggu",
      },
    ],
  },
};

export default function Page() {
  return <BlackFridayVenueLanding venueId="r-and-r" />;
}
