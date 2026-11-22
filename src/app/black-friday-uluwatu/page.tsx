import { Metadata } from "next";
import { BlackFridayVenueLanding } from "@/components/black-friday/BlackFridayVenueLanding";

export const metadata: Metadata = {
  title: "Black Friday Sale | Lay Day Hostel Uluwatu | Up to 30% Off Direct Booking",
  description:
    "Official Black Friday Direct Booking Sale for Lay Day Uluwatu. 25% Off Nov 23-26, 30% Off Nov 27. Industrial luxury, pool sessions, cliffside sunsets, and social vibes on the Bukit Peninsula.",
  openGraph: {
    title: "Black Friday 2026 | Lay Day Uluwatu - Save Up to 30% Direct",
    description: "Exclusive Black Friday direct booking discounts for Lay Day Hostel Uluwatu. Pool, restaurant bar, capsule pods, and Padang Padang surf.",
    images: [
      {
        url: "/black-friday/uluwatu/flyer-30.jpg",
        width: 1620,
        height: 2880,
        alt: "Black Friday 30% Off Lay Day Uluwatu",
      },
    ],
  },
};

export default function Page() {
  return <BlackFridayVenueLanding venueId="uluwatu" />;
}
