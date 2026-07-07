import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions, FlatList, Pressable } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Image } from 'expo-image';
import { COMICS } from '../../data/comics';
import { GenreTag } from '../../components/GenreTag';
import { RatingBadge } from '../../components/RatingBadge';
import { ChapterCard } from '../../components/ChapterCard';
import { ComicCard } from '../../components/ComicCard';
import { AnimatedButton } from '../../components/AnimatedButton';
import { useAppContext } from '../../hooks/useAppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ComicDetailScreen() {
  const { id } = useLocalSearchParams();
  const { isBookmarked, toggleBookmark, getComicProgress, downloads, toggleDownload, history } = useAppContext();
  
  // Find the comic
  const comic = useMemo(() => {
    return COMICS.find((c) => c.id === id);
  }, [id]);

  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [chaptersAscending, setChaptersAscending] = useState(false); // Default: newest first (descending)

  if (!comic) {
    return (
      <SafeAreaView className="flex-1 bg-background justify-center items-center">
        <Ionicons name="alert-circle-outline" size={48} color="#F43F5E" />
        <Text className="text-white mt-4 text-base font-bold">Comic not found</Text>
        <AnimatedButton onPress={() => router.back()} className="mt-4 bg-primary px-4 py-2 rounded-full">
          <Text className="text-white font-bold text-xs">Go Back</Text>
        </AnimatedButton>
      </SafeAreaView>
    );
  }

  // Get reading progress
  const progress = getComicProgress(comic.id);
  const isReadComic = !!progress;

  // Resolve starting chapter
  const startingChapter = useMemo(() => {
    if (progress) {
      return comic.chapters.find((c) => c.id === progress.chapterId) || comic.chapters[comic.chapters.length - 1];
    }
    // Default: first chapter (chapterNumber: 1)
    return comic.chapters.find((c) => c.chapterNumber === 1) || comic.chapters[comic.chapters.length - 1];
  }, [progress, comic]);

  // Sort chapters
  const sortedChapters = useMemo(() => {
    const list = [...comic.chapters];
    return chaptersAscending ? list.reverse() : list; // Reverse since original is newest first
  }, [comic.chapters, chaptersAscending]);

  // Similar comics: filter comics sharing at least 1 genre (exclude current)
  const similarComics = useMemo(() => {
    return COMICS.filter(
      (c) => c.id !== comic.id && c.genres.some((g) => comic.genres.includes(g))
    ).slice(0, 5);
  }, [comic]);

  const bookmarked = isBookmarked(comic.id);

  const handleReadPress = () => {
    if (startingChapter) {
      router.push(`/reader/${startingChapter.id}` as any);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
        {/* Banner Hero */}
        <View className="relative h-[270px] w-full">
          <Image
            source={{ uri: comic.bannerImage }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
          <LinearGradient
            colors={['rgba(15, 23, 42, 0.4)', 'rgba(15, 23, 42, 0.7)', '#0F172A']}
            style={StyleSheet.absoluteFill}
          />
          
          {/* Absolute Top Toolbar */}
          <SafeAreaView className="absolute top-0 left-0 right-0 flex-row justify-between items-center px-4" edges={['top']}>
            <AnimatedButton 
              onPress={handleBack}
              className="w-10 h-10 rounded-full bg-slate-900/60 justify-center items-center border border-slate-700/35"
            >
              <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            </AnimatedButton>
            
            <AnimatedButton 
              onPress={() => toggleBookmark(comic.id)}
              className="w-10 h-10 rounded-full bg-slate-900/60 justify-center items-center border border-slate-700/35"
            >
              <Ionicons 
                name={bookmarked ? "bookmark" : "bookmark-outline"} 
                size={20} 
                color={bookmarked ? "#7C3AED" : "#FFFFFF"} 
              />
            </AnimatedButton>
          </SafeAreaView>
        </View>

        {/* Content Overlap Block */}
        <View className="px-4 -mt-16 z-10">
          <View className="flex-row items-end">
            <View className="shadow-2xl shadow-black/80 rounded-2xl overflow-hidden border border-slate-800">
              <Image
                source={{ uri: comic.coverImage }}
                style={{ width: 100, height: 145 }}
                contentFit="cover"
              />
            </View>
            
            <View className="flex-1 ml-4 pb-1">
              <RatingBadge rating={comic.rating} className="self-start mb-2" />
              
              <Text className="text-white text-xl font-black leading-6" numberOfLines={2}>
                {comic.title}
              </Text>
              
              <Text className="text-textSecondary text-xs mt-1.5 font-bold" numberOfLines={1}>
                {comic.author} (Author) • {comic.artist} (Artist)
              </Text>
            </View>
          </View>

          {/* Meta Info badging */}
          <View className="flex-row items-center justify-between bg-card border border-slate-800/80 p-3 rounded-2xl mt-5">
            <View className="items-center flex-1">
              <Text className="text-textSecondary text-[10px] uppercase font-extrabold tracking-wider">Status</Text>
              <Text className="text-white text-xs font-black mt-0.5">{comic.status}</Text>
            </View>
            <View className="h-6 w-[1px] bg-slate-800" />
            <View className="items-center flex-1">
              <Text className="text-textSecondary text-[10px] uppercase font-extrabold tracking-wider">Chapters</Text>
              <Text className="text-white text-xs font-black mt-0.5">{comic.totalChapters}</Text>
            </View>
            <View className="h-6 w-[1px] bg-slate-800" />
            <View className="items-center flex-1">
              <Text className="text-textSecondary text-[10px] uppercase font-extrabold tracking-wider">Views</Text>
              <Text className="text-white text-xs font-black mt-0.5">
                {comic.views >= 1000 ? `${(comic.views / 1000).toFixed(0)}k` : comic.views}
              </Text>
            </View>
          </View>

          {/* Primary Action Button ("Read Now") */}
          <AnimatedButton
            onPress={handleReadPress}
            activeScale={0.96}
            className="bg-primary py-3.5 rounded-2xl items-center mt-5 shadow-lg shadow-primary/30 flex-row justify-center"
          >
            <Ionicons name="play" size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
            <Text className="text-white font-extrabold text-sm uppercase tracking-wider">
              {isReadComic 
                ? `Resume Ch. ${progress?.chapterNumber}` 
                : 'Read First Chapter'}
            </Text>
          </AnimatedButton>

          {/* Genres Section */}
          <Text className="text-white font-black text-sm mt-6 mb-2.5">Genres</Text>
          <View className="flex-row flex-wrap">
            {comic.genres.map((genre) => (
              <GenreTag key={genre} label={genre} />
            ))}
          </View>

          {/* Description Section */}
          <Text className="text-white font-black text-sm mt-4 mb-2">Synopsis</Text>
          <Pressable onPress={() => setDescriptionExpanded(!descriptionExpanded)}>
            <Text 
              className="text-textSecondary text-xs leading-5"
              numberOfLines={descriptionExpanded ? undefined : 3}
            >
              {comic.description}
            </Text>
            <Text className="text-primary font-bold text-xs mt-1.5 self-start">
              {descriptionExpanded ? 'Show Less' : 'Read More...'}
            </Text>
          </Pressable>

          {/* Chapters Section Header with toggle sort */}
          <View className="flex-row justify-between items-center mt-7 mb-3">
            <Text className="text-white font-black text-sm">
              Chapters ({comic.totalChapters})
            </Text>
            
            <AnimatedButton 
              onPress={() => setChaptersAscending(!chaptersAscending)}
              activeScale={0.9}
              className="flex-row items-center bg-card border border-slate-800 px-3 py-1 rounded-full"
            >
              <Ionicons 
                name={chaptersAscending ? "arrow-up" : "arrow-down"} 
                size={12} 
                color="#7C3AED" 
              />
              <Text className="text-textSecondary text-[10px] font-bold ml-1.5">
                {chaptersAscending ? 'Oldest First' : 'Newest First'}
              </Text>
            </AnimatedButton>
          </View>

          {/* Chapters List */}
          <View>
            {sortedChapters.map((ch) => {
              // check if user has read this specific chapter
              const isReadCh = history.some(h => h.chapterId === ch.id);
              const isDownloadedCh = downloads.includes(comic.id); // mock download at comic level

              return (
                <ChapterCard
                  key={ch.id}
                  chapter={ch}
                  isRead={isReadCh}
                  isDownloaded={isDownloadedCh}
                  onDownloadPress={() => toggleDownload(comic.id)}
                />
              );
            })}
          </View>

          {/* Similar Comics */}
          {similarComics.length > 0 && (
            <View className="mt-8">
              <Text className="text-white font-black text-sm mb-4">You May Also Like</Text>
              <FlatList
                data={similarComics}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <ComicCard comic={item} width={110} />}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
