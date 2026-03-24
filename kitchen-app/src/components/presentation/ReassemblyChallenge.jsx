import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function ReassemblyChallenge() {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="h-[80vh] w-full flex items-center justify-center bg-white text-black text-center px-4 relative overflow-hidden">
        {/* Decorative background grid element */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(black 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-2xl relative z-10">
          <h2 className="text-sm font-sans tracking-[0.3em] font-medium text-gray-400 uppercase mb-8">04 // The Reassembly Challenge</h2>
          <h3 className="text-6xl md:text-7xl font-serif tracking-tighter mb-12 leading-[0.9]">THE MISSING PIECES</h3>
          <p className="font-sans font-light text-gray-500 text-lg mb-16 max-w-lg mx-auto leading-relaxed">
            During the peer review and reassembly process, specific components were strategically omitted by another team to challenge system continuity and structural integrity.
          </p>
          <button 
            onClick={() => setModalOpen(true)}
            className="border-2 border-black px-12 py-5 uppercase tracking-widest text-sm font-semibold hover:bg-black hover:text-white transition-colors duration-500"
          >
            Reveal Missing Components
          </button>
        </div>
      </section>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xl p-4"
          >
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-black text-white w-full max-w-2xl p-16 relative border border-white/20 shadow-2xl"
            >
              <button 
                onClick={() => setModalOpen(false)}
                className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={32} strokeWidth={1} />
              </button>
              
              <h4 className="text-4xl font-serif mb-12 tracking-tight">Identified Omissions</h4>
              <ul className="space-y-8 font-sans font-light text-lg">
                <li className="flex items-start gap-6 border-b border-white/10 pb-8">
                  <span className="text-gray-500 font-mono text-xl">01</span>
                  <div className="flex flex-col gap-2">
                    <span className="text-2xl font-serif tracking-tight">Primary Leaf Spring (1x)</span>
                    <span className="text-gray-400 text-sm leading-relaxed max-w-md">Critical for tactile button actuation and rebound. Without it, the interface cannot register user inputs predictably.</span>
                  </div>
                </li>
                <li className="flex items-start gap-6 border-white/10 pb-2">
                  <span className="text-gray-500 font-mono text-xl">02</span>
                  <div className="flex flex-col gap-2">
                    <span className="text-2xl font-serif tracking-tight">M2 Cross-Pan Screws (2x)</span>
                    <span className="text-gray-400 text-sm leading-relaxed max-w-md">Required for securing the PCB firmly to the ABS base constraints. Their absence destabilizes the processing unit.</span>
                  </div>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
