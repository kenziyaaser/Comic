import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions, FlatList, Pressable, Platform, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Image } from 'expo-image';
import { COMICS } from '../../data/comics';
import { useAppContext } from '../../hooks/useAppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AnimatedButton } from '../../components/AnimatedButton';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function ReaderScreen() {
  const { id } = useLocalSearchParams();
  const { updateReadingProgress, getComicProgress } = useAppContext();

  // Find which comic owns this chapter
  const { comic, chapter, chapterIndex } = useMemo(() => {
    for (let c of COMICS) {
      const idx = c.chapters.findIndex((ch) => ch.id === id);
      if (idx !== -1) {
        return {
          comic: c,
          chapter: c.chapters[idx],
          chapterIndex: idx, // index in comic.chapters (remember newest is first, e.g. index 0 is high)
        };
      }
    }
    return { comic: null, chapter: null, chapterIndex: -1 };
  }, [id]);

  const [isHorizontal, setIsHorizontal] = useState(false);
  const [showBars, setShowBars] = useState(true);
  const [activePage, setActivePage] = useState(0);
  
  const scrollRef = useRef<any>(null);
  
  // Set progress on launch and page change
  useEffect(() => {
    if (comic && chapter) {
      updateReadingProgress(comic.id, chapter.id, chapter.chapterNumber, activePage);
    }
  }, [activePage, id]);

  // Load previous reading page if resuming same chapter
  useEffect(() => {
    if (comic && chapter) {
      const progress = getComicProgress(comic.id);
      if (progress && progress.chapterId === chapter.id) {
        setActivePage(progress.pageNumber);
        // Delay scrolling slightly to let the view render
        setTimeout(() => {
          try {
            if (isHorizontal) {
              scrollRef.current?.scrollToIndex({ index: progress.pageNumber, animated: false });
            } else {
              // Scroll vertically to approximate page offset (pageCount * SCREEN_HEIGHT estimate)
              scrollRef.current?.scrollTo({ y: progress.pageNumber * SCREEN_HEIGHT * 0.9, animated: false });
            }
          } catch (e) {}
        }, 150);
      } else {
        setActivePage(0);
      }
    }
  }, [id, isHorizontal]);

  if (!comic || !chapter) {
    return (
      <SafeAreaView className="flex-1 bg-background justify-center items-center">
        <Text className="text-white text-base font-bold">Chapter not found</Text>
        <AnimatedButton onPress={() => router.back()} className="mt-4 bg-primary px-4 py-2 rounded-full">
          <Text className="text-white font-bold text-xs">Back</Text>
        </AnimatedButton>
      </SafeAreaView>
    );
  }

  // Comic is generated with chapters sorted newest first (descending index)
  // e.g. ch 20 is index 0. Ch 1 is index 19.
  // Next chapter (ch number + 1) is index - 1.
  // Prev chapter (ch number - 1) is index + 1.
  const hasNextChapter = chapterIndex > 0;
  const hasPrevChapter = chapterIndex < comic.chapters.length - 1;

  const navigateToChapter = (idx: number) => {
    const targetCh = comic.chapters[idx];
    if (targetCh) {
      router.replace(`/reader/${targetCh.id}` as any);
    }
  };

  const handleScreenTap = () => {
    setShowBars((prev) => !prev);
  };

  // Track page scroll
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const layoutMeasurement = event.nativeEvent.layoutMeasurement;
    
    if (isHorizontal) {
      const page = Math.round(contentOffset.x / layoutMeasurement.width);
      if (page !== activePage && page >= 0 && page < chapter.pages.length) {
        setActivePage(page);
      }
    } else {
      // Approximate vertical page index
      const pageHeight = SCREEN_HEIGHT * 0.85; // approximate panel height
      const page = Math.min(
        chapter.pages.length - 1,
        Math.max(0, Math.floor((contentOffset.y + pageHeight / 2) / pageHeight))
      );
      if (page !== activePage) {
        setActivePage(page);
      }
    }
  };

  const renderPanel = ({ item, index }: { item: string; index: number }) => {
    return (
      <Pressable 
        onPress={handleScreenTap} 
        style={isHorizontal ? { width: SCREEN_WIDTH, height: '100%' } : { width: SCREEN_WIDTH, height: SCREEN_HEIGHT * 0.88 }}
        className="justify-center items-center bg-background"
      >
        <Image
          source={{ uri: item }}
          style={{ width: '100%', height: '100%' }}
          contentFit="contain"
          cachePolicy="disk"
        />
        {/* Page overlay indicator when toolbar is hidden */}
        {!showBars && (
          <View className="absolute bottom-4 right-4 bg-black/60 px-2.5 py-1 rounded-md">
            <Text className="text-white text-[10px] font-bold">
              {index + 1} / {chapter.pages.length}
            </Text>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <View className="flex-1 bg-background select-none">
      {/* Top Toolbar */}
      {showBars && (
        <SafeAreaView className="absolute top-0 left-0 right-0 bg-slate-900/95 border-b border-slate-800/80 z-20 px-4 py-2 flex-row justify-between items-center" edges={['top']}>
          <Pressable onPress={() => router.back()} className="p-1">
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </Pressable>
          
          <View className="flex-1 items-center px-4">
            <Text className="text-white font-extrabold text-sm" numberOfLines={1}>
              {comic.title}
            </Text>
            <Text className="text-textSecondary text-[10px] font-semibold mt-0.5" numberOfLines={1}>
              Ch. {chapter.chapterNumber}: {chapter.title}
            </Text>
          </View>

          {/* Toggle Scroll Mode Button */}
          <Pressable onPress={() => setIsHorizontal(!isHorizontal)} className="p-1.5 bg-slate-800 rounded-lg">
            <Ionicons name={isHorizontal ? "phone-portrait-outline" : "book-outline"} size={16} color="#7C3AED" />
          </Pressable>
        </SafeAreaView>
      )}

      {/* Main Reader Canvas */}
      {isHorizontal ? (
        <FlatList
          ref={scrollRef}
          data={chapter.pages}
          renderItem={renderPanel}
          keyExtractor={(item, index) => `${chapter.id}-page-${index}`}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={32}
          contentContainerStyle={{ alignItems: 'center' }}
          getItemLayout={(data, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
        />
      ) : (
        /* Vertical Scroll Mode with iOS Pinch-to-zoom support built-in */
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={32}
          maximumZoomScale={Platform.OS === 'ios' ? 3.0 : undefined}
          minimumZoomScale={Platform.OS === 'ios' ? 1.0 : undefined}
        >
          <Pressable onPress={handleScreenTap}>
            {chapter.pages.map((page, index) => (
              <View 
                key={`${chapter.id}-vpage-${index}`}
                style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT * 0.9 }}
              >
                <Image
                  source={{ uri: page }}
                  style={{ width: '100%', height: '100%' }}
                  contentFit="contain"
                  cachePolicy="disk"
                />
              </View>
            ))}
          </Pressable>
        </ScrollView>
      )}

      {/* Bottom Tool Bar */}
      {showBars && (
        <View className="absolute bottom-0 left-0 right-0 bg-slate-900/95 border-t border-slate-800/80 z-20 pb-8 pt-4 px-6 flex-row justify-between items-center">
          {/* Previous Chapter */}
          <Pressable
            disabled={!hasPrevChapter}
            onPress={() => navigateToChapter(chapterIndex + 1)}
            className={`flex-row items-center px-3 py-2 rounded-xl ${hasPrevChapter ? 'bg-slate-800' : 'opacity-30'}`}
          >
            <Ionicons name="play-back" size={14} color="#FFFFFF" />
            <Text className="text-white font-extrabold text-[10px] uppercase ml-1.5">Prev</Text>
          </Pressable>

          {/* Page Counter */}
          <Text className="text-white text-xs font-bold bg-slate-850 px-3 py-1.5 rounded-full border border-slate-800">
            Page {activePage + 1} / {chapter.pages.length}
          </Text>

          {/* Next Chapter */}
          <Pressable
            disabled={!hasNextChapter}
            onPress={() => navigateToChapter(chapterIndex - 1)}
            className={`flex-row items-center px-3 py-2 rounded-xl ${hasNextChapter ? 'bg-slate-850 border border-primary/40' : 'opacity-30'}`}
          >
            <Text className="text-white font-extrabold text-[10px] uppercase mr-1.5">Next</Text>
            <Ionicons name="play-forward" size={14} color="#FFFFFF" />
          </Pressable>
        </View>
      )}
    </View>
  );
}
