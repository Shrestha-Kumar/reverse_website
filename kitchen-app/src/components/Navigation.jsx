import React from 'react';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'presentation', label: 'Presentation' },
  { id: 'report', label: 'Full Report' },
  { id: 'diagrams', label: 'System Diagrams' },
  { id: 'scamper', label: 'SCAMPER Innovation' }
];

export default function Navigation({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-screen-2xl mx-auto px-8 h-20 flex items-center justify-between">
        <div className="text-2xl font-serif tracking-widest text-white">
          CPENSUS<span className="text-gray-500 font-sans ml-3 text-sm">X-28</span>
        </div>
        <div className="flex gap-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-2 py-3 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                activeTab === tab.id ? 'text-white' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-white"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
