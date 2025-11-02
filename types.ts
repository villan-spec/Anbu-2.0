export enum Role {
  USER = 'user',
  AI = 'ai',
  ERROR = 'error',
}

export enum MessageStatus {
  LOADING = 'loading',
  SPEAKING = 'speaking',
  COMPLETE = 'complete',
}

export interface Message {
  role: Role;
  content: string;
  status?: MessageStatus;
}

export enum Tone {
  FUNNY = 'Funny',
  ADULT = 'Adult',
  PROFESSIONAL = 'Professional',
  POETIC = 'Poetic',
}

export enum Language {
  TAMIL = 'ta',
  ENGLISH = 'en',
}

export enum InteractionModel {
  CHAT = 'Chat',
  VOICE = 'Voice',
}
