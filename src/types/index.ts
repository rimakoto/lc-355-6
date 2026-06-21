export interface Quote {
  id: string;
  text: string;
  author: string;
  category?: string;
  isCustom?: boolean;
  createdAt?: number;
}

export interface DiaryEntry {
  id: string;
  quoteId: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export interface Theme {
  id: string;
  name: string;
  cardBg: string;
  cardText: string;
  cardAccent: string;
  pageBg: string;
  borderStyle: string;
  fontFamily: string;
  decoration?: string;
}

export type ThemeId = 'minimal' | 'vintage' | 'ink';
