import { Metadata } from "next";
import { ChristmasVenueLanding } from "@/components/christmas/ChristmasVenueLanding";

export const metadata: Metadata = {
  title: "Christmas at Lay Day Uluwatu | 24.12 – 25.12 Direct Booking",
  description:
    "Come celebrate Christmas with the Lay Day family in Uluwatu! Buffet Dinner, Secret Santa, DJ set by Essar & Special Games on Dec 24, plus Pool Party, BBQ & DJ set by Glando and Jaka on Dec 25. Book direct now.",
  openGraph: {
    title: "Christmas at Lay Day Uluwatu | 24.12 – 25.12",
    description:
      "Celebrate Christmas with the Lay Day family in Uluwatu. Buffet Dinner, Secret Santa, live DJ sets, Pool Party & BBQ.",
    images: [
      {
        url: "/christmas-2026/uluwatu-banner-tv.png",
        width: 1920,
        height: 1080,
        alt: "Christmas at Lay Day Uluwatu",
      },
    ],
  },
};

export default function Page() {
  return <ChristmasVenueLanding venueId="uluwatu" />;
}
