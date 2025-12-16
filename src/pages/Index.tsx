import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navigation from "@/components/espresso/Navigation";
import Hero from "@/components/espresso/Hero";
import BrandStory from "@/components/espresso/BrandStory";
import SignatureMenu from "@/components/espresso/SignatureMenu";
import FeatureSlider from "@/components/espresso/FeatureSlider";
import AtmosphereGallery from "@/components/espresso/AtmosphereGallery";
import CTASection from "@/components/espresso/CTASection";
import Footer from "@/components/espresso/Footer";
import IntroLoader from "@/components/espresso/IntroLoader";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Intro Loader */}
      <IntroLoader onLoadComplete={() => setIsLoading(false)} />

      {/* Main Content */}
      <AnimatePresence>
        {!isLoading && (
          <motion.main
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Grain Overlay for Texture */}
            <div className="grain-overlay" />
            
            {/* Navigation */}
            <Navigation />
            
            {/* Hero Section */}
            <Hero />
            
            {/* Brand Story */}
            <section id="story">
              <BrandStory />
            </section>
            
            {/* Signature Menu */}
            <section id="menu">
              <SignatureMenu />
            </section>
            
            {/* Feature Slider */}
            <section id="experience">
              <FeatureSlider />
            </section>
            
            {/* Atmosphere Gallery */}
            <AtmosphereGallery />
            
            {/* CTA Section */}
            <section id="visit">
              <CTASection />
            </section>
            
            {/* Footer */}
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;
