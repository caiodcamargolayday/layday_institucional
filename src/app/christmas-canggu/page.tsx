import { Metadata } from "next";
import { ChristmasVenueLanding } from "@/components/christmas/ChristmasVenueLanding";

export const metadata: Metadata = {
  title: "Christmas at Lay Day Canggu | 24.12 – 25.12 Direct Booking",
  description:
    "Come celebrate Christmas with the Lay Day family in Canggu! Christmas Dinner, Secret Santa & Music Bingo on Dec 24, plus Pool Party, BBQ, Beer Pong & Games on Dec 25. Book direct now.",
  openGraph: {
    title: "Christmas at Lay Day Canggu | 24.12 – 25.12",
    description:
      "Celebrate Christmas with the Lay Day family in Batu Bolong, Canggu. Christmas Dinner, Secret Santa, Music Bingo, Pool Party & BBQ.",
    images: [
      {
        url: "/christmas-2026/canggu-banner-tv.png",
        width: 1920,
        height: 1080,
        alt: "Christmas at Lay Day Canggu",
      },
    ],
  },
};

export default function Page() {
  return <ChristmasVenueLanding venueId="canggu" />;
}
