"use client";

import React from "react";
import Background from "./components/Background";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import ContactSection from "./components/ContactSection";

const page = () => {
  return (
    <div className="min-h-screen relative z-10 bg-primary text-white">
      <Background />

      <HeroSection />
      <FeaturesSection />
      <ContactSection />
    </div>
  );
};

export default page;
