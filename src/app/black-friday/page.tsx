import { Metadata } from "next";
import { BlackFridayHubClient } from "./BlackFridayHubClient";

export const metadata: Metadata = {
  title: "Black Friday 2026 | Lay Day & Rhythm & Rumble | Up to 30% Off Direct Bookings",
  description:
    "Official Black Friday Portal for Lay Day Canggu, Lay Day Gili Trawangan, and Rhythm & Rumble Canggu. 25% Off Nov 23-26, 30% Off Nov 27. Direct booking deals in Bali & Lombok.",
  openGraph: {
    title: "Black Friday 2026 | Bali & Gili T Direct Booking Sale - Up to 30% Off",
    description: "Choose your destination: Lay Day Canggu, Lay Day Gili Trawangan, or Rhythm & Rumble. Save up to 30% with official Black Friday promo codes.",
    images: [
      {
        url: "/black-friday/canggu/flyer-30.jpg",
        width: 1620,
        height: 2880,
        alt: "Black Friday Bali Sale",
      },
    ],
  },
};

export default function Page() {
  return <BlackFridayHubClient />;
}
