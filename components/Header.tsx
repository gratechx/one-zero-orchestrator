
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="p-4 text-center border-b border-cyber-primary/20">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyber-primary tracking-widest uppercase" style={{ textShadow: '0 0 10px #08f7fe' }}>
        ONE ZERO
      </h1>
      <p className="text-sm text-cyber-text/80 mt-1 tracking-wider">Enterprise AI Orchestrator</p>
    </header>
  );
};
