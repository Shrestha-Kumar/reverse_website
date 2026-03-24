import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const timelineSteps = [
  { id: '01', title: 'Initial State', desc: 'The pristine scale before disassembly.' },
  { id: '02', title: 'Removing the Chassis', desc: 'Separating the glass top from the ABS base.' },
  { id: '03', title: 'Main PCB Exposed', desc: 'Unveiling the processing heart of the device.' },
  { id: '04', title: 'Load Cell Extraction', desc: 'The aluminum block and strain gauges.' },
  { id: '05', title: 'Component Level', desc: 'Complete teardown into fundamental parts.' },
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const scrollWidth = scrollRef.current.scrollWidth;
      const amountToScroll = scrollWidth - window.innerWidth;

      gsap.to(scrollRef.current, {
        x: -amountToScroll,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${amountToScroll}`,
          pin: true,
          scrub: 1,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="h-screen w-full bg-[#050505] text-white overflow-hidden relative border-b border-white/10">
      <div className="absolute top-16 left-16 z-10 w-[80vw]">
        <h2 className="text-sm font-sans tracking-[0.3em] font-light text-gray-500 uppercase mb-2">03 // Teardown Timeline</h2>
        <h3 className="text-6xl font-serif tracking-tighter text-white z-20 mix-blend-difference">DISASSEMBLY LOG</h3>
      </div>
      
      <div ref={scrollRef} className="h-full flex items-center pt-32 px-16 gap-32 whitespace-nowrap will-change-transform pt-40">
        {timelineSteps.map((step, index) => (
          <div key={index} className="inline-flex flex-col min-w-[500px] h-[60vh] shrink-0 items-start">
            <div className="w-full h-[400px] bg-[#111] border border-white/10 flex items-center justify-center p-4 shadow-2xl relative mb-8">
              {/* Polaroid Photo Placeholder */}
              <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center text-gray-700 font-sans tracking-widest text-sm uppercase">
                IMAGE PLACEHOLDER // {step.id}
              </div>
            </div>
            <h4 className="text-3xl font-serif mb-2">{step.title}</h4>
            <p className="text-gray-400 font-sans text-sm tracking-wide font-light whitespace-normal w-full leading-relaxed block max-w-sm">
              {step.desc}
            </p>
          </div>
        ))}
        {/* Extra space at end to ensure scrolling finishes smoothly */}
        <div className="min-w-[500px]" />
      </div>
    </section>
  );
}
