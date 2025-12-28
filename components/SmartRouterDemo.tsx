
import React, { useState, useEffect } from 'react';
import { Card } from './Card';

type Agent = 'Architect' | 'Engineer' | 'Analyst' | 'Undecided';

const SmartRouterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
);


export const SmartRouterDemo: React.FC = () => {
  const [prompt, setPrompt] = useState('Write a terraform script to deploy a vpc');
  const [selectedAgent, setSelectedAgent] = useState<Agent>('Undecided');

  useEffect(() => {
    const lowerCasePrompt = prompt.toLowerCase();
    if (!lowerCasePrompt) {
        setSelectedAgent('Undecided');
        return;
    }
    if (/\b(script|code|debug|fix|write a function|implement|terraform|docker)\b/.test(lowerCasePrompt)) {
      setSelectedAgent('Engineer');
    } else if (/\b(plan|architect|design|system|flowchart|high-level)\b/.test(lowerCasePrompt)) {
      setSelectedAgent('Architect');
    } else if (/\b(analyze|logs|process|find error|data|file)\b/.test(lowerCasePrompt)) {
      setSelectedAgent('Analyst');
    } else {
      setSelectedAgent('Architect'); // Default to Architect for general queries
    }
  }, [prompt]);

  const getAgentInfo = (agent: Agent) => {
    switch(agent) {
      case 'Architect': return { model: 'GPT-4o', task: 'High-level planning and reasoning.', color: 'text-indigo-400' };
      case 'Engineer': return { model: 'DeepSeek Coder V2', task: 'Code generation and debugging.', color: 'text-pink-400' };
      case 'Analyst': return { model: 'Gemini 1.5 Pro', task: 'Massive context log analysis.', color: 'text-amber-400' };
      default: return { model: 'N/A', task: 'Enter a prompt to route to an agent.', color: 'text-gray-500' };
    }
  };
  
  const agentInfo = getAgentInfo(selectedAgent);

  return (
    <Card title="SmartRouter Simulation" icon={<SmartRouterIcon/>}>
      <p className="text-sm text-cyber-text/70 mb-4">Enter a prompt to see which AI Agent is selected for the task. This is a frontend simulation of the backend routing logic.</p>
      <div className="flex flex-col space-y-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., 'Debug my python script' or 'Design a scalable microservice architecture'"
          className="w-full p-2 bg-black/50 border border-cyber-primary/30 rounded-md focus:ring-2 focus:ring-cyber-primary focus:outline-none transition-all duration-300 font-mono text-sm h-24 resize-none"
        />
        <div className="p-4 bg-black/30 rounded-md border border-gray-700">
            <h3 className="text-lg font-semibold">Routing Decision:</h3>
            <p className="mt-2">Selected Agent: <span className={`font-bold ${agentInfo.color}`}>{selectedAgent}</span></p>
            <p className="text-sm">Model: <span className="font-mono text-cyber-text/80">{agentInfo.model}</span></p>
            <p className="text-sm">Task Profile: <span className="text-cyber-text/80">{agentInfo.task}</span></p>
        </div>
      </div>
    </Card>
  );
};
