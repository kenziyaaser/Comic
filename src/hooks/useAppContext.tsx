import React, { createContext, useContext, useState, useEffect } from 'react';
import { ReadingHistory, Comic } from '../types';
import { COMICS } from '../data/comics';

interface AppContextProps {
  bookmarks: string[];
  toggleBookmark: (comicId: string) => void;
  isBookmarked: (comicId: string) => boolean;
  
  history: ReadingHistory[];
  updateReadingProgress: (comicId: string, chapterId: string, chapterNumber: number, pageNumber: number) => void;
  getComicProgress: (comicId: string) => ReadingHistory | undefined;
  clearHistory: () => void;
  
  downloads: string[];
  toggleDownload: (comicId: string) => void;
  isDownloaded: (comicId: string) => boolean;
  
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
  
  continueReadingList: Array<Comic & { progress: ReadingHistory }>;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookmarks, setBookmarks] = useState<string[]>(['comic-1', 'comic-3', 'comic-8']); // pre-populate some bookmarks
  const [downloads, setDownloads] = useState<string[]>(['comic-1']); // pre-populate a download
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);
  const [history, setHistory] = useState<ReadingHistory[]>([
    // Pre-populate some history records
    {
      comicId: 'comic-1',
      chapterId: 'comic-1-ch-1',
      chapterNumber: 1,
      pageNumber: 3,
      lastReadTime: Date.now() - 3600000 * 2, // 2 hours ago
    },
    {
      comicId: 'comic-2',
      chapterId: 'comic-2-ch-4',
      chapterNumber: 4,
      pageNumber: 0,
      lastReadTime: Date.now() - 3600000 * 24, // 1 day ago
    },
    {
      comicId: 'comic-5',
      chapterId: 'comic-5-ch-12',
      chapterNumber: 12,
      pageNumber: 5,
      lastReadTime: Date.now() - 3600000 * 48, // 2 days ago
    }
  ]);

  const toggleBookmark = (comicId: string) => {
    setBookmarks((prev) =>
      prev.includes(comicId) ? prev.filter((id) => id !== comicId) : [...prev, comicId]
    );
  };

  const isBookmarked = (comicId: string) => bookmarks.includes(comicId);

  const toggleDownload = (comicId: string) => {
    setDownloads((prev) =>
      prev.includes(comicId) ? prev.filter((id) => id !== comicId) : [...prev, comicId]
    );
  };

  const isDownloaded = (comicId: string) => downloads.includes(comicId);

  const updateReadingProgress = (
    comicId: string,
    chapterId: string,
    chapterNumber: number,
    pageNumber: number
  ) => {
    setHistory((prev) => {
      // Remove any existing entry for this comic
      const filtered = prev.filter((h) => h.comicId !== comicId);
      // Append the new progress record at the top
      return [
        {
          comicId,
          chapterId,
          chapterNumber,
          pageNumber,
          lastReadTime: Date.now(),
        },
        ...filtered,
      ];
    });
  };

  const getComicProgress = (comicId: string) => {
    return history.find((h) => h.comicId === comicId);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  // Derive "Continue Reading" comics list by joining history with the actual comic objects
  const [continueReadingList, setContinueReadingList] = useState<Array<Comic & { progress: ReadingHistory }>>([]);

  useEffect(() => {
    const joined = history
      .map((h) => {
        const comic = COMICS.find((c) => c.id === h.comicId);
        if (!comic) return null;
        return {
          ...comic,
          progress: h,
        };
      })
      .filter((item): item is Comic & { progress: ReadingHistory } => item !== null);
    setContinueReadingList(joined);
  }, [history]);

  return (
    <AppContext.Provider
      value={{
        bookmarks,
        toggleBookmark,
        isBookmarked,
        history,
        updateReadingProgress,
        getComicProgress,
        clearHistory,
        downloads,
        toggleDownload,
        isDownloaded,
        theme,
        setTheme,
        notificationsEnabled,
        setNotificationsEnabled,
        continueReadingList,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
