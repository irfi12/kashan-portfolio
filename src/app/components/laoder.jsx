"use client";

export default function KashifLoader() {
  return (
    <div className="min-h-screen bg-[#212121] flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#212121] via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,255,0,0.1)_0%,transparent_50%)]" />
      
      {/* Main Loader Container */}
      <div className="relative z-10 text-center space-y-8">
        {/* Animated Logo/Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-[#e5ff00]/30 rounded-full animate-spin" />
            <div className="absolute inset-4 bg-[#e5ff00] rounded-full animate-pulse" />
            <div className="absolute inset-8 bg-[#212121] rounded-full" />
          </div>
        </div>

        {/* Name Animation */}
        <div className="space-y-4">
          <div className="relative">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-[#e5ff00] via-green-400 to-[#e5ff00] bg-clip-text text-transparent bg-size-200 animate-gradient">
              Kashif Bin Umer
            </h1>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-[#e5ff00] animate-expand" />
          </div>

          <p className="text-gray-400 text-lg animate-fade-in">
            Founder & CEO @ EaseZen Solutions
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="w-64 mx-auto">
          <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#e5ff00] to-green-500 animate-progress" />
          </div>
        </div>

        {/* Location Badge */}
        <div className="inline-flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-4 py-2 animate-bounce">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-gray-300 text-sm">🇸🇦 Jeddah, Saudi Arabia</span>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#e5ff00] rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}