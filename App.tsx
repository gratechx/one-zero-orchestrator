
import React from 'react';
import { Header } from './components/Header';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { SmartRouterDemo } from './components/SmartRouterDemo';
import { ShadowExecutorDemo } from './components/ShadowExecutorDemo';
import { DataAndTerminal } from './components/DataAndTerminal';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cyber-bg bg-grid-gray-700/[0.2] relative">
       <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-cyber-bg [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SmartRouterDemo />
          <ShadowExecutorDemo />
          <div className="lg:col-span-2">
            <ArchitectureDiagram />
          </div>
          <div className="lg:col-span-2">
            <DataAndTerminal />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>ONE ZERO [Enterprise AI Orchestrator] v2.0 - Architectural Blueprint Visualizer</p>
      </footer>
    </div>
  );
};

export default App;
