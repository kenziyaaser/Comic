import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, FlatList, RefreshControl, Platform } from 'react-native';
import { router } from 'expo-router';
import { COMICS, GENRES } from '../../data/comics';
import { BannerCarousel } from '../../components/BannerCarousel';
import { ComicCard } from '../../components/ComicCard';
import { LargeComicCard } from '../../components/LargeComicCard';
import { SearchBar } from '../../components/SearchBar';
import { CategoryChip } from '../../components/CategoryChip';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { useAppContext } from '../../hooks/useAppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedButton } from '../../components/AnimatedButton';
import { Image } from 'expo-image';

export default function HomeScreen() {
  const { continueReadingList } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Initial content loader simulator
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const trendingComics = COMICS.filter((c) => c.isTrending);
  const popularComics = COMICS.filter((c) => c.isPopular);
  const newReleases = COMICS.filter((c) => c.isNewRelease);
  const recommendedComics = COMICS.slice(10, 16); // Curated recommendation slice

  const handleSearchPress = () => {
    router.push('/(tabs)/explore');
  };

  const handleGenrePress = (genre: string) => {
    // Go to Explore with selected genre query parameter
    router.push({
      pathname: '/(tabs)/explore',
      params: { genre }
    } as any);
  };

  const renderSectionHeader = (title: string, showSeeAll = true) => (
    <View className="flex-row justify-between items-center px-4 mt-6 mb-3">
      <Text className="text-white font-extrabold text-base tracking-wide">{title}</Text>
      {showSeeAll && (
        <AnimatedButton onPress={() => router.push('/(tabs)/explore')}>
          <Text className="text-primary text-xs font-bold">See All</Text>
        </AnimatedButton>
      )}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Header Bar */}
      <View className="flex-row justify-between items-center px-4 py-2">
        <View>
          <Text className="text-textSecondary text-xs uppercase font-extrabold tracking-widest">Welcome Back</Text>
          <Text className="text-white text-xl font-black tracking-wide">Comic Enthusiast</Text>
        </View>
        <AnimatedButton 
          onPress={() => router.push('/(tabs)/profile')}
          className="w-10 h-10 rounded-full border border-slate-700/50 overflow-hidden"
        >
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150' }}
            style={{ width: '100%', height: '100%' }}
          />
        </AnimatedButton>
      </View>

      {/* Non-editable Search bar acting as a link to Explore */}
      <View className="px-4 py-2">
        <PressableSearchBar onPress={handleSearchPress} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            tintColor="#7C3AED"
            colors={['#7C3AED']}
          />
        }
      >
        {loading ? (
          <HomeSkeleton />
        ) : (
          <View className="pb-10">
            {/* Banner Promo Carousel */}
            <BannerCarousel />

            {/* Category Chips (Genres) */}
            <View className="mt-2">
              <FlatList
                data={GENRES.slice(0, 10)}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item}
                contentContainerStyle={{ paddingHorizontal: 16 }}
                renderItem={({ item }) => (
                  <CategoryChip
                    label={item}
                    isSelected={false}
                    onPress={() => handleGenrePress(item)}
                  />
                )}
              />
            </View>

            {/* Continue Reading Section (Only shown if history exists) */}
            {continueReadingList.length > 0 && (
              <View>
                {renderSectionHeader('Continue Reading', false)}
                <FlatList
                  data={continueReadingList}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => item.id}
                  contentContainerStyle={{ paddingHorizontal: 16 }}
                  renderItem={({ item }) => {
                    const progress = item.progress;
                    // Find active chapter index
                    const chapter = item.chapters.find(c => c.id === progress.chapterId);
                    const pagesRead = progress.pageNumber + 1;
                    const totalPages = chapter?.pages.length || 8;
                    const progressPercent = Math.min(100, Math.floor((pagesRead / totalPages) * 100));

                    return (
                      <AnimatedButton
                        onPress={() => router.push(`/reader/${progress.chapterId}` as any)}
                        activeScale={0.97}
                        className="bg-card border border-slate-800 mr-3 p-2.5 rounded-xl flex-row items-center w-64 shadow-md shadow-black/10"
                      >
                        <Image
                          source={{ uri: item.coverImage }}
                          style={{ width: 44, height: 60, borderRadius: 8 }}
                          contentFit="cover"
                        />
                        <View className="flex-1 ml-3 justify-center">
                          <Text className="text-white text-xs font-bold" numberOfLines={1}>
                            {item.title}
                          </Text>
                          <Text className="text-textSecondary text-[10px] mt-0.5" numberOfLines={1}>
                            Ch. {progress.chapterNumber} (p. {pagesRead}/{totalPages})
                          </Text>
                          
                          {/* Progress bar */}
                          <View className="h-1 bg-slate-850 rounded-full mt-2 w-full overflow-hidden">
                            <View 
                              className="h-full bg-secondary rounded-full" 
                              style={{ width: `${progressPercent}%` }}
                            />
                          </View>
                        </View>
                      </AnimatedButton>
                    );
                  }}
                />
              </View>
            )}

            {/* Trending Comics Section */}
            {renderSectionHeader('Trending Comics')}
            <FlatList
              data={trendingComics}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              renderItem={({ item }) => <ComicCard comic={item} width={115} />}
            />

            {/* Popular This Week Section (Large Cards) */}
            {renderSectionHeader('Popular This Week')}
            <View className="px-4">
              {popularComics.slice(0, 3).map((item) => (
                <LargeComicCard key={item.id} comic={item} />
              ))}
            </View>

            {/* New Releases Section */}
            {renderSectionHeader('New Releases')}
            <FlatList
              data={newReleases}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              renderItem={({ item }) => <ComicCard comic={item} width={115} />}
            />

            {/* Recommended For You Section */}
            {renderSectionHeader('Recommended For You')}
            <FlatList
              data={recommendedComics}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              renderItem={({ item }) => <ComicCard comic={item} width={115} />}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Custom wrapper to render search-bar visual styled as interactive Pressable button
function PressableSearchBar({ onPress }: { onPress: () => void }) {
  return (
    <AnimatedButton
      onPress={onPress}
      activeScale={0.98}
      className="flex-row items-center bg-card border border-slate-800 px-3.5 py-3 rounded-xl"
    >
      <Image
        source={{ uri: 'https://img.icons8.com/ios/50/94A3B8/search--v1.png' }} // Fallback style or standard outline
        style={{ width: 16, height: 16, tintColor: '#94A3B8' }}
      />
      <Text className="text-slate-500 text-sm ml-2.5 flex-1">Search titles, creators, genres...</Text>
      <Image
        source={{ uri: 'https://img.icons8.com/ios/50/7C3AED/settings-sliders.png' }} // settings icon
        style={{ width: 16, height: 16, tintColor: '#7C3AED' }}
      />
    </AnimatedButton>
  );
}

// Skeleton loading mockup page
function HomeSkeleton() {
  return (
    <ScrollView className="px-4 py-3" showsVerticalScrollIndicator={false}>
      <LoadingSkeleton width="100%" height={175} borderRadius={16} className="mb-4" />
      <View className="flex-row mb-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <LoadingSkeleton key={i} width={75} height={32} borderRadius={16} className="mr-2" />
        ))}
      </View>
      <LoadingSkeleton width={120} height={20} className="mb-3 mt-2" />
      <View className="flex-row mb-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <View key={i} className="mr-3">
            <LoadingSkeleton width={115} height={170} borderRadius={14} />
            <LoadingSkeleton width={90} height={12} className="mt-2" />
            <LoadingSkeleton width={60} height={10} className="mt-1" />
          </View>
        ))}
      </View>
      <LoadingSkeleton width={140} height={20} className="mb-3" />
      <LoadingSkeleton width="100%" height={120} borderRadius={16} className="mb-3" />
      <LoadingSkeleton width="100%" height={120} borderRadius={16} className="mb-3" />
    </ScrollView>
  );
}
