export interface Chapter {
  id: string;
  comicId: string;
  title: string;
  chapterNumber: number;
  releaseDate: string;
  pages: string[];
}

export interface Comic {
  id: string;
  title: string;
  author: string;
  artist: string;
  description: string;
  genres: string[];
  rating: number;
  views: number;
  totalChapters: number;
  status: 'Ongoing' | 'Completed';
  coverImage: string;
  bannerImage: string;
  chapters: Chapter[];
  pages: string[]; // default panels preview
  releaseDate: string;
  isPopular?: boolean;
  isTrending?: boolean;
  isNewRelease?: boolean;
}

export interface Promotion {
  id: string;
  comicId: string;
  title: string;
  description: string;
  bannerImage: string;
  accentColor: string;
}

export interface ReadingHistory {
  comicId: string;
  chapterId: string;
  chapterNumber: number;
  pageNumber: number;
  lastReadTime: number;
}
