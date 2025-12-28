
import React from 'react';
import { SQL_SCHEMA } from '../constants';

export const DatabaseSchema: React.FC = () => {
  return (
    <div className="bg-black/50 p-4 rounded-md h-96 overflow-auto">
        <pre className="text-sm">
            <code className="language-sql font-mono text-cyber-text/90">
                {SQL_SCHEMA}
            </code>
        </pre>
    </div>
  );
};
