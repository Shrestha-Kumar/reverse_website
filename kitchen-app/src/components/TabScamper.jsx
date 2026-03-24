import React from 'react';
import { motion } from 'framer-motion';

const scamperItems = [
  { id: 'S', title: 'Substitute', desc: 'Replace the ABS plastic chassis with a recycled, biodegradable composite for eco-friendly compliance.' },
  { id: 'C', title: 'Combine', desc: 'Integrate a Bluetooth LE module directly onto the MCU to connect with dietary tracking mobile apps.' },
  { id: 'A', title: 'Adapt', desc: 'Add water-resistant silicone seals to the chassis rim to allow scale use in messy environments or under running water.' },
  { id: 'M', title: 'Modify', desc: 'Magnify the LCD display segment size and add an ultra-high contrast e-ink display for superior readability.' },
  { id: 'P', title: 'Put to another use', desc: 'Utilize the high-precision load cell as a coffee-brewing flow-rate monitor.' },
  { id: 'E', title: 'Eliminate', desc: 'Remove the physical unit conversion button and replace it with a long-press instruction on the main Tare button.' },
  { id: 'R', title: 'Reverse', desc: 'Invert the power source strategy by replacing disposable CR2032s with a super-capacitor charged via USB-C.' },
];

export default function TabScamper() {
  return (
    <section className="min-h-screen bg-black text-white p-16 border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm font-sans tracking-[0.3em] font-light text-gray-500 uppercase mb-4">Innovation Methodology</h2>
        <h3 className="text-6xl font-serif tracking-tighter mb-16 uppercase">SCAMPER Ideation</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scamperItems.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10, backgroundColor: "#0a0a0a" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`border border-white/20 p-10 flex flex-col bg-black overflow-hidden relative group cursor-pointer ${idx === 6 ? 'md:col-span-2 lg:col-span-3 lg:w-1/3 lg:mx-auto' : ''}`}
            >
              <div className="absolute top-4 right-4 text-[120px] font-serif text-white/5 font-bold mix-blend-screen leading-none group-hover:scale-110 transition-transform duration-500 z-0 select-none">
                {item.id}
              </div>
              <h4 className="text-3xl font-serif mb-6 z-10 border-b border-white/10 pb-4 inline-block">{item.title}</h4>
              <p className="font-sans font-light text-gray-400 leading-relaxed text-sm tracking-wide z-10">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
