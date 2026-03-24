import React from 'react';
import Spline from '@splinetool/react-spline';

export default function Hero() {
  return (
    <section className="h-[calc(100vh-80px)] w-full relative border-b border-white/20 bg-black overflow-hidden group text-white">
      {/* Background Spline Canvas - Positioned Absolutely and full width/height */}
      <div className="absolute inset-0 z-0 bg-transparent cursor-grab active:cursor-grabbing opacity-90 mx-auto">
        <Spline scene="https://prod.spline.design/su1xRvC8ZLlVHM8W/scene.splinecode" className="w-full h-full" />
      </div>

      {/* Foreground Content - Overlays the 3D canvas but lets pointer events pass through */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center px-16 pointer-events-none bg-gradient-to-r from-black/90 via-black/50 to-transparent">
        <h1 className="text-7xl md:text-8xl lg:text-[7rem] tracking-tighter leading-[0.9] text-white uppercase drop-shadow-2xl">
          CPENSUS <br />
          <span className="italic font-light text-gray-400">X-28:</span><br />
          REVERSE <br />
          ENGINEERED
        </h1>
        <div className="mt-12 max-w-md font-sans font-light tracking-widest text-xs uppercase leading-relaxed text-gray-200 drop-shadow-xl bg-black/40 p-6 border-l-2 border-white/50 backdrop-blur-sm pointer-events-auto shadow-2xl">
          A Team Engineering Analysis & Teardown Report. An editorial deep-dive into the precision mathematics of a digital kitchen scale.
        </div>
      </div>
    </section>
  );
}
