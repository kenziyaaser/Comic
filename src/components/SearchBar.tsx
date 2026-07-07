import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  className?: string;
  onFilterPress?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search titles, creators...',
  className = '',
  onFilterPress,
}) => {
  return (
    <View className={`flex-row items-center bg-card border border-slate-800 px-3.5 py-2.5 rounded-xl ${className}`}>
      <Ionicons name="search-outline" size={18} color="#94A3B8" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#64748B"
        className="flex-1 text-sm text-white px-2 py-0"
        style={{ outlineStyle: 'none' } as any} // to prevent web outlines
      />
      {value.length > 0 && (
        <Pressable onPress={() => onChangeText('')} className="mr-1">
          <Ionicons name="close-circle" size={18} color="#94A3B8" />
        </Pressable>
      )}
      {onFilterPress && (
        <Pressable onPress={onFilterPress} className="pl-2.5 ml-1.5 border-l border-slate-800">
          <Ionicons name="options-outline" size={18} color="#7C3AED" />
        </Pressable>
      )}
    </View>
  );
};
