import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DestinationSection from "@/components/DestinationSection";
import BromoSection from "@/components/BromoSection";
import GallerySection from "@/components/GallerySection";
import CultureSection from "@/components/CultureSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <DestinationSection />
        <BromoSection />
        <GallerySection />
        <CultureSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
