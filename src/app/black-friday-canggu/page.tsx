import { Metadata } from "next";
import { BlackFridayVenueLanding } from "@/components/black-friday/BlackFridayVenueLanding";

export const metadata: Metadata = {
  title: "Black Friday Sale | Lay Day Surf Hostel Canggu | Up to 30% Off Direct Booking",
  description:
    "Official Black Friday Direct Booking Sale for Lay Day Canggu. 25% Off Nov 23-26, 30% Off Nov 27. 4 swimming pools, surf guiding, and epic social vibes in Batu Bolong with promo code BLACKFRIDAY26- LDC.",
  openGraph: {
    title: "Black Friday 2026 | Lay Day Canggu - Save Up to 30% Direct",
    description: "Exclusive Black Friday direct booking discounts for Lay Day Surf Hostel Canggu. 4 pools, rooftop cafe, surf & legendary pool parties.",
    images: [
      {
        url: "/black-friday/canggu/flyer-30.jpg",
        width: 1620,
        height: 2880,
        alt: "Black Friday 30% Off Lay Day Canggu",
      },
    ],
  },
};

export default function Page() {
  return <BlackFridayVenueLanding venueId="canggu" />;
}
