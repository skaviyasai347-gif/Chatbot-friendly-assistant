
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Simple markdown-ish parser for basic formatting (bold, code blocks, lists)
  // In a real production app, use 'react-markdown'
  
  const parseContent = (text: string) => {
    // Basic code block detection
    const segments = text.split(/(```[\s\S]*?```)/g);
    
    return segments.map((segment, index) => {
      if (segment.startsWith('```')) {
        const match = segment.match(/```(\w+)?\n([\s\S]*?)```/);
        const language = match?.[1] || 'code';
        const code = match?.[2] || segment.replace(/```/g, '');
        
        return (
          <div key={index} className="my-4 rounded-lg overflow-hidden border border-gray-200">
            <div className="bg-gray-800 text-gray-400 text-xs px-4 py-1 flex justify-between items-center">
              <span className="uppercase font-semibold tracking-wider">{language}</span>
              <button 
                onClick={() => navigator.clipboard.writeText(code)}
                className="hover:text-white transition-colors"
              >
                Copy
              </button>
            </div>
            <pre className="bg-gray-900 p-4 overflow-x-auto">
              <code className="text-sm code-font text-indigo-300">
                {code}
              </code>
            </pre>
          </div>
        );
      }
      
      // Basic inline formatting
      let processed = segment;
      
      // Lists
      processed = processed.split('\n').map((line, i) => {
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          return <li key={i} className="ml-6 list-disc mb-1">{line.trim().substring(2)}</li>;
        }
        if (/^\d+\. /.test(line.trim())) {
          return <li key={i} className="ml-6 list-decimal mb-1">{line.trim().replace(/^\d+\. /, '')}</li>;
        }
        return <p key={i} className="mb-2 last:mb-0 min-h-[1rem] whitespace-pre-wrap">{line}</p>;
      }) as any;

      return <div key={index}>{processed}</div>;
    });
  };

  return (
    <div className="prose prose-sm max-w-none text-gray-800 leading-relaxed">
      {parseContent(content)}
    </div>
  );
};

export default MarkdownRenderer;
