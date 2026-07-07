import React from 'react';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Comic } from '../types';
import { AnimatedButton } from './AnimatedButton';
import { RatingBadge } from './RatingBadge';
import { Ionicons } from '@expo/vector-icons';

interface LargeComicCardProps {
  comic: Comic;
  className?: string;
}

export const LargeComicCard: React.FC<LargeComicCardProps> = ({ comic, className = '' }) => {
  const handlePress = () => {
    router.push(`/comic/${comic.id}` as any);
  };

  const formattedViews = comic.views >= 1000000 
    ? `${(comic.views / 1000000).toFixed(1)}M` 
    : comic.views >= 1000 
    ? `${(comic.views / 1000).toFixed(0)}k` 
    : comic.views;

  return (
    <AnimatedButton
      onPress={handlePress}
      activeScale={0.98}
      className={`bg-card border border-slate-800/60 p-3 rounded-2xl flex-row items-center mb-3 ${className}`}
    >
      <Image
        source={{ uri: comic.coverImage }}
        style={{ width: 85, height: 120, borderRadius: 12 }}
        contentFit="cover"
        transition={150}
      />
      
      <View className="flex-1 ml-4 h-[115px] justify-between py-1">
        <View>
          <View className="flex-row justify-between items-start">
            <Text className="text-white font-bold text-sm flex-1 mr-2" numberOfLines={1}>
              {comic.title}
            </Text>
            <RatingBadge rating={comic.rating} />
          </View>
          
          <Text className="text-textSecondary text-xs mt-0.5" numberOfLines={1}>
            {comic.author} • {comic.artist}
          </Text>
          
          <Text className="text-textSecondary text-[11px] mt-1.5 leading-4" numberOfLines={2}>
            {comic.description}
          </Text>
        </View>

        <View className="flex-row justify-between items-center">
          <View className="flex-row">
            {comic.genres.slice(0, 2).map((g, i) => (
              <View key={i} className="bg-slate-800/80 px-2 py-0.5 rounded-md mr-1.5 border border-slate-700/20">
                <Text className="text-textSecondary text-[9px] font-semibold">{g}</Text>
              </View>
            ))}
          </View>
          
          <View className="flex-row items-center">
            <Ionicons name="eye-outline" size={13} color="#94A3B8" />
            <Text className="text-textSecondary text-[10px] ml-1 font-semibold">{formattedViews}</Text>
          </View>
        </View>
      </View>
    </AnimatedButton>
  );
};
