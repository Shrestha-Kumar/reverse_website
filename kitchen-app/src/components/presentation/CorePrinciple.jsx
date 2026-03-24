import React from 'react';

export default function CorePrinciple() {
  return (
    <section className="min-h-screen w-full flex border-b border-black/10 bg-white text-black">
      <div className="w-1/2 p-24 flex flex-col justify-center border-r border-black/10 relative">
        <div className="absolute top-12 left-12 text-xs font-sans tracking-[0.3em] text-gray-400 uppercase">
          01 // The Physics
        </div>
        <h2 className="text-7xl mb-12 tracking-tighter leading-[0.9]">
          THE PHYSICS <br /><i className="text-gray-400 font-light">OF MEASUREMENT</i>
        </h2>
        <div className="text-xl font-sans font-light leading-relaxed max-w-xl text-gray-600 space-y-8">
          <p>
            The CPENSUS X-28 operates fundamentally on the principle of the Wheatstone bridge, 
            a classic electrical circuit used to measure an unknown electrical resistance by balancing two legs of a bridge circuit.
          </p>
          <p>
            When an applied mass bends the aluminum load cell, four precision strain gauges flex, altering their resistance. 
            This micro-variation is calculated through the bridge to output a highly accurate digital weight reading.
          </p>
        </div>
      </div>
      <div className="w-1/2 flex items-center justify-center p-24 bg-[#fafafa]">
        {/* Minimalist SVG representing Wheatstone Bridge */}
        <svg viewBox="0 0 400 400" className="w-full max-w-lg stroke-current stroke-[2] fill-none text-black" xmlns="http://www.w3.org/2000/svg">
          {/* Diamond shape */}
          <path d="M200 50 L350 200 L200 350 L50 200 Z" />
          
          {/* Resistor zig-zag markers */}
          <path d="M125 110 l5 -10 l10 20 l10 -20 l10 20 l5 -10" className="stroke-current" />
          <path d="M275 110 l5 -10 l10 20 l10 -20 l10 20 l5 -10" className="stroke-current" />
          <path d="M125 260 l5 -10 l10 20 l10 -20 l10 20 l5 -10" className="stroke-current" />
          <path d="M275 260 l5 -10 l10 20 l10 -20 l10 20 l5 -10" className="stroke-current" />

          {/* Galvanometer across center horizontally */}
          <line x1="50" y1="200" x2="350" y2="200" />
          <circle cx="200" cy="200" r="28" className="fill-[#fafafa] border-none" />
          <circle cx="200" cy="200" r="28" className="stroke-current" />
          <text x="200" y="208" className="fill-current stroke-none font-sans text-2xl font-light" textAnchor="middle">G</text>
          
          {/* Power supply vertical line abstract */}
          <line x1="200" y1="50" x2="200" y2="0" />
          <line x1="200" y1="350" x2="200" y2="400" />
        </svg>
      </div>
    </section>
  );
}
