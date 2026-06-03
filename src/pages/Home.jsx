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
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden">
      <div
        className="
          absolute
          top-0
          left-0
          w-125
          h-125
          bg-emerald-500/20
          blur-[180px]
          rounded-full
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          top-40
          right-0
          w-125
          h-125
          bg-cyan-500/10
          blur-[180px]
          rounded-full
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]
          bg-size-[60px_60px]
        "
      />

      <div className="relative z-10">
        <Navbar />

        <HeroSection />

        <FeaturesSection />

        <FoundationSection />

        <SavingTypeSection />

        <TestimonialSection />

        <CTASection />

        <Footer />
      </div>
    </div>
  );
}

export default Home;
