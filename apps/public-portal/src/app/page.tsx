// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { HeroSection } from "@/components/HeroSection";
import { RiskMapSection } from "@/components/RiskMapSection";
import { SafetyGuideSection } from "@/components/SafetyGuideSection";
import { NeighborhoodRiskSection } from "@/components/NeighborhoodRiskSection";
import { ResourcesSection } from "@/components/ResourcesSection";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <RiskMapSection />
        <NeighborhoodRiskSection />
        <SafetyGuideSection />
        <ResourcesSection />
      </main>
      <Footer />
    </>
  );
}
