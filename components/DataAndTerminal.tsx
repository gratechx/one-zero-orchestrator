
import React, { useState } from 'react';
import { Card } from './Card';
import { DatabaseSchema } from './DatabaseSchema';
import { WebTerminal } from './WebTerminal';

type Tab = 'schema' | 'terminal';

const DataIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5A3.375 3.375 0 0 0 6.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.251 2.251 0 0 0-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6v-.75c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5" />
    </svg>
);

export const DataAndTerminal: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('schema');

    const renderContent = () => {
        switch (activeTab) {
            case 'schema':
                return <DatabaseSchema />;
            case 'terminal':
                return <WebTerminal />;
            default:
                return null;
        }
    };

    const getTabClass = (tab: Tab) => {
        return activeTab === tab
            ? 'border-cyber-primary text-cyber-primary'
            : 'border-transparent text-cyber-text/60 hover:text-cyber-primary';
    }

    return (
        <Card title="Data & Access" icon={<DataIcon />}>
            <div className="border-b border-cyber-primary/20">
                <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                    <button onClick={() => setActiveTab('schema')} className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-colors ${getTabClass('schema')}`}>
                        Database Schema
                    </button>
                    <button onClick={() => setActiveTab('terminal')} className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-colors ${getTabClass('terminal')}`}>
                        Web Terminal
                    </button>
                </nav>
            </div>
            <div className="mt-4">
                {renderContent()}
            </div>
        </Card>
    );
};
