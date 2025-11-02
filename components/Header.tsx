
import React, { forwardRef } from 'react';
import { Tone, Language, InteractionModel } from '../types';
import { ToneSelector } from './ToneSelector';
import { LanguageSelector } from './LanguageSelector';
import { ModelSelector } from './ModelSelector';
import { SpeakerOnIcon, SpeakerOffIcon } from './icons';

interface HeaderProps {
  currentTone: Tone;
  onToneChange: (tone: Tone) => void;
  isSpeechEnabled: boolean;
  onSpeechToggle: () => void;
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
  currentModel: InteractionModel;
  onModelChange: (model: InteractionModel) => void;
}

export const Header = forwardRef<HTMLElement, HeaderProps>(({
  currentTone,
  onToneChange,
  isSpeechEnabled,
  onSpeechToggle,
  currentLanguage,
  onLanguageChange,
  currentModel,
  onModelChange,
}, ref) => {
  const isVoiceModel = currentModel === InteractionModel.VOICE;

  return (
    <header ref={ref} className="bg-gray-900/80 backdrop-blur-md text-gray-200 p-3 shadow-lg shadow-cyan-500/10 fixed top-0 left-0 right-0 z-10 border-b border-gray-700/50">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 items-center max-w-4xl gap-y-2">
        <div className="sm:col-start-2 flex flex-col text-center">
          <h1 className="text-2xl font-bold font-catamaran text-cyan-300 tracking-wider" style={{ textShadow: '0 0 8px rgba(56, 189, 248, 0.4)' }}>
            அன்பு <span className="hidden sm:inline text-gray-400 font-normal">(Anbu)</span>
          </h1>
          <p className="text-xs text-cyan-100/70 -mt-1 tracking-wide">
            {currentLanguage === Language.TAMIL ? 'உரையாடல் & குரல் உதவியாளர்' : 'Chat & Voice Bot'}
          </p>
        </div>
        <div className="sm:col-start-3 flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-4 w-full">
          <LanguageSelector selectedLanguage={currentLanguage} onLanguageChange={onLanguageChange} />
          <ModelSelector selectedModel={currentModel} onModelChange={onModelChange} language={currentLanguage} />
          <ToneSelector selectedTone={currentTone} onToneChange={onToneChange} language={currentLanguage} />
          <button
            onClick={onSpeechToggle}
            className={`p-2 rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors ${isVoiceModel ? 'opacity-50 cursor-not-allowed' : ''}`}
            aria-label={isSpeechEnabled ? "Disable speech output" : "Enable speech output"}
            disabled={isVoiceModel}
            title={isVoiceModel ? "Speech is always on in Voice Model" : "Toggle browser speech"}
          >
            {isSpeechEnabled || isVoiceModel ? <SpeakerOnIcon className="w-6 h-6 text-cyan-300" /> : <SpeakerOffIcon className="w-6 h-6 text-gray-500" />}
          </button>
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';
