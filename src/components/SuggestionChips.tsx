import React from 'react';
import { cn } from '@/lib/utils';

interface SuggestionChipsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  className?: string;
}

export const SuggestionChips = ({ suggestions, onSelect, className }: SuggestionChipsProps) => {
  return (
    <div className={cn("flex flex-wrap gap-2 mb-4", className)}>
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelect(suggestion)}
          className="px-3 py-1.5 bg-white border border-blue-200 text-blue-600 rounded-full text-xs font-medium hover:bg-blue-50 transition-colors shadow-sm"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
};
