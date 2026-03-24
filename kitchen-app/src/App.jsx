import React, { useState } from 'react';
import Navigation from './components/Navigation';
import TabPresentation from './components/TabPresentation';
import TabReport from './components/TabReport';
import TabDiagrams from './components/TabDiagrams';
import TabScamper from './components/TabScamper';

function App() {
  const [activeTab, setActiveTab] = useState('presentation');

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-20"> 
        {activeTab === 'presentation' && <TabPresentation />}
        {activeTab === 'report' && <TabReport />}
        {activeTab === 'diagrams' && <TabDiagrams />}
        {activeTab === 'scamper' && <TabScamper />}
      </main>
    </div>
  );
}

export default App;
