import React from 'react';
import { Text } from 'react-native';
import { AnimatedButton } from './AnimatedButton';

interface CategoryChipProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  className?: string;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  label,
  isSelected,
  onPress,
  className = '',
}) => {
  return (
    <AnimatedButton
      onPress={onPress}
      activeScale={0.93}
      className={`px-4 py-2 rounded-full mr-2.5 items-center justify-center border ${
        isSelected
          ? 'bg-primary border-primary shadow-md shadow-primary/20'
          : 'bg-card border-slate-700/40'
      } ${className}`}
    >
      <Text
        className={`text-xs font-semibold ${
          isSelected ? 'text-white' : 'text-textSecondary'
        }`}
      >
        {label}
      </Text>
    </AnimatedButton>
  );
};
