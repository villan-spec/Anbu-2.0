
import React from 'react';
import { Message, Role, MessageStatus } from '../types';
import { LoadingSpinner, SpeakerOnIcon } from './icons';

interface ChatBubbleProps {
  message: Message;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  const isError = message.role === Role.ERROR;

  const isLoading = message.status === MessageStatus.LOADING;
  const isSpeaking = message.status === MessageStatus.SPEAKING;

  const bubbleClasses = isUser
    ? 'bg-cyan-600 text-white self-end shadow-lg shadow-cyan-900/50'
    : isError
    ? 'bg-red-900/60 border border-red-500 text-red-300 self-start'
    : 'bg-gray-700 text-gray-200 self-start shadow-lg shadow-black/30';
  
  const bubbleAlignment = isUser ? 'items-end' : 'items-start';

  return (
    <div className={`w-full flex flex-col ${bubbleAlignment}`}>
        <div className={`max-w-md md:max-w-lg lg:max-w-2xl px-4 py-3 rounded-2xl ${bubbleClasses}`}>
        {isLoading ? (
            <div className="flex items-center space-x-2">
                <LoadingSpinner />
                <span className="text-sm text-gray-400">சிந்திக்கிறேன்...</span>
            </div>
        ) : isSpeaking ? (
            <div className="flex items-center space-x-2">
                <SpeakerOnIcon className="w-5 h-5 animate-pulse text-cyan-300" />
                <span className="text-sm text-gray-400">பேசுகிறேன்...</span>
            </div>
        ) : (
            <p className="whitespace-pre-wrap">{message.content}</p>
        )}
        </div>
    </div>
  );
};