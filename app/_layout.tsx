import { Feather } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React from 'react';
import { Platform, TouchableOpacity } from 'react-native';
import { ThemeProvider } from '../context/ThemeContext'; // YENİ IMPORT

// NOT: Bu dosyayı güncellerken, 'Ayarlar' ve 'DM' başlıkları için
// dinamik renkler eklemeyeceğiz, çünkü 'useTheme' hook'u 
// Provider'ın *içinde* çalışır. Bu başlıklar şimdilik statik kalabilir.
// (Daha ileri seviyede bu da dinamik yapılır)

export default function RootLayout() {
  return (
    // TÜM UYGULAMAYI SAR MALA
    <ThemeProvider>
      <Stack>
        {/* index (Giriş) sayfası */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        {/* register (Kayıt) sayfası */}
        <Stack.Screen name="register" options={{ headerShown: false }} />
        {/* (tabs) (Ana uygulama) */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* Ayarlar Sayfası (Stilleri Şimdilik Statik Bırak) */}
        <Stack.Screen
          name="settings"
          options={{
            title: 'Ayarlar',
            headerShown: true,
            headerBackTitle: '',
            headerStyle: { backgroundColor: '#FDF5E6' /* lightCream */ },
            headerTintColor: '#362E25' /* textPrimary */,
            headerTitleStyle: {
              color: '#a0826c' /* softBrown */,
              fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
              fontWeight: 'bold', fontSize: 20,
            },
          }}
        />
        {/* DM Sayfası (Stilleri Şimdilik Statik Bırak) */}
        <Stack.Screen
          name="dm"
          options={{
            title: 'Mesajlar',
            headerShown: true,
            headerBackTitle: '',
            headerStyle: { backgroundColor: '#FDF5E6' },
            headerTintColor: '#362E25',
            headerTitleStyle: {
              color: '#a0826c',
              fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
              fontWeight: 'bold', fontSize: 20,
            },
            headerRight: () => (
              <TouchableOpacity onPress={() => {}}>
                <Feather name="edit" size={22} color={'#556B2F'} style={{ marginRight: 15 }} />
              </TouchableOpacity>
            ),
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}