import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import Differentials from "@/components/home/Differentials";
import GrowthTimeline from "@/components/home/GrowthTimeline";
import Testimonials from "@/components/home/Testimonials";
import NewsPreview from "@/components/home/NewsPreview";
import EnrollmentCTA from "@/components/home/EnrollmentCTA";

export const metadata: Metadata = {
  title: "Colégio Evolução — Onde o futuro começa",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Differentials />
      <GrowthTimeline />
      <Testimonials />
      <NewsPreview />
      <EnrollmentCTA />
    </>
  );
}
