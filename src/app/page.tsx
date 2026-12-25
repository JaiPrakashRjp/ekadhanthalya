import type { Metadata } from "next";
import { home } from "@/content/home";
import { Hero } from "@/views/home/Hero";
import { About, ClinicBlock, DoctorsBlock, Doors, FinalCta, ReviewsBlock, Treatments, TrustStrip } from "@/views/home/Sections";
import { StorySequence } from "@/views/home/StorySequence";

export const metadata: Metadata = { title: { absolute: home.meta.title }, description: home.meta.description, alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Doors />
      <About />
      <Treatments />
      <StorySequence />
      <DoctorsBlock />
      <ReviewsBlock />
      <ClinicBlock />
      <FinalCta />
    </>
  );
}
