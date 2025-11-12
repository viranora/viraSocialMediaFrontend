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

// DÜZELTME 1: YENİ IMPORT'LAR
import { getAuthStyles } from '../constants/AuthStyles';
import { useTheme } from '../context/ThemeContext';

export default function RegisterScreen() {
  // DÜZELTME 2: TEMA VE RENKLERİ AL
  const { colors, theme } = useTheme();
  // DÜZELTME 3: STİLLERİ DİNAMİK OLUŞTUR
  const authStyles = getAuthStyles(colors);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    console.log('Kayıt Ol:', username, email, password);
    router.replace('/home'); 
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={authStyles.container}
    >
      <LinearGradient
        // DÜZELTME 4: RENKLERİ YENİ SİSTEMDEN AL
        colors={[colors.backgroundSecondary, colors.background]}
        style={authStyles.background}
      />
      {/* DÜZELTME 5: STATUS BAR'I TEMAYA DUYARLI YAP */}
      <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />

      <View style={authStyles.contentContainer}>
        <Text style={authStyles.title}>Vira</Text>
        <Text style={authStyles.subtitle}>Aramıza katıl</Text>

        <View style={authStyles.formContainer}>
          <View style={authStyles.inputContainer}>
            {/* DÜZELTME 6: RENKLERİ DİNAMİK AL */}
            <Feather name="user" size={20} color={colors.textSecondary} style={authStyles.icon} />
            <TextInput
              style={authStyles.input}
              placeholder="Kullanıcı Adı"
              placeholderTextColor={colors.textSecondary}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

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

          <TouchableOpacity style={authStyles.button} onPress={handleRegister}>
            <Text style={authStyles.buttonText}>Kayıt Ol</Text>
          </TouchableOpacity>
        </View>

        <Link href="/" asChild>
          <Pressable style={authStyles.toggleContainer}>
            <Text style={authStyles.toggleText}>
              Zaten hesabın var mı?{' '}
              <Text style={authStyles.toggleTextHighlight}>Giriş Yap</Text>
            </Text>
          </Pressable>
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}