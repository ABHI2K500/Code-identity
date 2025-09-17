
import React from 'react';

interface CodeBlockProps {
  snippet: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ snippet }) => {
  return (
    <div className="bg-slate-900 rounded-lg p-4 my-6 shadow-inner overflow-x-auto">
      <pre className="text-sm sm:text-base">
        <code className="font-mono text-slate-300 whitespace-pre-wrap">
          {snippet}
        </code>
      </pre>
    </div>
  );
};
