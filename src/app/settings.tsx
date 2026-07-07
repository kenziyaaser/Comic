import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useAppContext } from '../hooks/useAppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedButton } from '../components/AnimatedButton';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const { theme, setTheme, notificationsEnabled, setNotificationsEnabled } = useAppContext();
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const languages = ['English', 'Indonesian', 'Japanese', 'Korean', 'Spanish'];

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleBack = () => {
    router.back();
  };

  const renderSectionHeader = (title: string) => (
    <Text className="text-primary text-[11px] font-extrabold uppercase tracking-widest mt-6 mb-2.5 px-1">
      {title}
    </Text>
  );

  const renderToggleRow = (
    label: string, 
    sublabel: string, 
    value: boolean, 
    onValueChange: (val: boolean) => void,
    icon: keyof typeof Ionicons.glyphMap
  ) => (
    <View className="bg-card border border-slate-800/80 p-4 rounded-2xl flex-row items-center justify-between mb-2 shadow-sm shadow-black/10">
      <View className="flex-row items-center flex-1 mr-4">
        <View className="w-8 h-8 rounded-lg bg-slate-800 items-center justify-center">
          <Ionicons name={icon as any} size={16} color="#7C3AED" />
        </View>
        <View className="ml-3.5 flex-1">
          <Text className="text-white font-bold text-sm">{label}</Text>
          <Text className="text-textSecondary text-[10px] mt-0.5" numberOfLines={1}>{sublabel}</Text>
        </View>
      </View>
      <Switch 
        value={value} 
        onValueChange={onValueChange} 
        trackColor={{ false: '#334155', true: '#7C3AED' }}
        thumbColor="#FFFFFF"
        ios_backgroundColor="#334155"
      />
    </View>
  );

  const renderLinkRow = (
    label: string, 
    sublabel: string, 
    icon: keyof typeof Ionicons.glyphMap, 
    onPress: () => void
  ) => (
    <AnimatedButton
      onPress={onPress}
      activeScale={0.98}
      className="bg-card border border-slate-800/80 p-4 rounded-2xl flex-row items-center justify-between mb-2 shadow-sm shadow-black/10"
    >
      <View className="flex-row items-center flex-1 mr-4">
        <View className="w-8 h-8 rounded-lg bg-slate-800 items-center justify-center">
          <Ionicons name={icon as any} size={16} color="#7C3AED" />
        </View>
        <View className="ml-3.5 flex-1">
          <Text className="text-white font-bold text-sm">{label}</Text>
          <Text className="text-textSecondary text-[10px] mt-0.5" numberOfLines={1}>{sublabel}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={16} color="#64748B" />
    </AnimatedButton>
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      {/* Top Header Navigation */}
      <View className="flex-row items-center px-4 py-3 border-b border-slate-800/40">
        <AnimatedButton 
          onPress={handleBack}
          className="w-9 h-9 rounded-full bg-card justify-center items-center border border-slate-800"
        >
          <Ionicons name="arrow-back" size={18} color="#FFFFFF" />
        </AnimatedButton>
        <Text className="text-white text-base font-black ml-4">Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}>
        {renderSectionHeader('Preferences')}

        {renderToggleRow(
          'Dark Mode Theme', 
          theme === 'dark' ? 'Dark scheme active' : 'Light scheme active', 
          theme === 'dark', 
          toggleTheme, 
          'moon-outline'
        )}

        {renderToggleRow(
          'Push Notifications', 
          'Get alerts for new chapter releases', 
          notificationsEnabled, 
          setNotificationsEnabled, 
          'notifications-outline'
        )}

        {renderLinkRow(
          `Language: ${selectedLanguage}`, 
          'Change application system language', 
          'globe-outline', 
          () => setShowLanguageModal(!showLanguageModal)
        )}

        {/* Dynamic language expansion selector */}
        {showLanguageModal && (
          <View className="bg-card border border-slate-800/80 p-3 rounded-2xl mb-3 shadow-inner">
            {languages.map((lang) => (
              <Pressable
                key={lang}
                onPress={() => {
                  setSelectedLanguage(lang);
                  setShowLanguageModal(false);
                }}
                className={`p-3 rounded-xl flex-row items-center justify-between ${selectedLanguage === lang ? 'bg-primary/10' : ''}`}
              >
                <Text className={`text-xs ${selectedLanguage === lang ? 'text-primary font-bold' : 'text-white'}`}>
                  {lang}
                </Text>
                {selectedLanguage === lang && (
                  <Ionicons name="checkmark" size={14} color="#7C3AED" />
                )}
              </Pressable>
            ))}
          </View>
        )}

        {renderSectionHeader('Privacy & Legal')}
        
        {renderLinkRow(
          'Privacy Policy', 
          'Read our user data agreement rules', 
          'shield-checkmark-outline', 
          () => alert('Privacy policy document mock clicked.')
        )}

        {renderLinkRow(
          'Terms of Service', 
          'User service code of conduct policies', 
          'document-text-outline', 
          () => alert('Terms of Service agreement mock clicked.')
        )}

        {renderSectionHeader('About')}
        
        <View className="bg-card border border-slate-800/80 p-4 rounded-2xl mb-2 shadow-sm shadow-black/10 flex-row justify-between items-center">
          <View className="flex-row items-center">
            <View className="w-8 h-8 rounded-lg bg-slate-800 items-center justify-center">
              <Ionicons name="information-circle-outline" size={16} color="#7C3AED" />
            </View>
            <Text className="text-white font-bold text-sm ml-3.5">Version</Text>
          </View>
          <Text className="text-textSecondary text-xs font-bold">1.0.0 (Release)</Text>
        </View>

        <View className="bg-card border border-slate-800/80 p-4 rounded-2xl mb-2 shadow-sm shadow-black/10 flex-row justify-between items-center">
          <View className="flex-row items-center">
            <View className="w-8 h-8 rounded-lg bg-slate-800 items-center justify-center">
              <Ionicons name="code-working-outline" size={16} color="#7C3AED" />
            </View>
            <Text className="text-white font-bold text-sm ml-3.5">Developer Team</Text>
          </View>
          <Text className="text-textSecondary text-xs font-bold">ComicPulse Devs</Text>
        </View>

        {/* Destructive actions */}
        {renderSectionHeader('System Actions')}
        
        <AnimatedButton
          onPress={() => {
            alert('Cache and downloaded files cleared successfully! (Mock Action)');
          }}
          activeScale={0.97}
          className="bg-card border border-rose-500/30 p-4 rounded-2xl flex-row items-center justify-between mb-4 shadow-sm shadow-black/10"
        >
          <View className="flex-row items-center">
            <View className="w-8 h-8 rounded-lg bg-rose-500/10 items-center justify-center">
              <Ionicons name="trash-outline" size={16} color="#F43F5E" />
            </View>
            <Text className="text-rose-500 font-bold text-sm ml-3.5">Clear App Cache</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#F43F5E" />
        </AnimatedButton>
      </ScrollView>
    </SafeAreaView>
  );
}
