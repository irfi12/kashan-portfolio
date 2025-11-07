import React from "react";
import { homeData } from "../constants";
import HangingCard from "./HangingCard";

const FeaturesSection = () => (
  <section className="py-20 bg-gray-900/30">
    <div className="max-w-[1400px] mx-auto px-6">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-white mb-4">
          What I <span className="text-secondary">Offer</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Comprehensive solutions tailored to your business needs
        </p>
      </div>

      {/* Hanging Cards Grid */}
      <div className="grid  lg:grid-cols-4 gap-16 justify-items-center">
        {homeData.infoCards.slice(0, 4).map((card, index) => (
          <HangingCard key={index} card={card} index={index} />
        ))}
      </div>

    </div>
  </section>
);

export default FeaturesSection;
