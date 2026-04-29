import React from 'react';
import { cn } from '@/lib/utils';
import { PERSONAS, PersonaType } from '@/lib/personas';

interface PersonaSwitcherProps {
  activePersona: PersonaType;
  onPersonaChange: (persona: PersonaType) => void;
  className?: string;
}

export const PersonaSwitcher = ({ activePersona, onPersonaChange, className }: PersonaSwitcherProps) => {
  return (
    <div className={cn("flex p-1 bg-gray-100 rounded-xl w-full md:w-auto", className)}>
      {(Object.keys(PERSONAS) as PersonaType[]).map((id) => {
        const persona = PERSONAS[id];
        const isActive = activePersona === id;

        return (
          <button
            key={id}
            onClick={() => onPersonaChange(id)}
            className={cn(
              "flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              isActive 
                ? "bg-white text-blue-600 shadow-sm" 
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-200"
            )}
          >
            {persona.name}
          </button>
        );
      })}
    </div>
  );
};
