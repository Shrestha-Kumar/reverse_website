import React, { useCallback } from 'react';
import ReactFlow, { Background, Controls, applyNodeChanges, applyEdgeChanges, MarkerType } from 'reactflow';
import 'reactflow/dist/style.css';

const initialNodes = [
  { id: '1', position: { x: 250, y: 50 }, data: { label: 'Applied Mass (User)' }, style: { backgroundColor: '#111', color: '#fff', border: '1px solid #333', borderRadius: '0', padding: '16px', fontFamily: 'serif', width: 200, textAlign: 'center' } },
  { id: '2', position: { x: 250, y: 200 }, data: { label: 'Aluminum Load Cell \n (Strain Gauges)' }, style: { backgroundColor: '#fff', color: '#000', border: '1px solid #000', borderRadius: '0', padding: '16px', fontFamily: 'sans-serif', fontSize: '12px', width: 200, textAlign: 'center' } },
  { id: '3', position: { x: 250, y: 350 }, data: { label: 'Main PCB Assembly \n (MCU / ADC)' }, style: { backgroundColor: '#fff', color: '#000', border: '1px solid #000', borderRadius: '0', padding: '16px', fontFamily: 'sans-serif', fontSize: '12px', width: 200, textAlign: 'center' } },
  { id: '4', position: { x: 50, y: 500 }, data: { label: 'Capacitive Touch' }, style: { backgroundColor: '#eee', color: '#000', border: '1px solid #999', borderRadius: '0', padding: '16px', fontFamily: 'sans-serif', fontSize: '10px', width: 140, textAlign: 'center' } },
  { id: '5', position: { x: 450, y: 500 }, data: { label: 'LCD Panel' }, style: { backgroundColor: '#111', color: '#fff', border: '1px solid #333', borderRadius: '0', padding: '16px', fontFamily: 'serif', width: 140, textAlign: 'center' } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#666', strokeWidth: 2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#666' } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#000', strokeWidth: 2 } },
  { id: 'e4-3', source: '4', target: '3', animated: true, style: { stroke: '#999', strokeDasharray: '5 5' } },
  { id: 'e3-5', source: '3', target: '5', animated: true, style: { stroke: '#000', strokeWidth: 2 } },
];

export default function TabDiagrams() {
  const [nodes, setNodes] = React.useState(initialNodes);
  const [edges, setEdges] = React.useState(initialEdges);

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
  const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);

  return (
    <section className="h-[calc(100vh-80px)] w-full bg-[#fcfcfc] flex flex-col pt-12 border-b border-black/10">
      <div className="px-16 mb-8 flex-shrink-0">
        <h2 className="text-sm font-sans tracking-[0.3em] font-light text-gray-400 uppercase mb-2">System Diagrams</h2>
        <h3 className="text-5xl font-serif text-black tracking-tighter">SIGNAL FLOW ARCHITECTURE</h3>
      </div>
      <div className="flex-grow w-full border-t border-black/10 h-full min-h-[500px]">
        <ReactFlow 
          nodes={nodes} 
          edges={edges} 
          onNodesChange={onNodesChange} 
          onEdgesChange={onEdgesChange}
          fitView
          className="bg-[#fafafa]"
        >
          <Background color="#ccc" gap={24} size={1} />
          <Controls className="!bg-white !border-black/20 !text-black fill-black" />
        </ReactFlow>
      </div>
    </section>
  );
}
