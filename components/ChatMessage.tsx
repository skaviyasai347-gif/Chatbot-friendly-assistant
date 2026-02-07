
import React from 'react';
import { Message, Role } from '../types';
import MarkdownRenderer from './MarkdownRenderer';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === Role.MODEL;

  return (
    <div className={`flex w-full mb-6 ${isModel ? 'justify-start' : 'justify-end animate-in fade-in slide-in-from-bottom-2 duration-300'}`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] ${isModel ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center text-white font-bold shadow-sm ${
          isModel ? 'bg-indigo-600 mr-3' : 'bg-emerald-600 ml-3'
        }`}>
          {isModel ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-7.535 4.01a1 1 0 011.415 0 2.5 2.5 0 003.24 0 1 1 0 111.415 1.414 4.5 4.5 0 01-6.07 0 1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          )}
        </div>
        
        <div className={`relative px-5 py-3 rounded-2xl shadow-sm border ${
          isModel 
            ? 'bg-white border-gray-100 text-gray-800 rounded-tl-none' 
            : 'bg-indigo-50 border-indigo-100 text-gray-800 rounded-tr-none'
        }`}>
          <MarkdownRenderer content={message.content} />
          <div className={`text-[10px] mt-2 opacity-40 uppercase tracking-tighter ${isModel ? 'text-left' : 'text-right'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
