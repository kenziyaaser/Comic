import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useAppContext } from '../../hooks/useAppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedButton } from '../../components/AnimatedButton';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const { bookmarks, history } = useAppContext();

  // Programmatic statistics calculations
  const totalChaptersRead = history.length * 8 + 34; // seed some reading stats + real history logs
  const totalReadingHours = (totalChaptersRead * 0.15).toFixed(1);

  const favoriteGenresBreakdown = [
    { genre: 'Action & Fantasy', percentage: 48, color: '#7C3AED' }, // purple
    { genre: 'Sci-Fi & Cyberpunk', percentage: 28, color: '#06B6D4' }, // cyan
    { genre: 'Romance & Drama', percentage: 16, color: '#F43F5E' }, // accent red
    { genre: 'Comedy & Isekai', percentage: 8, color: '#10B981' }, // green
  ];

  const renderStatsBox = (value: string | number, label: string) => (
    <View className="flex-1 bg-card border border-slate-800 p-4 rounded-2xl items-center shadow-md shadow-black/15">
      <Text className="text-white font-extrabold text-lg tracking-wide">{value}</Text>
      <Text className="text-textSecondary text-[10px] uppercase font-bold tracking-wider mt-1">{label}</Text>
    </View>
  );

  const renderMenuItem = (
    label: string, 
    sublabel: string, 
    icon: keyof typeof Ionicons.glyphMap, 
    onPress: () => void,
    isDestructive = false
  ) => (
    <AnimatedButton
      onPress={onPress}
      activeScale={0.98}
      className="bg-card border border-slate-800/60 p-4 rounded-2xl flex-row items-center justify-between mb-3 shadow-sm shadow-black/10"
    >
      <View className="flex-row items-center flex-1 mr-4">
        <View className={`w-9 h-9 rounded-xl items-center justify-center ${isDestructive ? 'bg-rose-500/10' : 'bg-primary/10'}`}>
          <Ionicons name={icon as any} size={18} color={isDestructive ? '#F43F5E' : '#7C3AED'} />
        </View>
        <View className="ml-3.5 flex-1">
          <Text className={`font-bold text-sm ${isDestructive ? 'text-rose-500' : 'text-white'}`}>{label}</Text>
          <Text className="text-textSecondary text-[10px] mt-0.5" numberOfLines={1}>{sublabel}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={16} color="#64748B" />
    </AnimatedButton>
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}>
        
        {/* User Card */}
        <View className="items-center mt-6">
          <View className="w-24 h-24 rounded-full border-2 border-primary p-1 bg-background shadow-lg shadow-primary/20">
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=300' }}
              style={{ width: '100%', height: '100%', borderRadius: 999 }}
            />
          </View>
          <Text className="text-white text-lg font-black mt-3">Alex Mercer</Text>
          <Text className="text-textSecondary text-xs">Premium Member since 2026</Text>
        </View>

        {/* Stats Section */}
        <View className="flex-row mt-6 gap-3">
          {renderStatsBox(totalChaptersRead, 'Read')}
          {renderStatsBox(`${totalReadingHours}h`, 'Time spent')}
          {renderStatsBox(bookmarks.length, 'Bookmarks')}
        </View>

        {/* Favorite Genres section */}
        <View className="mt-8">
          <Text className="text-white font-black text-sm mb-4">Reading Breakdown</Text>
          <View className="bg-card border border-slate-800 p-5 rounded-2xl shadow-md shadow-black/15">
            {favoriteGenresBreakdown.map((item, idx) => (
              <View key={idx} className="mb-4 last:mb-0">
                <View className="flex-row justify-between items-center mb-1.5">
                  <Text className="text-white text-xs font-bold">{item.genre}</Text>
                  <Text className="text-textSecondary text-[10px] font-extrabold">{item.percentage}%</Text>
                </View>
                
                {/* Horizontal Progress Bar */}
                <View className="h-2 bg-slate-800 rounded-full w-full overflow-hidden">
                  <View 
                    className="h-full rounded-full" 
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Settings and Menu Options */}
        <View className="mt-8">
          <Text className="text-white font-black text-sm mb-4">Account Menu</Text>
          
          {renderMenuItem(
            'App Settings', 
            'Theme, notifications, clear cache, about', 
            'settings-outline', 
            () => router.push('/settings')
          )}
          
          {renderMenuItem(
            'Reading Preferences', 
            'Vertical scrolling, reading layout parameters', 
            'reader-outline', 
            () => alert('Reading preferences layout mock clicked.')
          )}
          
          {renderMenuItem(
            'Help & Support', 
            'FAQs, contact community moderators', 
            'help-buoy-outline', 
            () => alert('Help Center documentation mock clicked.')
          )}

          {renderMenuItem(
            'Logout', 
            'Sign out from this device', 
            'log-out-outline', 
            () => {
              alert('Logged out successfully! (Mock Action)');
              router.replace('/');
            },
            true
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
