import React from 'react';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Comic } from '../types';
import { AnimatedButton } from './AnimatedButton';
import { RatingBadge } from './RatingBadge';

interface ComicCardProps {
  comic: Comic;
  width?: number;
  className?: string;
}

export const ComicCard: React.FC<ComicCardProps> = ({ comic, width = 110, className = '' }) => {
  const handlePress = () => {
    router.push(`/comic/${comic.id}` as any);
  };

  return (
    <AnimatedButton
      onPress={handlePress}
      className={`mr-3 mb-4 ${className}`}
      style={{ width }}
      activeScale={0.97}
    >
      <View 
        className="relative bg-card border border-slate-800/40 overflow-hidden shadow-sm shadow-black/10" 
        style={{ height: width * 1.48, borderRadius: 14 }}
      >
        <Image
          source={{ uri: comic.coverImage }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={150}
        />
        
        {/* Rating Badge Overlay */}
        <View className="absolute top-2 left-2">
          <RatingBadge rating={comic.rating} />
        </View>

        {/* Status Tag Overlay */}
        {comic.status === 'Completed' && (
          <View className="absolute bottom-2 right-2 bg-accent px-1.5 py-0.5 rounded-md">
            <Text className="text-[8px] font-bold text-white">COMPLETED</Text>
          </View>
        )}
      </View>
      
      {/* Comic Meta info */}
      <Text className="text-white font-bold text-xs mt-1.5 px-0.5" numberOfLines={1}>
        {comic.title}
      </Text>
      <Text className="text-textSecondary text-[10px] px-0.5 mt-0.5" numberOfLines={1}>
        {comic.author}
      </Text>
    </AnimatedButton>
  );
};
