import { Metadata } from "next";
import { BlackFridayVenueLanding } from "@/components/black-friday/BlackFridayVenueLanding";

export const metadata: Metadata = {
  title: "Black Friday Sale | Lay Day Surf Hostel Gili Trawangan | Up to 30% Off Direct Booking",
  description:
    "Official Black Friday Direct Booking Sale for Lay Day Gili T. 25% Off Nov 23-26, 30% Off Nov 27. Lagoon pool, turtle snorkeling, and unfiltered island life with promo code BLACKFRIDAY26- LDGT.",
  openGraph: {
    title: "Black Friday 2026 | Lay Day Gili Trawangan - Save Up to 30% Direct",
    description: "Exclusive Black Friday direct booking discounts for Lay Day Gili T. Tropical central pool, thatch bar, and island adventures.",
    images: [
      {
        url: "/black-friday/gilit/flyer-30.jpg",
        width: 1620,
        height: 2880,
        alt: "Black Friday 30% Off Lay Day Gili Trawangan",
      },
    ],
  },
};

export default function Page() {
  return <BlackFridayVenueLanding venueId="gilit" />;
}
