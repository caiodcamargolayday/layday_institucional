import { Metadata } from "next";
import { NyeGiliTClient } from "./NyeGiliTClient";

export const metadata: Metadata = {
  title: "New Year in Gili T | Stay 3 Nights, Get 30% Off — Lay Day Gili T",
  description:
    "New Year, same bad decisions at Lay Day Gili T. Stay 3 nights and get 30% off all dorms and private rooms! Valid for check-ins Dec 29th, 30th & 31st. Code NYE2026 auto-applied.",
  openGraph: {
    title: "New Year, Same Bad Decisions | Lay Day Gili T — 30% Off",
    description:
      "Limited offer! Stay 3 nights and get 30% off at Lay Day Gili T (check-ins Dec 29th, 30th & 31st). Promo code NYE2026 auto-applied.",
    images: [
      {
        url: "/gilit-dec26-promo/LDGT-NYE IGF.png",
        width: 1080,
        height: 1350,
        alt: "New Year, Same Bad Decisions — Lay Day Gili T: Stay 3 Nights, Get 30% Off",
      },
    ],
  },
};

export default function Page() {
  return <NyeGiliTClient />;
}
