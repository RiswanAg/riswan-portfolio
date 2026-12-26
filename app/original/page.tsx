import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function OriginalPortfolio() {
  return <HomePage />;
}
