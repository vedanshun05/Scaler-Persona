"use client";

import React, { useState, useEffect, useRef } from 'react';
import { PERSONAS, PersonaType } from '@/lib/personas';
import { MessageBubble } from './MessageBubble';
import { SuggestionChips } from './SuggestionChips';
import { TypingIndicator } from './TypingIndicator';
import { PersonaSwitcher } from './PersonaSwitcher';
import { Send, RotateCcw, User, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
  reasoning?: string;
}

export default function ChatInterface() {
  const [activePersona, setActivePersona] = useState<PersonaType>('anshuman');
  const [messagesByPersona, setMessagesByPersona] = useState<Record<string, ChatMessage[]>>({
    anshuman: [],
    abhimanyu: [],
    kshitij: []
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentPersona = PERSONAS[activePersona];
  const messages = messagesByPersona[activePersona] || [];

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('scaler_chat_sessions');
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMessagesByPersona(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load chat sessions', e);
      }
    }
  }, []);

  // Save to localStorage when messages change
  useEffect(() => {
    localStorage.setItem('scaler_chat_sessions', JSON.stringify(messagesByPersona));
  }, [messagesByPersona]);



  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messagesByPersona, isTyping, activePersona]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newUserMessage: ChatMessage = {
      role: 'user',
      parts: [{ text }]
    };

    // Update current persona's messages
    setMessagesByPersona(prev => ({
      ...prev,
      [activePersona]: [...(prev[activePersona] || []), newUserMessage]
    }));

    setInput('');
    setIsTyping(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personaId: activePersona,
          history: [...messages, newUserMessage]
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch response');
      }

      const botMessage: ChatMessage = {
        role: 'model',
        parts: [{ text: data.text }],
        reasoning: data.reasoning
      };

      setMessagesByPersona(prev => ({
        ...prev,
        [activePersona]: [...(prev[activePersona] || []), botMessage]
      }));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const resetChat = () => {
    setMessagesByPersona(prev => ({
      ...prev,
      [activePersona]: []
    }));
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white border-b px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
            S
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">{currentPersona.name}</h1>
            <p className="text-xs text-gray-500 mt-1">{currentPersona.role}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={resetChat}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
            title="Reset Conversation"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto px-4 py-6 md:px-0" ref={scrollRef}>
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6 mt-20">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <Bot size={40} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Chat with {currentPersona.name}</h2>
                <p className="text-gray-500 mt-2 max-w-md">
                  {currentPersona.description} Ask anything about tech, careers, or the future of engineering.
                </p>
              </div>
              <SuggestionChips 
                suggestions={currentPersona.suggestionChips} 
                onSelect={handleSuggestionClick} 
              />
            </div>
          ) : (
            <>
              {messages.map((msg, idx) => (
                <MessageBubble 
                  key={idx} 
                  role={msg.role} 
                  content={msg.parts[0].text} 
                  reasoning={msg.reasoning}
                />
              ))}
              {isTyping && <TypingIndicator isTyping={true} className="ml-2" />}
              {error && (
                <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm text-center my-4 border border-red-100">
                  {error}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Input Area */}
      <footer className="bg-white border-t p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <PersonaSwitcher 
            activePersona={activePersona} 
            onPersonaChange={(p) => {
              setActivePersona(p);
              setError(null);
            }} 
          />
          
          <form onSubmit={handleSubmit} className="relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Message ${currentPersona.name}...`}
              className="w-full pl-4 pr-12 py-3 bg-gray-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none text-sm md:text-base"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors shadow-md"
            >
              <Send size={20} />
            </button>
          </form>
          <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">
            Powered by Gemini AI • Scaler Personas
          </p>
        </div>
      </footer>
    </div>
  );
}
