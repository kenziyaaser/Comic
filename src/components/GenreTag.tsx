import React from 'react';
import { View, Text } from 'react-native';

interface GenreTagProps {
  label: string;
  className?: string;
}

export const GenreTag: React.FC<GenreTagProps> = ({ label, className = '' }) => {
  return (
    <View className={`bg-slate-800/80 border border-slate-700/40 px-2.5 py-1 rounded-lg mr-2 mb-2 ${className}`}>
      <Text className="text-textSecondary text-[11px] font-semibold">{label}</Text>
    </View>
  );
};
