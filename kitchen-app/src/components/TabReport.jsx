import React from 'react';

export default function TabReport() {
  return (
    <section className="min-h-screen bg-[#fafafa] text-black border-b border-black/10 flex justify-center py-20 px-8">
      <div className="w-full max-w-7xl flex gap-16 relative">
        <aside className="w-64 shrink-0 hidden lg:block border-r border-black/10 pr-8">
          <div className="sticky top-32 flex flex-col gap-6">
            <h4 className="text-sm font-sans tracking-widest uppercase font-semibold text-gray-400 mb-4">Table of Contents</h4>
            <a href="#abstract" className="text-gray-600 hover:text-black transition-colors font-sans text-sm">01. Abstract</a>
            <a href="#methodology" className="text-gray-600 hover:text-black transition-colors font-sans text-sm">02. Methodology</a>
            <a href="#analysis" className="text-gray-600 hover:text-black transition-colors font-sans text-sm">03. Component Analysis</a>
            <a href="#conclusion" className="text-gray-600 hover:text-black transition-colors font-sans text-sm">04. Conclusion</a>
          </div>
        </aside>
        
        <article className="flex-1 max-w-3xl">
          <h1 className="text-6xl font-serif tracking-tight mb-8">The Final Teardown Report</h1>
          <p className="text-gray-500 font-sans tracking-widest uppercase text-xs mb-16 border-b border-black/10 pb-8">
            Published March 2026 // Capstone Engineering Analysis
          </p>

          <div className="prose prose-lg prose-neutral font-sans font-light leading-relaxed text-gray-800">
            <h2 id="abstract" className="text-3xl font-serif text-black mb-6 mt-12">01. Abstract</h2>
            <p className="mb-6">
              The CPENSUS X-28 digital kitchen scale presents a highly optimized, low-cost precision measuring instrument. Designed for consumer kitchens, the primary constraint involves balancing measurement accuracy with manufacturing cost and extreme battery efficiency.
            </p>
            <p className="mb-12">
              Our teardown reveals an elegant reliance on a single aluminum load cell augmented by a standard HX711 24-bit analog-to-digital converter equivalent embedded within the main MCU die.
            </p>

            <h2 id="methodology" className="text-3xl font-serif text-black mb-6 mt-12">02. Methodology</h2>
            <p className="mb-6">
              The device was systematically deconstructed starting from the base chassis to preserve the integrity of the measurement suspension mechanics. All passive components were cataloged.
            </p>
            
            <h2 id="analysis" className="text-3xl font-serif text-black mb-6 mt-12">03. Component Analysis</h2>
            <p className="mb-6">
              <strong>The Load Cell:</strong> Machined aluminum with two distinct cutouts to precisely dictate the bending moment. The four strain gauges are sealed under a protective white silicone composite to resist kitchen humidity.
            </p>
            <p className="mb-12">
              <strong>The Microcontroller:</strong> A COB (Chip-on-Board) solution, covered in standard black epoxy resin ('black blob'). This indicates a highly customized, ultra-high volume production run where integrating the ADC, LCD driver, and logic onto a single ASIC die is cost-effective.
            </p>

            <h2 id="conclusion" className="text-3xl font-serif text-black mb-6 mt-12">04. Conclusion</h2>
            <p className="mb-6">
              The CPENSUS X-28 is a masterclass in extreme cost optimization. It achieves high precision through mechanical leverage rather than expensive sensor logic, relying heavily on software calibration to correct non-linearity.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
