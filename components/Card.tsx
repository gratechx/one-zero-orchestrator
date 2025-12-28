
import React, { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
  icon: ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, icon, className = '' }) => {
  return (
    <div className={`bg-cyber-surface/70 backdrop-blur-sm border border-cyber-primary/20 rounded-lg shadow-lg relative overflow-hidden ${className}`}>
      <div className="absolute top-0 left-0 w-full h-full bg-black/20 z-0"></div>
      <div className="relative z-10 p-5">
        <div className="flex items-center mb-4">
          <div className="text-cyber-primary text-2xl mr-3">{icon}</div>
          <h2 className="text-xl font-bold text-cyber-primary tracking-wider">{title}</h2>
        </div>
        <div>{children}</div>
      </div>
       <div className="absolute -bottom-1 -right-1 w-1/4 h-1/4 bg-cyber-primary/20 [clip-path:polygon(100%_0,_0_100%,_100%_100%)]"></div>
       <div className="absolute -top-1 -left-1 w-1/4 h-1/4 bg-cyber-primary/20 [clip-path:polygon(0_0,_100%_0,_0_100%)]"></div>
    </div>
  );
};
