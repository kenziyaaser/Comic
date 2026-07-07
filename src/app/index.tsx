import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function SplashScreen() {
  const scale = useSharedValue(0.4);
  const opacity = useSharedValue(0);

  useEffect(() => {
    // Logo scale and opacity animations
    scale.value = withSpring(1, { damping: 12, stiffness: 90 });
    opacity.value = withTiming(1, { duration: 900 });

    const timer = setTimeout(() => {
      router.replace('/(tabs)/home');
    }, 2200);

    return () => clearTimeout(timer);
  }, [scale, opacity]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View className="flex-1 bg-background justify-center items-center relative">
      {/* Graphic background */}
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1000&auto=format&fit=crop' }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        className="opacity-25"
      />
      
      {/* Dark theme blend gradient */}
      <LinearGradient
        colors={['transparent', 'rgba(15, 23, 42, 0.92)', '#0F172A']}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View style={logoAnimatedStyle} className="items-center z-10">
        <View className="w-24 h-24 rounded-3xl bg-primary items-center justify-center shadow-xl shadow-primary/45 border border-violet-400/20">
          <Ionicons name="journal" size={48} color="#FFFFFF" />
        </View>
        
        <Text className="text-white text-3xl font-extrabold mt-6 tracking-widest">
          COMIC<Text className="text-secondary font-light">PULSE</Text>
        </Text>
        
        <Text className="text-textSecondary text-xs font-semibold tracking-wider mt-1.5 uppercase">
          Unleash the universe of stories
        </Text>
      </Animated.View>

      <View className="absolute bottom-12 items-center z-10">
        <Text className="text-textSecondary/35 text-[9px] uppercase font-bold tracking-widest">
          Powered by React Native Expo
        </Text>
      </View>
    </View>
  );
}
