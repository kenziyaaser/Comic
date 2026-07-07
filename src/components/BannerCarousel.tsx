import React, { useRef, useEffect } from 'react';
import { View, FlatList, Text, Dimensions, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Promotion } from '../types';
import { PROMOTIONS } from '../data/comics';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_WIDTH = Math.min(600, SCREEN_WIDTH - 32); // Max width of 600px for tablets/desktops

export const BannerCarousel: React.FC = () => {
  const flatListRef = useRef<FlatList<Promotion>>(null);
  const activeIndex = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (PROMOTIONS.length === 0) return;
      activeIndex.current = (activeIndex.current + 1) % PROMOTIONS.length;
      
      try {
        flatListRef.current?.scrollToIndex({
          index: activeIndex.current,
          animated: true,
        });
      } catch (err) {
        // Guard against scrolling errors if data changes or component unmounts
      }
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const renderItem = ({ item }: { item: Promotion }) => {
    const handlePress = () => {
      router.push(`/comic/${item.comicId}` as any);
    };

    return (
      <Pressable 
        onPress={handlePress} 
        style={{ width: CAROUSEL_WIDTH }}
        className="px-1"
      >
        <View className="relative bg-card rounded-2xl overflow-hidden h-[175px] border border-slate-800/40">
          <Image
            source={{ uri: item.bannerImage }}
            style={{ width: '100%', height: '100%', position: 'absolute' }}
            contentFit="cover"
          />
          {/* Subtle gradient overlay to make text highly readable */}
          <LinearGradient
            colors={['rgba(15, 23, 42, 0.1)', 'rgba(15, 23, 42, 0.85)']}
            style={StyleSheet.absoluteFill}
          />
          
          <View className="absolute bottom-4 left-4 right-4 justify-end">
            <View className="flex-row items-center mb-1.5">
              <View 
                className="px-2 py-0.5 rounded-md"
                style={{ backgroundColor: item.accentColor }}
              >
                <Text className="text-[9px] font-extrabold text-white uppercase tracking-widest">Featured</Text>
              </View>
            </View>
            
            <Text className="text-white font-extrabold text-lg leading-6" numberOfLines={1}>
              {item.title}
            </Text>
            <Text className="text-textSecondary text-xs mt-1 leading-4" numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <View className="my-3 items-center">
      <FlatList
        ref={flatListRef}
        data={PROMOTIONS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={CAROUSEL_WIDTH}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 12 }}
        // Center alignment if on wider screen
        centerContent
      />
    </View>
  );
};
