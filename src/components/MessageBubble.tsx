import React from 'react';
import { cn } from '@/lib/utils';

interface MessageBubbleProps {
  role: 'user' | 'model';
  content: string;
  reasoning?: string;
  className?: string;
}

export const MessageBubble = ({ role, content, reasoning, className }: MessageBubbleProps) => {
  const isUser = role === 'user';
  const [showReasoning, setShowReasoning] = React.useState(false);

  return (
    <div
      className={cn(
        "flex w-full mb-4 flex-col",
        isUser ? "items-end" : "items-start",
        className
      )}
    >
      {!isUser && reasoning && (
        <div className="mb-2 max-w-[80%]">
          <button 
            onClick={() => setShowReasoning(!showReasoning)}
            className="text-[10px] uppercase tracking-wider text-gray-400 hover:text-blue-500 transition-colors flex items-center gap-1 font-semibold"
          >
            {showReasoning ? 'Hide Thought Process' : 'View Thought Process'}
          </button>
          {showReasoning && (
            <div className="mt-2 p-3 bg-gray-100/50 border border-gray-200 rounded-xl text-xs text-gray-500 font-mono whitespace-pre-wrap animate-in fade-in slide-in-from-top-1 duration-300">
              {reasoning}
            </div>
          )}
        </div>
      )}
      <div
        className={cn(
          "max-w-[80%] px-4 py-2 rounded-2xl text-sm md:text-base shadow-sm",
          isUser
            ? "bg-blue-600 text-white rounded-tr-none"
            : "bg-white border border-gray-100 text-gray-800 rounded-tl-none"
        )}
      >
        <div className="whitespace-pre-wrap">{content}</div>
      </div>
    </div>
  );
};
