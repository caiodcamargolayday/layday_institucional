import { Metadata } from "next";
import { ChristmasVenueLanding } from "@/components/christmas/ChristmasVenueLanding";

export const metadata: Metadata = {
  title: "Christmas at Lay Day Gili T | 24.12 – 25.12 Direct Booking",
  description:
    "Come celebrate Christmas with the Lay Day family on Gili Trawangan! Christmas Dinner, Secret Santa & Music Bingo on Dec 24, plus Pool Party, BBQ, Beer Pong & Games on Dec 25. Book direct now.",
  openGraph: {
    title: "Christmas at Lay Day Gili T | 24.12 – 25.12",
    description:
      "Celebrate Christmas with the Lay Day family on Gili T. Christmas Dinner, Secret Santa, Music Bingo, Pool Party & BBQ.",
    images: [
      {
        url: "/christmas-2026/gilit-banner-tv.png",
        width: 1920,
        height: 1080,
        alt: "Christmas at Lay Day Gili T",
      },
    ],
  },
};

export default function Page() {
  return <ChristmasVenueLanding venueId="gilit" />;
}
