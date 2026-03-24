import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown } from 'lucide-react';

const teardownData = {
  name: 'CPENSUS X-28 Scale',
  children: [
    {
      name: 'Measurement Sub-system',
      children: [
        { name: 'Aluminum Load Cell', children: [{ name: 'Strain Gauge Top Left' }, { name: 'Strain Gauge Top Right' }, { name: 'Strain Gauge Bottom Left' }, { name: 'Strain Gauge Bottom Right' }] },
      ]
    },
    {
      name: 'Processing & Display Sub-system',
      children: [
        { name: 'Main PCB Assembly', children: [{ name: 'Microcontroller Unit (MCU)' }, { name: 'EEPROM' }, { name: 'Capacitive Touch Controller' }] },
        { name: 'LCD Display Unit', children: [{ name: 'LED Backlight Strip' }, { name: 'Polarizer Film' }] }
      ]
    },
    {
      name: 'Power & Chassis Sub-system',
      children: [
        { name: 'Battery Compartment', children: [{ name: '3V CR2032 Cell' }, { name: 'Contact Springs' }] },
        { name: 'Tempered Glass Top' },
        { name: 'ABS Plastic Base' }
      ]
    }
  ]
};

const TreeNode = ({ node, level = 0 }) => {
  const [isOpen, setIsOpen] = useState(level < 1);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="flex flex-col">
      <div 
        className={`flex items-center gap-4 py-4 cursor-pointer border-b border-white/10 ${level === 0 ? 'text-4xl font-serif' : level === 1 ? 'text-2xl font-sans font-light text-gray-200' : 'text-lg text-gray-400 font-sans'}`}
        onClick={() => hasChildren && setIsOpen(!isOpen)}
        style={{ paddingLeft: `${level * 2}rem` }}
      >
        {hasChildren && (
          <span className="text-gray-500">
            {isOpen ? <ChevronDown size={24} /> : <ChevronRight size={24} />}
          </span>
        )}
        {!hasChildren && <span className="w-6" />}
        <span>{node.name}</span>
      </div>
      
      <AnimatePresence>
        {isOpen && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {node.children.map((child, idx) => (
              <TreeNode key={idx} node={child} level={level + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function HierarchyTree() {
  return (
    <section className="min-h-screen py-32 px-16 bg-black text-white border-b border-white/10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-sm font-sans tracking-[0.3em] font-light text-gray-500 uppercase mb-4">02 // Rekoff's Breakdown</h2>
        <h3 className="text-6xl font-serif tracking-tighter mb-16">SYSTEM ARCHITECTURE</h3>
        <div className="border-t border-white/20">
          <TreeNode node={teardownData} />
        </div>
      </div>
    </section>
  );
}
