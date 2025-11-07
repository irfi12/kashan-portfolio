
import React from "react";

const BottomWave = () => (
  <div className="absolute bottom-0 left-0 right-0">
    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <path
        d="M0 0L60 15C120 30 240 60 360 65C480 70 600 60 720 55C840 50 960 50 1080 58C1200 66 1320 82 1380 90L1440 98V120H0Z"
        fill="url(#woodGradient)"
      />
      <defs>
        <linearGradient id="woodGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#451a03" />
          <stop offset="50%" stopColor="#6b2d06" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export default BottomWave;
