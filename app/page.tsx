import type { Metadata } from "next";
import { HackedPage } from "@/components/home/hacked-page";

export const metadata: Metadata = {
  title: { absolute: "HACKED BY youknowwho." },
  description: "Riswan's landing page, temporarily borrowed by his old housemate.",
};

export default function Portfolio() {
  return <HackedPage />;
}
