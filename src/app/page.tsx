import PopupWelcome from "@/components/elements/Popup";
import HeroSection from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import AccommodationSection from "@/components/sections/AccommodationSection";
import EventsSection from "@/components/sections/EventsSection";
import OffersSection from "@/components/sections/OffersSection";
import GallerySection from "@/components/sections/GallerySection";
import SosmedSection from "@/components/sections/SosmedSection";
import GroupMobileSection from "@/components/sections/GroupMobileSection";
import Maps from "@/components/sections/Maps";
import Review from "@/components/sections/Review";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <PopupWelcome />
      <HeroSection />
      <AboutSection />
      <AccommodationSection />
      <EventsSection />
      <GroupMobileSection />
      <OffersSection />
      <GallerySection />
      <SosmedSection />
      <Maps />
      <Review />
    </main>
  );
}
