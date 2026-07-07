import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AnimatedButton } from './AnimatedButton';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  buttonLabel?: string;
  onButtonPress?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'search-outline',
  title,
  description,
  buttonLabel,
  onButtonPress,
  className = '',
}) => {
  return (
    <View className={`flex-1 justify-center items-center px-6 py-12 ${className}`}>
      <View className="bg-card/85 border border-slate-800 p-5 rounded-full mb-4 shadow-inner">
        <Ionicons name={icon as any} size={36} color="#7C3AED" />
      </View>
      
      <Text className="text-white font-bold text-base text-center">{title}</Text>
      
      <Text className="text-textSecondary text-xs text-center mt-2 leading-5 max-w-[260px]">
        {description}
      </Text>
      
      {buttonLabel && onButtonPress && (
        <AnimatedButton
          onPress={onButtonPress}
          activeScale={0.95}
          className="bg-primary px-5 py-2.5 rounded-full mt-6 shadow-md shadow-primary/25"
        >
          <Text className="text-white font-bold text-xs">{buttonLabel}</Text>
        </AnimatedButton>
      )}
    </View>
  );
};
