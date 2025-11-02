
import React from 'react';
import { MicrophoneIcon, SendIcon, ClearIcon } from './icons';

interface ChatInputProps {
  inputValue: string;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSendMessage: () => void;
  isListening: boolean;
  onMicClick: () => void;
  isLoading: boolean;
  placeholder: string;
  onClearInput: () => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  inputValue,
  onInputChange,
  onSendMessage,
  isListening,
  onMicClick,
  isLoading,
  placeholder,
  onClearInput,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur-md p-4 border-t border-gray-700/50 fixed bottom-0 left-0 right-0">
      <div className="container mx-auto flex items-end space-x-2 max-w-4xl">
        <div className="flex-grow relative flex items-center">
          <textarea
            value={inputValue}
            onChange={onInputChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="w-full bg-gray-800 border border-gray-600 rounded-2xl p-3 pr-10 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 resize-none max-h-32 transition-colors"
            rows={1}
            disabled={isLoading}
          />
          {inputValue && !isLoading && (
            <button
              onClick={onClearInput}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-200 transition-colors"
              aria-label="Clear input"
            >
              <ClearIcon className="w-5 h-5" />
            </button>
          )}
        </div>
        <button
          onClick={onMicClick}
          className={`p-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 self-end flex-shrink-0 ${
            isListening 
            ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.6)] animate-pulse' 
            : 'bg-gray-700 text-cyan-300 hover:bg-gray-600 hover:text-cyan-200'
          }`}
          aria-label="Record voice input"
          disabled={isLoading}
        >
          <MicrophoneIcon className="w-6 h-6" />
        </button>
        <button
          onClick={onSendMessage}
          className="p-3 rounded-full bg-cyan-600 text-white hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors disabled:bg-gray-600 disabled:text-gray-400 self-end flex-shrink-0"
          aria-label="Send message"
          disabled={isLoading || !inputValue.trim()}
        >
          <SendIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};