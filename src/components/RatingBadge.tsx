import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface RatingBadgeProps {
  rating: number;
  className?: string;
}

export const RatingBadge: React.FC<RatingBadgeProps> = ({ rating, className = '' }) => {
  return (
    <View className={`flex-row items-center bg-slate-900/70 border border-slate-700/30 px-2 py-0.5 rounded-full ${className}`}>
      <Ionicons name="star" size={11} color="#F59E0B" />
      <Text className="text-white font-bold text-[10px] ml-1">{rating.toFixed(1)}</Text>
    </View>
  );
};
