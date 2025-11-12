import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
// ESKİ STİL IMPORTUNU GÜNCELLE:
import { getAuthStyles } from '../constants/AuthStyles';
// YENİ THEME IMPORTLARI:
import { lightColors } from '../constants/theme'; // Sadece 'colors' için
import { useTheme } from '../context/ThemeContext';

export default function LoginScreen() {
  // YENİ: Temayı ve renkleri al
  const { colors } = useTheme();
  // YENİ: Stilleri dinamik olarak oluştur
  const authStyles = getAuthStyles(colors);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    router.replace('/home'); 
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={authStyles.container}
    >
      <LinearGradient
        // DİNAMİK ARKA PLAN
        colors={[colors.backgroundSecondary, colors.background]}
        style={authStyles.background}
      />
      <StatusBar barStyle={colors.text === lightColors.text ? 'dark-content' : 'light-content'} />

      <View style={authStyles.contentContainer}>
        <Text style={authStyles.title}>Vira</Text>
        <Text style={authStyles.subtitle}>Seni tekrar görmek güzel</Text>

        <View style={authStyles.formContainer}>
          <View style={authStyles.inputContainer}>
            <Feather name="mail" size={20} color={colors.textSecondary} style={authStyles.icon} />
            <TextInput
              style={authStyles.input}
              placeholder="E-posta"
              placeholderTextColor={colors.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          <View style={authStyles.inputContainer}>
            <Feather name="lock" size={20} color={colors.textSecondary} style={authStyles.icon} />
            <TextInput
              style={authStyles.input}
              placeholder="Şifre"
              placeholderTextColor={colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>
          <TouchableOpacity style={authStyles.button} onPress={handleLogin}>
            <Text style={authStyles.buttonText}>Giriş Yap</Text>
          </TouchableOpacity>
        </View>

        <Link href="/register" asChild>
          <Pressable style={authStyles.toggleContainer}>
            <Text style={authStyles.toggleText}>
              Hesabın yok mu?{' '}
              <Text style={authStyles.toggleTextHighlight}>Kayıt Ol</Text>
            </Text>
          </Pressable>
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}