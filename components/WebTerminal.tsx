
import React, { useState, KeyboardEvent, useRef, useEffect } from 'react';

export const WebTerminal: React.FC = () => {
    const [history, setHistory] = useState<string[]>(['Welcome to ONE ZERO terminal. Type "help" for commands.']);
    const [input, setInput] = useState('');
    const endOfHistoryRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        endOfHistoryRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [history]);

    const handleCommand = (command: string) => {
        const newHistory = [...history, `> ${command}`];
        const cmd = command.toLowerCase().trim();
        let output = '';

        if (cmd === 'help') {
            output = 'Available commands: help, date, whoami, clear, status';
        } else if (cmd === 'date') {
            output = new Date().toString();
        } else if (cmd === 'whoami') {
            output = 'user: ai_orchestrator';
        } else if (cmd === 'clear') {
            setHistory([]);
            return;
        } else if (cmd === 'status') {
            output = 'System status: All agents operational.';
        } else if (cmd.trim() === '') {
             setHistory(newHistory);
             return;
        }
        else {
            output = `command not found: ${command}`;
        }
        setHistory([...newHistory, output]);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
        }
    };

    return (
        <div className="bg-black/80 font-mono text-sm text-green-400 p-4 rounded-md h-96 overflow-y-auto flex flex-col">
            <div className="flex-grow">
                {history.map((line, index) => (
                    <p key={index} className="whitespace-pre-wrap">{line}</p>
                ))}
                <div ref={endOfHistoryRef} />
            </div>
            <div className="flex items-center">
                <span className="text-cyber-primary mr-2">&gt;</span>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent border-none text-green-400 w-full focus:outline-none focus:ring-0"
                    autoFocus
                />
            </div>
        </div>
    );
};
