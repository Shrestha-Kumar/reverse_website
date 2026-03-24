import React from 'react';
import Hero from './presentation/Hero';
import CorePrinciple from './presentation/CorePrinciple';
import HierarchyTree from './presentation/HierarchyTree';
import Timeline from './presentation/Timeline';
import ReassemblyChallenge from './presentation/ReassemblyChallenge';

export default function TabPresentation() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <CorePrinciple />
      <HierarchyTree />
      <Timeline />
      <ReassemblyChallenge />
    </div>
  );
}
