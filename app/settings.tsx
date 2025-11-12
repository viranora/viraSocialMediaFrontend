import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch // YENİ IMPORT
  ,

  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { colors } from '../constants/AuthStyles'; // ESKİ IMPORT
import { ColorPalette } from '@/constants/theme';
import { useTheme } from '../context/ThemeContext'; // YENİ THEME HOOK'U
// Ayar menüsü için tek bir satır bileşeni
// Ayar menüsü için tek bir satır bileşeni
const SettingsItem = ({ icon, text, onPress, children, colors, styles }: { icon: React.ComponentProps<typeof Feather>['name']; text: string; onPress?: () => void; children?: React.ReactNode; colors: ColorPalette; styles: any }) => (
  <TouchableOpacity style={styles.item} onPress={onPress}>
    <View style={styles.itemLeft}>
      <Feather name={icon} size={22} color={colors.accentGreen} />
      <Text style={styles.itemText}>{text}</Text>
    </View>
    {/* Eğer 'children' varsa (Switch gibi) onu göster, yoksa oku göster */}
    {children ? children : <Feather name="chevron-right" size={22} color={colors.textSecondary} />}
  </TouchableOpacity>
);
export default function SettingsScreen() {
  // YENİ: Temayı ve renkleri context'ten al
  const { theme, setTheme, colors } = useTheme();
  
  // 'dark' tema mı, değil mi?
  const isDarkMode = theme === 'dark';

  // Temayı değiştirme fonksiyonu
  const toggleTheme = () => {
    setTheme(isDarkMode ? 'light' : 'dark');
  };
  
  const handleLogout = () => {
    router.replace('/'); 
  };
  
  // YENİ: Stilleri dinamik olarak al
  // NOT: Bu sayfada çok fazla stil olmadığı için StyleSheet.create kullanmadık
  // AMA en iyi pratik, bu stilleri de dinamik bir fonksiyona taşımaktır.
  // Şimdilik sadece ana renkleri güncelliyoruz:
  const styles = getStyles(colors);

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundSecondary }]}>
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <ScrollView>
          <Text style={styles.sectionTitle}>Hesap Ayarları</Text>
          <SettingsItem icon="edit-3" text="Profili Düzenle" onPress={() => {}} colors={colors} styles={styles} />
          <SettingsItem icon="lock" text="Şifre Değiştir" onPress={() => {}} colors={colors} styles={styles} />
          <SettingsItem icon="shield" text="Güvenlik ve Gizlilik" onPress={() => {}} colors={colors} styles={styles} />

          <Text style={styles.sectionTitle}>Uygulama</Text>
          
          {/* YENİ: Koyu Tema Ayarı */}
          <SettingsItem icon="eye" text="Koyu Tema" colors={colors} styles={styles}>
            <Switch
              trackColor={{ false: '#767577', true: colors.accentGreen }}
              thumbColor={isDarkMode ? colors.accentYellow : '#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleTheme}
              value={isDarkMode}
            />
          </SettingsItem>

          <SettingsItem icon="bell" text="Bildirimler" onPress={() => {}} colors={colors} styles={styles} />
          <SettingsItem icon="help-circle" text="Yardım Merkezi" onPress={() => {}} colors={colors} styles={styles} />
          <SettingsItem icon="info" text="Hakkında" onPress={() => {}} colors={colors} styles={styles} />

          <View style={styles.dangerZone}>
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// YENİ: Stilleri bir fonksiyon içine aldık
const getStyles = (colors: ColorPalette) => StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textSecondary,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.transparentCard,
    padding: 15,
    marginHorizontal: 15,
    borderRadius: 10,
    marginBottom: 5, 
    borderWidth: 1,
    borderColor: colors.borderColor,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 15,
  },
  dangerZone: {
    marginTop: 30,
    paddingHorizontal: 15,
  },
  logoutButton: {
    backgroundColor: '#D9534F',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});