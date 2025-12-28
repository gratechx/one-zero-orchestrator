
import React, { useEffect, useRef } from 'react';
import { MERMAID_DIAGRAM } from '../constants';
import { Card } from './Card';

// Declare mermaid on the window object
declare global {
  interface Window {
    mermaid?: any;
  }
}

const DiagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
    </svg>
);


export const ArchitectureDiagram: React.FC = () => {
  const mermaidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.mermaid && mermaidRef.current) {
      window.mermaid.initialize({
        startOnLoad: true,
        theme: 'dark',
        flowchart: {
            useMaxWidth: true,
        },
        securityLevel: 'loose',
      });
      // Ensure the content is set before rendering
      mermaidRef.current.innerHTML = MERMAID_DIAGRAM;
      window.mermaid.run({
        nodes: [mermaidRef.current]
      });
    }
  }, []);

  return (
    <Card title="System Architecture" icon={<DiagramIcon />}>
      <div className="p-4 bg-black/30 rounded-md overflow-x-auto">
         <div ref={mermaidRef} className="mermaid w-full text-cyber-text">
            {MERMAID_DIAGRAM}
        </div>
      </div>
    </Card>
  );
};
