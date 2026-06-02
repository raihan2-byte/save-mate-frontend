import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/sections/HeroSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import FoundationSection from "../components/sections/FoundationSection";
import SavingTypeSection from "../components/sections/SavingTypeSection";
import TestimonialSection from "../components/sections/TestimonialSection";
import CTASection from "../components/sections/CTASection";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <div className="bg-white text-black">
      <Navbar />

      <HeroSection />

      <FeaturesSection />

      <FoundationSection />

      <SavingTypeSection />

      <TestimonialSection />

      <CTASection />

      <Footer />
    </div>
  );
}

export default Home;