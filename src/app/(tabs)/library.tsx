import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { COMICS } from '../../data/comics';
import { ComicCard } from '../../components/ComicCard';
import { LargeComicCard } from '../../components/LargeComicCard';
import { EmptyState } from '../../components/EmptyState';
import { AnimatedButton } from '../../components/AnimatedButton';
import { useAppContext } from '../../hooks/useAppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 32 - 20) / 3;

type TabType = 'bookmarks' | 'history' | 'downloads';

export default function LibraryScreen() {
  const { bookmarks, continueReadingList, downloads, clearHistory } = useAppContext();
  const [activeTab, setActiveTab] = useState<TabType>('bookmarks');

  // Filter bookmarked comics
  const bookmarkedComics = useMemo(() => {
    return COMICS.filter((c) => bookmarks.includes(c.id));
  }, [bookmarks]);

  // Filter downloaded comics
  const downloadedComics = useMemo(() => {
    return COMICS.filter((c) => downloads.includes(c.id));
  }, [downloads]);

  const handleExploreRedirect = () => {
    router.push('/(tabs)/explore');
  };

  const renderTabTrigger = (tab: TabType, label: string, icon: keyof typeof Ionicons.glyphMap) => {
    const isActive = activeTab === tab;
    return (
      <AnimatedButton
        onPress={() => setActiveTab(tab)}
        activeScale={0.94}
        className={`flex-1 flex-row items-center justify-center py-2.5 rounded-xl border ${
          isActive 
            ? 'bg-primary border-primary shadow-sm shadow-primary/20' 
            : 'bg-card/50 border-slate-800/40'
        }`}
      >
        <Ionicons name={icon as any} size={14} color={isActive ? '#FFFFFF' : '#94A3B8'} />
        <Text className={`text-[11px] font-bold ml-1.5 ${isActive ? 'text-white' : 'text-textSecondary'}`}>
          {label}
        </Text>
      </AnimatedButton>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Title Header */}
      <View className="px-4 py-2 flex-row justify-between items-center">
        <Text className="text-white text-xl font-black">My Library</Text>
        
        {activeTab === 'history' && continueReadingList.length > 0 && (
          <AnimatedButton 
            onPress={clearHistory}
            className="flex-row items-center bg-card border border-slate-800 px-3 py-1.5 rounded-full"
          >
            <Ionicons name="trash-outline" size={12} color="#F43F5E" />
            <Text className="text-accent text-[10px] font-bold ml-1.5">Clear All</Text>
          </AnimatedButton>
        )}
      </View>

      {/* Segmented Tab Headers */}
      <View className="flex-row px-4 py-3 gap-2">
        {renderTabTrigger('bookmarks', 'Favorites', 'bookmark')}
        {renderTabTrigger('history', 'History', 'time')}
        {renderTabTrigger('downloads', 'Downloads', 'download')}
      </View>

      {/* Tab Contents */}
      <View className="flex-1 px-4 mt-2">
        {activeTab === 'bookmarks' && (
          <FlatList
            data={bookmarkedComics}
            keyExtractor={(item) => item.id}
            numColumns={3}
            columnWrapperStyle={{ justifyContent: 'flex-start' }}
            contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}
            renderItem={({ item }) => (
              <ComicCard comic={item} width={CARD_WIDTH} className="mr-2" />
            )}
            ListEmptyComponent={
              <EmptyState
                icon="bookmark-outline"
                title="No Bookmarks Found"
                description="Keep track of your favorite series by adding them to bookmarks. We will alert you about new chapters!"
                buttonLabel="Find Comics"
                onButtonPress={handleExploreRedirect}
              />
            }
          />
        )}

        {activeTab === 'history' && (
          <FlatList
            data={continueReadingList}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}
            renderItem={({ item }) => {
              const progress = item.progress;
              const chapter = item.chapters.find(c => c.id === progress.chapterId);
              const totalPages = chapter?.pages.length || 8;
              const pagesRead = progress.pageNumber + 1;
              const progressPercent = Math.min(100, Math.floor((pagesRead / totalPages) * 100));

              return (
                <AnimatedButton
                  onPress={() => router.push(`/reader/${progress.chapterId}` as any)}
                  activeScale={0.98}
                  className="bg-card border border-slate-800/80 p-3 rounded-2xl flex-row items-center mb-3 shadow-md shadow-black/10"
                >
                  <Image
                    source={{ uri: item.coverImage }}
                    style={{ width: 65, height: 90, borderRadius: 10 }}
                    contentFit="cover"
                  />
                  <View className="flex-1 ml-4 justify-between h-[85px] py-1">
                    <View>
                      <Text className="text-white font-bold text-sm" numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text className="text-textSecondary text-[11px] mt-0.5" numberOfLines={1}>
                        Chapter {progress.chapterNumber} • Page {pagesRead} of {totalPages}
                      </Text>
                    </View>
                    
                    <View className="w-full">
                      <View className="flex-row justify-between items-center mb-1">
                        <Text className="text-textSecondary text-[9px] font-bold">Progress</Text>
                        <Text className="text-primary text-[9px] font-extrabold">{progressPercent}%</Text>
                      </View>
                      <View className="h-1 bg-slate-850 rounded-full w-full overflow-hidden">
                        <View 
                          className="h-full bg-primary rounded-full" 
                          style={{ width: `${progressPercent}%` }}
                        />
                      </View>
                    </View>
                  </View>
                </AnimatedButton>
              );
            }}
            ListEmptyComponent={
              <EmptyState
                icon="time-outline"
                title="No History"
                description="It seems you haven't read any comics yet. Jump into some chapters to start logging your history!"
                buttonLabel="Browse Trending"
                onButtonPress={handleExploreRedirect}
              />
            }
          />
        )}

        {activeTab === 'downloads' && (
          <FlatList
            data={downloadedComics}
            keyExtractor={(item) => item.id}
            numColumns={3}
            columnWrapperStyle={{ justifyContent: 'flex-start' }}
            contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}
            renderItem={({ item }) => (
              <ComicCard comic={item} width={CARD_WIDTH} className="mr-2" />
            )}
            ListEmptyComponent={
              <EmptyState
                icon="cloud-offline-outline"
                title="No Offline Content"
                description="Download chapters from the comic detail pages to read them even when you have no internet connection!"
                buttonLabel="Browse Library"
                onButtonPress={handleExploreRedirect}
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
