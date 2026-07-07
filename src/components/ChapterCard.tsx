import React from 'react';
import { Text, View, Pressable } from 'react-native';
import { Chapter } from '../types';
import { AnimatedButton } from './AnimatedButton';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

interface ChapterCardProps {
  chapter: Chapter;
  isRead?: boolean;
  isDownloaded?: boolean;
  onDownloadPress?: () => void;
  className?: string;
}

export const ChapterCard: React.FC<ChapterCardProps> = ({
  chapter,
  isRead = false,
  isDownloaded = false,
  onDownloadPress,
  className = '',
}) => {
  const handlePress = () => {
    router.push(`/reader/${chapter.id}` as any);
  };

  return (
    <AnimatedButton
      onPress={handlePress}
      activeScale={0.99}
      className={`bg-card/50 border border-slate-800/40 p-3.5 rounded-xl flex-row items-center justify-between mb-2.5 ${className}`}
    >
      <View className="flex-1 mr-3">
        <Text 
          className={`font-bold text-xs ${isRead ? 'text-textSecondary/60 line-through decoration-slate-600' : 'text-white'}`}
          numberOfLines={1}
        >
          Ch. {chapter.chapterNumber}: {chapter.title}
        </Text>
        
        <Text className="text-[10px] text-textSecondary mt-1">
          Released {chapter.releaseDate}
        </Text>
      </View>
      
      <View className="flex-row items-center">
        {onDownloadPress && (
          <Pressable 
            onPress={(e) => {
              e.stopPropagation();
              onDownloadPress();
            }}
            className="p-1.5 mr-1"
          >
            <Ionicons 
              name={isDownloaded ? "cloud-done" : "arrow-down-circle-outline"} 
              size={17} 
              color={isDownloaded ? "#06B6D4" : "#94A3B8"} 
            />
          </Pressable>
        )}
        <Ionicons name="chevron-forward" size={16} color="#64748B" />
      </View>
    </AnimatedButton>
  );
};
