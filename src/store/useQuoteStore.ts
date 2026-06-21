import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Quote, ThemeId, DiaryEntry } from '@/types';
import { getQuoteOfDay, getRandomQuote, quotes } from '@/data/quotes';
import { themes } from '@/data/themes';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

interface QuoteState {
  currentQuote: Quote;
  favorites: Quote[];
  currentTheme: ThemeId;
  diaryEntries: DiaryEntry[];
  customQuotes: Quote[];
  setCurrentQuote: (quote: Quote) => void;
  setRandomQuote: () => void;
  toggleFavorite: (quote: Quote) => void;
  removeFavorite: (quoteId: string) => void;
  isFavorite: (quoteId: string) => boolean;
  setTheme: (themeId: ThemeId) => void;
  addDiaryEntry: (quoteId: string, content: string) => DiaryEntry;
  updateDiaryEntry: (diaryId: string, content: string) => void;
  deleteDiaryEntry: (diaryId: string) => void;
  getDiaryByQuoteId: (quoteId: string) => DiaryEntry | undefined;
  addCustomQuote: (text: string, author?: string) => Quote;
  getAllQuotes: () => Quote[];
}

export const useQuoteStore = create<QuoteState>()(
  persist(
    (set, get) => ({
      currentQuote: getQuoteOfDay(new Date()),
      favorites: [],
      currentTheme: 'minimal',
      diaryEntries: [],
      customQuotes: [],

      setCurrentQuote: (quote) => set({ currentQuote: quote }),

      setRandomQuote: () => {
        const currentId = get().currentQuote.id;
        const allQuotes = get().getAllQuotes();
        let newQuote = getRandomQuote();
        if (allQuotes.length > 1) {
          const availableQuotes = allQuotes.filter((q) => q.id !== currentId);
          const randomIndex = Math.floor(Math.random() * availableQuotes.length);
          newQuote = availableQuotes[randomIndex];
        }
        set({ currentQuote: newQuote });
      },

      toggleFavorite: (quote) => {
        const favorites = get().favorites;
        const exists = favorites.some((q) => q.id === quote.id);
        if (exists) {
          set({ favorites: favorites.filter((q) => q.id !== quote.id) });
        } else {
          set({ favorites: [...favorites, quote] });
        }
      },

      removeFavorite: (quoteId) => {
        set({ favorites: get().favorites.filter((q) => q.id !== quoteId) });
      },

      isFavorite: (quoteId) => {
        return get().favorites.some((q) => q.id === quoteId);
      },

      setTheme: (themeId) => {
        if (themes[themeId]) {
          set({ currentTheme: themeId });
        }
      },

      addDiaryEntry: (quoteId, content) => {
        const now = Date.now();
        const entry: DiaryEntry = {
          id: generateId(),
          quoteId,
          content,
          createdAt: now,
          updatedAt: now,
        };
        set({ diaryEntries: [...get().diaryEntries, entry] });
        return entry;
      },

      updateDiaryEntry: (diaryId, content) => {
        const now = Date.now();
        set({
          diaryEntries: get().diaryEntries.map((entry) =>
            entry.id === diaryId
              ? { ...entry, content, updatedAt: now }
              : entry
          ),
        });
      },

      deleteDiaryEntry: (diaryId) => {
        set({
          diaryEntries: get().diaryEntries.filter((e) => e.id !== diaryId),
        });
      },

      getDiaryByQuoteId: (quoteId) => {
        return get().diaryEntries.find((e) => e.quoteId === quoteId);
      },

      addCustomQuote: (text, author = '自己') => {
        const now = Date.now();
        const customQuote: Quote = {
          id: 'custom-' + generateId(),
          text,
          author,
          isCustom: true,
          createdAt: now,
        };
        set({ customQuotes: [...get().customQuotes, customQuote] });
        return customQuote;
      },

      getAllQuotes: () => {
        return [...quotes, ...get().customQuotes];
      },
    }),
    {
      name: 'quote-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        currentTheme: state.currentTheme,
        diaryEntries: state.diaryEntries,
        customQuotes: state.customQuotes,
      }),
    }
  )
);
