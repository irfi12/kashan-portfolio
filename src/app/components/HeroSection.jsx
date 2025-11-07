import React from "react";
import { Sparkles } from "lucide-react";
import { homeData } from "../constants";

const HeroSection = () => (
  <section className="min-h-screen flex items-center justify-center py-20 pt-24">
    <div className="flex flex-row gap-16 items-center max-w-7xl mx-auto px-6">
      {/* Profile Image */}
      <div className="flex justify-center lg:justify-end order-2 lg:order-1">
        <div className="relative group">
          <div className="absolute inset-0 rounded-full bg-secondary blur-3xl opacity-20 scale-95 group-hover:scale-105 transition-all duration-700" />
          <div className="relative w-96 h-[400px] rounded-lg overflow-hidden border-4 border-secondary/30 shadow-2xl ring-4 ring-secondary/20">
            <img
              src={"pic.jpeg"}
              alt="Profile"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>

      {/* Text Content */}
      <div className="space-y-8 text-center lg:text-left order-1 lg:order-2">
        <div className="inline-flex items-center space-x-3 bg-primary border border-secondary/30 rounded-full px-6 py-3 shadow-2xl">
          <Sparkles className="w-5 h-5 text-secondary" />
          <span className="text-secondary text-sm font-semibold tracking-wide">
            {homeData.hero.subtitle}
          </span>
        </div>

        <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
          {homeData.hero.title}
        </h1>

        <div className="space-y-4 text-lg leading-relaxed">
          <p
            dangerouslySetInnerHTML={{ __html: homeData.hero.description1 }}
            className="text-gray-300 font-light"
          />
          <p
            dangerouslySetInnerHTML={{ __html: homeData.hero.description2 }}
            className="text-gray-300 font-light"
          />
          {homeData.hero.description3 && (
            <p
              dangerouslySetInnerHTML={{ __html: homeData.hero.description3 }}
              className="text-gray-300 font-light"
            />
          )}
        </div>

        <div className="flex gap-4 justify-center lg:justify-start">
          <button className="px-8 py-4 bg-secondary text-black font-bold rounded-xl hover:scale-105 transition-transform duration-200 shadow-2xl">
            View My Work
          </button>
          <button className="px-8 py-4 border border-secondary text-secondary font-bold rounded-xl hover:bg-secondary/10 transition-colors duration-200">
            Download CV
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
