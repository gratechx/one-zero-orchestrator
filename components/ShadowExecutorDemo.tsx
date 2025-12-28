
import React, { useState, useRef, useEffect } from 'react';
import { Card } from './Card';

const ShadowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);


export const ShadowExecutorDemo: React.FC = () => {
  const [command, setCommand] = useState('apt-get update -y');
  const [logs, setLogs] = useState<string[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const executeCommand = async () => {
    setIsExecuting(true);
    setLogs([]);
    const newLogs: string[] = [];

    const addLog = (message: string) => {
        newLogs.push(`[${new Date().toLocaleTimeString()}] ${message}`);
        setLogs([...newLogs]);
    }

    const wait = (ms: number) => new Promise(res => setTimeout(res, ms));

    addLog(`Initiating Shadow Execution for: \`${command}\``);
    await wait(500);
    addLog('Spinning up ephemeral Docker container...');
    await wait(1000);
    addLog('Container created. ID: sha256:d8f4b3...');
    await wait(500);
    addLog(`Executing command inside sandbox...`);
    await wait(1500);

    const isDangerous = /\b(rm -rf|mkfs|reboot)\b/.test(command);
    if(isDangerous) {
        addLog('DANGEROUS COMMAND DETECTED.');
        addLog('Execution failed. Exit Code: 1');
        addLog('Shadow execution failed. Aborting production execution.');
    } else {
        addLog('Command executed successfully. Exit Code: 0');
        await wait(500);
        addLog('Validated outcome: System state matches expectation.');
        await wait(500);
        addLog('Shadow execution successful. Approved for production.');
    }
    
    await wait(500);
    addLog('Destroying ephemeral container...');
    await wait(1000);
    addLog('Sandbox destroyed. Execution cycle complete.');

    setIsExecuting(false);
  };

  return (
    <Card title="ShadowExecutor Simulation" icon={<ShadowIcon/>}>
      <p className="text-sm text-cyber-text/70 mb-4">Enter a command to simulate its execution in a safe "shadow" environment before it runs in production.</p>
      <div className="flex flex-col space-y-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="e.g., 'ls -la /app'"
            className="flex-grow p-2 bg-black/50 border border-cyber-primary/30 rounded-md focus:ring-2 focus:ring-cyber-primary focus:outline-none transition-all duration-300 font-mono text-sm"
          />
          <button
            onClick={executeCommand}
            disabled={isExecuting}
            className="px-4 py-2 bg-cyber-primary text-cyber-bg font-bold rounded-md hover:shadow-cyber transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {isExecuting ? 'Executing...' : 'Execute'}
          </button>
        </div>
        <div 
            ref={logContainerRef}
            className="w-full h-48 p-2 bg-black/50 border border-gray-700 rounded-md font-mono text-xs text-green-400 overflow-y-auto"
        >
            {logs.map((log, index) => (
                <p key={index} className="whitespace-pre-wrap">{log}</p>
            ))}
            {isExecuting && <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mt-1"></div>}
        </div>
      </div>
    </Card>
  );
};
