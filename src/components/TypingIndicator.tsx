import React from 'react';
import { cn } from '@/lib/utils';

interface TypingIndicatorProps {
  isTyping: boolean;
  className?: string;
}

export const TypingIndicator = ({ isTyping, className }: TypingIndicatorProps) => {
  if (!isTyping) return null;

  return (
    <div className={cn("flex items-center space-x-1 p-3 bg-gray-100 rounded-lg w-fit", className)}>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
    </div>
  );
};
