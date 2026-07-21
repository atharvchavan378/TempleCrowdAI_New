/**
 * Landing page: composes the hero, search, AI widgets, discovery
 * sections, and marketing content into the full homepage.
 */

import { HeroSection } from "@/components/home/HeroSection";
import { PopularTemples } from "@/components/home/PopularTemples";
import { LiveCrowdStatus } from "@/components/home/LiveCrowdStatus";
import { LiveParkingStatus } from "@/components/home/LiveParkingStatus";
import { TrendingTemples } from "@/components/home/TrendingTemples";
import { UpcomingFestivals } from "@/components/home/UpcomingFestivals";
import { TempleRecommendations } from "@/components/home/TempleRecommendations";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <PopularTemples />
      <LiveCrowdStatus />
      <LiveParkingStatus />
      <TrendingTemples />
      <UpcomingFestivals />
      <TempleRecommendations />
      <FeaturesSection />
      <Testimonials />
      <ContactSection />
    </div>
  );
}
