import React from "react";
import { Lightbulb, Briefcase, GraduationCap } from "lucide-react";
import { homeData } from "../constants";

const icons = { Lightbulb, Briefcase, GraduationCap };

const HangingCard = ({ card }) => {
  const Icon = icons[card.icon];

  return (
    <div className="relative flex flex-col items-center group">
      {/* Hook */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-4 rounded-b-full bg-gradient-to-b from-[#212121] to-[#e5ff00] shadow-lg border border-secondary/30" />

      {/* Chain and Card (sway animation) */}
      <div className="flex flex-col items-center origin-top animate-sway-smooth">
        {/* Chain */}
        <div className="relative w-4 h-32 -mt-2">
          <img
            src="chain.png"
            alt="chain"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-2 rounded-b-md bg-gradient-to-b from-[#212121] to-[#e5ff00]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-2 rounded-t-md bg-gradient-to-b from-[#212121] to-[#e5ff00]" />
        </div>

        <div className="relative w-80 p-8 rounded-3xl border border-white/15 backdrop-blur-xl shadow-2xl bg-transparent hover:bg-white/10 hover:border-[#e5ff00] transition-all duration-500">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full bg-gradient-to-b from-[#212121] to-[#e5ff00] border border-secondary/30 shadow-sm" />
          <div className="w-16 h-16 mb-6 mx-auto flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#212121] to-[#e5ff00] shadow-2xl ring-2 ring-secondary/30 transition-transform duration-300">
            <Icon className="w-8 h-8 text-primary" />
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-center text-white tracking-wide mb-4">
            {card.title}
          </h3>

          {/* Description */}
          <p
            dangerouslySetInnerHTML={{ __html: card.description1 }}
            className="text-sm text-gray-300 text-center leading-relaxed line-clamp-3 mb-3"
          />
          {card.description2 && (
            <p
              dangerouslySetInnerHTML={{ __html: card.description2 }}
              className="text-xs text-secondary/70 text-center italic line-clamp-2 mt-3"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default HangingCard;
