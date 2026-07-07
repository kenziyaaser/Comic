import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, FlatList, Dimensions, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { COMICS, GENRES } from '../../data/comics';
import { SearchBar } from '../../components/SearchBar';
import { CategoryChip } from '../../components/CategoryChip';
import { ComicCard } from '../../components/ComicCard';
import { EmptyState } from '../../components/EmptyState';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedButton } from '../../components/AnimatedButton';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 32 - 20) / 3; // Fits 3 columns comfortably with spacing

type SortOption = 'Popularity' | 'Rating' | 'Newest';

export default function ExploreScreen() {
  const params = useLocalSearchParams();
  const initialGenre = (params.genre as string) || 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [selectedSort, setSelectedSort] = useState<SortOption>('Popularity');
  
  // Infinite scroll states
  const [visibleCount, setVisibleCount] = useState(12);
  const [isMoreLoading, setIsMoreLoading] = useState(false);

  // Sync route param genre change
  useEffect(() => {
    if (params.genre) {
      setSelectedGenre(params.genre as string);
    }
  }, [params.genre]);

  // Reset page count when filters change
  useEffect(() => {
    setVisibleCount(12);
  }, [searchQuery, selectedGenre, selectedSort]);

  // Filtered and Sorted Comics list
  const processedComics = useMemo(() => {
    let result = [...COMICS];

    // Filter by Search Query
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.author.toLowerCase().includes(query) ||
          c.artist.toLowerCase().includes(query)
      );
    }

    // Filter by Genre
    if (selectedGenre !== 'All') {
      result = result.filter((c) => c.genres.includes(selectedGenre));
    }

    // Sort by selection
    if (selectedSort === 'Popularity') {
      result.sort((a, b) => b.views - a.views);
    } else if (selectedSort === 'Rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (selectedSort === 'Newest') {
      result.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
    }

    return result;
  }, [searchQuery, selectedGenre, selectedSort]);

  // Paginated chunk to display
  const paginatedComics = useMemo(() => {
    return processedComics.slice(0, visibleCount);
  }, [processedComics, visibleCount]);

  const loadMoreItems = () => {
    if (isMoreLoading || visibleCount >= processedComics.length) return;
    
    setIsMoreLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 6, processedComics.length));
      setIsMoreLoading(false);
    }, 700); // Mock network latency
  };

  const genresList = ['All', ...GENRES];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Search Input Bar */}
      <View className="px-4 py-2">
        <Text className="text-white text-xl font-black mb-3">Explore Library</Text>
        <SearchBar 
          value={searchQuery} 
          onChangeText={setSearchQuery} 
          placeholder="Search comics, creators..."
        />
      </View>

      {/* Sort Buttons & Status Headers */}
      <View className="flex-row justify-between items-center px-4 py-2 z-10">
        <Text className="text-textSecondary text-xs font-bold">
          Found {processedComics.length} results
        </Text>
        
        {/* Sort Selector Row */}
        <View className="flex-row items-center bg-card px-2.5 py-1.5 rounded-full border border-slate-800">
          <Ionicons name="funnel-outline" size={12} color="#94A3B8" />
          <Text className="text-textSecondary text-[10px] ml-1 font-bold mr-2">Sort by:</Text>
          {(['Popularity', 'Rating', 'Newest'] as SortOption[]).map((opt) => (
            <AnimatedButton
              key={opt}
              onPress={() => setSelectedSort(opt)}
              activeScale={0.92}
              className={`px-2 py-0.5 rounded-md ml-1 ${selectedSort === opt ? 'bg-primary' : 'transparent'}`}
            >
              <Text className="text-white text-[9px] font-extrabold">{opt}</Text>
            </AnimatedButton>
          ))}
        </View>
      </View>

      {/* Main FlatList Grid */}
      <FlatList
        data={paginatedComics}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24, flexGrow: 1 }}
        columnWrapperStyle={{ justifyContent: 'flex-start' }}
        onEndReached={loadMoreItems}
        onEndReachedThreshold={0.3}
        
        // Horizontal list of genre chips inside ListHeaderComponent to scroll together
        ListHeaderComponent={
          <View className="py-2.5 mb-3">
            <FlatList
              data={genresList}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <CategoryChip
                  label={item}
                  isSelected={selectedGenre === item}
                  onPress={() => setSelectedGenre(item)}
                />
              )}
            />
          </View>
        }
        
        renderItem={({ item }) => (
          <ComicCard comic={item} width={CARD_WIDTH} className="mr-2" />
        )}
        
        ListEmptyComponent={
          <EmptyState
            icon="sad-outline"
            title="No Results Found"
            description="We couldn't find any comics fitting those filters. Try searching for something else!"
            buttonLabel="Clear Search"
            onButtonPress={() => {
              setSearchQuery('');
              setSelectedGenre('All');
              setSelectedSort('Popularity');
            }}
          />
        }
        
        ListFooterComponent={
          isMoreLoading ? (
            <View className="py-4">
              <ActivityIndicator size="small" color="#7C3AED" />
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}
