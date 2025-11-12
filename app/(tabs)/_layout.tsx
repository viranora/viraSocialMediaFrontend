import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

// DÜZELTME 1: ESKİ, HATALI IMPORT'U SİL
// import { colors } from '../../constants/AuthStyles'; 

// DÜZELTME 2: YENİ THEME HOOK'UNU IMPORT ET (Yol '../' olmalı)
import { useTheme } from '../../context/ThemeContext';

export default function TabsLayout() {
  // DÜZELTME 3: RENKLERİ CONTEXT'TEN DİNAMİK OLARAK AL
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false, 
        
        // DÜZELTME 4: RENK İSİMLERİNİ YENİ SİSTEME GÖRE GÜNCELLE
        tabBarActiveTintColor: colors.accentGreen,      // 'oliveGreen' -> 'accentGreen'
        tabBarInactiveTintColor: colors.textSecondary, // 'softBrown' -> 'textSecondary'
        tabBarStyle: {
          backgroundColor: colors.backgroundSecondary, // 'lightCream' -> 'backgroundSecondary'
          borderTopColor: colors.borderColor,        // 'softBrown' -> 'borderColor'
        },
        tabBarShowLabel: false, 
      }}
    >
      
      {/* Bu ekranlar değişmedi, index'i gizliyor, diğerlerini gösteriyor */}
      <Tabs.Screen
        name="index"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="home"
        options={{
          title: 'Ana Sayfa',
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Keşfet',
          tabBarIcon: ({ color }) => (
            <Feather name="search" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="notes"
        options={{
          title: 'Fikirler',
          tabBarIcon: ({ color }) => (
            <Feather name="message-square" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => (
            <Feather name="user" size={26} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}